#!/usr/bin/env node
/**
 * Vercel "Ignored Build Step" (vercel.json 의 ignoreCommand).
 *
 * 종료 코드: 0 = 빌드 건너뜀, 1 = 빌드. 판단하지 못하면(비교 커밋 없음·git 오류·모르는 경로) 항상 빌드한다.
 *
 * 운영(main): 마지막 성공 배포(VERCEL_GIT_PREVIOUS_SHA) 뒤의 커밋이 사이트 파일을 하나라도 건드렸으면 빌드한다.
 * 미리보기: 보이는 화면이 바뀌었거나 커밋 메시지에 `[preview]` 가 있을 때만 빌드한다.
 *
 * 합친 차이가 아니라 커밋마다 본다. "커밋 → 되돌림" 사이에 앞 커밋이 배포되면 되돌림도 배포돼야 한다.
 * 시험: npm run test:vercel-ignore
 */
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** 사이트 빌드가 읽지 않는 곳. 여기에 없는 경로는 사이트 파일로 본다. */
const UNUSED = [
  /^scripts\//, // 손으로 돌리는 도구. tsconfig 도 scripts 를 뺀다
  /^(\.omc|\.serena|\.claude|\.github)\//,
  /^[^/]+\.md$/, // 루트의 README·AGENTS·CLAUDE. src/content 의 .md 는 강의 본문이다
  /^eslint\.config\.mjs$/, // next build 는 lint 를 돌리지 않는다
];

/** 사이트 빌드에는 들어가지만 사람이 볼 화면은 아닌 파일 */
const NOT_VISIBLE = [
  /^src\/app\/api\//,
  /^src\/app\/(robots|sitemap)\.ts$/,
  /^(package|package-lock|tsconfig|vercel)\.json$/,
];

const matches = (patterns, file) => patterns.some((pattern) => pattern.test(file));

export const isSiteFile = (file) => !matches(UNUSED, file);
export const isVisible = (file) => isSiteFile(file) && !matches(NOT_VISIBLE, file);
export const wantsPreview = (message = "") => /\[preview\]/i.test(message);

const build = (reason, files = []) => ({ build: true, reason, files });
const skip = (reason) => ({ build: false, reason, files: [] });

function gitIn(cwd) {
  return (...args) =>
    execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] });
}

/** 얕은 복제 밖이거나 조상이 아니면(강제 푸시·옛 커밋 재배포) 비교 기준으로 쓰지 않는다. */
function isAncestor(git, sha, head) {
  if (!/^[0-9a-f]{40}$/.test(sha)) return false;
  try {
    git("merge-base", "--is-ancestor", sha, head);
    return true;
  } catch {
    return false;
  }
}

/** base..head 의 커밋이 건드린 파일 전부. 되돌려져 합친 차이에 없는 것도 포함한다. */
function touchedFiles(git, base, head) {
  const out =
    git("diff", "-z", "--no-renames", "--name-only", base, head) +
    git("log", "-z", "-m", "--no-renames", "--name-only", "--format=", `${base}..${head}`);
  return [...new Set(out.split(/[\0\n]/).filter(Boolean))];
}

/**
 * 브랜치가 갈라진 main 커밋. Vercel 은 브랜치 하나만 depth 10 으로 받아 origin/main 이 없다.
 * GitHub 이 PR 을 머지하며 만든 커밋(스쿼시 "제목 (#번호)", 머지 "Merge pull request #번호") 가운데
 * 가장 가까운 것을 고른다. PR 은 모두 main 으로 머지한다는 전제다.
 */
function forkPoint(git, head) {
  const isMergedPr = (email, subject) =>
    email === "noreply@github.com" && (/ \(#\d+\)$/.test(subject) || /^Merge pull request #\d+ from /.test(subject));
  const rows = git("log", "--topo-order", "--format=%H%x09%ce%x09%s", head).split("\n").map((row) => row.split("\t"));
  const fork = rows.find(([, email, ...subject]) => isMergedPr(email, subject.join("\t")));
  // HEAD 자체가 머지 커밋이면 갈라진 자리를 알 수 없다
  return fork && fork[0] !== head ? fork[0] : null;
}

/** @returns {{ build: boolean, reason: string, files: string[] }} */
export function decide(env, cwd = process.cwd()) {
  const git = gitIn(cwd);
  const head = git("rev-parse", "HEAD").trim();
  const previousSha = env.VERCEL_GIT_PREVIOUS_SHA ?? "";
  if (env.VERCEL_GIT_COMMIT_SHA !== head) return build("배포할 커밋과 HEAD 가 다름");
  if (previousSha === head) return build("같은 커밋 재배포");
  const previous = isAncestor(git, previousSha, head) ? previousSha : null;

  if (env.VERCEL_ENV === "production") {
    if (!previous) return build("비교할 이전 운영 배포가 없음");
    const files = touchedFiles(git, previous, head).filter(isSiteFile);
    return files.length ? build("사이트 파일이 바뀜", files) : skip("사이트 파일이 바뀌지 않음");
  }

  if (env.VERCEL_ENV !== "preview") return build("알 수 없는 배포 환경");
  if (wantsPreview(env.VERCEL_GIT_COMMIT_MESSAGE)) return build("[preview] 표시");
  // 이전 미리보기가 있었는데 비교할 수 없으면(강제 푸시 등) 추측하지 않는다
  if (previousSha && !previous) return build("이전 미리보기 커밋과 비교할 수 없음");
  const base = previous ?? forkPoint(git, head);
  if (!base) return build("비교할 커밋이 없음");
  // 한 번에 여러 커밋을 푸시하면 표시가 마지막 커밋에 없을 수 있다
  if (wantsPreview(git("log", "--format=%B", `${base}..${head}`))) return build("[preview] 표시");
  const files = touchedFiles(git, base, head).filter(isVisible);
  return files.length
    ? build("보이는 화면이 바뀜", files)
    : skip("보이는 화면이 바뀌지 않음. 미리보기가 필요하면 커밋 메시지에 [preview]");
}

function main() {
  let result;
  try {
    result = decide(process.env);
  } catch (error) {
    result = build(`확인 실패: ${error.message}`);
  }
  console.log(`[vercel-ignore] ${result.build ? "빌드" : "건너뜀"}: ${result.reason}`);
  for (const file of result.files.slice(0, 10)) console.log(`  ${file}`);
  process.exitCode = result.build ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();

import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { isSiteFile, isVisible, wantsPreview } from "./vercel-ignore-build.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SCRIPT = path.join(ROOT, "scripts/vercel-ignore-build.mjs");
const SKIP = 0;
const BUILD = 1;
const PAGE = "src/app/page.tsx";
const LESSON = "src/content/courses/a/lesson-01.md";
const API = "src/app/api/gate/route.ts";
const GITHUB = { GIT_COMMITTER_EMAIL: "noreply@github.com" };

const temps = [];
after(() => temps.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

function tempDir() {
  const dir = mkdtempSync(path.join(tmpdir(), "vercel-ignore-"));
  temps.push(dir);
  return dir;
}

function repo() {
  const dir = tempDir();
  const identity = { GIT_AUTHOR_NAME: "dev", GIT_AUTHOR_EMAIL: "dev@example.com", GIT_COMMITTER_NAME: "dev", GIT_COMMITTER_EMAIL: "dev@example.com" };
  const git = (args, env = {}) =>
    execFileSync("git", ["-c", "core.hooksPath=/dev/null", ...args], {
      cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, ...identity, ...env },
    }).trim();
  const commit = (files, message = "work", env = {}) => {
    for (const [file, text] of Object.entries(files)) {
      const full = path.join(dir, file);
      if (text === null) { rmSync(full); continue; }
      mkdirSync(path.dirname(full), { recursive: true });
      writeFileSync(full, text);
    }
    git(["add", "-A"]);
    git(["commit", "-q", "-m", message], env);
    return git(["rev-parse", "HEAD"]);
  };
  git(["init", "-q", "-b", "main"]);
  const base = commit({ [PAGE]: "1", [LESSON]: "1", [API]: "1", "README.md": "1" }, "start (#1)", GITHUB);
  return { dir, git, commit, base };
}

function run(cwd, env) {
  const clean = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("VERCEL")));
  return spawnSync("node", [SCRIPT], { cwd, encoding: "utf8", env: { ...clean, ...env } }).status;
}
const headOf = (dir) => execFileSync("git", ["rev-parse", "HEAD"], { cwd: dir, encoding: "utf8" }).trim();
const production = ({ dir }, previous) =>
  run(dir, { VERCEL_ENV: "production", VERCEL_GIT_COMMIT_SHA: headOf(dir), VERCEL_GIT_PREVIOUS_SHA: previous });
const preview = ({ dir }, env = {}) =>
  run(dir, { VERCEL_ENV: "preview", VERCEL_GIT_COMMIT_SHA: headOf(dir), VERCEL_GIT_PREVIOUS_SHA: "", ...env });

test("site files: everything except tools, repo docs and lint config", () => {
  for (const file of [
    PAGE, LESSON, API, "src/lib/courses.ts", "src/proxy.ts", "public/sw.js", "public/a.png", "package.json", "package-lock.json",
    "next.config.ts", "postcss.config.mjs", "tsconfig.json", "vercel.json", ".gitignore", ".vercelignore", ".npmrc", "new-dir/a.ts", "docs/a.md",
  ]) assert.ok(isSiteFile(file), file);
  for (const file of [
    "README.md", "AGENTS.md", "CLAUDE.md", "eslint.config.mjs", "scripts/a.mjs", "scripts/skill-thumbs/remotion/package.json",
    ".omc/state/a.json", ".serena/project.yml", ".github/workflows/a.yml",
  ]) assert.ok(!isSiteFile(file), file);
});

test("visible files: pages, content, components, lib data, styles, public and unknown paths", () => {
  for (const file of [PAGE, LESSON, "src/components/A.tsx", "src/lib/courses.ts", "src/app/globals.css", "src/app/manifest.ts", "src/proxy.ts", "public/a.png", "next.config.ts", "new-dir/a.ts"])
    assert.ok(isVisible(file), file);
  for (const file of [API, "src/app/robots.ts", "src/app/sitemap.ts", "package.json", "package-lock.json", "tsconfig.json", "vercel.json", "README.md", "scripts/a.mjs"])
    assert.ok(!isVisible(file), file);
});

test("[preview] marker", () => {
  assert.ok(wantsPreview("fix: a [preview]"));
  assert.ok(!wantsPreview("fix: preview"));
  assert.ok(!wantsPreview(undefined));
});

test("production skips when only unused files changed", () => {
  const r = repo();
  r.commit({ "README.md": "2" });
  r.commit({ "scripts/tool.mjs": "1" });
  assert.equal(production(r, r.base), SKIP);
});

test("production compares with the last deployment, not the last commit", () => {
  const r = repo();
  r.commit({ [LESSON]: "2" });
  r.commit({ "README.md": "2" });
  assert.equal(production(r, r.base), BUILD);
});

test("production builds API, dependency, deletion and move changes", () => {
  for (const files of [{ [API]: "2" }, { "package-lock.json": "{}" }, { [LESSON]: null }, { [LESSON]: null, "scripts/lesson-01.md": "1" }]) {
    const r = repo();
    r.commit(files);
    assert.equal(production(r, r.base), BUILD, JSON.stringify(files));
  }
});

test("production builds a revert whose net change is empty", () => {
  const r = repo();
  r.commit({ [PAGE]: "2" });
  r.commit({ [PAGE]: "1" }, "Revert");
  assert.equal(production(r, r.base), BUILD);
});

test("production sees changes that arrive through a merge commit, and Korean file names", () => {
  const r = repo();
  r.git(["checkout", "-q", "-b", "feat/x"]);
  r.commit({ "public/그림.png": "1" });
  r.git(["checkout", "-q", "main"]);
  r.git(["merge", "-q", "--no-ff", "-m", "Merge pull request #2 from a/b", "feat/x"], GITHUB);
  assert.equal(production(r, r.base), BUILD);
});

test("uncertain cases build", () => {
  const r = repo();
  const head = r.commit({ "README.md": "2" });
  assert.equal(production(r, head), BUILD, "same commit redeploy");
  assert.equal(production(r, ""), BUILD, "no previous deployment");
  assert.equal(production(r, "f".repeat(40)), BUILD, "previous commit not in clone");
  assert.equal(production(r, "--all"), BUILD, "malformed sha");
  assert.equal(run(r.dir, {}), BUILD, "no Vercel env");
  assert.equal(run(r.dir, { VERCEL_GIT_COMMIT_SHA: head, VERCEL_GIT_PREVIOUS_SHA: r.base }), BUILD, "no VERCEL_ENV");
  assert.equal(run(r.dir, { VERCEL_ENV: "production", VERCEL_GIT_PREVIOUS_SHA: r.base }), BUILD, "no commit sha");
  assert.equal(run(tempDir(), { VERCEL_ENV: "production" }), BUILD, "not a git repo");
  assert.equal(preview(r, { VERCEL_GIT_PREVIOUS_SHA: "f".repeat(40) }), BUILD, "force-pushed preview");
  r.git(["checkout", "-q", r.base]);
  assert.equal(production(r, head), BUILD, "redeploy of an older commit");
});

test("shallow clone without the base commit builds", () => {
  const r = repo();
  for (let i = 0; i < 12; i += 1) r.commit({ "README.md": `v${i}` });
  const dir = tempDir();
  execFileSync("git", ["clone", "-q", "--depth=10", `file://${r.dir}`, dir]);
  assert.equal(production({ dir }, r.base), BUILD);
  assert.equal(preview({ dir }), BUILD);
});

test("preview builds for visible changes only", () => {
  const r = repo();
  r.git(["checkout", "-q", "-b", "fix/x"]);
  r.commit({ [API]: "2", "README.md": "2" });
  assert.equal(preview(r), SKIP);
  const shown = r.commit({ [LESSON]: "2" });
  assert.equal(preview(r), BUILD);
  r.commit({ "README.md": "3" });
  assert.equal(preview(r), BUILD, "no earlier preview: the lesson still counts");
  assert.equal(preview(r, { VERCEL_GIT_PREVIOUS_SHA: shown }), SKIP, "the earlier preview already shows the lesson");
  r.commit({ [LESSON]: "1" }, "Revert");
  assert.equal(preview(r, { VERCEL_GIT_PREVIOUS_SHA: shown }), BUILD, "revert after a preview");
});

test("[preview] forces a preview, from the env or from any commit in the push", () => {
  const r = repo();
  r.git(["checkout", "-q", "-b", "fix/x"]);
  r.commit({ [API]: "2" });
  assert.equal(preview(r, { VERCEL_GIT_COMMIT_MESSAGE: "fix [preview]" }), BUILD);
  assert.equal(preview(r), SKIP);
  r.commit({ [API]: "3" }, "fix: api [preview]");
  r.commit({ "README.md": "2" });
  assert.equal(preview(r), BUILD);
});

test("preview builds when HEAD itself is a merged PR commit", () => {
  const r = repo();
  assert.equal(preview(r), BUILD);
});

// ---- 규칙이 실제 저장소와 어긋나지 않았는지
const tracked = execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8" }).split("\0").filter(Boolean);
const read = (file) => readFileSync(path.join(ROOT, file), "utf8");

test("vercel.json runs this script", () => {
  assert.equal(JSON.parse(read("vercel.json")).ignoreCommand, "node scripts/vercel-ignore-build.mjs");
});

test("npm install and next build do not use scripts/", () => {
  const { scripts } = JSON.parse(read("package.json"));
  assert.equal(scripts.build, "next build");
  for (const hook of ["prebuild", "postbuild", "preinstall", "install", "postinstall", "prepare", "vercel-build"])
    assert.equal(scripts[hook], undefined, `${hook} 를 넣으면 UNUSED 목록을 다시 볼 것`);
});

test("everything under src and public is a site file, and site code never names an unused path", () => {
  const site = tracked.filter((file) => /^(src|public)\//.test(file));
  assert.ok(site.length > 400);
  for (const file of site) assert.ok(isSiteFile(file), file);
  const outside = /(?:from\s*|import\s*\(?\s*|require\(\s*|process\.cwd\(\),\s*)["'](?:@\/\.\.\/|(?:\.\.?\/)*)(?:scripts\/|\.omc|\.serena|\.github|\.claude|README|AGENTS|CLAUDE|eslint\.config)/;
  for (const file of [...site, "next.config.ts", "postcss.config.mjs"].filter((name) => /\.[cm]?[jt]sx?$/.test(name)))
    assert.doesNotMatch(read(file), outside, file);
});

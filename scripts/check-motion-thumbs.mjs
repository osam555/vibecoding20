// 썸네일 장면 검사: 모든 스킬/저장소가 고유한 장면을 가지며 기본(fallback) 장면으로 떨어지지 않는지 확인한다.
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const skillThumb = read("src/components/MotionSkillThumb.tsx");
const repoThumb = read("src/components/MotionRepoThumb.tsx");
const motion = read("src/content/motion.ts");
const repos = read("src/content/motionRepos.ts");

const errors = [];

// 같은 그림을 공유하는 case 묶음(case "a": case "b": return ...)을 찾는다.
const caseGroups = (src) => {
  const groups = [];
  let cur = [];
  for (const line of src.split("\n")) {
    const m = line.match(/^\s*case "(\w+)":\s*$/);
    if (m) { cur.push(m[1]); continue; }
    if (cur.length) { groups.push(cur); cur = []; }
  }
  return groups;
};
const groupOf = (groups) => Object.fromEntries(groups.flatMap((g, i) => g.map((k) => [k, i])));

// 스킬: name -> scene (lower-thirds-skills 의 lower-thirds 는 "alpha" 로 따로 그린다)
const sceneMap = Object.fromEntries(
  [...skillThumb.matchAll(/^\s*"?([\w-]+)"?:\s*"(\w+)",$/gm)].map((m) => [m[1], m[2]]),
);
const renderedScenes = new Set([...skillThumb.matchAll(/case "(\w+)":/g)].map((m) => m[1]));
const skillNames = [...motion.matchAll(/name: "([\w-]+)", desc:/g)].map((m) => m[1]);
const skillGroup = groupOf(caseGroups(skillThumb));
const seen = new Map();
for (const name of new Set(skillNames)) {
  const scene = sceneMap[name];
  if (!scene) { errors.push(`스킬 장면 미지정: ${name}`); continue; }
  if (!renderedScenes.has(scene)) errors.push(`장면 렌더 없음: ${name} -> ${scene}`);
  const key = `g${skillGroup[scene] ?? scene}`;
  if (seen.has(key)) errors.push(`스킬 장면 중복: ${name} = ${seen.get(key)} (${scene})`);
  seen.set(key, name);
}
if (new Set(skillNames).size !== skillNames.length - 1) {
  // lower-thirds 만 두 팩에 중복 허용
  errors.push(`스킬 이름 중복 개수 이상: ${skillNames.length - new Set(skillNames).size}`);
}

// 저장소: motif 가 고유하고 렌더 케이스가 있어야 함
const motifs = [...repos.matchAll(/repo: "([^"]+)".*?motif: "(\w+)"/g)].map((m) => ({ repo: m[1], motif: m[2] }));
const repoCases = new Set([...repoThumb.matchAll(/case "(\w+)":/g)].map((m) => m[1]));
const repoGroup = groupOf(caseGroups(repoThumb));
const seenMotif = new Map();
for (const { repo, motif } of motifs) {
  if (!repoCases.has(motif)) errors.push(`저장소 모티프 렌더 없음: ${repo} -> ${motif}`);
  const key = `g${repoGroup[motif] ?? motif}`;
  if (seenMotif.has(key)) errors.push(`저장소 모티프 중복: ${repo} = ${seenMotif.get(key)} (${motif})`);
  seenMotif.set(key, repo);
}

console.log(`스킬 ${new Set(skillNames).size}종, 저장소 ${motifs.length}종 검사`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("OK: 모든 썸네일 장면이 고유합니다.");

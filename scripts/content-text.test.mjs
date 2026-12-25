/**
 * 글자 깨짐과 마크다운 기호 노출 시험. `npm run build` 뒤에 돌린다: npm run test:content
 * 빌드된 HTML 에서 코드 예시를 뺀 본문을 읽는다.
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const APP = root(".next/server/app");
const BROKEN_CHAR = "\uFFFD";

const files = (dir, pattern) =>
  readdirSync(dir, { recursive: true })
    .filter((f) => pattern.test(f))
    .map((f) => ({ name: f, text: readFileSync(`${dir}/${f}`, "utf8") }));

const around = (text, index) => text.slice(Math.max(0, index - 30), index + 40).replace(/\s+/g, " ");
const visibleText = (html) =>
  html.replace(/<(script|style|pre|code)\b[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, "");

const pages = files(APP, /\.html$/);

test("원고와 데이터에 깨진 글자가 없다", () => {
  for (const { name, text } of files(root("src"), /\.(md|tsx?|css)$/)) {
    const index = text.indexOf(BROKEN_CHAR);
    assert.equal(index, -1, `src/${name}: ${around(text, index)}`);
  }
});

test("화면에 ** 기호가 그대로 보이지 않는다", () => {
  assert.ok(pages.length > 0, "빌드된 페이지가 없음. npm run build 를 먼저 실행");
  for (const { name, text } of pages) {
    const body = visibleText(text);
    const index = body.indexOf("**");
    assert.equal(index, -1, `${name}: ${around(body, index)}`);
  }
});

test("조사 앞의 굵은 글씨가 나오고, 물결표 범위에 취소선이 생기지 않는다", () => {
  const page = (name) => pages.find((p) => p.name === name)?.text ?? "";
  assert.match(page("basics/git-basics.html"), /<strong>어느 시점 전체 모습\(스냅샷\)<\/strong>을/);
  assert.match(page("lectures/aside/lesson-10.html"), /<strong>2단계 — 아래 프롬프트로 나머지\(5~8단계\)를 이어 붙여 완성<\/strong>합니다/);
});

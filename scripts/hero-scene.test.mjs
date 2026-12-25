/**
 * 홈 첫 화면 장면이 다른 페이지에 다녀와도 남는지 확인한다. `npm run build` 뒤에 돌린다.
 *
 * 예전 지구는 외부 스크립트가 처음 한 번만 그려서, 로고로 홈에 돌아오면 빈칸이 됐다.
 * 페이지 이동 때 브라우저가 받는 자료(index.rsc)에 장면이 통째로 들어 있고
 * 따로 실행해야 하는 그림 스크립트나 캔버스가 없으면 같은 고장이 날 수 없다.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (name) => readFileSync(new URL(`../.next/server/app/${name}`, import.meta.url), "utf8");
const PIECES = ["우리 빵집 홈페이지 만들어줘", "예시 · 동네빵집 홈페이지", "예시 앱", "예시 쇼츠"];

for (const [name, when] of [
  ["index.html", "처음 열 때"],
  ["index.rsc", "다른 페이지에서 돌아올 때"],
]) {
  test(`${when} 받는 자료(${name})에 홈 장면이 모두 들어 있다`, () => {
    const body = read(name);
    assert.ok(body.includes("data-hero-scene"), "장면 틀이 없음");
    for (const piece of PIECES) assert.ok(body.includes(piece), `빠진 조각: ${piece}`);
  });
}

test("홈 장면은 따로 실행하는 스크립트나 캔버스에 기대지 않는다", () => {
  const html = read("index.html");
  assert.ok(!html.includes("<canvas"), "캔버스가 있음");
  assert.ok(!/["']\/js\//.test(html), "public/js 스크립트를 부름");
});

// Remotion 컴포지션의 대표 프레임을 still 로 렌더해 public/skill-thumbs/<팩>/<스킬>.webp 로 저장한다.
// 사용: cd scripts/skill-thumbs/remotion && npm i && node render.mjs [스킬 ...]
// 브라우저: 설치된 Google Chrome 을 쓴다(REMOTION_BROWSER 로 변경, 없으면 Remotion 이 Chrome Headless Shell 을 내려받는다).
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const HERE = fileURLToPath(new URL(".", import.meta.url));
const ROOT = join(HERE, "../../../");
const sharp = createRequire(join(ROOT, "package.json"))("sharp");
const OUT_W = 1200, OUT_H = 450;
const CHROME = process.env.REMOTION_BROWSER ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const browserExecutable = existsSync(CHROME) ? CHROME : undefined;

// scenes/index.ts 의 SCENES 를 읽기 위해 번들 대신 정규식으로 id/pack/frame 만 뽑는다.
import { readFile } from "node:fs/promises";
const src = await readFile(join(HERE, "src/scenes/index.ts"), "utf8");
const scenes = [...src.matchAll(/id: "([^"]+)", pack: "([^"]+)", frame: (\d+)/g)].map((m) => ({ id: m[1], pack: m[2], frame: Number(m[3]) }));

const only = new Set(process.argv.slice(2));
const todo = scenes.filter((s) => only.size === 0 || only.has(s.id));

const t0 = Date.now();
const serveUrl = await bundle({ entryPoint: join(HERE, "src/index.ts") });
console.log(`bundle: ${((Date.now() - t0) / 1000).toFixed(1)}s (browser: ${browserExecutable ?? "remotion default"})`);
const tmp = await mkdtemp(join(tmpdir(), "skill-thumb-"));
let failed = 0;
const ATTEMPTS = 3; // Chrome 를 연달아 띄우면 가끔 "Failed to launch the browser process" 가 나서 재시도한다.
async function renderPng(s, png) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      const composition = await selectComposition({ serveUrl, id: s.id, browserExecutable });
      await renderStill({ composition, serveUrl, frame: s.frame, output: png, browserExecutable, imageFormat: "png" });
      return;
    } catch (e) {
      if (attempt >= ATTEMPTS) throw e;
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
}
for (const s of todo) {
  const started = Date.now();
  try {
    const png = join(tmp, `${s.id}.png`);
    await renderPng(s, png);
    const dir = join(ROOT, "public/skill-thumbs", s.pack);
    await mkdir(dir, { recursive: true });
    const out = join(dir, `${s.id}.webp`);
    await sharp(png).resize(OUT_W, OUT_H, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
    console.log(`${s.id}: ${((Date.now() - started) / 1000).toFixed(1)}s -> ${out.replace(ROOT, "")}`);
  } catch (e) {
    failed += 1;
    console.error(`[${s.id}] FAILED:`, String(e.message ?? e).split("\n")[0]);
  }
}
if (failed) process.exitCode = 1;

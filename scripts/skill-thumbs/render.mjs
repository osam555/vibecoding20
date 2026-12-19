// 스킬 썸네일 렌더러: 스킬 소스(HTML)를 실제로 실행해 한 프레임을 8:3 WebP로 저장한다.
// 준비: npm i --no-save playwright gsap three lottie-web   (저장소에 의존성으로 추가하지 않는다)
// 브라우저: 설치된 Google Chrome 사용(THUMB_CHROME_CHANNEL 로 변경 가능). 별도 다운로드 없음.
// 사용: node scripts/skill-thumbs/render.mjs [skill ...]   (인자 없으면 전부)
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const OUT_W = 1200, OUT_H = 450; // 8:3
const MIME = { ".html": "text/html", ".woff2": "font/woff2", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json" };

// pack/skill 은 public/skill-thumbs/<pack>/<skill>.webp 로 저장된다.
// 기본 작업: 페이지가 window.ready 를 true 로 만들 때까지 기다린 뒤 window.seek(t) 로 시점을 고정하고 전체 화면을 찍는다.
const simple = (pack, skill, t = 1) => ({
  pack, skill, src: `${skill}.html`, viewport: [1600, 600],
  frame: async (page) => {
    await page.waitForFunction(() => window.ready === true);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate((time) => window.seek?.(time), t);
    await page.waitForTimeout(150);
  },
});

const JOBS = [
  simple("web-animation-skills", "gsap-web", 1.1),
  simple("webgl-animation-skills", "threejs-animation", 2.4),
  {
    // 템플릿은 1920x1080 투명 캔버스: 어두운 바탕 위에서 홀드 구간 프레임을 뽑고 좌하단 8:3 영역만 쓴다.
    pack: "lower-thirds-skills", skill: "lower-thirds", src: "lower-thirds.html?render&card=0", viewport: [1920, 1080],
    frame: async (page) => {
      await page.evaluate(() => window.ready);
      await page.evaluate(() => { document.getElementById("bar")?.remove(); document.body.className = "dark"; window.draw(Math.round(2.6 * window.FPS)); });
    },
    selector: "canvas",
    crop: (w, h) => { const cw = Math.round(w * 0.5), ch = Math.round((cw * 3) / 8); return { left: 0, top: h - ch - Math.round(h * 0.02), width: cw, height: ch }; }, // 좌하단 8:3 확대
  },
  simple("web-animation-skills", "60fps-animation", 1.2),
  simple("web-animation-skills", "page-transition-animation", 1.0),
  simple("web-animation-skills", "accessible-animation", 0.9),
  simple("web-animation-skills", "micro-interaction", 1.3),
  simple("web-animation-skills", "glassmorphism", 0),
  simple("web-animation-skills", "svg-animation", 1.0),
  simple("web-animation-skills", "lottie-animation", 1),
  simple("web-animation-skills", "ascii-animation", 0),
  simple("webgl-animation-skills", "shader-glsl", 3),
  simple("webgl-animation-skills", "particle-system", 0),
  simple("javascript-animation-skills", "javascript-animation", 0),
  simple("javascript-animation-skills", "soundtrack", 0),
  simple("motion-design-skills", "motion-background", 4),
  simple("motion-design-skills", "logo-animation", 1.9),
  simple("motion-design-skills", "color-motion", 0),
  simple("motion-design-skills", "shot-composition", 0),
  simple("motion-design-skills", "animation-principles", 0),
];

const server = createServer(async (req, res) => {
  try {
    const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
    const file = path.startsWith("/node_modules/") ? join(ROOT, path) : join(ROOT, "scripts/skill-thumbs/src", path);
    if (!file.startsWith(ROOT)) throw new Error("outside root");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch { res.writeHead(404).end(); }
}).listen(0);
const port = server.address().port;

const only = new Set(process.argv.slice(2));
const jobs = JOBS.filter((j) => only.size === 0 || only.has(j.skill));
const browser = await chromium.launch({ channel: process.env.THUMB_CHROME_CHANNEL ?? "chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
let failed = 0;
for (const job of jobs) {
  try {
  const started = Date.now();
  const page = await browser.newPage({ viewport: { width: job.viewport[0], height: job.viewport[1] } });
  page.on("pageerror", (e) => console.error(`[${job.skill}] page error:`, e.message));
  await page.goto(`http://localhost:${port}/${job.src}`, { waitUntil: "networkidle" });
  await job.frame(page);
  let png = await (job.selector ? page.locator(job.selector) : page).screenshot();
  if (job.crop) {
    const { width, height } = await sharp(png).metadata();
    png = await sharp(png).extract(job.crop(width, height)).toBuffer();
  }
  const dir = join(ROOT, "public/skill-thumbs", job.pack);
  await mkdir(dir, { recursive: true });
  const out = join(dir, `${job.skill}.webp`);
  await sharp(png).resize(OUT_W, OUT_H, { fit: "cover" }).webp({ quality: 82 }).toFile(out);
  console.log(`${job.skill}: ${((Date.now() - started) / 1000).toFixed(1)}s -> ${out.replace(ROOT, "")}`);
  await page.close();
  } catch (e) { failed += 1; console.error(`[${job.skill}] FAILED:`, e.message.split("\n")[0]); }
}
await browser.close();
server.close();
if (failed) process.exitCode = 1;

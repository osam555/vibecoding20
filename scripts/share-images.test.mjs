/**
 * 카톡 공유 그림 시험. `npm run build` 뒤에 돌린다: npm run test:share
 * 빌드된 HTML 의 og 태그를 읽고, 그림 파일을 실제로 열어 크기까지 맞춰 본다(외부 그림은 내려받는다).
 */
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const SITE = "https://vibecoding20.vercel.app";
const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const APP = root(".next/server/app");

const decode = (s) => s?.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
function readPage(file) {
  const html = readFileSync(`${APP}/${file}`, "utf8");
  const tags = html.match(/<meta [^>]+>/g) ?? [];
  const meta = (key) => decode(tags.find((t) => t.includes(`="${key}"`))?.match(/content="([^"]*)"/)?.[1]);
  return {
    path: `/${file.replace(/\.html$/, "").replace(/^index$/, "")}`,
    title: meta("og:title"),
    image: meta("og:image"),
    width: Number(meta("og:image:width")),
    height: Number(meta("og:image:height")),
    alt: meta("og:image:alt"),
    card: meta("twitter:card"),
    twitterImage: meta("twitter:image"),
  };
}

const pages = readdirSync(APP, { recursive: true })
  .filter((f) => f.endsWith(".html") && !/(^|\/)_/.test(f))
  .map(readPage);
const byPath = new Map(pages.map((p) => [p.path, p]));
const courses = pages.filter((p) => /^\/lectures\/[^/]+$/.test(p.path));
const lessons = pages.filter((p) => /^\/lectures\/[^/]+\/[^/]+$/.test(p.path));

const CONTENT = root("src/content/courses");
// 강의 파일만 센다. summary.md 와 `*-대본.md`(전체 대본 보기 전용 문서)는 강의 페이지가 아니다.
const lessonFiles = readdirSync(CONTENT, { recursive: true }).filter((f) => f.endsWith(".md") && !f.endsWith("summary.md") && !f.endsWith("-대본.md"));
const frontmatter = (md, key) => md.match(new RegExp(`^${key}: *(.+)$`, "m"))?.[1].replace(/^(["'])(.*)\1$/, "$2").replace(/''/g, "'");

test("빌드에 모든 강좌와 강의가 들어 있다", () => {
  const slugs = [...readFileSync(root("src/lib/courses.ts"), "utf8").matchAll(/^ {4}slug: "([^"]+)"/gm)].map((m) => m[1]);
  assert.deepEqual(courses.map((c) => c.path).sort(), slugs.map((s) => `/lectures/${s}`).sort());
  assert.equal(lessons.length, lessonFiles.length);
});

test("모든 페이지에 큰 공유 카드 정보가 다 있다", () => {
  for (const p of pages) {
    assert.match(p.image ?? "", /^https:\/\//, `${p.path}: og:image 가 https 절대 주소가 아님`);
    assert.ok(p.title && p.alt, `${p.path}: og:title 또는 그림 설명이 없음`);
    assert.equal(p.card, "summary_large_image", p.path);
    assert.equal(p.twitterImage, p.image, p.path);
    assert.ok(!p.image.includes("hero-globe"), `${p.path}: 예전 지구 그림`);
  }
});

test("같은 그림을 쓰는 강좌가 없다", () => {
  const seen = new Map();
  for (const { path, image } of courses) {
    assert.ok(!seen.has(image), `${path} 와 ${seen.get(image)} 의 그림이 같음: ${image}`);
    seen.set(image, path);
  }
});

test("강의 그림은 본문 그림, 임베드 영상, 강좌 그림 순서로 고른다", () => {
  for (const file of lessonFiles) {
    const path = `/lectures/${file.replace(/\.md$/, "")}`;
    const md = readFileSync(`${CONTENT}/${file}`, "utf8");
    const page = byPath.get(path);
    const courseImage = byPath.get(path.replace(/\/[^/]+$/, "")).image;
    const hasOwn = /!\[[^\]]*\]\(\/[^)]+\.(jpe?g|png|webp)/.test(md) || /<img[^>]+src="\/[^"]+\.(jpe?g|png|webp)"/.test(md);
    const video = md.match(/<iframe[^>]+youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/)?.[1];
    if (hasOwn) {
      assert.ok(page.image.startsWith(SITE) && page.image !== courseImage, `${path}: 본문 그림이 있는데 쓰지 않음. src/lib/share.ts 의 LESSON_IMAGES 에 추가`);
    } else if (video) {
      assert.ok(page.image.includes(`/vi/${video}/`), `${path}: 임베드 영상의 썸네일이 아님`);
    } else {
      assert.equal(page.image, courseImage, `${path}: 강좌 그림이 아님`);
    }
    assert.ok(page.title.includes(frontmatter(md, "title")), `${path}: og:title 에 강의 제목이 없음 (${page.title})`);
  }
});

test("공유 그림이 실제로 열리고, 적어 둔 크기와 형식이 맞다", async () => {
  const unique = new Map(pages.map((p) => [p.image, p]));
  await Promise.all(
    [...unique].map(async ([url, p]) => {
      let file;
      if (url.startsWith(SITE)) {
        const local = root(`public${new URL(url).pathname}`);
        assert.ok(existsSync(local), `${p.path}: 파일이 없음 ${url}`);
        file = readFileSync(local);
      } else {
        const res = await fetch(url);
        assert.equal(res.status, 200, `${p.path}: ${url}`);
        file = Buffer.from(await res.arrayBuffer());
      }
      const { format, width, height } = await sharp(file).metadata();
      assert.ok(["jpeg", "png"].includes(format), `${p.path}: 카톡이 못 여는 형식 ${format}`);
      assert.deepEqual([p.width, p.height], [width, height], `${p.path}: 적어 둔 크기가 실제와 다름 ${url}`);
      assert.ok(width >= 400 && height >= 400, `${p.path}: 그림이 너무 작음`);
      assert.ok(file.length < 5 * 1024 * 1024, `${p.path}: 카카오 제한 5MB 초과`);
    }),
  );
});

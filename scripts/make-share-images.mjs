/**
 * 카톡 공유 그림 만들기: node scripts/make-share-images.mjs
 *
 * 자기 그림도 유튜브 영상도 없는 강좌와 홈·목록 페이지의 그림(1200x630)을 public/share 에 만든다.
 * 손으로 돌려 결과를 커밋한다. Vercel 빌드와 방문자 요청에서는 돌지 않는다.
 * 글자는 Pretendard 로 그리므로 이 글꼴이 깔린 컴퓨터에서 돌린다.
 *
 * 제목은 가운데 정사각형(가로 285~915) 안에만 둔다. 카톡이 양옆을 잘라도 제목은 남는다.
 */
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = fileURLToPath(new URL("../public/", import.meta.url));
const W = 1200;
const H = 630;
const SAFE = 590;
const COLORS = { mint: "#5fc98b", amber: "#f2b84b", pink: "#f08aa8", sky: "#6db8f2", violet: "#a99af5" };

/** [파일 이름, 위 꼬리표, 제목 줄들, 아래 설명, 왼쪽 그림, 오른쪽 그림, 색] */
const CARDS = [
  ["home", "무료 · 입문자용", ["코딩을 몰라도", "내 홈페이지"], "대충영어 코딩스쿨", "shop", "phone", "mint"],
  ["lectures", "하루 한 강", ["강좌"], "피클·카톡·홈페이지·영상", "list", "play", "mint"],
  ["skills", "모션 그래픽", ["스킬"], "AI 코딩 도구 실전 가이드", "code", "spark", "violet"],
  ["prompts", "복사해서 붙여넣기", ["프롬프트", "골라 쓰기"], "[대괄호]만 바꾸면 끝", "chat", "check", "sky"],
  ["github", "오쌤 추천", ["GitHub", "추천 오픈소스"], "주간 Top 10 · Top 100", "list", "star", "amber"],
  ["top100", "12개 분류", ["GitHub", "Top 100"], "한 줄 설명과 사용법", "chart", "star", "sky"],
  ["homepage", "실제 제작", ["홈페이지", "구축사례"], "무엇을, 왜, 어떻게", "shop", "phone", "amber"],
  ["shorts-programs", "클릭하면 바로 실행", ["쇼츠 자동화", "프로그램"], "소재 → 대본 → 영상 → 업로드", "clip", "play", "pink"],
  ["basics", "처음이라면 여기부터", ["바이브 코딩", "기초지식"], "클로드·깃·배포·도메인", "doc", "check", "mint"],
  ["ideas", "20일 안에 완성", ["프로젝트", "아이디어"], "바로 시작할 크기로", "doc", "spark", "amber"],
  ["tips", "1분 안에 해결", ["짧은 팁"], "막혔을 때 읽어요", "chat", "check", "sky"],

  ["course-shorts-automation-plan", "강좌 · 기획서", ["쇼츠 자동화", "4개 프로그램", "기획"], "", "list", "play", "violet"],
  ["course-shorts-hunter", "쇼츠 프로그램 1", ["쇼츠 헌터 v1.1"], "소재 후보 찾기", "chart", "search", "amber"],
  ["course-script-writer", "쇼츠 프로그램 2", ["대본 작성 v1"], "쇼츠 대본·제목·일본어판", "doc", "chatmini", "sky"],
  ["course-reelpack", "쇼츠 프로그램 3", ["릴팩형", "자동 제작 v1"], "쇼츠·캐러셀 자동 제작", "clip", "play", "pink"],
  ["course-auto-upload", "쇼츠 프로그램 4", ["자동 업로드 v1"], "유튜브 게시·예약·기록", "calendar", "up", "mint"],
  ["course-antigravity", "강좌", ["앤티그래비티로", "만들기"], "한 페이지 홈페이지", "code", "phone", "violet"],
  ["course-aside", "강좌", ["Aside", "업무 자동화"], "브라우저가 대신 일해요", "chat", "check", "amber"],
  ["course-book-shorts-promo", "강좌", ["책 발간 후", "쇼츠 홍보 자동화"], "", "book", "play", "pink"],
  ["course-homepage-cli", "강좌", ["홈페이지 만들기", "고급"], "지도·통계·어드민·SEO", "code", "chart", "sky"],
  ["course-sns", "강좌", ["SNS 배포", "자동화"], "글 하나를 다섯 채널에", "calendar", "share", "mint"],
  ["course-video-automation", "강좌", ["영상 자동화"], "롱폼 + 쇼츠 + 썸네일", "clip", "play", "amber"],
];

/** 세로 그림을 통째로 올린 가로판: [파일 이름, 원본, 강, 제목 줄들] */
const FRAMED = [
  ["miniapp-crm-lesson-01", "01-cover", "1강", ["왜 엑셀 대신", "'피클 미니앱'", "인가요?"]],
  ["miniapp-crm-lesson-02", "02-kpi-223", "2강", ["1단계", "피클에게", "한 마디로", "주문하기"]],
  ["miniapp-crm-lesson-03", "03-board-ui", "3강", ["2단계", "내 폰에서", "미니앱", "찾는 법"]],
  ["miniapp-crm-lesson-04", "03-board-closeup", "4강", ["3단계", "입장·답장·제외", "버튼 3개"]],
  ["miniapp-crm-lesson-05", "04-sheet-flow", "5강", ["4단계", "체크한 내용을", "구글 시트로"]],
  ["miniapp-crm-lesson-06", "05-usage", "6강", ["5단계", "우리 가게에", "응용하는 법"]],
];

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** 글자 폭 어림값(em). 한글은 넓고 영문·숫자는 좁다. */
const em = (s) => [...s].reduce((n, c) => n + (/[가-힣]/.test(c) ? 0.88 : /[A-Z]/.test(c) ? 0.68 : /[a-z0-9]/.test(c) ? 0.58 : /[·.,'\s]/.test(c) ? 0.28 : 0.6), 0);
const fit = (lines, width, max) => Math.min(max, Math.floor(width / Math.max(...lines.map(em))));
const text = (x, y, size, fill, s, extra = "") =>
  `<text x="${x}" y="${y}" font-family="Pretendard" font-weight="700" font-size="${size}" fill="${fill}" ${extra}>${esc(s)}</text>`;
const box = (x, y, w, h, r, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const play = (x, y, s, fill) => `<path d="M${x - s * 0.4} ${y - s * 0.55}v${s * 1.1}l${s} ${-s * 0.55}z" fill="${fill}"/>`;

const LINE = "#3b574c";
const PAPER = "#1b2c27";
const bars = (x, y, w, h, c, values) =>
  values.map((v, i) => box(x + (i * w) / values.length, y + h * (1 - v), (w / values.length) * 0.68, h * v, 5, c, `opacity="${0.5 + v / 2}"`)).join("");
const lines = (x, y, widths, gap = 32) => widths.map((w, i) => box(x, y + i * gap, w, 13, 7, LINE)).join("");

/** 왼쪽 창 안(300x250)에 들어가는 그림 */
const LEFT = {
  shop: (c) => box(0, 0, 300, 118, 12, c, 'opacity=".9"') + box(22, 30, 120, 16, 8, "#fff") + box(22, 58, 78, 26, 13, "#fff", 'opacity=".85"') + [0, 104, 208].map((x) => box(x, 134, 92, 104, 11, PAPER) + box(x + 10, 144, 72, 52, 8, c, 'opacity=".55"') + box(x + 18, 210, 56, 11, 6, LINE)).join(""),
  list: (c) => [0, 1, 2, 3].map((i) => box(0, i * 62, 44, 44, 11, c, `opacity="${1 - i * 0.18}"`) + box(60, i * 62 + 6, 210 - i * 22, 13, 7, "#7fa392") + box(60, i * 62 + 28, 150, 11, 6, LINE)).join(""),
  code: (c) => [[0, 110], [28, 190], [28, 140], [56, 170], [28, 96], [0, 60]].map(([x, w], i) => box(x, i * 40, w, 15, 8, i % 2 ? LINE : c)).join("") + box(76, 200, 14, 24, 3, "#fff"),
  chat: (c) => box(0, 0, 210, 60, 18, "#ecfdf3") + box(20, 23, 150, 13, 7, "#2f8f5b") + box(76, 80, 224, 74, 18, c, 'opacity=".9"') + box(96, 100, 170, 12, 6, "#fff") + box(96, 124, 110, 12, 6, "#fff") + box(0, 174, 180, 60, 18, "#ecfdf3") + box(20, 197, 110, 13, 7, "#2f8f5b"),
  chart: (c) => bars(0, 0, 300, 180, c, [0.35, 0.55, 0.45, 0.75, 0.62, 1]) + box(0, 190, 290, 5, 3, LINE) + lines(0, 214, [180], 0),
  doc: (c) => box(0, 0, 170, 24, 8, c) + lines(0, 50, [290, 260, 280, 200, 250, 140]),
  clip: (c) => box(0, 0, 300, 160, 14, c, 'opacity=".85"') + `<circle cx="150" cy="80" r="36" fill="#fff"/>` + play(150, 80, 30, "#14392c") + [0, 1, 2, 3].map((i) => box(i * 76, 178, 68, 52, 8, i === 1 ? "#fff" : PAPER, i === 1 ? 'opacity=".9"' : "")).join(""),
  calendar: (c) => box(0, 0, 300, 40, 10, c) + [0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3, 4].map((k) => box(k * 61, 54 + r * 48, 54, 40, 8, [1, 8, 10, 17].includes(r * 5 + k) ? c : PAPER))).join(""),
  book: (c) => `<path d="M150 34C110 6 50 4 4 14v196c46-10 106-8 146 20z" fill="#f8f3e9"/><path d="M150 34c40-28 100-30 146-20v196c-46-10-106-8-146 20z" fill="#e9dfcc"/>` + [0, 1, 2, 3].map((i) => box(28, 56 + i * 34, 94, 10, 5, "#b9a888") + (i ? box(178, 56 + i * 34, 94, 10, 5, "#b9a888") : box(178, 50, 94, 22, 6, c))).join(""),
};

/** 오른쪽 세로 화면 안(150x270)에 들어가는 그림 */
const RIGHT = {
  phone: (c) => box(16, 20, 70, 16, 8, "#fff", 'opacity=".8"') + bars(16, 56, 122, 110, c, [0.4, 0.65, 0.5, 0.8, 1]) + box(16, 196, 118, 44, 12, c),
  play: (c) => box(0, 0, 150, 270, 20, c, 'opacity=".9"') + `<circle cx="75" cy="120" r="38" fill="#fff"/>` + play(75, 120, 32, "#14392c") + box(22, 212, 106, 14, 7, "#fff") + box(36, 236, 78, 12, 6, "#fff", 'opacity=".7"'),
  check: (c) => [0, 1, 2].map((i) => `<circle cx="38" cy="${56 + i * 78}" r="21" fill="${c}"/><path d="M28 ${56 + i * 78}l8 8 14-16" fill="none" stroke="#0b1a14" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + box(70, 50 + i * 78, 62, 13, 7, LINE)).join(""),
  star: (c) => `<path d="M75 52l21 43 47 7-34 33 8 47-42-22-42 22 8-47-34-33 47-7z" fill="${c}"/>` + box(30, 214, 90, 14, 7, LINE),
  spark: (c) => `<path d="M75 46c6 48 16 58 62 64-46 6-56 16-62 64-6-48-16-58-62-64 46-6 56-16 62-64z" fill="${c}"/>` + box(30, 214, 90, 14, 7, LINE),
  search: (c) => `<circle cx="66" cy="108" r="38" fill="none" stroke="${c}" stroke-width="14"/><path d="M95 138l30 32" stroke="${c}" stroke-width="16" stroke-linecap="round"/>` + box(30, 214, 90, 14, 7, LINE),
  up: (c) => `<path d="M75 48l50 56H94v72H56v-72H25z" fill="${c}"/>` + box(25, 200, 100, 18, 9, c, 'opacity=".5"'),
  chart: (c) => bars(16, 40, 124, 150, c, [0.4, 0.7, 0.55, 1]) + box(16, 212, 110, 14, 7, LINE),
  chatmini: (c) => box(14, 34, 96, 50, 14, "#ecfdf3") + box(36, 100, 100, 62, 14, c) + box(14, 178, 84, 50, 14, "#ecfdf3"),
  share: (c) => `<path d="M42 134l66-52M42 134l66 52" stroke="${LINE}" stroke-width="10"/><circle cx="40" cy="134" r="25" fill="${c}"/><circle cx="110" cy="80" r="21" fill="#fff"/><circle cx="110" cy="188" r="21" fill="${c}" opacity=".7"/>`,
};

const backdrop = (c) => `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#12332a"/><stop offset=".6" stop-color="#0d1c20"/><stop offset="1" stop-color="#0b1121"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="${c}" stop-opacity=".34"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#fff" stroke-opacity=".05"/></pattern>
    <filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="22" stdDeviation="20" flood-color="#000" flood-opacity=".6"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#grid)"/>
  <ellipse cx="600" cy="330" rx="620" ry="340" fill="url(#glow)"/>`;

const windowArt = (inner, c) => `<g transform="matrix(.82 -.15 0 1 -50 190)" filter="url(#sh)">
  ${box(0, 0, 350, 330, 20, "#14211e", 'stroke="#2b423a" stroke-width="2"')}
  <path d="M0 40V20A20 20 0 0 1 20 0H330A20 20 0 0 1 350 20V40Z" fill="#20352e"/>
  <circle cx="24" cy="20" r="6" fill="${c}"/><circle cx="44" cy="20" r="6" fill="${c}" opacity=".55"/><circle cx="64" cy="20" r="6" fill="${c}" opacity=".3"/>
  <g transform="translate(25 62)">${inner}</g></g>`;
const phoneArt = (inner) => `<g transform="matrix(.9 .15 0 1 968 120)" filter="url(#sh)">
  ${box(0, 0, 190, 330, 34, "#0c1413", 'stroke="#54685f" stroke-width="2"')}${box(12, 12, 166, 306, 24, "#14302a")}
  <g transform="translate(20 30)">${inner}</g></g>`;

function cardSvg([, tag, title, sub, left, right, colorName]) {
  const c = COLORS[colorName];
  const size = fit(title, SAFE, title.length > 2 ? 108 : 124);
  const step = size * 1.16;
  const tagWidth = em(tag) * 32 + 56;
  const total = 60 + 34 + title.length * step + (sub ? 62 : 0);
  const top = (H - 44 - total) / 2;
  const first = top + 60 + 34 + size * 0.86;
  const outline = 'text-anchor="middle" stroke="#0c1c1b" stroke-width="16" stroke-linejoin="round" paint-order="stroke"';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${backdrop(c)}
    ${windowArt(LEFT[left](c), c)}${phoneArt(RIGHT[right](c))}
    ${box(600 - tagWidth / 2, top, tagWidth, 58, 29, c)}${text(600, top + 40, 32, "#0b1a14", tag, 'text-anchor="middle"')}
    ${title.map((s, i) => text(600, first + i * step, size, i === title.length - 1 && title.length > 1 ? c : "#fff", s, outline)).join("")}
    ${sub ? text(600, first + (title.length - 1) * step + 72, Math.min(38, fit([sub], SAFE, 38)), "#d5e6dc", sub, outline.replace("16", "10")) : ""}
    ${text(600, H - 30, 26, "#9dbcab", tag === "무료 · 입문자용" ? "vibecoding20.vercel.app" : "대충영어 코딩스쿨", 'text-anchor="middle"')}</svg>`;
}

const save = (img, name) => img.jpeg({ quality: 88, chromaSubsampling: "4:4:4", mozjpeg: true }).toFile(`${ROOT}share/${name}.jpg`);

mkdirSync(`${ROOT}share`, { recursive: true });
for (const card of CARDS) await save(sharp(Buffer.from(cardSvg(card))), card[0]);

for (const [name, source, number, title] of FRAMED) {
  const c = COLORS.amber;
  const original = await sharp(`${ROOT}images/lectures/miniapp-crm/${source}.webp`).resize({ height: 606, width: 520, fit: "inside" }).toBuffer({ resolveWithObject: true });
  const x = 590 - original.info.width;
  const size = fit(title, 370, 76);
  const step = size * 1.24;
  const first = (H - title.length * step) / 2 + size + 28;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${backdrop(COLORS.mint)}
    ${box(630, first - size - 84, em(number) * 34 + 48, 56, 28, c)}${text(654, first - size - 45, 34, "#0b1a14", number)}
    ${title.map((s, i) => text(630, first + i * step, size, i === 0 && /단계/.test(s) ? c : "#fff", s)).join("")}</svg>`;
  await save(sharp(Buffer.from(svg)).composite([{ input: original.data, left: x, top: Math.round((H - original.info.height) / 2) }]), name);
}

// 카톡은 SVG 를 그리지 못한다. 사례 페이지의 그림을 그대로 JPG 로 바꾼다.
await save(sharp(`${ROOT}cases/k-feat/og.svg`, { density: 144 }).resize(W, H), "case-k-feat");
console.log(`${CARDS.length + FRAMED.length + 1}장을 public/share 에 만들었습니다.`);

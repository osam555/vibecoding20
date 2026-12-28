/**
 * 카톡 공유 그림 만들기: node scripts/make-share-images.mjs
 *
 * 자기 그림도 유튜브 영상도 없는 강좌와 홈·목록 페이지의 그림(1200x630)을 public/share 에 만든다.
 * 손으로 돌려 결과를 커밋한다. Vercel 빌드와 방문자 요청에서는 돌지 않는다.
 * 글자는 Pretendard 로 그리므로 이 글꼴이 깔린 컴퓨터에서 돌린다.
 *
 * 제목은 가운데 정사각형(가로 285~915) 안에만 둔다. 카톡이 양옆을 잘라도 제목은 남는다.
 */
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = fileURLToPath(new URL("../public/", import.meta.url));
const W = 1200;
const H = 630;
const SAFE = 590;
const COLORS = { mint: "#5fc98b", amber: "#f2b84b", pink: "#f08aa8", sky: "#6db8f2", violet: "#a99af5" };

/** [파일 이름, 위 꼬리표, 제목 줄들, 아래 설명, 왼쪽 그림, 오른쪽 그림, 색] */
const CARDS = [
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


/* ── 홈 대표 OG (1200x630): 다크 딥그린 #0b1412 + 민트 포인트 ──
 * 카톡 미리보기 캐시를 피하려고 파일명에 날짜를 붙인다(share/home-20261227.jpg).
 * 제목은 가운데에 두어 양옆이 잘려도 남게 한다.
 */
function homeOgSvg() {
  const bg = `<defs>
    <radialGradient id="hg" cx="50%" cy="12%" r="82%"><stop offset="0" stop-color="#2fbf8f" stop-opacity=".30"/><stop offset=".5" stop-color="#2fbf8f" stop-opacity=".07"/><stop offset="1" stop-color="#2fbf8f" stop-opacity="0"/></radialGradient>
    <pattern id="hgrid" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#fff" stroke-opacity=".045"/></pattern>
    <filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="20" stdDeviation="18" flood-color="#000" flood-opacity=".6"/></filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#000" flood-opacity=".45"/></filter>
  </defs>
  <rect width="1200" height="630" fill="#0b1412"/>
  <rect width="1200" height="630" fill="url(#hgrid)"/>
  <rect width="1200" height="630" fill="url(#hg)"/>`;
  const leftWindow = `<g transform="translate(-62 246) rotate(-5 134 112)" filter="url(#sh)">
    <rect width="268" height="224" rx="18" fill="#12211d" stroke="#2b4a40" stroke-width="3"/>
    <path d="M0 46V18A18 18 0 0 1 18 0H250A18 18 0 0 1 268 18V46Z" fill="#1b322b"/>
    <circle cx="26" cy="23" r="6" fill="#5fc98b"/><circle cx="46" cy="23" r="6" fill="#5fc98b" opacity=".55"/><circle cx="66" cy="23" r="6" fill="#5fc98b" opacity=".3"/>
    <rect x="22" y="66" width="224" height="58" rx="10" fill="#5fc98b" opacity=".9"/>
    <rect x="36" y="82" width="124" height="11" rx="5.5" fill="#0b1412" opacity=".45"/>
    <rect x="36" y="101" width="78" height="14" rx="7" fill="#0b1412" opacity=".7"/>
    <rect x="22" y="140" width="68" height="62" rx="9" fill="#1b332c"/><rect x="100" y="140" width="68" height="62" rx="9" fill="#1b332c"/><rect x="178" y="140" width="68" height="62" rx="9" fill="#1b332c"/>
  </g>`;
  const rightPhone = `<g transform="translate(1036 190) rotate(4 59 115)" filter="url(#sh)">
    <rect width="118" height="232" rx="26" fill="#0c1514" stroke="#4c6a60" stroke-width="3"/>
    <rect x="8" y="8" width="102" height="216" rx="19" fill="#12332a"/>
    <rect x="22" y="30" width="74" height="34" rx="10" fill="#eafff3"/>
    <rect x="32" y="42" width="48" height="8" rx="4" fill="#2f8f5b"/>
    <rect x="36" y="76" width="66" height="38" rx="10" fill="#5fc98b"/>
    <rect x="22" y="128" width="74" height="34" rx="10" fill="#eafff3"/>
    <rect x="32" y="140" width="44" height="8" rx="4" fill="#2f8f5b"/>
    <rect x="36" y="174" width="66" height="30" rx="9" fill="#5fc98b" opacity=".7"/>
  </g>`;
  const T = 'font-family="Pretendard" text-anchor="middle" filter="url(#soft)"';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">${bg}
    ${leftWindow}${rightPhone}
    <text x="600" y="104" ${T} font-size="30" font-weight="700" fill="#d9ebe0">대충영어 • 코딩스쿨</text>
    <rect x="540" y="128" width="120" height="4" rx="2" fill="#5fc98b" opacity=".85"/>
    <text x="600" y="300" ${T} font-size="116" font-weight="900" fill="#ffffff">코딩 0줄,</text>
    <text x="600" y="400" ${T} font-size="62" font-weight="800" fill="#6fe0a6">내 홈피·AI 비서·카톡 자동화</text>
    <text x="600" y="462" ${T} font-size="28" font-weight="500" fill="#9dbcab">무료 강좌 · 말로 시키는 AI에게 맡겨, 홈페이지부터 자동화까지</text>
    <rect x="430" y="530" width="340" height="54" rx="27" fill="#ffffff" fill-opacity=".04" stroke="#2c4d43" stroke-width="2"/>
    <text x="600" y="565" font-family="Pretendard" text-anchor="middle" font-size="27" font-weight="600" fill="#a8cbbd">vibecoding20.vercel.app</text>
  </svg>`;
}

/* ── 홈 첫 화면 "이런 걸 만듭니다" 쇼케이스 (1264x848) ──
 * 예전에 쓰던 영문 자리표시 그림 대신 같은 팔레트의 깔끔한 화면 조각으로 바꾼다.
 * 카드 아래 라벨(랜딩페이지·홈페이지…)이 이름을 알려 주므로 그림 안 글자는 최소로 둔다.
 */
const TW = 1264, TH = 848;
function tileBackdrop() {
  return `<defs>
    <linearGradient id="tb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#10302a"/><stop offset=".55" stop-color="#0b1815"/><stop offset="1" stop-color="#0b1412"/></linearGradient>
    <radialGradient id="tg"><stop offset="0" stop-color="#34d399" stop-opacity=".28"/><stop offset="1" stop-color="#34d399" stop-opacity="0"/></radialGradient>
    <pattern id="tgrid" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M56 0H0V56" fill="none" stroke="#fff" stroke-opacity=".05"/></pattern>
    <filter id="tsh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="26" stdDeviation="26" flood-color="#000" flood-opacity=".6"/></filter>
  </defs>
  <rect width="${TW}" height="${TH}" fill="url(#tb)"/><rect width="${TW}" height="${TH}" fill="url(#tgrid)"/>
  <ellipse cx="632" cy="410" rx="680" ry="440" fill="url(#tg)"/>`;
}
const r = (x, y, w, h, rx, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
function tileWindow(inner) {
  const x = 232, y = 164, w = 800, h = 520;
  return `<g filter="url(#tsh)">
    ${r(x, y, w, h, 26, "#101d1a", 'stroke="#2c4a41" stroke-width="3"')}
    <path d="M${x} ${y + 56}V${y + 26}A26 26 0 0 1 ${x + 26} ${y}H${x + w - 26}A26 26 0 0 1 ${x + w} ${y + 26}V${y + 56}Z" fill="#182d27"/>
    <circle cx="${x + 34}" cy="${y + 28}" r="8" fill="#5fc98b"/><circle cx="${x + 60}" cy="${y + 28}" r="8" fill="#5fc98b" opacity=".55"/><circle cx="${x + 86}" cy="${y + 28}" r="8" fill="#5fc98b" opacity=".3"/>
    ${r(x + 560, y + 18, 190, 20, 10, "#24403a")}
    ${inner}
  </g>`;
}
const HERO_TILES = {
  landing: () => `${tileWindow(`
    ${r(292, 262, 250, 26, 13, "#ffffff")}${r(292, 304, 200, 26, 13, "#ffffff")}${r(292, 346, 150, 14, 7, "#7fa392")}
    ${r(292, 388, 176, 56, 15, "#5fc98b")}${r(312, 408, 136, 15, 7.5, "#06231a")}
    ${r(292, 480, 240, 14, 7, "#4d6a5f")}${r(292, 510, 180, 14, 7, "#33493f")}
    ${r(610, 250, 382, 214, 18, "#173a31", 'stroke="#2f5a4c" stroke-width="2"')}
    <circle cx="800" cy="336" r="44" fill="#5fc98b"/><path d="M800 306l30 18-12 46-30-14z" fill="#0f2a22" opacity=".85"/>
    ${r(640, 398, 150, 14, 7, "#d5e6dc")}${r(640, 424, 110, 12, 6, "#6f9385")}
    ${[0, 1, 2].map((i) => `${r(292 + i * 232, 548, 208, 104, 14, i === 1 ? "#1d4b3e" : "#162a25", i === 1 ? 'stroke="#5fc98b" stroke-width="2.5"' : 'stroke="#28463d" stroke-width="2"')}${r(316 + i * 232, 574, 74, 14, 7, i === 1 ? "#5fc98b" : "#b9d6c9")}${r(316 + i * 232, 600, 120, 10, 5, "#4d6a5f")}${r(316 + i * 232, 622, 90, 10, 5, "#3a544b")}`).join("")}
  `)}`,
  homepage: () => `${tileWindow(`
    <circle cx="314" cy="290" r="16" fill="#5fc98b"/>${r(342, 280, 86, 20, 10, "#d5e6dc")}
    ${r(660, 282, 56, 14, 7, "#6f9385")}${r(730, 282, 56, 14, 7, "#6f9385")}${r(800, 282, 56, 14, 7, "#6f9385")}${r(906, 274, 88, 32, 16, "#5fc98b")}
    ${r(292, 336, 330, 26, 13, "#ffffff")}${r(292, 378, 250, 26, 13, "#ffffff")}${r(292, 420, 190, 14, 7, "#7fa392")}
    ${r(292, 462, 160, 50, 14, "#5fc98b")}${r(310, 480, 124, 14, 7, "#06231a")}
    ${r(660, 336, 332, 178, 18, "#173a31", 'stroke="#2f5a4c" stroke-width="2"')}
    <path d="M742 404h144v62a22 22 0 0 1-22 22H764a22 22 0 0 1-22-22z" fill="#f3fbf6"/><path d="M886 418h22a26 26 0 0 1 0 52h-22" fill="none" stroke="#f3fbf6" stroke-width="12"/><ellipse cx="814" cy="404" rx="72" ry="12" fill="#5fc98b"/>
    ${[0, 1, 2].map((i) => `${r(292 + i * 182, 558, 166, 96, 14, "#162a25", 'stroke="#28463d" stroke-width="2"')}${r(310 + i * 182, 576, 54, 54, 12, "#5fc98b", `opacity="${0.95 - i * 0.2}"`)}${r(374 + i * 182, 582, 64, 12, 6, "#d5e6dc")}${r(374 + i * 182, 606, 44, 10, 5, "#5d7f72")}`).join("")}
  `)}`,
  shorts: () => `
    ${[0, 1, 2].map((i) => `${r(118, 236 + i * 152, 258, 124, 16, "#14261f", 'stroke="#28503f" stroke-width="2"')}${r(138, 258 + i * 152, 76, 78, 12, i === 1 ? "#5fc98b" : "#27584a")}${r(228, 268 + i * 152, 122, 14, 7, "#d5e6dc")}${r(228, 294 + i * 152, 86, 11, 5.5, "#6f9385")}${r(228, 318 + i * 152, 104, 9, 4.5, "#45655a")}`).join("")}
    ${[0, 1, 2].map((i) => `${r(888, 236 + i * 152, 258, 124, 16, "#14261f", 'stroke="#28503f" stroke-width="2"')}${r(908, 258 + i * 152, 76, 78, 12, i === 0 ? "#5fc98b" : "#27584a")}${r(998, 268 + i * 152, 122, 14, 7, "#d5e6dc")}${r(998, 294 + i * 152, 86, 11, 5.5, "#6f9385")}${r(998, 318 + i * 152, 104, 9, 4.5, "#45655a")}`).join("")}
    <g filter="url(#tsh)">
      ${r(502, 138, 260, 540, 42, "#0c1514", 'stroke="#4c6a60" stroke-width="3"')}${r(514, 150, 236, 516, 32, "#14705a")}${r(514, 150, 236, 516, 32, "url(#tg)")}
      <circle cx="632" cy="386" r="60" fill="#ffffff"/><path d="M616 354l46 32-46 32z" fill="#0f2a22"/>
      ${r(540, 566, 184, 16, 8, "#ffffff")}${r(540, 594, 132, 14, 7, "#d9f5e8")}${r(540, 620, 96, 12, 6, "#a8d8c3")}
    </g>
    <path d="M398 388h76" stroke="#5fc98b" stroke-width="8" stroke-linecap="round"/><path d="M454 366l22 22-22 22" fill="none" stroke="#5fc98b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M866 388h-76" stroke="#5fc98b" stroke-width="8" stroke-linecap="round"/><path d="M810 366l-22 22 22 22" fill="none" stroke="#5fc98b" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
  `,
  blog: () => `${tileWindow(`
    ${r(292, 250, 250, 20, 10, "#d5e6dc")}${r(292, 286, 150, 12, 6, "#6f9385")}${r(880, 252, 112, 34, 17, "#5fc98b")}
    ${[0, 1, 2, 3].map((i) => { const cx = 292 + (i % 2) * 344, cy = 324 + Math.floor(i / 2) * 152; return `${r(cx, cy, 324, 134, 14, "#f2faf5")}${r(cx + 16, cy + 16, 98, 102, 10, "#bfe9d2")}<path d="M${cx + 65} ${cy + 48}c22 6 30 22 26 44-22 4-38-6-44-28 4-8 10-14 18-16z" fill="#2f8f5b"/>${r(cx + 130, cy + 20, 150, 13, 6.5, "#1c3a31")}${r(cx + 130, cy + 46, 170, 10, 5, "#9bb8ab")}${r(cx + 130, cy + 66, 140, 10, 5, "#b9d0c5")}${r(cx + 130, cy + 96, 86, 18, 9, "#5fc98b")}`; }).join("")}
    <path d="M858 306c6 44 16 54 58 60-42 6-52 16-58 60-6-44-16-54-58-60 42-6 52-16 58-60z" fill="#6fe0a6" opacity=".9"/>
  `)}`,
  webapp: () => `${tileWindow(`
    ${r(232, 220, 150, 464, 0, "#13231f")}${[0, 1, 2, 3].map((i) => `${r(252, 262 + i * 66, 22, 22, 6, i === 0 ? "#5fc98b" : "#3e6155")}${r(284, 268 + i * 66, 66, 12, 6, i === 0 ? "#d5e6dc" : "#55776b")}`).join("")}
    ${[0, 1, 2].map((i) => `${r(402 + i * 176, 240, 158, 104, 14, "#162a25", 'stroke="#28463d" stroke-width="2"')}${r(420 + i * 176, 260, 44, 12, 6, "#6f9385")}${r(420 + i * 176, 288, 84, 26, 8, "#ffffff")}${r(420 + i * 176, 326, 60, 8, 4, "#5fc98b")}`).join("")}
    ${r(402, 368, 340, 270, 16, "#14261f", 'stroke="#28463d" stroke-width="2"')}${r(766, 368, 238, 270, 16, "#14261f", 'stroke="#28463d" stroke-width="2"')}
    ${r(424, 392, 110, 14, 7, "#d5e6dc")}
    ${[0.42, 0.62, 0.5, 0.82, 0.66, 1, 0.76].map((v, i) => r(428 + i * 42, 612 - 190 * v, 24, 190 * v, 6, i === 5 ? "#5fc98b" : "#2f7f68", `opacity="${0.65 + v / 3}"`)).join("")}
    <path d="M440 590 C 500 560, 520 520, 560 540 S 640 470, 720 452" fill="none" stroke="#d5e6dc" stroke-width="5" stroke-linecap="round" opacity=".8"/>
    ${r(788, 392, 110, 14, 7, "#d5e6dc")}
    <path d="M788 570 C 820 540, 850 560, 880 520 S 940 470, 982 486" fill="none" stroke="#5fc98b" stroke-width="6" stroke-linecap="round"/>
    <path d="M788 596 C 830 580, 860 590, 900 560 S 950 530, 982 540" fill="none" stroke="#2f7f68" stroke-width="6" stroke-linecap="round"/>
  `)}`,
};

const save = (img, name) => img.jpeg({ quality: 88, chromaSubsampling: "4:4:4", mozjpeg: true }).toFile(`${ROOT}share/${name}.jpg`);
const only = process.argv[2]; // home | hero | svg | (없음: 전부)

/**
 * SVG 로만 있는 공유 그림(질의응답 강좌 7개 · 라이브 강의→강좌 강좌)을 같은 그림 JPG 로 만든다.
 * 카톡이 SVG 를 못 열어서다. SVG 에 적힌 글꼴(Noto Sans KR·sans-serif)이 없는 컴퓨터에서도
 * 글자가 깨지지 않게 Pretendard 로 바꿔 그린다.
 */
const SVG_CARDS = [
  "course-live-recording-to-course",
  "course-qa-speed-feels-different",
  "course-qa-daechung-5steps",
  "course-qa-hearing-age-measurement",
  "course-qa-app-wav-ai-tts",
  "course-qa-lossless-how-to-listen",
  "course-qa-subtitle-on-off",
  "course-qa-site-stuck-community",
];
const saveSvgCard = (name) => {
  const svg = readFileSync(`${ROOT}share/${name}.svg`, "utf8").replace(/font-family="[^"]*"/g, 'font-family="Pretendard"');
  return save(sharp(Buffer.from(svg), { density: 144 }).resize(W, H), name);
};

mkdirSync(`${ROOT}share`, { recursive: true });
if (!only || only === "home") await save(sharp(Buffer.from(homeOgSvg())), "home-20261227");
if (!only || only === "hero") {
  for (const [kind, inner] of Object.entries(HERO_TILES)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TW}" height="${TH}">${tileBackdrop()}${inner()}</svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 88, chromaSubsampling: "4:4:4", mozjpeg: true }).toFile(`${ROOT}hero-${kind}.jpg`);
  }
}
if (!only || only === "svg") for (const name of SVG_CARDS) await saveSvgCard(name);
if (only) {
  console.log(`--only ${only}: ${only === "svg" ? "SVG 공유 그림" : "홈 OG·쇼케이스 그림"}만 만들었습니다.`);
  process.exit(0);
}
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
// 인스타 광고 강좌도 SVG 썸네일만 있어 공유(og:image)가 404 였다. 같은 그림을 JPG 로도 만든다.
await save(sharp(`${ROOT}share/course-instagram-ad-concepts.svg`, { density: 144 }).resize(W, H), "course-instagram-ad-concepts");
console.log(`${CARDS.length + FRAMED.length + SVG_CARDS.length + 1}장을 public/share 에 만들었습니다.`);

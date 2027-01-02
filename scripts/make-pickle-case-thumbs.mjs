/**
 * 홈 「피클 실전 사례 10선」 슬라이드 카드 썸네일 만들기:
 *   FONTCONFIG_FILE=./fonts.conf node scripts/make-pickle-case-thumbs.mjs
 *
 * public/share/pickle-case-01.jpg ~ pickle-case-10.jpg (1200x675, 16:9 JPEG) 10장을 만든다.
 * 손으로 돌려 결과를 커밋한다. Vercel 빌드·방문자 요청에서는 돌지 않는다.
 *
 * - 난이도 색: 쉬움 = 에메랄드/그린 · 보통 = 스카이/블루 · 심화 = 오렌지/앰버
 * - 글자는 Pretendard 로만 그린다(이 글꼴이 깔린 컴퓨터에서 돌린다).
 * - 개인정보 없음: 실명·전화번호·이메일·계정 주소를 넣지 않는다.
 */
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = fileURLToPath(new URL("../public/share/", import.meta.url));
const W = 1200;
const H = 675;

/* 좌표: 왼쪽 글자 블록(x=68~), 오른쪽 일러스트 무대(700,118 · 444x500) */
const STAGE = { x: 700, y: 118, w: 444, h: 500 };

const THEMES = {
  쉬움: {
    bg: ["#0e4133", "#092419", "#05120e"],
    glow: "#34d399",
    accent: "#3ddc97",
    accent2: "#93f2c7",
    ink: "#04241a",
    paper: "#f2fbf6",
    paperInk: "#143a2d",
    paperLine: "#c2dfd1",
    paperSoft: "#d9f2e6",
    sub: "#c9e6d9",
    pill: "#10b981",
    imgA: "#3ddc97",
    imgB: "#1f8f6b",
  },
  보통: {
    bg: ["#0c3c5b", "#082130", "#050f18"],
    glow: "#38bdf8",
    accent: "#4cc3fb",
    accent2: "#9bdfff",
    ink: "#052433",
    paper: "#f2fafe",
    paperInk: "#133a50",
    paperLine: "#c0dced",
    paperSoft: "#d9eef9",
    sub: "#c6e4f4",
    pill: "#0ea5e9",
    imgA: "#4cc3fb",
    imgB: "#1a6f9e",
  },
  심화: {
    bg: ["#4c2309", "#24130a", "#140b07"],
    glow: "#fb923c",
    accent: "#fb9a4a",
    accent2: "#fcd08a",
    ink: "#2a1203",
    paper: "#fff7ee",
    paperInk: "#4a2a12",
    paperLine: "#e8d0b8",
    paperSoft: "#fbe3cc",
    sub: "#eed2b8",
    pill: "#f97316",
    imgA: "#fb9a4a",
    imgB: "#b8561c",
  },
};

/* ── 글자 폭 어림값(em). 한글은 넓고 영문·숫자는 좁다. ── */
const em = (s) =>
  [...s].reduce(
    (n, c) =>
      n +
      (/[가-힣]/.test(c)
        ? 0.94
        : /[A-Z]/.test(c)
          ? 0.68
          : /[a-z0-9]/.test(c)
            ? 0.58
            : /[·.,'\s]/.test(c)
              ? 0.3
              : 0.42),
    0,
  );
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const R = (x, y, w, h, rx, fill, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${extra}/>`;
const C = (cx, cy, r, fill, extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
const P = (d, stroke, sw, extra = "") =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

/* ─────────────────────────── 공통 무대·배경 ─────────────────────────── */

function backdrop(T) {
  return `<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${T.bg[0]}"/><stop offset=".55" stop-color="${T.bg[1]}"/><stop offset="1" stop-color="${T.bg[2]}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${T.glow}" stop-opacity=".40"/>
      <stop offset=".55" stop-color="${T.glow}" stop-opacity=".11"/>
      <stop offset="1" stop-color="${T.glow}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".14"/><stop offset=".5" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="img" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${T.imgA}"/><stop offset="1" stop-color="${T.imgB}"/>
    </linearGradient>
    <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#fff" fill-opacity=".075"/></pattern>
    <filter id="sh" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#000" flood-opacity=".5"/></filter>
    <filter id="shs" x="-60%" y="-60%" width="220%" height="230%"><feDropShadow dx="0" dy="9" stdDeviation="9" flood-color="#000" flood-opacity=".48"/></filter>
    <clipPath id="stageClip"><rect x="${STAGE.x}" y="${STAGE.y}" width="${STAGE.w}" height="${STAGE.h}" rx="38"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>
  <ellipse cx="${STAGE.x + STAGE.w / 2}" cy="${STAGE.y + STAGE.h / 2}" rx="500" ry="470" fill="url(#glow)"/>
  <circle cx="1120" cy="24" r="330" fill="none" stroke="${T.accent}" stroke-opacity=".10" stroke-width="2"/>
  <circle cx="1120" cy="24" r="226" fill="none" stroke="${T.accent}" stroke-opacity=".075" stroke-width="2"/>
  <circle cx="0" cy="${H}" r="230" fill="none" stroke="${T.accent}" stroke-opacity=".07" stroke-width="2"/>`;
}

function stageFrame(T) {
  return `<rect x="0" y="0" width="${W}" height="9" fill="${T.accent}"/>
  <g filter="url(#sh)"><rect x="${STAGE.x}" y="${STAGE.y}" width="${STAGE.w}" height="${STAGE.h}" rx="38" fill="${T.bg[2]}" fill-opacity=".55"/></g>
  <rect x="${STAGE.x}" y="${STAGE.y}" width="${STAGE.w}" height="${STAGE.h}" rx="38" fill="url(#sheen)" stroke="#fff" stroke-opacity=".17" stroke-width="2"/>`;
}

/* ─────────────────────────── 머리말·글자 블록 ─────────────────────────── */

function header(num, c, T) {
  const cy = 78;
  const badgeH = 52;
  const txtSize = 28;
  const meterW = 16;
  const badgeW = Math.round(24 + meterW + 10 + em(c.difficulty) * txtSize + 24);
  const bx = 68;
  const meter = [0, 1, 2]
    .map((n) => {
      const h = [9, 13, 17][n];
      return R(bx + 24 + n * 6, cy + 8 - h, 4, h, 2, T.ink, `opacity="${n < c.level ? 1 : 0.32}"`);
    })
    .join("");
  const topicSize = 26;
  const topicW = Math.round(em(c.topic) * topicSize + 48);
  const tx = bx + badgeW + 12;
  const numX = 1136;
  const numW = em(num) * 84;
  return `
    ${R(bx, cy - badgeH / 2, badgeW, badgeH, badgeH / 2, T.pill)}
    ${meter}
    <text x="${bx + 24 + meterW + 10}" y="${cy + 10}" font-family="Pretendard" font-weight="900" font-size="${txtSize}" fill="${T.ink}">${esc(c.difficulty)}</text>
    ${R(tx, cy - badgeH / 2, topicW, badgeH, badgeH / 2, "#fff", 'fill-opacity=".07" stroke="#fff" stroke-opacity=".24" stroke-width="2"')}
    <text x="${tx + 24}" y="${cy + 9}" font-family="Pretendard" font-weight="700" font-size="${topicSize}" fill="#f4fbf8">${esc(c.topic)}</text>
    <text x="${numX}" y="108" text-anchor="end" font-family="Pretendard" font-weight="900" font-size="84" letter-spacing="-1" fill="${T.accent}">${esc(num)}</text>
    <text x="${numX - numW - 12}" y="104" text-anchor="end" font-family="Pretendard" font-weight="700" font-size="28" fill="#fff" fill-opacity=".42">/ 10</text>`;
}

function textBlock(c, T) {
  const x = 68;
  const size = 82;
  const lines = c.headline;
  return `
    <text x="${x}" y="242" font-family="Pretendard" font-weight="800" font-size="26" letter-spacing="5" fill="${T.accent}">PICKLE IN ACTION</text>
    ${R(x, 258, 54, 5, 2.5, T.accent, 'opacity=".9"')}
    <text x="${x}" y="360" font-family="Pretendard" font-weight="900" font-size="${size}" letter-spacing="-1.5" fill="#ffffff">${esc(lines[0])}</text>
    <text x="${x}" y="454" font-family="Pretendard" font-weight="900" font-size="${size}" letter-spacing="-1.5" fill="${T.accent}">${esc(lines[1])}</text>
    <text x="${x}" y="512" font-family="Pretendard" font-weight="600" font-size="30" fill="${T.sub}">${esc(c.sub)}</text>
    <text x="${x}" y="632" font-family="Pretendard" font-weight="600" font-size="23" fill="#fff" fill-opacity=".42">대충영어 코딩스쿨 · vibecoding20.vercel.app</text>`;
}

/* ─────────────────────────── 그림 도구 ─────────────────────────── */

/** 원 안의 체크 표시 */
const tickInCircle = (cx, cy, r, fill, tick) =>
  C(cx, cy, r, fill) + P(`M${cx - r * 0.42} ${cy} l${r * 0.3} ${r * 0.32} l${r * 0.55} ${-r * 0.62}`, tick, Math.max(3, r * 0.2));

/* ── 01 자동 예약: 해 + 아침 체크리스트 시트 + 7시 시계 ── */
function art01(T) {
  const { accent: a, ink, paper, paperInk: pI, paperLine: pL, paperSoft: soft } = T;
  const rays = Array.from({ length: 12 }, (_, i) => {
    const ang = ((i * 30 - 90) * Math.PI) / 180;
    const x1 = 98 + Math.cos(ang) * 64;
    const y1 = 108 + Math.sin(ang) * 64;
    const x2 = 98 + Math.cos(ang) * 86;
    const y2 = 108 + Math.sin(ang) * 86;
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${a}" stroke-width="7" stroke-linecap="round" opacity=".8"/>`;
  }).join("");
  const rows = [
    { y: 168, w1: 148, w2: 92, icon: "mail" },
    { y: 250, w1: 126, w2: 78, icon: "cal" },
    { y: 332, w1: 162, w2: 100, icon: "list" },
  ];
  const tileIcon = (kind, x, y) => {
    const c = pI;
    if (kind === "mail") {
      return (
        R(x, y, 52, 52, 14, soft) +
        `<rect x="${x + 13}" y="${y + 17}" width="26" height="19" rx="4" fill="none" stroke="${c}" stroke-width="3.4"/>` +
        P(`M${x + 15} ${y + 20} l11 8 11-8`, c, 3.4)
      );
    }
    if (kind === "cal") {
      return (
        R(x, y, 52, 52, 14, soft) +
        `<rect x="${x + 12}" y="${y + 15}" width="28" height="25" rx="5" fill="none" stroke="${c}" stroke-width="3.4"/>` +
        P(`M${x + 12} ${y + 23} h28 M${x + 20} ${y + 10} v9 M${x + 32} ${y + 10} v9`, c, 3.4)
      );
    }
    return (
      R(x, y, 52, 52, 14, soft) +
      P(`M${x + 14} ${y + 17} l4 4 8-8 M${x + 30} ${y + 18} h9`, c, 3.4) +
      P(`M${x + 14} ${y + 30} l4 4 8-8 M${x + 30} ${y + 31} h9`, c, 3.4) +
      P(`M${x + 14} ${y + 42} l4 4 8-8`, c, 3.4)
    );
  };
  const rowSvg = rows
    .map(
      (r) => `
      ${tileIcon(r.icon, 80, r.y)}
      ${R(150, r.y + 8, r.w1, 14, 7, pI)}
      ${R(150, r.y + 31, r.w2, 10, 5, pL)}
      ${tickInCircle(348, r.y + 26, 17, a, ink)}
      ${R(80, r.y + 66, 300, 1.5, 0.75, pL, `opacity=".7"`)}`,
    )
    .join("");
  return `
    <g clip-path="url(#stageClip)"><g transform="translate(${STAGE.x} ${STAGE.y})">
      ${rays}
      ${C(98, 108, 56, a)}
      ${C(86, 96, 34, "#ffffff", 'fill-opacity=".22"')}
      <g transform="rotate(-2.4 222 276)" filter="url(#sh)">
        ${R(52, 128, 336, 296, 26, paper)}
        ${rowSvg}
      </g>
      <!-- 7시 시계 -->
      <g filter="url(#shs)">
        ${C(364, 100, 56, T.bg[2], `stroke="${a}" stroke-width="7"`)}
        ${[0, 3, 6, 9].map((h) => { const ang = (h * 30 * Math.PI) / 180; return `<line x1="${364 + Math.sin(ang) * 40}" y1="${100 - Math.cos(ang) * 40}" x2="${364 + Math.sin(ang) * 46}" y2="${100 - Math.cos(ang) * 46}" stroke="${a}" stroke-width="4" stroke-linecap="round" opacity=".65"/>`; }).join("")}
        ${P("M364 100 L364 70", "#fff", 5)}
        ${P("M364 100 L351 123", "#fff", 7)}
        ${C(364, 100, 6, a)}
      </g>
      <!-- 보내진 메일 봉투 -->
      <g filter="url(#shs)" transform="rotate(6 374 452)">
        ${R(330, 420, 88, 62, 14, a)}
        ${P("M342 434 l32 22 32-22", ink, 5)}
      </g>
    </g></g>`;
}

/* ── 02 커리큘럼: 3x3 과정 타일 + 27 배지 ── */
function art02(T) {
  const { accent: a, accent2: a2, ink } = T;
  const cols = [48, 170, 292];
  const rows = [82, 198, 314];
  const tile = (x, y, i) => {
    const op = 0.17 + i * 0.09;
    const iconCol = i >= 4 ? ink : a2;
    const cx = x + 52;
    const cy = y + 52;
    let icon = "";
    if (i % 3 === 0) {
      icon =
        `<circle cx="${cx}" cy="${cy}" r="21" fill="none" stroke="${iconCol}" stroke-width="4"/>` +
        `<path d="M${cx - 6} ${cy - 10} L${cx + 12} ${cy} L${cx - 6} ${cy + 10} Z" fill="${iconCol}"/>`;
    } else if (i % 3 === 1) {
      icon =
        R(cx - 20, cy - 17, 40, 7, 3.5, iconCol) +
        R(cx - 20, cy - 3, 30, 7, 3.5, iconCol) +
        R(cx - 20, cy + 11, 36, 7, 3.5, iconCol);
    } else {
      icon = P(`M${cx - 17} ${cy + 1} l12 12 23-25`, iconCol, 7);
    }
    return (
      R(x, y, 104, 104, 22, a, `fill-opacity="${op.toFixed(2)}" stroke="#fff" stroke-opacity=".16" stroke-width="2"`) + icon
    );
  };
  let grid = "";
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) grid += tile(cols[c], rows[r], r * 3 + c);
  const heads = cols
    .map((x, i) => R(x, 36, 104, 28, 14, a, `fill-opacity="${[0.35, 0.58, 0.85][i]}"`))
    .join("");
  return `
    <g clip-path="url(#stageClip)"><g transform="translate(${STAGE.x} ${STAGE.y})">
      <circle cx="222" cy="262" r="196" fill="none" stroke="${a}" stroke-opacity=".14" stroke-width="2" stroke-dasharray="4 12"/>
      ${heads}
      ${grid}
      <g filter="url(#shs)">
        ${C(380, 450, 46, a)}
        <text x="380" y="466" text-anchor="middle" font-family="Pretendard" font-weight="900" font-size="46" fill="${ink}">27</text>
      </g>
    </g></g>`;
}

/* ── 03 카톡 발송: 말풍선 대화 + 보내기 배지 ── */
function art03(T) {
  const { accent: a, ink, paper, paperInk: pI, paperLine: pL } = T;
  return `
    <g clip-path="url(#stageClip)"><g transform="translate(${STAGE.x} ${STAGE.y})">
      ${R(40, 70, 364, 348, 28, "#fff", 'fill-opacity=".07" stroke="#fff" stroke-opacity=".16" stroke-width="2"')}
      <!-- 받는 말풍선 -->
      <g filter="url(#shs)">
        ${R(64, 96, 220, 64, 22, paper)}
        <path d="M86 160 l-4 18 20-18 z" fill="${paper}"/>
        ${R(86, 113, 126, 13, 6.5, pI)}
        ${R(86, 136, 84, 10, 5, pL)}
      </g>
      <!-- 보내는 말풍선 (강조) -->
      <g filter="url(#shs)">
        ${R(184, 182, 194, 66, 22, a)}
        <path d="M356 248 l4 18 -20-18 z" fill="${a}"/>
        ${R(206, 199, 112, 13, 6.5, ink)}
        ${R(206, 222, 64, 10, 5, ink, 'opacity=".6"')}
        ${P("M318 216 l6 7 12-14", ink, 4)}
        ${P("M331 216 l6 7 12-14", ink, 4)}
      </g>
      <g filter="url(#shs)">
        ${R(64, 266, 182, 58, 20, paper, 'opacity=".96"')}
        ${R(84, 281, 104, 12, 6, pI)}
        ${R(84, 301, 66, 9, 4.5, pL)}
      </g>
      <g filter="url(#shs)">
        ${R(104, 344, 206, 54, 18, paper, 'opacity=".82"')}
        ${R(124, 358, 110, 11, 5.5, pI)}
        ${R(124, 376, 70, 8, 4, pL)}
      </g>
      <!-- 카톡방 점 3개 -->
      ${[0, 1, 2].map((i) => C(96 + i * 20, 404, 5, a, `opacity="${0.9 - i * 0.28}"`)).join("")}
      <!-- 보내기(종이비행기) 배지 -->
      <g filter="url(#shs)">
        ${C(370, 400, 56, a)}
        <path d="M346 378 L392 400 L346 422 L354 400 Z" fill="${ink}"/>
        <path d="M354 400 L392 400" stroke="${a}" stroke-width="3.5" stroke-linecap="round"/>
      </g>
    </g></g>`;
}

/* ── 04 미니앱: 폰 속 대시보드 + 떠 있는 타일 ── */
function art04(T) {
  const { accent: a, ink, paper, paperInk: pI, paperLine: pL, paperSoft: soft } = T;
  const bars = [28, 42, 36, 58, 50, 74, 64]
    .map((v, i) => R(168 + i * 18, 280 - v, 11, v, 4, a, `fill-opacity="${(0.45 + v / 120).toFixed(2)}"`))
    .join("");
  return `
    <g clip-path="url(#stageClip)"><g transform="translate(${STAGE.x} ${STAGE.y})">
      <g filter="url(#sh)">
        ${R(132, 22, 184, 456, 36, T.bg[2], 'stroke="#fff" stroke-opacity=".3" stroke-width="3"')}
        ${R(142, 32, 164, 436, 27, paper)}
      </g>
      ${R(196, 40, 56, 10, 5, "#000", 'fill-opacity=".16"')}
      <!-- 머리글 -->
      ${R(156, 66, 58, 12, 6, a)}
      ${C(288, 72, 7, pL)}
      <!-- KPI 타일 2개 -->
      ${R(154, 92, 70, 62, 13, a)}
      ${R(164, 108, 34, 8, 4, ink, 'opacity=".75"')}
      ${R(164, 124, 46, 13, 5, ink)}
      ${R(232, 92, 64, 62, 13, soft, `stroke="${pL}" stroke-width="2"`)}
      ${R(242, 108, 28, 8, 4, pI, 'opacity=".6"')}
      ${R(242, 124, 38, 13, 5, pI)}
      <!-- 차트 -->
      ${R(154, 168, 142, 128, 14, "#ffffff", `stroke="${pL}" stroke-width="2"`)}
      ${R(166, 180, 44, 8, 4, pL)}
      ${bars}
      ${R(166, 281, 118, 2, 1, pL)}
      <!-- 목록 -->
      ${C(168, 322, 11, a)}${R(186, 313, 72, 9, 4.5, pI)}${R(186, 329, 48, 7, 3.5, pL)}
      ${R(154, 352, 142, 1.5, 0.75, pL, 'opacity=".7"')}
      ${C(168, 378, 11, soft, `stroke="${pL}" stroke-width="2"`)}${R(186, 369, 62, 9, 4.5, pI, 'opacity=".8"')}${R(186, 385, 40, 7, 3.5, pL)}
      <!-- 떠 있는 타일: 체크 -->
      <g transform="rotate(-7 76 132)" filter="url(#shs)">
        ${R(36, 92, 80, 80, 21, a)}
        ${P("M56 133 l12 12 26-28", ink, 8)}
      </g>
      <!-- 떠 있는 타일: 매출 막대 -->
      <g transform="rotate(6 374 366)" filter="url(#shs)">
        ${R(334, 326, 80, 80, 21, paper)}
        ${[0, 1, 2, 3].map((i) => R(350 + i * 13, 386 - [18, 30, 24, 40][i], 9, [18, 30, 24, 40][i], 3, i === 3 ? a : pI, `opacity="${i === 3 ? 1 : 0.35}"`)).join("")}
      </g>
    </g></g>`;
}

/* ── 05 홈페이지: 브라우저 창 + 커서 + 공개 배지 ── */
function art05(T) {
  const { accent: a, ink, paper, paperInk: pI, paperLine: pL, paperSoft: soft } = T;
  return `
    <g clip-path="url(#stageClip)"><g transform="translate(${STAGE.x} ${STAGE.y})">
      <g transform="rotate(-1.6 222 236)" filter="url(#sh)">
        ${R(24, 66, 396, 340, 22, paper)}
        <path d="M24 88 a22 22 0 0 1 22-22 h352 a22 22 0 0 1 22 22 v28 H24 Z" fill="#dbeaf6"/>
        ${C(50, 90, 5.5, a)}${C(68, 90, 5.5, a, 'opacity=".55"')}${C(86, 90, 5.5, a, 'opacity=".3"')}
        ${R(106, 78, 176, 24, 12, "#ffffff", `stroke="${pL}" stroke-width="1.5"`)}
        ${C(121, 90, 4.5, a)}
        ${R(132, 86, 92, 8, 4, pL)}
        <!-- 내비 -->
        ${C(52, 136, 8, a)}
        ${R(292, 132, 20, 8, 4, pL)}${R(318, 132, 20, 8, 4, pL)}${R(344, 132, 20, 8, 4, pL)}
        ${R(376, 126, 28, 18, 9, a)}
        <!-- 히어로 글 -->
        ${R(50, 168, 162, 19, 9.5, pI)}
        ${R(50, 198, 122, 19, 9.5, pI)}
        ${R(50, 232, 140, 9, 4.5, pL)}
        ${R(50, 249, 98, 9, 4.5, pL)}
        ${R(50, 274, 108, 40, 12, a)}
        ${R(68, 290, 72, 9, 4.5, ink)}
        <!-- 히어로 그림 -->
        ${R(232, 160, 162, 154, 14, "url(#img)")}
        ${C(272, 200, 15, "#ffffff", 'fill-opacity=".85"')}
        <path d="M244 300 L288 238 L314 270 L332 250 L374 300 Z" fill="${ink}" fill-opacity=".32"/>
        <path d="M244 300 L288 238 L314 270 L332 250 L374 300 Z" fill="none" stroke="${ink}" stroke-opacity=".25" stroke-width="2"/>
        <!-- 아래 카드 3개 -->
        ${[0, 1, 2].map((i) => R(50 + i * 126, 330, 112, 56, 11, soft, `stroke="${pL}" stroke-width="1.5"`) + C(68 + i * 126, 350, 8, a, `opacity="${0.9 - i * 0.22}"`) + R(84 + i * 126, 343, 54, 8, 4, pI, 'opacity=".8"') + R(84 + i * 126, 358, 36, 6, 3, pL)).join("")}
      </g>
      <!-- 커서 -->
      <path d="M158 300 l0 30 8-8 6 14 7-3 -6-13 11-1 z" fill="${ink}" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/>
      <!-- 공개(위쪽 화살표) 배지 -->
      <g filter="url(#shs)">
        ${C(388, 58, 33, a)}
        ${P("M388 72 V46 M376 58 l12-12 12 12", ink, 6)}
      </g>
    </g></g>`;
}

/* ── 06 인스타 시리즈: 릴스 6장 + 6 배지 ── */
function art06(T) {
  const { accent: a, ink } = T;
  const cols = [41, 167, 293];
  const rows = [52, 226];
  const card = (x, y, i) => {
    const op = (0.92 - i * 0.125).toFixed(2);
    return `
      ${R(x, y, 110, 158, 16, a, `fill-opacity="${op}" stroke="#fff" stroke-opacity=".18" stroke-width="2"`)}
      ${C(x + 16, y + 16, 5, "#fff", 'fill-opacity=".7"')}
      ${C(x + 55, y + 66, 21, "#ffffff", 'fill-opacity=".93"')}
      <path d="M${x + 50} ${y + 56} L${x + 66} ${y + 66} L${x + 50} ${y + 76} Z" fill="${ink}"/>
      ${R(x + 18, y + 110, 74, 9, 4.5, "#fff", 'fill-opacity=".82"')}
      ${R(x + 18, y + 128, 48, 7, 3.5, "#fff", 'fill-opacity=".45"')}`;
  };
  let grid = "";
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) grid += card(cols[c], rows[r], r * 3 + c);
  return `
    <g clip-path="url(#stageClip)"><g transform="translate(${STAGE.x} ${STAGE.y})">
      <circle cx="222" cy="250" r="208" fill="none" stroke="${a}" stroke-opacity=".12" stroke-width="2" stroke-dasharray="3 11"/>
      ${grid}
      <g filter="url(#shs)">
        ${C(360, 428, 54, a)}
        <text x="360" y="447" text-anchor="middle" font-family="Pretendard" font-weight="900" font-size="54" fill="${ink}">6</text>
      </g>
    </g></g>`;
}

/* ── 07 논문 영상: 쌓인 논문 + 파형 + 재생 버튼 + 9 배지 ── */
function art07(T) {
  const { accent: a, ink, paper, paperInk: pI, paperLine: pL, paperSoft: soft } = T;
  const wave = [10, 18, 30, 22, 44, 60, 36, 50, 74, 44, 58, 40, 26, 36, 20, 14, 8];
  const waveSvg = wave
    .map((h, i) => R(100 + i * 14.6, 232 - h / 2, 8, h, 4, a, `fill-opacity="${(0.5 + h / 130).toFixed(2)}"`))
    .join("");
  const nodes = [
    [160, 322],
    [286, 316],
    [182, 390],
    [288, 384],
  ];
  const net =
    nodes.map(([x, y]) => `<line x1="222" y1="352" x2="${x}" y2="${y}" stroke="${pL}" stroke-width="3"/>`).join("") +
    nodes.map(([x, y]) => C(x, y, 9, a, 'opacity=".85"')).join("") +
    C(222, 352, 15, a);
  return `
    <g clip-path="url(#stageClip)"><g transform="translate(${STAGE.x} ${STAGE.y})">
      ${R(100, 38, 296, 388, 18, "#fff", 'fill-opacity=".08" stroke="#fff" stroke-opacity=".12" stroke-width="2"')}
      ${R(84, 54, 296, 388, 18, "#fff", 'fill-opacity=".14" stroke="#fff" stroke-opacity=".16" stroke-width="2"')}
      <g transform="rotate(-2 220 272)" filter="url(#sh)">
        ${R(66, 72, 308, 372, 18, paper)}
        ${R(90, 98, 86, 12, 6, a)}
        ${C(350, 104, 5, pL)}
        ${R(90, 124, 200, 15, 7.5, pI)}
        ${R(90, 148, 140, 15, 7.5, pI, 'opacity=".8"')}
        ${R(90, 178, 260, 108, 14, soft)}
        ${waveSvg}
        ${net}
        ${R(90, 424, 180, 9, 4.5, pL)}
      </g>
      <!-- 재생 배지 -->
      <g filter="url(#shs)">
        <circle cx="360" cy="100" r="70" fill="none" stroke="${a}" stroke-opacity=".35" stroke-width="2.5"/>
        ${C(360, 100, 54, a)}
        <path d="M344 76 L390 100 L344 126 Z" fill="${ink}"/>
      </g>
      <!-- 9편 배지 -->
      <g filter="url(#shs)">
        ${C(94, 430, 44, a)}
        <text x="94" y="447" text-anchor="middle" font-family="Pretendard" font-weight="900" font-size="46" fill="${ink}">9</text>
      </g>
    </g></g>`;
}

/* ── 08 AI 비서 팀: 중심 허브 + 4개 역할 노드 ── */
function art08(T) {
  const { accent: a, accent2: a2, ink } = T;
  const hubs = [
    [102, 140, "doc"],
    [342, 140, "play"],
    [102, 378, "check"],
    [342, 378, "chat"],
  ];
  const link = hubs
    .map(
      ([x, y]) =>
        `<line x1="222" y1="250" x2="${x}" y2="${y}" stroke="${a}" stroke-opacity=".6" stroke-width="6" stroke-linecap="round" stroke-dasharray="0.1 15"/>`,
    )
    .join("");
  const icon = (kind, x, y) => {
    if (kind === "doc") {
      return (
        R(x - 22, y - 20, 44, 8, 4, a2) + R(x - 22, y - 4, 32, 8, 4, a2) + R(x - 22, y + 12, 38, 8, 4, a2)
      );
    }
    if (kind === "play") {
      return (
        `<circle cx="${x}" cy="${y}" r="23" fill="none" stroke="${a2}" stroke-width="4.5"/>` +
        `<path d="M${x - 7} ${y - 11} L${x + 13} ${y} L${x - 7} ${y + 11} Z" fill="${a2}"/>`
      );
    }
    if (kind === "check") {
      return P(`M${x - 21} ${y + 1} l14 14 27-30`, a2, 8);
    }
    return (
      R(x - 23, y - 19, 46, 32, 11, a2) +
      `<path d="M${x - 10} ${y + 12} l0 14 14-14 z" fill="${a2}"/>` +
      [0, 1, 2].map((i) => C(x - 11 + i * 11, y - 3, 3.2, ink)).join("")
    );
  };
  return `
    <g clip-path="url(#stageClip)"><g transform="translate(${STAGE.x} ${STAGE.y})">
      ${link}
      ${hubs
        .map(
          ([x, y, k]) =>
            `${R(x - 48, y - 48, 96, 96, 24, "#fff", `fill-opacity=".08" stroke="${a}" stroke-opacity=".6" stroke-width="2.5"`)}${icon(k, x, y)}`,
        )
        .join("")}
      <g filter="url(#shs)">
        <circle cx="222" cy="250" r="82" fill="none" stroke="${a}" stroke-opacity=".3" stroke-width="2.5"/>
        ${C(222, 250, 64, a)}
        <path d="M222 214 C228 234 238 242 258 250 C238 258 228 266 222 286 C216 266 206 258 186 250 C206 242 216 234 222 214 Z" fill="${ink}"/>
        <path d="M256 208 C258 216 262 220 270 222 C262 224 258 228 256 236 C254 228 250 224 242 222 C250 220 254 216 256 208 Z" fill="${ink}"/>
      </g>
    </g></g>`;
}

/* ── 09 자료 포털: 검색 창 + 쌓인 기록 + 보관 배지 ── */
function art09(T) {
  const { accent: a, ink, paper, paperInk: pI, paperLine: pL, paperSoft: soft } = T;
  const row = (y) => `
      ${R(54, y, 46, 46, 13, soft)}
      ${R(64, y + 12, 26, 17, 6, a)}
      <path d="M68 ${y + 29} l0 9 10-9 z" fill="${a}"/>
      ${R(114, y + 9, 170, 12, 6, pI)}
      ${R(114, y + 29, 104, 9, 4.5, pL)}
      ${P(`M376 ${y + 16} l8 8 -8 8`, pL, 3.5)}`;
  return `
    <g clip-path="url(#stageClip)"><g transform="translate(${STAGE.x} ${STAGE.y})">
      ${R(72, 46, 312, 312, 22, "#fff", 'fill-opacity=".07" stroke="#fff" stroke-opacity=".1" stroke-width="2"')}
      ${R(58, 60, 312, 312, 22, "#fff", 'fill-opacity=".1" stroke="#fff" stroke-opacity=".13" stroke-width="2"')}
      ${R(44, 74, 312, 312, 22, "#fff", 'fill-opacity=".13" stroke="#fff" stroke-opacity=".16" stroke-width="2"')}
      <g filter="url(#sh)">
        ${R(30, 90, 370, 340, 24, paper)}
        <!-- 검색창 -->
        ${R(52, 112, 326, 54, 27, "#ffffff", `stroke="${a}" stroke-width="2.6"`)}
        <circle cx="82" cy="138" r="10" fill="none" stroke="${pI}" stroke-width="5"/>
        ${P("M90 146 l10 10", pI, 5)}
        ${R(110, 134, 130, 10, 5, pL)}
        ${R(240, 127, 3, 26, 1.5, a)}
        <!-- 결과 3줄 -->
        ${row(190)}
        ${R(54, 244, 324, 1.5, 0.75, pL, 'opacity=".6"')}
        ${row(256)}
        ${R(54, 310, 324, 1.5, 0.75, pL, 'opacity=".6"')}
        ${row(322)}
        ${R(54, 388, 190, 9, 4.5, pL, 'opacity=".8"')}
      </g>
      <!-- 보관(쌓인 기록) 배지 -->
      <g filter="url(#shs)">
        ${C(94, 432, 46, a)}
        ${R(70, 414, 48, 8, 4, ink)}
        ${R(75, 427, 38, 8, 4, ink)}
        ${R(80, 440, 28, 8, 4, ink)}
      </g>
    </g></g>`;
}

/* ── 10 단톡방 자동화: 달력 + 보내기 화살표 + 방 말풍선 3개 ── */
function art10(T) {
  const { accent: a, ink, paper, paperInk: pI, paperLine: pL, paperSoft: soft } = T;
  let cells = "";
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 5; c++) {
      const x = 52 + c * 36;
      const y = 140 + r * 36;
      const i = r * 5 + c;
      const hot = i === 7;
      const warm = i === 13;
      cells +=
        R(x, y, 30, 30, 7, hot ? a : warm ? a : soft, hot ? "" : warm ? 'fill-opacity=".5"' : `stroke="${pL}" stroke-width="1.5"`) +
        (hot ? C(x + 15, y + 15, 5, ink) : warm ? C(x + 15, y + 15, 4, ink, 'opacity=".55"') : "");
    }
  }
  const bubble = (x, y, w, h, fill, bar, barOp) =>
    `${R(x, y, w, h, 18, fill)}${R(x + 16, y + 15, 64, 10, 5, bar, `opacity="${barOp}"`)}${R(x + 16, y + 32, 40, 8, 4, bar, `opacity="${(barOp * 0.6).toFixed(2)}"`)}`;
  return `
    <g clip-path="url(#stageClip)"><g transform="translate(${STAGE.x} ${STAGE.y})">
      <!-- 달력 -->
      <g filter="url(#sh)">
        ${R(34, 76, 212, 240, 20, paper)}
        <path d="M34 96 a20 20 0 0 1 20-20 h172 a20 20 0 0 1 20 20 v24 H34 Z" fill="${a}"/>
        ${R(70, 66, 10, 20, 5, ink)}${R(200, 66, 10, 20, 5, ink)}
        ${R(54, 98, 66, 9, 4.5, ink, 'opacity=".65"')}
        ${C(224, 103, 6, ink, 'opacity=".5"')}
        ${cells}
      </g>
      <!-- 보내기 화살표(셰브런) -->
      ${P("M258 190 l11 13 -11 13", a, 6)}
      ${P("M276 190 l11 13 -11 13", a, 6)}
      <!-- 단톡방 말풍선 3개 -->
      <g filter="url(#shs)">
        ${bubble(302, 120, 118, 58, a, ink, 0.9)}
        ${bubble(316, 192, 104, 52, paper, pI, 0.9)}
        ${bubble(302, 258, 118, 52, paper, pI, 0.62)}
      </g>
      <!-- 방 사람 점 3개 -->
      ${[0, 1, 2].map((i) => C(312 + i * 13, 344, 7, a, `opacity="${0.9 - i * 0.3}"`)).join("")}
      <!-- 예약 시계 배지 -->
      <g filter="url(#shs)">
        ${C(368, 404, 52, a)}
        <circle cx="368" cy="404" r="27" fill="none" stroke="${ink}" stroke-width="5.5"/>
        ${P("M368 388 V404 L381 412", ink, 5.5)}
      </g>
    </g></g>`;
}

/* ─────────────────────────── 사례 10선 ─────────────────────────── */

const CASES = [
  {
    num: "01",
    difficulty: "쉬움",
    level: 1,
    topic: "자동 예약",
    headline: ["매일 아침", "브리핑 자동 예약"],
    sub: "설치 없이 연결만 하면 끝 — 매일 아침 자동으로",
    art: art01,
  },
  {
    num: "02",
    difficulty: "쉬움",
    level: 1,
    topic: "커리큘럼",
    headline: ["작심 3개월", "27개 커리큘럼"],
    sub: "매달 3회 · 총 9회, 27개 로드맵 그대로",
    art: art02,
  },
  {
    num: "03",
    difficulty: "쉬움",
    level: 1,
    topic: "카톡 발송",
    headline: ["카카오 채널", "243명 발송"],
    sub: "드로이드팟 설치 없이 153명 발송·실패 0건",
    art: art03,
  },
  {
    num: "04",
    difficulty: "쉬움",
    level: 1,
    topic: "미니앱",
    headline: ["피클 미니앱", "고객·매출 관리"],
    sub: "출석·입금·지출을 1탭으로 끝내기",
    art: art04,
  },
  {
    num: "05",
    difficulty: "보통",
    level: 2,
    topic: "홈페이지",
    headline: ["코딩 없이", "내 홈페이지 공개"],
    sub: "말로 시켜 첫 화면부터 실제 주소까지",
    art: art05,
  },
  {
    num: "06",
    difficulty: "보통",
    level: 2,
    topic: "인스타 시리즈",
    headline: ["인스타 손자병법", "6편 시리즈"],
    sub: "기획·영상·웹 코너를 한 번에",
    art: art06,
  },
  {
    num: "07",
    difficulty: "보통",
    level: 2,
    topic: "논문 영상",
    headline: ["소리·뇌 논문", "9선 영상화"],
    sub: "근거 논문 9편을 전편 영상으로",
    art: art07,
  },
  {
    num: "08",
    difficulty: "심화",
    level: 3,
    topic: "AI 비서 팀",
    headline: ["1인 AI", "비서 팀 운영"],
    sub: "피클은 실행·검수, 뮤즈는 기획·대본",
    art: art08,
  },
  {
    num: "09",
    difficulty: "심화",
    level: 3,
    topic: "자료 포털",
    headline: ["5년치 카톡", "자료 포털"],
    sub: "쌓아 둔 대화를 다시 꺼내 쓰기",
    art: art09,
  },
  {
    num: "10",
    difficulty: "심화",
    level: 3,
    topic: "단톡방 자동화",
    headline: ["카톡 단톡방", "홍보 자동화"],
    sub: "예약 발송·중복 방지·결과 검증",
    art: art10,
  },
];

function buildSvg(c) {
  const T = THEMES[c.difficulty];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    ${backdrop(T)}
    ${stageFrame(T)}
    ${c.art(T)}
    ${header(c.num, c, T)}
    ${textBlock(c, T)}
  </svg>`;
}

mkdirSync(ROOT, { recursive: true });
const only = process.argv[2];
for (const c of CASES) {
  if (only && only !== c.num) continue;
  const svg = buildSvg(c);
  const file = `${ROOT}pickle-case-${c.num}.jpg`;
  const info = await sharp(Buffer.from(svg))
    .jpeg({ quality: 90, chromaSubsampling: "4:4:4", mozjpeg: true })
    .toFile(file);
  console.log(`pickle-case-${c.num}.jpg  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)}KB`);
}

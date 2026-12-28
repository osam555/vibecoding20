/**
 * 홈 대표 OG JPG 만들기: npm run build 전에 자동으로 돈다(prebuild).
 * 원본은 public/share/home-20261228.svg (JPEG를 base64로 담은 자체 보관 파일)이고,
 * 카톡이 SVG를 못 열어 같은 그림을 JPG로 꺼내 둔다.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const svgPath = fileURLToPath(new URL("../public/share/home-20261228.svg", import.meta.url));
const jpgPath = fileURLToPath(new URL("../public/share/home-20261228.jpg", import.meta.url));
const svg = readFileSync(svgPath, "utf8");
const match = svg.match(/base64,([A-Za-z0-9+/=]+)/);
if (!match) throw new Error("home-20261228.svg 에서 그림을 찾지 못했습니다");
writeFileSync(jpgPath, Buffer.from(match[1], "base64"));
console.log("home-20261228.jpg 만들었습니다");

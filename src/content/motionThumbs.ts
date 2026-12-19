// 실제로 렌더한 스킬 썸네일(8:3 WebP). 여기에 없는 스킬은 SVG 도식을 그대로 쓴다.
// 파일은 public/skill-thumbs/<팩>/<스킬>.webp, 만드는 법은 scripts/skill-thumbs/render.mjs.
const RENDERED = [
  "web-animation-skills/gsap-web",
  "webgl-animation-skills/threejs-animation",
  "lower-thirds-skills/lower-thirds",
] as const;

const RENDERED_SET: ReadonlySet<string> = new Set(RENDERED);

export function renderedThumbSrc(packSlug: string, skillName: string): string | null {
  const key = `${packSlug}/${skillName}`;
  return RENDERED_SET.has(key) ? `/skill-thumbs/${key}.webp` : null;
}

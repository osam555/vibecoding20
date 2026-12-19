// 실제로 렌더한 스킬 썸네일(8:3 WebP). 여기에 없는 스킬은 SVG 도식을 그대로 쓴다.
// 파일은 public/skill-thumbs/<팩>/<스킬>.webp, 만드는 법은 scripts/skill-thumbs/render.mjs.
const RENDERED = [
  "web-animation-skills/gsap-web",
  "web-animation-skills/60fps-animation",
  "web-animation-skills/page-transition-animation",
  "web-animation-skills/accessible-animation",
  "web-animation-skills/micro-interaction",
  "web-animation-skills/glassmorphism",
  "web-animation-skills/svg-animation",
  "web-animation-skills/lottie-animation",
  "web-animation-skills/ascii-animation",
  "webgl-animation-skills/threejs-animation",
  "webgl-animation-skills/shader-glsl",
  "webgl-animation-skills/particle-system",
  "javascript-animation-skills/javascript-animation",
  "javascript-animation-skills/soundtrack",
  "lower-thirds-skills/lower-thirds",
  "motion-design-skills/motion-background",
  "motion-design-skills/logo-animation",
  "motion-design-skills/color-motion",
  "motion-design-skills/shot-composition",
  "motion-design-skills/animation-principles",
  "manim-skills/manim", // scripts/skill-thumbs/manim
  // Remotion 으로 렌더(scripts/skill-thumbs/remotion)
  "tiktok-video-skills/short-form-video",
  "tiktok-video-skills/caption-animation",
  "tiktok-video-skills/countdown-video",
  "text-message-video-skills/text-message-animation",
  "youtube-video-skills/audiogram",
  "youtube-video-skills/youtube-intro-outro",
  "ecommerce-video-skills/product-demo-video",
  "ecommerce-video-skills/promo-video",
  "ecommerce-video-skills/photo-slideshow",
  "ad-video-skills/ad-creative-video",
  "ad-video-skills/launch-video",
  "ad-video-skills/testimonial-video",
  "data-animation-skills/chart-animation",
  "data-animation-skills/animated-infographic",
  "data-animation-skills/presentation-video",
  "explainer-video-skills/diagram-animation",
  "explainer-video-skills/explainer-video",
  "explainer-video-skills/isometric-animation",
  "explainer-video-skills/repo-launch-video",
  "explainer-video-skills/whiteboard-animation",
  "explainer-video-skills/wrapped-video",
  "map-animation-skills/map-animation",
  "motion-design-skills/remotion-video",
  "motion-design-skills/beat-sync-editing",
  "kinetic-typography-skills/kinetic-typography",
] as const;

const RENDERED_SET: ReadonlySet<string> = new Set(RENDERED);

// 같은 스킬이 두 팩에 들어 있을 때(lower-thirds) 한 이미지를 같이 쓴다.
const SAME_SKILL_AS: Readonly<Record<string, string>> = {
  "tiktok-video-skills/lower-thirds": "lower-thirds-skills/lower-thirds",
};

export function renderedThumbSrc(packSlug: string, skillName: string): string | null {
  const own = `${packSlug}/${skillName}`;
  const key = SAME_SKILL_AS[own] ?? own;
  return RENDERED_SET.has(key) ? `/skill-thumbs/${key}.webp` : null;
}

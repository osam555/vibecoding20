// 스킬별 대표 썸네일. iArt에는 팩 쇼케이스 GIF만 있고 스킬별 실제 화면이 없어,
// 스킬 내용을 반영한 장면을 스킬마다 다르게 그린다. 같은 이름(lower-thirds)도 팩으로 구분한다.

type Props = { packSlug: string; packTitle: string; name: string };

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

// 스킬 이름 -> 장면 종류
const SCENE: Record<string, string> = {
  "short-form-video": "phone",
  "caption-animation": "captions",
  "countdown-video": "countdown",
  "lower-thirds": "lower",
  "text-message-animation": "chat",
  audiogram: "audiogram",
  "youtube-intro-outro": "intro",
  "product-demo-video": "product",
  "promo-video": "promo",
  "photo-slideshow": "kenburns",
  "ad-creative-video": "adgrid",
  "launch-video": "launch",
  "testimonial-video": "stars",
  "chart-animation": "chart",
  "animated-infographic": "infographic",
  "presentation-video": "deck",
  "explainer-video": "storyboard",
  "repo-launch-video": "repo",
  "wrapped-video": "wrapped",
  "diagram-animation": "diagram",
  "whiteboard-animation": "whiteboard",
  "isometric-animation": "iso",
  "map-animation": "map",
  "gsap-web": "timeline",
  "60fps-animation": "fps",
  "page-transition-animation": "transition",
  "accessible-animation": "accessible",
  "micro-interaction": "toggle",
  glassmorphism: "glass",
  "svg-animation": "svgpath",
  "lottie-animation": "lottie",
  "ascii-animation": "ascii",
  "animation-principles": "easing",
  "color-motion": "palette",
  "shot-composition": "composition",
  "motion-art-direction": "direction",
  "after-effects": "aeproj",
  "beat-sync-editing": "beatcut",
  "remotion-video": "code",
  "logo-animation": "logo",
  "motion-background": "aurora",
  "kinetic-typography": "kinetic",
  "creative-brief": "brief",
  "motion-pricing": "pricing",
  "client-revisions": "revisions",
  "video-delivery-specs": "ratios",
  "brand-motion-guidelines": "tokens",
  "shader-glsl": "sdf",
  "threejs-animation": "cube3d",
  "particle-system": "particles",
  manim: "manim",
  "generative-illustration": "illustration",
  "javascript-animation": "canvas",
  soundtrack: "music",
  "talking-head-b-roll": "broll",
  "talking-head": "avatar",
};

export default function MotionSkillThumb({ packSlug, packTitle, name }: Props) {
  const seed = hash(`${packSlug}/${name}`);
  const hue = seed % 360;
  const hue2 = (hue + 50 + (seed % 70)) % 360;
  const c1 = `hsl(${hue} 85% 62%)`;
  const c2 = `hsl(${hue2} 85% 58%)`;
  const soft = `hsl(${hue} 70% 78%)`;
  const gid = `g${seed.toString(36)}`;
  const scene = name === "lower-thirds" && packSlug === "lower-thirds-skills" ? "alpha" : SCENE[name] ?? "aurora";
  const rnd = (n: number) => ((seed >> (n % 24)) % 100) / 100;

  const bars = Array.from({ length: 9 }, (_, i) => 18 + ((seed >> (i % 20)) % 52));
  const dots = Array.from({ length: 26 }, (_, i) => ({
    x: 14 + ((seed * (i + 3)) % 372),
    y: 12 + ((seed * (i + 7)) % 150),
    r: 1.6 + ((seed >> (i % 18)) % 3),
  }));

  const body = (() => {
    switch (scene) {
      case "phone":
        return (<g><rect x="168" y="14" width="64" height="118" rx="12" fill="#0b0f1a" stroke={c1} strokeWidth="3" /><polygon points="192,58 192,88 218,73" fill={c1} /><rect x="180" y="104" width="40" height="6" rx="3" fill={soft} /></g>);
      case "wrapped":
        return (<g><rect x="150" y="12" width="100" height="126" rx="14" fill="#0b0f1a" stroke={c1} strokeWidth="3" /><text x="200" y="48" textAnchor="middle" fontSize="20" fontWeight="900" fill="#fff">2026</text><text x="200" y="64" textAnchor="middle" fontSize="9" fontWeight="800" fill={soft}>WRAPPED</text>{[0, 1, 2, 3].map((i) => (<rect key={i} x={166 + i * 20} y={124 - (24 + bars[i])} width="14" height={24 + bars[i]} rx="4" fill={i % 2 ? c2 : c1} />))}</g>);
      case "captions":
        return (<g>{["오늘", "핵심은", "이것"].map((w, i) => (<g key={w}><rect x={78 + i * 86} y="72" width="74" height="34" rx="8" fill={i === 1 ? c1 : "#ffffff22"} /><text x={115 + i * 86} y="95" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff">{w}</text></g>))}<rect x="60" y="34" width="280" height="8" rx="4" fill="#ffffff33" /><rect x="60" y="34" width="170" height="8" rx="4" fill={c2} /></g>);
      case "countdown":
        return (<g><circle cx="200" cy="74" r="52" fill="none" stroke={c1} strokeWidth="7" strokeDasharray="245 82" strokeLinecap="round" transform="rotate(-90 200 74)" /><text x="200" y="92" textAnchor="middle" fontSize="46" fontWeight="900" fill="#fff">03</text></g>);
      case "lower":
      case "alpha":
        return (<g>{scene === "alpha" && Array.from({ length: 40 }, (_, i) => (<rect key={i} x={(i % 10) * 40} y={Math.floor(i / 10) * 38} width="40" height="38" fill={i % 2 ? "#ffffff14" : "#00000022"} />))}<rect x="36" y="96" width="230" height="40" rx="6" fill="#0b0f1acc" /><rect x="36" y="96" width="7" height="40" fill={c1} /><rect x="56" y="106" width="110" height="9" rx="4" fill="#fff" /><rect x="56" y="120" width="74" height="7" rx="3" fill={soft} /></g>);
      case "chat":
        return (<g>{[0, 1, 2].map((i) => (<rect key={i} x={i % 2 ? 205 : 55} y={22 + i * 42} width={128 - i * 14} height="30" rx="15" fill={i % 2 ? c1 : "#ffffff2a"} />))}<circle cx="78" cy="132" r="4" fill={soft} /><circle cx="94" cy="132" r="4" fill={soft} opacity=".6" /><circle cx="110" cy="132" r="4" fill={soft} opacity=".3" /></g>);
      case "audiogram":
        return (<g><circle cx="86" cy="62" r="30" fill={c2} /><path d="M70 80 C74 62 98 62 102 80Z M78 56 a8 8 0 1 1 16 0" fill="#fff" />{bars.concat(bars).slice(0, 14).map((h, i) => (<rect key={i} x={138 + i * 17} y={62 - h / 3} width="9" height={h * 0.66} rx="4" fill={i % 4 === 0 ? c2 : c1} />))}<rect x="64" y="104" width="272" height="12" rx="6" fill="#ffffff2a" /><rect x="64" y="104" width="150" height="12" rx="6" fill={c1} /></g>);
      case "beatcut":
        return (<g>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (<line key={i} x1={52 + i * 42} y1="30" x2={52 + i * 42} y2={i % 2 ? 54 : 70} stroke={soft} strokeWidth="4" strokeLinecap="round" />))}{[0, 1, 2, 3].map((i) => (<rect key={i} x={52 + i * 84} y="86" width="76" height="34" rx="6" fill={i % 2 ? c2 : c1} />))}{[1, 2, 3].map((i) => (<path key={i} d={`M${52 + i * 84 - 4} 82 L${52 + i * 84 - 4} 124`} stroke="#fff" strokeWidth="3" />))}</g>);
      case "music":
        return (<g>{[0, 1, 2, 3, 4].map((i) => (<line key={i} x1="46" y1={44 + i * 14} x2="354" y2={44 + i * 14} stroke="#ffffff55" strokeWidth="2" />))}{[[90, 72], [140, 58], [190, 86], [240, 44], [290, 72]].map(([x, y], i) => (<g key={i}><ellipse cx={x} cy={y} rx="9" ry="7" fill={i % 2 ? c2 : c1} /><line x1={x + 8} y1={y} x2={x + 8} y2={y - 34} stroke="#fff" strokeWidth="3" /></g>))}</g>);
      case "intro":
        return (<g><circle cx="200" cy="66" r="38" fill="none" stroke={c1} strokeWidth="6" /><polygon points="188,48 188,84 220,66" fill="#fff" /><rect x="120" y="118" width="160" height="9" rx="4" fill={soft} /></g>);
      case "kenburns":
        return (<g transform="translate(0 -12)">{[0, 1, 2].map((i) => (<rect key={i} x={86 + i * 22} y={26 + i * 10} width="170" height="92" rx="8" fill={`hsl(${(hue + i * 50) % 360} 70% ${42 + i * 8}%)`} stroke="#fff" strokeWidth="3" />))}<polygon points="130,128 190,74 232,108 270,84 300,128" fill="#ffffff55" /><path d="M300 46 L342 24 M342 24 L330 24 M342 24 L342 36" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /><circle cx="336" cy="112" r="5" fill={c2} /><circle cx="352" cy="112" r="5" fill="#ffffff66" /><circle cx="320" cy="112" r="5" fill="#ffffff66" /></g>);
      case "product":
        return (<g><rect x="92" y="22" width="216" height="104" rx="12" fill="#0b0f1a" stroke={c1} strokeWidth="3" /><circle cx="262" cy="52" r="17" fill={c2} /><polygon points="92,126 168,66 224,104 262,78 308,126" fill={c1} opacity=".75" /><circle cx="238" cy="96" r="7" fill="#fff" /><path d="M238 96 l14 18 l-8 1 l4 9 l-6 3 l-4 -9 l-7 6 z" fill="#fff" /></g>);
      case "promo":
        return (<g><circle cx="150" cy="72" r="50" fill={c1} /><text x="150" y="88" textAnchor="middle" fontSize="34" fontWeight="900" fill="#fff">-50%</text><rect x="228" y="48" width="116" height="14" rx="7" fill="#ffffff55" /><line x1="228" y1="62" x2="344" y2="48" stroke={c2} strokeWidth="5" /><rect x="228" y="84" width="92" height="30" rx="15" fill={c2} /><text x="274" y="105" textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">지금 구매</text></g>);
      case "adgrid":
        return (<g>{[0, 1, 2, 3, 4, 5].map((i) => (<rect key={i} x={52 + (i % 3) * 104} y={24 + Math.floor(i / 3) * 62} width="88" height="50" rx="9" fill={`hsl(${(hue + i * 42) % 360} 80% 55%)`} opacity={0.55 + i * 0.08} />))}</g>);
      case "launch":
        return (<g><path d="M200 18 C228 48 232 86 218 116 L182 116 C168 86 172 48 200 18Z" fill={c1} /><circle cx="200" cy="66" r="14" fill="#fff" /><path d="M182 104 L150 132 L186 126Z M218 104 L250 132 L214 126Z" fill={c2} /><path d="M190 122 Q200 150 210 122Z" fill="#ffd166" /></g>);
      case "stars":
        return (<g><text x="200" y="66" textAnchor="middle" fontSize="38" fill="#ffd166">★★★★★</text><rect x="84" y="86" width="232" height="10" rx="5" fill="#ffffff66" /><rect x="124" y="106" width="152" height="10" rx="5" fill="#ffffff44" /></g>);
      case "manim":
        return (<g><line x1="56" y1="76" x2="344" y2="76" stroke="#ffffff66" strokeWidth="2" /><line x1="104" y1="20" x2="104" y2="132" stroke="#ffffff66" strokeWidth="2" /><path d={`M104 76 ${Array.from({ length: 24 }, (_, i) => `L${104 + (i + 1) * 9.5} ${76 - Math.sin((i + 1) * 0.4) * 38}`).join(" ")}`} fill="none" stroke={c1} strokeWidth="5" strokeLinecap="round" /><text x="250" y="124" fontSize="22" fontStyle="italic" fill="#fff">e^(iπ)+1=0</text><circle cx="180" cy="36" r="6" fill={c2} /></g>);
      case "chart":
        return (<g><line x1="52" y1="128" x2="356" y2="128" stroke="#ffffff55" strokeWidth="3" />{bars.slice(0, 6).map((h, i) => (<rect key={i} x={70 + i * 46} y={128 - h - 12} width="30" height={h + 12} rx="5" fill={i === 5 ? c2 : c1} />))}<path d="M66 104 L128 78 L190 88 L252 50 L332 30" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>);
      case "infographic":
        return (<g>{[0, 1, 2].map((i) => (<g key={i}><circle cx={96 + i * 104} cy="58" r="30" fill={i === 1 ? c2 : c1} /><text x={96 + i * 104} y="67" textAnchor="middle" fontSize="22" fontWeight="900" fill="#fff">{[12, 86, 4][i]}</text><rect x={62 + i * 104} y="104" width="68" height="8" rx="4" fill="#ffffff55" /></g>))}</g>);
      case "deck":
        return (<g><rect x="92" y="20" width="216" height="92" rx="8" fill="#f8fafc" /><rect x="112" y="38" width="120" height="10" rx="4" fill={c1} /><rect x="112" y="58" width="150" height="7" rx="3" fill="#94a3b8" /><rect x="112" y="72" width="104" height="7" rx="3" fill="#94a3b8" /><rect x="236" y="68" width="52" height="34" rx="4" fill={c2} opacity=".85" />{bars.slice(0, 10).map((h, i) => (<rect key={i} x={150 + i * 18} y={134 - h / 6} width="10" height={h / 3} rx="4" fill={i < 6 ? c1 : "#ffffff44"} />))}</g>);
      case "storyboard":
        return (<g>{[0, 1, 2].map((i) => (<g key={i}><rect x={44 + i * 112} y={34 + (i % 2) * 16} width="96" height="72" rx="9" fill="#ffffff18" stroke={i === 1 ? c2 : c1} strokeWidth="3" /><rect x={58 + i * 112} y={50 + (i % 2) * 16} width="52" height="8" rx="4" fill="#fff" /><rect x={58 + i * 112} y={68 + (i % 2) * 16} width="68" height="6" rx="3" fill="#ffffff66" /></g>))}</g>);
      case "repo":
        return (<g><rect x="64" y="18" width="272" height="106" rx="12" fill="#0b0f1a" stroke={c1} strokeWidth="3" /><text x="84" y="46" fontSize="17" fontWeight="800" fill="#fff" fontFamily="monospace">owner/repo</text><text x="268" y="46" fontSize="15" fontWeight="800" fill="#ffd166">★ 1.2k</text><path d="M86 62 h20 M86 80 h20 M86 98 h20" stroke={soft} strokeWidth="5" strokeLinecap="round" />{[0, 1, 2].map((i) => (<rect key={i} x="114" y={58 + i * 18} width={110 - i * 16} height="8" rx="4" fill={i % 2 ? c2 : c1} />))}<polygon points="262,70 262,100 288,85" fill="#fff" /></g>);
      case "code":
        return (<g><rect x="62" y="20" width="276" height="112" rx="12" fill="#0b0f1a" /><circle cx="84" cy="38" r="6" fill="#ff5f57" /><circle cx="104" cy="38" r="6" fill="#febc2e" /><circle cx="124" cy="38" r="6" fill="#28c840" />{[0, 1, 2, 3].map((i) => (<rect key={i} x={84 + (i % 2) * 26} y={58 + i * 17} width={150 - i * 22} height="8" rx="4" fill={i % 2 ? c2 : c1} />))}</g>);
      case "diagram":
        return (<g><path d="M92 76 H168 M232 76 H308 M200 44 V104" stroke={soft} strokeWidth="4" />{[[92, 76], [200, 44], [200, 108], [308, 76]].map(([x, y], i) => (<circle key={i} cx={x} cy={y} r="24" fill={i % 2 ? c2 : c1} />))}</g>);
      case "whiteboard":
        return (<g><rect x="48" y="18" width="304" height="116" rx="8" fill="#f8fafc" /><path d="M84 104 C130 34 176 122 222 52 C248 16 286 44 318 34" fill="none" stroke={c1} strokeWidth="6" strokeLinecap="round" /><circle cx="118" cy="58" r="17" fill="none" stroke={c2} strokeWidth="5" /></g>);
      case "iso":
        return (<g>{[0, 1, 2].map((i) => (<g key={i} transform={`translate(0 ${-i * 22})`}><polygon points="200,92 262,122 200,152 138,122" fill={i % 2 ? c2 : c1} opacity={0.5 + i * 0.22} /><polygon points="138,122 200,152 200,160 138,130" fill="#00000055" /></g>))}<path d="M280 36 L312 52 M312 52 L300 54 M312 52 L308 40" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /></g>);
      case "cube3d":
        return (<g fill="none" stroke={c1} strokeWidth="4" strokeLinejoin="round"><polygon points="170,40 250,40 250,110 170,110" /><polygon points="198,22 278,22 278,92 198,92" stroke={soft} /><path d="M170 40 L198 22 M250 40 L278 22 M250 110 L278 92 M170 110 L198 92" stroke={c2} /><ellipse cx="224" cy="124" rx="96" ry="16" stroke="#ffffff55" strokeDasharray="6 8" /><circle cx="320" cy="124" r="7" fill="#fff" stroke="none" /></g>);
      case "map":
        return (<g><path d="M40 118 C110 60 150 122 214 70 C262 32 310 66 362 34" fill="none" stroke={c1} strokeWidth="6" strokeDasharray="12 9" strokeLinecap="round" /><path d="M330 18 a20 20 0 1 1 -0.1 0 M330 34 L330 62" fill={c2} /><circle cx="330" cy="38" r="8" fill="#fff" /><circle cx="52" cy="114" r="9" fill="#fff" /></g>);
      case "aeproj":
        return (<g><rect x="56" y="20" width="288" height="110" rx="10" fill="#0b0f1a" stroke={c1} strokeWidth="3" /><rect x="68" y="30" width="60" height="90" rx="6" fill="#ffffff12" /><text x="98" y="86" textAnchor="middle" fontSize="30" fontWeight="900" fill={c2}>Ae</text>{[0, 1, 2].map((i) => (<g key={i}><rect x="140" y={34 + i * 28} width="192" height="16" rx="4" fill="#ffffff14" /><path d={`M${158 + i * 30} ${42 + i * 28} l6 -6 l6 6 l-6 6z M${230 + i * 20} ${42 + i * 28} l6 -6 l6 6 l-6 6z`} fill={i % 2 ? c2 : c1} /></g>))}<text x="148" y="122" fontSize="10" fill={soft} fontFamily="monospace">wiggle(2,30)</text></g>);
      case "timeline":
        return (<g>{[0, 1, 2, 3].map((i) => (<g key={i}><rect x="48" y={30 + i * 27} width="304" height="17" rx="5" fill="#ffffff16" /><rect x={66 + i * 38} y={30 + i * 27} width={128 - i * 14} height="17" rx="5" fill={i % 2 ? c2 : c1} /></g>))}<line x1="212" y1="18" x2="212" y2="140" stroke="#fff" strokeWidth="3" /></g>);
      case "fps":
        return (<g><path d="M104 112 A104 104 0 0 1 296 112" fill="none" stroke="#ffffff33" strokeWidth="16" strokeLinecap="round" /><path d="M104 112 A104 104 0 0 1 282 72" fill="none" stroke={c1} strokeWidth="16" strokeLinecap="round" /><text x="200" y="108" textAnchor="middle" fontSize="42" fontWeight="900" fill="#fff">60</text><text x="200" y="132" textAnchor="middle" fontSize="15" fill={soft}>FPS</text></g>);
      case "transition":
        return (<g><rect x="52" y="28" width="150" height="96" rx="12" fill={c1} opacity=".75" /><rect x="198" y="28" width="150" height="96" rx="12" fill={c2} opacity=".9" /><path d="M176 76 H226 M212 60 L228 76 L212 92" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" /></g>);
      case "accessible":
        return (<g><circle cx="200" cy="42" r="17" fill="#fff" /><path d="M200 60 V96 M158 74 H242 M200 96 L168 132 M200 96 L234 132" stroke="#fff" strokeWidth="11" strokeLinecap="round" /><circle cx="200" cy="76" r="58" fill="none" stroke={c1} strokeWidth="6" /></g>);
      case "toggle":
        return (<g><rect x="118" y="48" width="164" height="58" rx="29" fill={c1} /><circle cx="250" cy="77" r="23" fill="#fff" /><rect x="150" y="122" width="100" height="10" rx="5" fill="#ffffff55" /></g>);
      case "glass":
        return (<g><circle cx="146" cy="62" r="42" fill={c2} /><circle cx="258" cy="94" r="36" fill={c1} /><rect x="104" y="34" width="192" height="86" rx="20" fill="#ffffff2e" stroke="#ffffff88" strokeWidth="2" /><path d="M122 104 L238 42" stroke="#ffffffaa" strokeWidth="10" strokeLinecap="round" /></g>);
      case "svgpath":
        return (<g><path d="M54 116 C130 16 196 150 264 52 C292 12 330 34 352 26" fill="none" stroke={c1} strokeWidth="7" strokeLinecap="round" /><circle cx="264" cy="52" r="11" fill="#fff" /><circle cx="54" cy="116" r="8" fill={c2} /></g>);
      case "lottie":
        return (<g><circle cx="200" cy="74" r="48" fill="none" stroke={c1} strokeWidth="8" strokeDasharray="70 34" strokeLinecap="round" /><polygon points="188,54 188,94 224,74" fill="#fff" /></g>);
      case "ascii":
        return (<g fontFamily="monospace" fontSize="19" fill={soft}>{["# . : * # .", ". * # : . #", ": . # * : .", "* : . # . *"].map((t, i) => (<text key={t} x="104" y={34 + i * 24}>{t}</text>))}</g>);
      case "easing":
        return (<g><path d="M58 126 C150 126 170 26 342 26" fill="none" stroke={c1} strokeWidth="7" strokeLinecap="round" /><line x1="58" y1="126" x2="342" y2="126" stroke="#ffffff44" strokeWidth="3" /><circle cx="238" cy="52" r="11" fill="#fff" /></g>);
      case "palette":
        return (<g>{[0, 1, 2, 3, 4].map((i) => (<rect key={i} x={62 + i * 58} y="34" width="48" height="84" rx="10" fill={`hsl(${(hue + i * 36) % 360} 82% ${52 + i * 5}%)`} />))}</g>);
      case "composition":
        return (<g><rect x="58" y="22" width="284" height="108" fill="none" stroke="#ffffff66" strokeWidth="3" /><path d="M153 22 V130 M247 22 V130 M58 58 H342 M58 94 H342" stroke="#ffffff44" strokeWidth="2" /><circle cx="247" cy="58" r="24" fill={c1} /></g>);
      case "direction":
        return (<g><circle cx="200" cy="76" r="54" fill="none" stroke="#ffffff55" strokeWidth="3" /><circle cx="200" cy="76" r="34" fill="none" stroke={c1} strokeWidth="4" /><circle cx="200" cy="76" r="10" fill={c2} /><path d="M200 8 V34 M200 118 V144 M128 76 H154 M246 76 H272" stroke={soft} strokeWidth="5" strokeLinecap="round" /></g>);
      case "logo":
        return (<g><path d="M200 24 L238 92 L312 92 L252 128 L274 196 L200 152 L126 196 L148 128 L88 92 L162 92Z" transform="scale(.72) translate(78 -6)" fill={c1} /><circle cx="200" cy="76" r="58" fill="none" stroke={soft} strokeWidth="3" strokeDasharray="8 8" /></g>);
      case "sdf":
        return (<g>{Array.from({ length: 60 }, (_, i) => { const x = (i % 10) * 36 + 22; const y = Math.floor(i / 10) * 20 + 16; const d = Math.hypot(x - 200, y - 74); return (<rect key={i} x={x - 16} y={y - 9} width="32" height="18" rx="3" fill={`hsl(${(hue + d * 1.6) % 360} 80% ${28 + Math.max(0, 40 - d / 2)}%)`} />); })}<circle cx="200" cy="74" r="40" fill="none" stroke="#fff" strokeWidth="3" /><text x="200" y="80" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily="monospace">gl_FragColor</text></g>);
      case "aurora":
        return (<g>{[0, 1, 2, 3].map((i) => (<path key={i} d={`M0 ${52 + i * 24} C90 ${14 + i * 22} 170 ${96 + i * 8} 250 ${48 + i * 20} C310 ${16 + i * 18} 360 ${62 + i * 16} 400 ${38 + i * 20} L400 150 L0 150Z`} fill={`hsl(${(hue + i * 34) % 360} 85% 58%)`} opacity={0.32 + i * 0.16} />))}</g>);
      case "kinetic":
        return (<g fontWeight="900" fill="#fff"><text x="58" y="72" fontSize="44" transform="rotate(-4 58 72)">움직이는</text><text x="150" y="122" fontSize="44" fill={c1} transform="rotate(3 150 122)">글자!</text></g>);
      case "tokens":
        return (<g><path d="M60 118 C130 118 150 28 220 28" fill="none" stroke={c1} strokeWidth="6" strokeLinecap="round" /><line x1="60" y1="118" x2="220" y2="118" stroke="#ffffff44" strokeWidth="3" />{[0, 1, 2].map((i) => (<g key={i}><rect x="250" y={28 + i * 34} width="90" height="24" rx="8" fill="#ffffff1c" stroke={i === 1 ? c2 : c1} strokeWidth="2" /><text x="262" y={45 + i * 34} fontSize="12" fontFamily="monospace" fill="#fff">{["ease.out", "dur.300", "logo.min"][i]}</text></g>))}</g>);
      case "ratios":
        return (<g>{[[16, 9, 52], [9, 16, 168], [1, 1, 244]].map(([w, h, x], i) => { const k = 6; const ww = w === 16 ? 96 : w === 9 ? 54 : 62; const hh = h === 9 ? 54 : h === 16 ? 96 : 62; return (<g key={i}><rect x={x} y={76 - hh / 2} width={ww} height={hh} rx="6" fill="#ffffff1c" stroke={i === 1 ? c2 : c1} strokeWidth="3" /><text x={x + ww / 2} y={80} textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">{`${w}:${h}`}</text>{k > 0 && null}</g>); })}<rect x="300" y="26" width="52" height="14" rx="7" fill={c1} /><text x="326" y="37" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">1080p</text></g>);
      case "brief":
        return (<g><rect x="122" y="16" width="156" height="120" rx="10" fill="#f8fafc" />{[0, 1, 2, 3].map((i) => (<g key={i}><rect x="142" y={38 + i * 24} width="14" height="14" rx="4" fill={i < 3 ? c1 : "#cbd5e1"} />{i < 3 && <path d={`M145 ${45 + i * 24} l4 4 l7 -8`} stroke="#fff" strokeWidth="3" fill="none" />}<rect x="166" y={41 + i * 24} width={86 - i * 12} height="8" rx="4" fill="#94a3b8" /></g>))}</g>);
      case "pricing":
        return (<g><rect x="128" y="18" width="144" height="116" rx="12" fill="#0b0f1a" stroke={c1} strokeWidth="3" /><text x="200" y="62" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff">₩</text>{[0, 1, 2].map((i) => (<rect key={i} x={150 + i * 38} y="82" width="28" height="28" rx="7" fill={i === 1 ? c2 : "#ffffff2a"} />))}</g>);
      case "revisions":
        return (<g><rect x="66" y="30" width="220" height="72" rx="14" fill="#ffffff20" /><path d="M110 102 L96 132 L146 104Z" fill="#ffffff20" /><rect x="92" y="54" width="150" height="9" rx="4" fill="#fff" /><rect x="92" y="74" width="104" height="9" rx="4" fill={soft} /><circle cx="316" cy="46" r="24" fill={c2} /><text x="316" y="55" textAnchor="middle" fontSize="22" fontWeight="900" fill="#fff">3</text></g>);
      case "particles":
        return (<g>{dots.map((d, i) => (<circle key={i} cx={d.x} cy={d.y} r={d.r + 1} fill={i % 3 ? c1 : c2} opacity={0.45 + (i % 5) * 0.12} />))}<path d="M40 126 C140 70 260 116 364 42" stroke={soft} strokeWidth="3" fill="none" strokeDasharray="5 8" /></g>);
      case "illustration":
        return (<g><circle cx="292" cy="44" r="24" fill="#ffd166" /><path d="M36 132 L128 62 L196 112 L252 70 L366 132Z" fill={c1} opacity=".85" /><path d="M92 132 L176 84 L238 132Z" fill={c2} opacity=".8" /></g>);
      case "canvas":
        return (<g><rect x="54" y="22" width="292" height="108" rx="10" fill="#fff7ed" /><path d="M76 112 C128 42 176 118 228 58 C262 20 304 54 330 40" fill="none" stroke="#1f2937" strokeWidth="6" strokeLinecap="round" /><circle cx="286" cy="96" r="20" fill={c1} /></g>);
      case "broll":
        return (<g><rect x="42" y="26" width="150" height="100" rx="12" fill={c1} opacity=".8" /><circle cx="117" cy="66" r="24" fill="#fff" /><path d="M78 126 C88 96 146 96 156 126Z" fill="#fff" /><rect x="212" y="26" width="146" height="100" rx="12" fill="#ffffff1c" stroke={c2} strokeWidth="3" /><path d="M236 102 L268 62 L296 88 L318 56 L340 102Z" fill={c2} /></g>);
      case "avatar":
        return (<g><circle cx="200" cy="62" r="36" fill={soft} /><path d="M132 140 C142 104 258 104 268 140Z" fill={c1} /><path d="M164 54 a36 36 0 0 1 72 0" fill="none" stroke={c2} strokeWidth="8" /><rect x="228" y="82" width="10" height="30" rx="5" fill={c2} /></g>);
      default:
        return (<g>{dots.map((d, i) => (<circle key={i} cx={d.x} cy={d.y} r={d.r + 2} fill={i % 2 ? c1 : c2} />))}</g>);
    }
  })();

  return (
    <svg viewBox="0 0 400 150" className="h-full w-full" role="img" aria-label={`${name} 대표 화면`}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(${hue} 62% 16%)`} />
          <stop offset="100%" stopColor={`hsl(${hue2} 62% 26%)`} />
        </linearGradient>
      </defs>
      <rect width="400" height="150" fill={`url(#${gid})`} />
      <circle cx={330 + rnd(1) * 40} cy={18 + rnd(2) * 30} r="54" fill={c1} opacity="0.16" />
      <circle cx={30 + rnd(3) * 50} cy={122 + rnd(4) * 20} r="44" fill={c2} opacity="0.14" />
      {body}
      <rect x="12" y="120" width={Math.min(210, 34 + name.length * 7.4)} height="20" rx="10" fill="#00000055" />
      <text x="22" y="134" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#ffffffdd">
        {name}
      </text>
      <text x="388" y="24" textAnchor="end" fontSize="10" fontWeight="700" fill="#ffffff99">
        {packTitle}
      </text>
    </svg>
  );
}

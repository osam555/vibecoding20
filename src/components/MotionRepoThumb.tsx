// 저장소별 대표 썸네일. 항목마다 모티프·색·이름표가 달라 서로 겹치지 않는다.
type Props = { name: string; repo: string; motif: string; category: string };

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export default function MotionRepoThumb({ name, repo, motif, category }: Props) {
  const seed = hash(repo);
  const hue = seed % 360;
  const hue2 = (hue + 60 + (seed % 80)) % 360;
  const c1 = `hsl(${hue} 85% 62%)`;
  const c2 = `hsl(${hue2} 85% 58%)`;
  const soft = `hsl(${hue} 70% 80%)`;
  const gid = `r${seed.toString(36)}`;
  const bars = Array.from({ length: 7 }, (_, i) => 22 + ((seed >> (i % 18)) % 58));
  const dots = Array.from({ length: 18 }, (_, i) => ({
    x: 18 + ((seed * (i + 5)) % 364),
    y: 14 + ((seed * (i + 9)) % 104),
  }));

  const body = (() => {
    switch (motif) {
      case "react":
        return (<g fill="none" stroke={c1} strokeWidth="5"><ellipse cx="200" cy="72" rx="86" ry="34" /><ellipse cx="200" cy="72" rx="86" ry="34" transform="rotate(60 200 72)" /><ellipse cx="200" cy="72" rx="86" ry="34" transform="rotate(120 200 72)" /><circle cx="200" cy="72" r="13" fill={c2} stroke="none" /></g>);
      case "plugin":
        return (<g><path d="M150 34 h44 a18 18 0 1 1 36 0 h20 v44 a18 18 0 1 0 0 36 h-20 v22 h-80 z" fill={c1} /><path d="M150 34 v102 h-34 a18 18 0 1 1 0-36 h34" fill={c2} opacity=".85" /></g>);
      case "html":
        return (<g fontFamily="monospace" fontWeight="900"><text x="92" y="96" fontSize="64" fill={c1}>&lt;/&gt;</text><rect x="232" y="40" width="104" height="64" rx="10" fill="#0b0f1a" stroke={c2} strokeWidth="3" /><polygon points="272,56 272,88 300,72" fill="#fff" /></g>);
      case "timeline":
        return (<g>{[0, 1, 2].map((i) => (<g key={i}><rect x="48" y={34 + i * 34} width="304" height="20" rx="6" fill="#ffffff16" /><rect x={62 + i * 52} y={34 + i * 34} width={150 - i * 24} height="20" rx="6" fill={i % 2 ? c2 : c1} /></g>))}<line x1="238" y1="22" x2="238" y2="132" stroke="#fff" strokeWidth="3" /></g>);
      case "heart":
        return (<g><path d="M200 122 C120 84 104 44 140 30 C168 20 192 38 200 56 C208 38 232 20 260 30 C296 44 280 84 200 122Z" fill={c1} /><path d="M128 76 H176 L192 52 L214 98 L228 76 H276" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g>);
      case "engine":
        return (<g>{["Manim", "Remotion", "GSAP", "Three"].map((t, i) => (<g key={t}><rect x={54 + (i % 2) * 150} y={26 + Math.floor(i / 2) * 44} width="136" height="34" rx="9" fill={i % 3 ? c1 : c2} opacity=".85" /><text x={122 + (i % 2) * 150} y={48 + Math.floor(i / 2) * 44} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">{t}</text></g>))}<rect x="54" y="112" width="286" height="6" rx="3" fill="#ffffff2a" /><text x="347" y="118" fontSize="9" fill={soft} fontFamily="monospace">ffmpeg</text></g>);
      case "studio":
        return (<g>{[0, 1, 2, 3, 4, 5].map((i) => (<rect key={i} x={54 + (i % 3) * 104} y={26 + Math.floor(i / 3) * 58} width="88" height="46" rx="9" fill={`hsl(${(hue + i * 38) % 360} 82% 55%)`} opacity={0.55 + i * 0.08} />))}<circle cx="200" cy="74" r="20" fill="#0b0f1a" /><polygon points="192,62 192,86 214,74" fill="#fff" /></g>);
      case "workflow":
        return (<g><path d="M76 104 C140 104 140 44 200 44 C260 44 260 104 324 104" stroke={soft} strokeWidth="5" fill="none" />{[[76,104],[200,44],[324,104]].map(([x,y],i)=>(<circle key={i} cx={x} cy={y} r="20" fill={i%2?c2:c1} />))}</g>);
      case "voice":
        return (<g>{bars.concat(bars.slice().reverse()).map((h, i) => (<rect key={i} x={52 + i * 22} y={74 - h / 2} width="11" height={h} rx="5" fill={i % 3 ? c1 : c2} />))}</g>);
      case "diagram":
        return (<g><rect x="60" y="40" width="80" height="34" rx="8" fill={c1} /><rect x="260" y="40" width="80" height="34" rx="8" fill={c2} /><rect x="160" y="90" width="80" height="34" rx="8" fill="#ffffff2a" stroke={soft} strokeWidth="2" /><path d="M140 57 H260 M100 74 V107 H160 M300 74 V107 H240" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /></g>);
      case "vector":
        return (<g><path d="M84 112 L168 44 L238 92 L322 36" fill="none" stroke={c1} strokeWidth="6" />{[[84, 112], [168, 44], [238, 92], [322, 36]].map(([x, y], i) => (<circle key={i} cx={x} cy={y} r="13" fill={i % 2 ? c2 : "#fff"} />))}</g>);
      case "promo":
        return (<g><circle cx="148" cy="72" r="48" fill={c1} /><text x="148" y="88" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff">NEW</text><rect x="224" y="44" width="118" height="14" rx="7" fill="#ffffff55" /><rect x="224" y="78" width="92" height="30" rx="15" fill={c2} /></g>);
      case "catalog2":
        return (<g>{["GSAP", "Rive", "Lottie", "3D", "Remotion"].map((t, i) => (<g key={t}><rect x="56" y={20 + i * 22} width={150 + (i % 3) * 36} height="16" rx="8" fill={i % 2 ? c2 : c1} opacity=".85" /><text x="68" y={32 + i * 22} fontSize="10" fontWeight="800" fill="#fff">{t}</text></g>))}<rect x="276" y="22" width="68" height="96" rx="10" fill="#ffffff18" stroke={soft} strokeWidth="2" /><path d="M290 44 l10 10 l16 -18 M290 72 l10 10 l16 -18 M290 100 l10 10 l16 -18" stroke="#fff" strokeWidth="4" fill="none" /></g>);
      case "catalog":
        return (<g>{[0, 1, 2, 3].map((i) => (<g key={i}><rect x={58 + i * 76} y={34 + (i % 2) * 14} width="60" height="84" rx="8" fill={i % 2 ? c2 : c1} opacity={0.65 + i * 0.1} /><rect x={70 + i * 76} y={52 + (i % 2) * 14} width="36" height="7" rx="3" fill="#fff" /></g>))}</g>);
      case "recipes":
        return (<g>{[0, 1, 2].map((i) => (<g key={i}><rect x={58 + i * 96} y="30" width="84" height="56" rx="10" fill="#0b0f1a" stroke={i === 1 ? c2 : c1} strokeWidth="3" /><circle cx={100 + i * 96} cy="58" r={8 + i * 4} fill={i === 1 ? c2 : c1} /></g>))}<rect x="58" y="100" width="280" height="12" rx="6" fill="#ffffff22" /><rect x="58" y="100" width="190" height="12" rx="6" fill={soft} /></g>);
      case "ui":
        return (<g><rect x="74" y="24" width="252" height="102" rx="14" fill="#0b0f1a" stroke={c1} strokeWidth="3" /><rect x="94" y="44" width="96" height="12" rx="6" fill="#fff" /><rect x="94" y="72" width="70" height="30" rx="15" fill={c2} /><circle cx="272" cy="82" r="24" fill={c1} /></g>);
      case "loom":
        return (<g strokeWidth="7">{[0, 1, 2, 3, 4].map((i) => (<path key={i} d={`M${70 + i * 58} 18 C ${40 + i * 58} 70 ${100 + i * 58} 82 ${70 + i * 58} 132`} fill="none" stroke={`hsl(${(hue + i * 34) % 360} 82% 60%)`} />))}</g>);
      case "korean":
        return (<g fontWeight="900"><text x="62" y="78" fontSize="52" fill="#fff">대본</text><path d="M196 62 H248 M232 46 L250 62 L232 78" stroke={c1} strokeWidth="7" fill="none" strokeLinecap="round" /><rect x="268" y="28" width="62" height="96" rx="12" fill="#0b0f1a" stroke={c2} strokeWidth="3" /><polygon points="290,62 290,92 316,77" fill={c2} /></g>);
      case "chalk":
        return (<g><rect x="50" y="18" width="300" height="100" rx="8" fill="#14301f" stroke="#ffffff55" strokeWidth="3" /><text x="72" y="62" fontSize="30" fontStyle="italic" fill="#fff">a² + b² = c²</text><path d="M72 84 L160 84 L160 40 Z" fill="none" stroke={c1} strokeWidth="4" /><path d="M250 100 l30 0" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></g>);
      case "math":
        return (<g><path d="M54 122 C130 122 150 30 346 30" fill="none" stroke={c1} strokeWidth="7" strokeLinecap="round" /><text x="238" y="112" fontSize="34" fontStyle="italic" fill="#fff">∫ f(x)</text><circle cx="222" cy="62" r="10" fill={c2} /></g>);
      case "rag":
        return (<g><circle cx="168" cy="66" r="42" fill="none" stroke={c1} strokeWidth="9" /><line x1="200" y1="98" x2="258" y2="128" stroke={c1} strokeWidth="13" strokeLinecap="round" />{dots.slice(0, 8).map((d, i) => (<circle key={i} cx={120 + (d.x % 96)} cy={36 + (d.y % 60)} r="5" fill={i % 2 ? c2 : "#fff"} />))}</g>);
      case "revideo":
        return (<g><rect x="164" y="12" width="72" height="126" rx="14" fill="#0b0f1a" stroke={c1} strokeWidth="3" /><polygon points="190,52 190,92 224,72" fill={c2} /><text x="200" y="126" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">9:16</text></g>);
      case "hybrid":
        return (<g><rect x="60" y="30" width="120" height="82" rx="10" fill="#ffffff18" stroke={c1} strokeWidth="3" /><polygon points="238,36 286,62 238,88 190,62" fill={c2} /><polygon points="190,62 238,88 238,116 190,90" fill={c1} opacity=".85" /><polygon points="286,62 238,88 238,116 286,90" fill={soft} opacity=".85" /><path d="M170 72 H192" stroke="#fff" strokeWidth="4" /><polygon points="76,100 106,60 126,84 142,70 168,100" fill={c1} /></g>);
      case "cube":
        return (<g><polygon points="200,20 272,60 200,100 128,60" fill={c1} /><polygon points="128,60 200,100 200,138 128,98" fill={c2} opacity=".82" /><polygon points="272,60 200,100 200,138 272,98" fill={soft} opacity=".88" /></g>);
      case "blender":
        return (<g><circle cx="200" cy="74" r="52" fill="none" stroke={c1} strokeWidth="10" strokeDasharray="76 30" strokeLinecap="round" /><circle cx="200" cy="74" r="18" fill={c2} /><path d="M200 22 V52 M252 74 H222 M200 126 V96 M148 74 H178" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></g>);
      case "ae":
        return (<g><rect x="62" y="24" width="276" height="102" rx="12" fill="#0b0f1a" stroke={c1} strokeWidth="3" /><text x="92" y="92" fontSize="48" fontWeight="900" fill={c2}>Ae</text>{[0, 1, 2].map((i) => (<rect key={i} x={176 + i * 18} y={44 + i * 24} width={128 - i * 26} height="14" rx="5" fill={i % 2 ? c2 : c1} />))}</g>);
      case "gateway":
        return (<g><circle cx="200" cy="74" r="24" fill={c1} />{[[76, 36], [76, 112], [324, 36], [324, 112], [200, 24]].map(([x, y], i) => (<g key={i}><line x1="200" y1="74" x2={x} y2={y} stroke={soft} strokeWidth="4" /><circle cx={x} cy={y} r="16" fill={i % 2 ? c2 : "#fff"} /></g>))}</g>);
      case "lens":
        return (<g><circle cx="176" cy="72" r="50" fill="#ffffff14" stroke={c1} strokeWidth="7" /><path d="M140 104 L196 40" stroke="#ffffff88" strokeWidth="9" strokeLinecap="round" /><line x1="214" y1="110" x2="282" y2="132" stroke={c2} strokeWidth="15" strokeLinecap="round" /></g>);
      case "edit":
        return (<g>{[0, 1, 2].map((i) => (<rect key={i} x={52 + i * 104} y="42" width="88" height="62" rx="9" fill={i === 1 ? c2 : c1} opacity={0.6 + i * 0.18} />))}<path d="M200 22 V128" stroke="#fff" strokeWidth="4" strokeDasharray="8 7" /><circle cx="200" cy="30" r="9" fill="#fff" /></g>);
      default:
        return (<g>{dots.map((d, i) => (<circle key={i} cx={d.x} cy={d.y} r={3 + (i % 4)} fill={i % 2 ? c1 : c2} />))}</g>);
    }
  })();

  const label = repo.split("/")[1] ?? name;
  return (
    <svg viewBox="0 0 400 150" className="h-full w-full" role="img" aria-label={`${name} 대표 화면`}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(${hue} 62% 15%)`} />
          <stop offset="100%" stopColor={`hsl(${hue2} 62% 27%)`} />
        </linearGradient>
      </defs>
      <rect width="400" height="150" fill={`url(#${gid})`} />
      <circle cx={326 + (seed % 44)} cy={16 + (seed % 28)} r="52" fill={c1} opacity="0.16" />
      <circle cx={28 + (seed % 48)} cy={124} r="42" fill={c2} opacity="0.14" />
      {body}
      <rect x="12" y="120" width={Math.min(250, 36 + label.length * 7.2)} height="20" rx="10" fill="#00000055" />
      <text x="22" y="134" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#ffffffdd">{label}</text>
      <text x="388" y="24" textAnchor="end" fontSize="10" fontWeight="700" fill="#ffffff99">{category}</text>
    </svg>
  );
}

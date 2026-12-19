import React from "react";
import { useCurrentFrame } from "remotion";
import { Accent, Box, Chip, Stage, clamp01, pop } from "../kit";

const NODES: [string, number, number, string][] = [["클라이언트", 100, 250, "#38bdf8"], ["API", 560, 250, "#a78bfa"], ["DB", 1020, 130, "#34d399"], ["캐시", 1020, 370, "#fbbf24"]];
export const DiagramAnimation: React.FC = () => {
  const f = useCurrentFrame();
  const edge = (a: number, b: number, s: number) => {
    const [, x1, y1] = NODES[a], [, x2, y2] = NODES[b];
    return <line x1={x1 + 190} y1={y1 + 50} x2={x1 + 190 + (x2 - x1 - 190) * clamp01(f, s, s + 14)} y2={y1 + 50 + (y2 - y1) * clamp01(f, s, s + 14)} stroke="#e2e8f0" strokeWidth={6} strokeDasharray="14 10" />;
  };
  return (
    <Stage bg="radial-gradient(900px 500px at 50% 0,#4338ca,transparent 70%),#0a0a1e" tag={<><Accent color="#a5b4fc">노드·연결선</Accent> 시간순 공개</>}>
      <svg width={1600} height={600} style={{ position: "absolute", left: 0, top: 0 }}>{edge(0, 1, 26)}{edge(1, 2, 48)}{edge(1, 3, 56)}</svg>
      {NODES.map(([n, x, y, c], i) => (
        <Box key={n} x={x} y={y} w={190} h={100} style={{ borderRadius: 18, background: c, color: "#0b0b1a", fontSize: 36, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(f, [4, 20, 42, 50][i])})` }}>{n}</Box>
      ))}
      <Box x={560} y={420} style={{ fontSize: 30, color: "#c7d2fe", opacity: clamp01(f, 62, 76) }}>① 요청 → ② 조회 → ③ 응답</Box>
    </Stage>
  );
};

const PIPE = ["대본", "스토리보드", "장면", "자막 동기"];
export const ExplainerVideo: React.FC = () => {
  const f = useCurrentFrame();
  const a = Math.min(3, Math.floor(f / 22));
  return (
    <Stage bg="radial-gradient(900px 500px at 50% 100%,#166534,transparent 70%),#06130a" tag={<><Accent color="#86efac">메시지 하나</Accent> → 30~90초 내레이션 영상</>}>
      <Box x={90} y={120} w={1420} style={{ display: "flex", gap: 20 }}>
        {PIPE.map((p, i) => <div key={p} style={{ flex: 1, textAlign: "center", padding: "20px 0", borderRadius: 18, fontSize: 36, fontWeight: 900, background: i <= a ? "#16a34a" : "#ffffff12", border: i === a ? "4px solid #fde047" : "4px solid transparent" }}>{i + 1}. {p}</div>)}
      </Box>
      <Box x={90} y={250} w={820} h={290} style={{ borderRadius: 18, background: "linear-gradient(150deg,#14532d,#052e16)", border: "3px solid #ffffff33", overflow: "hidden" }}>
        <Box x={300} y={40} w={150} h={150} style={{ borderRadius: 75, background: "#fde047", opacity: 0.9 }} />
        <Box x={80} y={170} w={660} h={90} style={{ borderRadius: 14, background: "#0008", fontSize: 36, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", opacity: clamp01(f, 66, 78) }}>개념을 한 문장으로 설명합니다</Box>
      </Box>
      <Box x={960} y={280} style={{ fontSize: 34, lineHeight: 2, color: "#bbf7d0" }}>🎙 내레이션<br />🎞 장면 전환<br />💬 자막 싱크</Box>
    </Stage>
  );
};

export const IsometricAnimation: React.FC = () => {
  const f = useCurrentFrame();
  const ex = clamp01(f, 20, 70);
  const L = [["#38bdf8", "UI"], ["#a78bfa", "API"], ["#34d399", "DB"]];
  return (
    <Stage bg="radial-gradient(900px 500px at 70% 0,#0e7490,transparent 70%),#051318" tag={<><Accent color="#67e8f9">아이소메트릭</Accent> 층 쌓기 → 분해</>}>
      <Box x={640} y={320} style={{ width: 0, height: 0 }}>
        {L.map(([c, n], i) => (
          <div key={n} style={{ position: "absolute", left: -170, top: -170 - (i - 1) * (40 + ex * 110), width: 340, height: 340, background: c + "cc", border: "4px solid #fff9", borderRadius: 18, transform: "rotateX(60deg) rotateZ(45deg)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, fontWeight: 900, boxShadow: "0 30px 40px #0008" }}><span style={{ transform: "rotateZ(-45deg)" }}>{n}</span></div>
        ))}
      </Box>
      <Box x={1000} y={160} style={{ fontSize: 36, lineHeight: 2.1, color: "#a5f3fc" }}>2.5D 층 구조<br />분해 다이어그램<br />카메라 이동</Box>
    </Stage>
  );
};

export const RepoLaunchVideo: React.FC = () => {
  const f = useCurrentFrame();
  const line = Math.min(4, Math.floor(f / 16));
  return (
    <Stage bg="radial-gradient(900px 500px at 20% 0,#334155,transparent 70%),#080b11" tag={<><Accent color="#e2e8f0">README·코드</Accent>에서 만든 15~30초 런칭</>}>
      <Box x={70} y={110} w={720} h={430} style={{ borderRadius: 16, background: "#0d1117", border: "2px solid #30363d", padding: 26, fontFamily: "monospace", fontSize: 26, lineHeight: 1.9, color: "#c9d1d9" }}>
        <div style={{ color: "#8b949e" }}>README.md</div>
        {["# vibe-cli", "빠른 CLI 스캐폴더", "npx vibe init", "★ 1.2k stars", "MIT License"].map((t, i) => <div key={t} style={{ background: i === line ? "#1f6feb55" : "transparent", borderRadius: 6, paddingLeft: 8 }}>{i + 1}  {t}</div>)}
      </Box>
      <Box x={840} y={150} w={700} h={290} style={{ borderRadius: 18, background: "linear-gradient(135deg,#1e293b,#0f172a)", border: "3px solid #ffffff33", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
        <div style={{ fontSize: 76, fontWeight: 900, transform: `scale(${0.8 + 0.2 * pop(f, 10)})` }}>vibe-cli</div>
        <div style={{ fontSize: 32, color: "#94a3b8" }}>npx vibe init</div>
        <Chip size={26}>★ 1.2k</Chip>
      </Box>
      <Box x={840} y={470} style={{ fontSize: 26, color: "#94a3b8" }}>화면의 사실 → <b style={{ color: "#fff" }}>README.md:{line + 1}</b> 로 추적</Box>
    </Stage>
  );
};

export const WhiteboardAnimation: React.FC = () => {
  const f = useCurrentFrame();
  const d = (s: number, len: number) => 1 - clamp01(f, s, s + len);
  return (
    <Stage bg="#e2e8f0" tag={<span style={{ color: "#334155" }}><b style={{ color: "#2563eb" }}>손으로 그리는</b> 화이트보드</span>}>
      <Box x={60} y={90} w={1480} h={470} style={{ borderRadius: 20, background: "#f8fafc", border: "8px solid #94a3b8", boxShadow: "0 20px 50px #0004" }} />
      <svg width={1600} height={600} style={{ position: "absolute", left: 0, top: 0 }} fill="none" stroke="#1d4ed8" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
        <path d="M200 400 a70 70 0 1 1 140 0 q0 50 -30 70 h-80 q-30 -20 -30 -70" pathLength={1} strokeDasharray={1} strokeDashoffset={d(4, 24)} />
        <path d="M400 330 h280" pathLength={1} strokeDasharray={1} strokeDashoffset={d(28, 14)} stroke="#dc2626" />
        <path d="M640 290 l50 40 l-50 40" pathLength={1} strokeDasharray={1} strokeDashoffset={d(40, 10)} stroke="#dc2626" />
        <rect x={760} y={250} width={260} height={160} rx={18} pathLength={1} strokeDasharray={1} strokeDashoffset={d(48, 20)} stroke="#16a34a" />
        <path d="M1060 330 h260" pathLength={1} strokeDasharray={1} strokeDashoffset={d(66, 12)} stroke="#dc2626" />
      </svg>
      <Box x={400} y={410} style={{ fontSize: 50, fontWeight: 900, color: "#1e293b", opacity: clamp01(f, 28, 40) }}>아이디어 → 계획 → 실행</Box>
      <Box x={795} y={305} style={{ fontSize: 44, fontWeight: 900, color: "#15803d", opacity: clamp01(f, 62, 72) }}>계획</Box>
    </Stage>
  );
};

const CARDS: [string, string, string][] = [["지민", "1,248분", "linear-gradient(160deg,#f43f5e,#7c3aed)"], ["도윤", "932분", "linear-gradient(160deg,#f59e0b,#be123c)"], ["서연", "2,071분", "linear-gradient(160deg,#10b981,#0e7490)"]];
export const WrappedVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage bg="radial-gradient(900px 500px at 50% 0,#6d28d9,transparent 70%),#0d0620" tag={<><Accent color="#d8b4fe">데이터 표 한 장</Accent> → 사람마다 다른 결산 영상</>}>
      <Box x={70} y={150} w={400} h={300} style={{ borderRadius: 16, background: "#17102c", border: "2px solid #ffffff22", padding: 22, fontSize: 28, lineHeight: 2.2 }}>
        <div style={{ color: "#d8b4fe", fontWeight: 900 }}>users.csv</div>
        {CARDS.map(([n, v]) => <div key={n}>{n}, {v}</div>)}
      </Box>
      {CARDS.map(([n, v, g], i) => (
        <Box key={n} x={560 + i * 330} y={60 + (i === 1 ? 0 : 20)} w={290} h={510} style={{ borderRadius: 30, background: g, border: "3px solid #ffffff55", transform: `scale(${0.8 + 0.2 * pop(f, 6 + i * 12)})`, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 28, fontWeight: 700 }}>2026 WRAPPED</div>
          <div style={{ fontSize: 40, fontWeight: 900 }}>{n}님</div>
          <div style={{ fontSize: 64, fontWeight: 900, color: "#fde047" }}>{v}</div>
          <div style={{ fontSize: 24 }}>올해 학습 시간</div>
        </Box>
      ))}
    </Stage>
  );
};

import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Accent, Box, Chip, Stage, clamp01, pop } from "../kit";

export const MapAnimation: React.FC = () => {
  const f = useCurrentFrame();
  const t = clamp01(f, 10, 64);
  const zoom = 1 + 0.12 * clamp01(f, 0, 90);
  return (
    <Stage bg="radial-gradient(900px 500px at 50% 0,#065f46,transparent 70%),#04130d" tag={<><Accent color="#6ee7b7">줌·핀·경로 그리기</Accent> 지도 애니메이션</>}>
      <Box x={90} y={100} w={1100} h={450} style={{ borderRadius: 22, background: "#0b2a22", border: "3px solid #ffffff33", overflow: "hidden" }}>
        <svg width={1100} height={450} viewBox="0 0 1100 450" style={{ transform: `scale(${zoom})`, transformOrigin: "40% 40%" }}>
          {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={i * 120} y1={0} x2={i * 120} y2={450} stroke="#ffffff10" />)}
          {Array.from({ length: 5 }).map((_, i) => <line key={i} x1={0} y1={i * 100} x2={1100} y2={i * 100} stroke="#ffffff10" />)}
          <path d="M160 110 C260 60 420 90 520 160 S760 230 900 160 L980 300 C900 380 700 400 560 370 C400 340 260 380 170 300 Z" fill="#14532d" stroke="#34d399" strokeWidth={3} />
          <path d="M260 180 C400 120 560 300 760 230 S880 170 900 160" fill="none" stroke="#fde047" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - t} />
          <circle cx={260} cy={180} r={16 * pop(f, 4)} fill="#fb7185" stroke="#fff" strokeWidth={4} />
          <circle cx={900} cy={160} r={16 * pop(f, 60)} fill="#fb7185" stroke="#fff" strokeWidth={4} />
        </svg>
        <Box x={190} y={100} style={{ fontSize: 28, fontWeight: 900, opacity: clamp01(f, 8, 16) }}>서울</Box>
        <Box x={880} y={90} style={{ fontSize: 28, fontWeight: 900, opacity: clamp01(f, 62, 72) }}>부산</Box>
      </Box>
      <Box x={1240} y={150} style={{ fontSize: 28, color: "#a7f3d0", fontFamily: "monospace", lineHeight: 1.8 }}>{`coords = [\n [126.97, 37.56],\n [129.07, 35.18]\n]`}</Box>
      <Box x={1240} y={400}><Chip bg="#065f46">지역 강조 · 라벨</Chip></Box>
    </Stage>
  );
};

export const RemotionVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage bg="radial-gradient(900px 500px at 70% 0,#1d4ed8,transparent 70%),#050a1c" tag={<><Accent color="#93c5fd">React</Accent>로 프로그래밍하는 영상</>}>
      <Box x={70} y={110} w={800} h={440} style={{ borderRadius: 16, background: "#0d1117", border: "2px solid #30363d", padding: 24, fontFamily: "monospace", fontSize: 25, lineHeight: 1.85, color: "#c9d1d9", whiteSpace: "pre" }}>
        <div style={{ color: "#8b949e" }}>MyVideo.tsx</div>
        <div><span style={{ color: "#ff7b72" }}>const</span> frame = <span style={{ color: "#d2a8ff" }}>useCurrentFrame</span>();</div>
        <div><span style={{ color: "#ff7b72" }}>const</span> x = <span style={{ color: "#d2a8ff" }}>interpolate</span>(</div>
        <div style={{ background: "#1f6feb55" }}>  frame, [0, 60], [0, 800]</div>
        <div>);</div>
        <div>&lt;<span style={{ color: "#7ee787" }}>Composition</span> fps={"{30}"} /&gt;</div>
      </Box>
      <Box x={930} y={140} w={560} h={280} style={{ borderRadius: 16, background: "#0f172a", border: "3px solid #ffffff33", overflow: "hidden" }}>
        <Box x={interpolate(f, [0, 90], [30, 420])} y={90} w={100} h={100} style={{ borderRadius: 50, background: "#3b82f6" }} />
        <Box x={20} y={236} style={{ fontSize: 24, fontFamily: "monospace", color: "#94a3b8" }}>frame {f}</Box>
      </Box>
      <Box x={930} y={450} style={{ display: "flex", gap: 14 }}><Chip bg="#1d4ed8">MP4</Chip><Chip bg="#1d4ed8">GIF</Chip><Chip bg="#1d4ed8">데이터 구동</Chip></Box>
    </Stage>
  );
};

export const BeatSyncEditing: React.FC = () => {
  const f = useCurrentFrame();
  const beats = [0, 18, 36, 54, 72];
  return (
    <Stage bg="radial-gradient(900px 500px at 50% 0,#be185d,transparent 70%),#160611" tag={<><Accent color="#f9a8d4">비트에 맞춘</Accent> 컷 · 리타이밍 · 속도 램프</>}>
      <Box x={70} y={130} w={1460} h={150} style={{ display: "flex", alignItems: "center", gap: 5 }}>
        {Array.from({ length: 96 }).map((_, i) => { const hh = 14 + random(`b${i}`) * 110; return <div key={i} style={{ width: 10, height: i % 12 === 0 ? 140 : hh, background: i % 12 === 0 ? "#fde047" : "#f9a8d4", borderRadius: 4, opacity: i / 96 * 90 < f ? 1 : 0.35 }} />; })}
      </Box>
      <Box x={70} y={320} w={1460} h={90} style={{ display: "flex", gap: 6 }}>
        {beats.map((b, i) => <div key={b} style={{ flex: [1.1, 0.8, 1.4, 0.7, 1][i], borderRadius: 10, background: ["#f43f5e", "#a855f7", "#3b82f6", "#10b981", "#f59e0b"][i], border: f >= b && f < b + 18 ? "4px solid #fff" : "4px solid transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 900 }}>컷 {i + 1}</div>)}
      </Box>
      <svg width={600} height={150} viewBox="0 0 600 150" style={{ position: "absolute", left: 70, top: 430 }}><path d="M0 120 C120 120 160 20 300 20 S480 120 600 120" fill="none" stroke="#fde047" strokeWidth={7} /><text x={310} y={14} fill="#fff" fontSize={22}>속도 램프</text></svg>
      <Box x={760} y={470} style={{ fontSize: 30, color: "#fbcfe8" }}>BPM 120 · 컷 = 비트</Box>
    </Stage>
  );
};

export const KineticTypography: React.FC = () => {
  const f = useCurrentFrame();
  const text = "움직이는 글자";
  return (
    <Stage bg="radial-gradient(900px 500px at 50% 50%,#7e22ce,transparent 70%),#0e0618" tag={<><Accent color="#e9d5ff">글자·단어·줄</Accent> 단위 등장</>}>
      <Box x={0} y={130} w={1600} style={{ display: "flex", justifyContent: "center", fontSize: 190, fontWeight: 900, lineHeight: 1 }}>
        {text.split("").map((c, i) => {
          const p = pop(f, 4 + i * 5, 11);
          return <span key={i} style={{ display: "inline-block", transform: `translateY(${(1 - p) * 120}px) scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 1.4), color: i === 3 ? "#fde047" : "#fff", fontWeight: i % 2 ? 500 : 900 }}>{c === " " ? "\u00a0" : c}</span>;
        })}
      </Box>
      <Box x={0} y={370} w={1600} style={{ textAlign: "center", overflow: "hidden", height: 70 }}>
        <div style={{ fontSize: 56, fontWeight: 700, color: "#e9d5ff", transform: `translateY(${(1 - clamp01(f, 44, 60)) * 70}px)` }}>가변 폰트 굵기 전환 · 분할 텍스트 공개</div>
      </Box>
      <Box x={0} y={470} w={1600} style={{ textAlign: "center", fontSize: 34, color: "#c084fc" }}>가사 · 제목 카드</Box>
    </Stage>
  );
};

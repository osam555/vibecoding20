import React from "react";
import { random, useCurrentFrame } from "remotion";
import { Accent, Box, Chip, Stage, clamp01, pop } from "../kit";

const CHAT: [string, string][] = [["me", "야 오늘 뭐해?"], ["you", "대본이랑 CSV만 넣으면 돼"], ["me", "진짜? 영상이 자동으로?"], ["you", "응 말풍선이 하나씩 떠"]];

export const TextMessageAnimation: React.FC = () => {
  const f = useCurrentFrame();
  const shown = CHAT.filter((_, i) => f >= 8 + i * 18);
  const typing = f % 12 < 8 && shown.length < CHAT.length;
  return (
    <Stage bg="radial-gradient(800px 500px at 30% 0,#14532d,transparent 70%),#07140d" tag={<><Accent color="#86efac">말풍선 + 타이핑</Accent> 카톡 스토리</>}>
      <Box x={90} y={120} w={520} h={420} style={{ borderRadius: 18, background: "#0f1f16", border: "2px solid #ffffff22", padding: 24, fontSize: 24, lineHeight: 1.7, color: "#bbf7d0" }}>
        <div style={{ color: "#4ade80", fontWeight: 900 }}>chat.csv</div>
        {CHAT.map(([s, t], i) => (<div key={i} style={{ opacity: f >= 8 + i * 18 ? 1 : 0.4 }}>{s}, {t}</div>))}
      </Box>
      <Box x={700} y={50} w={380} h={520} style={{ borderRadius: 44, background: "#bacee0", border: "5px solid #ffffff55", overflow: "hidden", color: "#111" }}>
        <div style={{ height: 70, background: "#a3b9cd", fontSize: 28, fontWeight: 900, display: "flex", alignItems: "flex-end", padding: "0 0 10px 24px" }}>친구</div>
        <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 12 }}>
          {shown.map(([s, t], i) => (
            <div key={i} style={{ alignSelf: s === "me" ? "flex-end" : "flex-start", background: s === "me" ? "#fee500" : "#fff", borderRadius: 18, padding: "10px 16px", fontSize: 25, fontWeight: 700, maxWidth: 270, transform: `scale(${0.7 + 0.3 * pop(f, 8 + i * 18)})`, transformOrigin: s === "me" ? "right" : "left" }}>{t}</div>
          ))}
          {typing ? <div style={{ alignSelf: "flex-start", background: "#fff", borderRadius: 18, padding: "10px 18px", fontSize: 30, letterSpacing: 4 }}>···</div> : null}
        </div>
      </Box>
      <Box x={1160} y={170} style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.9 }}>
        <Chip bg="#14532d">타이핑 표시</Chip><br /><Chip bg="#14532d">자동 스크롤</Chip><br /><Chip bg="#14532d">CSV 대량 제작</Chip>
      </Box>
    </Stage>
  );
};

export const Audiogram: React.FC = () => {
  const f = useCurrentFrame();
  const N = 56;
  const played = clamp01(f, 0, 90) * N;
  return (
    <Stage bg="radial-gradient(900px 500px at 70% 0,#4c1d95,transparent 70%),#0d0820" tag={<><Accent color="#c4b5fd">오디오 → 영상</Accent> 오디오그램</>}>
      <Box x={90} y={110} w={300} h={300} style={{ borderRadius: 36, background: "linear-gradient(145deg,#a78bfa,#6d28d9,#1e1b4b)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120 }}>🎙</Box>
      <Box x={90} y={440} style={{ fontSize: 30, fontWeight: 900 }}>바이브코딩 라디오 <span style={{ color: "#c4b5fd" }}>EP.12</span></Box>
      <Box x={450} y={120} w={1050} style={{ fontSize: 42, fontWeight: 900, lineHeight: 1.4 }}>“AI는 <span style={{ color: "#fde047" }}>도구</span>일 뿐,<br />방향은 사람이 정합니다.”</Box>
      <Box x={450} y={320} w={1050} h={170} style={{ display: "flex", alignItems: "center", gap: 7 }}>
        {Array.from({ length: N }).map((_, i) => {
          const h = 30 + random(`a${i}`) * 130 * (0.5 + 0.5 * Math.sin(f / 6 + i / 3) ** 2);
          return <div key={i} style={{ width: 12, height: h, borderRadius: 6, background: i < played ? "#a78bfa" : "#ffffff33" }} />;
        })}
      </Box>
      <Box x={450} y={510} style={{ fontSize: 26, color: "#ddd6fe" }}>0:{String(Math.floor(f / 3)).padStart(2, "0")} / 0:30 · 자막 + 파형</Box>
    </Stage>
  );
};

export const YoutubeIntroOutro: React.FC = () => {
  const f = useCurrentFrame();
  const logo = pop(f, 10);
  return (
    <Stage bg="radial-gradient(900px 500px at 50% 0,#7f1d1d,transparent 70%),#140808" tag={<><Accent color="#fca5a5">3~5초 인트로</Accent> + <Accent color="#fca5a5">20초 엔드스크린</Accent></>}>
      <Box x={70} y={130} w={700} h={394} style={{ borderRadius: 18, background: "radial-gradient(circle at 50% 50%,#b91c1c,#1c0a0a)", border: "3px solid #ffffff33", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 10 }}>
        <div style={{ fontSize: 120, transform: `scale(${logo})` }}>▶</div>
        <div style={{ fontSize: 56, fontWeight: 900, letterSpacing: 8, opacity: clamp01(f, 30, 50) }}>VIBE SCHOOL</div>
        <div style={{ position: "absolute", left: 18, top: 14, fontSize: 24, color: "#fecaca" }}>INTRO · 0:03</div>
      </Box>
      <Box x={830} y={130} w={700} h={394} style={{ borderRadius: 18, background: "#1c1010", border: "3px solid #ffffff33" }}>
        <Box x={40} y={50} w={300} h={170} style={{ border: "3px dashed #fca5a5", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, color: "#fecaca" }}>다음 영상</Box>
        <Box x={360} y={50} w={300} h={170} style={{ border: "3px dashed #fca5a5", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, color: "#fecaca" }}>재생목록</Box>
        <Box x={40} y={250} w={120} h={120} style={{ borderRadius: 60, background: "#dc2626", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 900, textAlign: "center" }}>구독</Box>
        <Box x={190} y={290} style={{ fontSize: 28, color: "#fecaca" }}>클릭 요소 영역을 피해 배치</Box>
        <div style={{ position: "absolute", right: 18, top: 14, fontSize: 24, color: "#fecaca" }}>OUTRO · 20s</div>
      </Box>
    </Stage>
  );
};

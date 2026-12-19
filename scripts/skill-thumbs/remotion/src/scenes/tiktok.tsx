import React from "react";
import { useCurrentFrame } from "remotion";
import { Accent, Box, Chip, Stage, clamp01, pop } from "../kit";

const WORDS = ["이", "영상은", "단어가", "하나씩", "켜집니다"];

export const CaptionAnimation: React.FC = () => {
  const f = useCurrentFrame();
  const cur = Math.min(WORDS.length - 1, Math.floor(f / 16));
  return (
    <Stage bg="radial-gradient(900px 500px at 20% 0,#0e7490,transparent 70%),#07131f" tag={<><Accent color="#67e8f9">단어 단위</Accent> 카라오케 자막</>}>
      <Box x={90} y={110} w={820} h={440} style={{ borderRadius: 28, background: "linear-gradient(150deg,#1e3a5f,#0f172a)", border: "3px solid #ffffff33", overflow: "hidden" }}>
        <Box x={330} y={70} w={160} h={160} style={{ borderRadius: 80, background: "linear-gradient(#94a3b8,#475569)" }} />
        <Box x={250} y={230} w={320} h={220} style={{ borderRadius: "160px 160px 0 0", background: "linear-gradient(#64748b,#334155)" }} />
        <Box x={40} y={30} w={740} h={380} style={{ border: "3px dashed #67e8f9aa", borderRadius: 16 }} />
        <Box x={20} y={346} w={780} style={{ textAlign: "center", fontSize: 44, fontWeight: 900, display: "flex", justifyContent: "center", gap: 12 }}>
          {WORDS.map((w, i) => (
            <span key={w} style={{ color: i === cur ? "#fde047" : "#fff", transform: `scale(${i === cur ? 1 + 0.12 * pop(f, i * 16) : 1})`, textShadow: "0 4px 14px #000c", opacity: i <= cur ? 1 : 0.35 }}>{w}</span>
          ))}
        </Box>
      </Box>
      <Box x={1000} y={130} style={{ fontSize: 30, color: "#a5f3fc", fontWeight: 700 }}>음성 타임스탬프</Box>
      {WORDS.map((w, i) => (
        <Box key={w} x={1000} y={190 + i * 66} style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 130 * clamp01(f, i * 16, i * 16 + 16), height: 18, borderRadius: 9, background: i === cur ? "#fde047" : "#67e8f9", minWidth: 18 }} />
          <span style={{ fontSize: 26, color: "#e0f2fe" }}>{w}</span>
        </Box>
      ))}
      <Box x={1000} y={520}><Chip size={24}>안전 영역 점선 안</Chip></Box>
    </Stage>
  );
};

export const CountdownVideo: React.FC = () => {
  const f = useCurrentFrame();
  const sec = 9 - Math.floor(f / 30);
  const prevFrac = (f % 30) / 30;
  const cells: [string, string][] = [["일", "02"], ["시", "14"], ["분", "35"]];
  return (
    <Stage bg="radial-gradient(900px 500px at 80% 100%,#9a3412,transparent 70%),#140b07" tag={<><Accent color="#fdba74">프레임 단위</Accent> 정확한 카운트다운</>}>
      {cells.map(([u, v], i) => (
        <Box key={u} x={90 + i * 300} y={150} w={250} h={280} style={{ borderRadius: 28, background: "linear-gradient(#27272a,#09090b)", border: "3px solid #ffffff2a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 170, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>
          {v}
          <div style={{ position: "absolute", left: 0, right: 0, top: 138, height: 4, background: "#000" }} />
          <div style={{ position: "absolute", bottom: 14, fontSize: 28, color: "#fdba74" }}>{u}</div>
        </Box>
      ))}
      <Box x={990} y={150} w={250} h={280} style={{ borderRadius: 28, background: "linear-gradient(#7c2d12,#431407)", border: "3px solid #fb923c", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 170, fontWeight: 900 }}>
        <div style={{ transform: `rotateX(${prevFrac * 90}deg)`, opacity: 1 - prevFrac * 0.6 }}>{String(sec + 1).padStart(2, "0")}</div>
        <div style={{ position: "absolute", bottom: 14, fontSize: 28, color: "#fdba74" }}>초</div>
      </Box>
      <Box x={90} y={470} style={{ fontSize: 30, color: "#fed7aa" }}>frame <b style={{ color: "#fff" }}>{f}</b> / 90 · 30fps → 1초 = 30프레임</Box>
      <Box x={90} y={520} w={1150} h={14} style={{ borderRadius: 7, background: "#ffffff22" }}><div style={{ width: `${(f / 90) * 100}%`, height: "100%", borderRadius: 7, background: "#fb923c" }} /></Box>
    </Stage>
  );
};

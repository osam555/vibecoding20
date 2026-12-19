import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Accent, Box, Chip, Stage, clamp01, pop } from "../kit";

export const ProductDemoVideo: React.FC = () => {
  const f = useCurrentFrame();
  const cx = interpolate(f, [10, 55], [180, 620], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cy = interpolate(f, [10, 55], [420, 300], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const click = clamp01(f, 55, 75);
  const zoom = clamp01(f, 60, 80);
  return (
    <Stage bg="radial-gradient(900px 500px at 30% 0,#1e3a8a,transparent 70%),#060c1c" tag={<><Accent color="#93c5fd">기기 프레임</Accent> + 가짜 커서·확대·기능 자막</>}>
      <Box x={90} y={110} w={900} h={440} style={{ borderRadius: 22, background: "#0b1224", border: "4px solid #ffffff44", overflow: "hidden" }}>
        <Box x={0} y={0} w={900} h={44} style={{ background: "#16203a", display: "flex", alignItems: "center", gap: 8, paddingLeft: 16 }}>
          {["#ef4444", "#f59e0b", "#22c55e"].map((c) => <i key={c} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />)}
        </Box>
        <Box x={30} y={70} w={200} h={340} style={{ borderRadius: 12, background: "#16203a" }} />
        <Box x={260} y={70} w={600} h={90} style={{ borderRadius: 12, background: "linear-gradient(90deg,#2563eb,#7c3aed)", fontSize: 34, fontWeight: 900, display: "flex", alignItems: "center", paddingLeft: 24 }}>대시보드 한눈에 보기</Box>
        <Box x={260} y={190} w={280} h={200} style={{ borderRadius: 12, background: "#16203a", transform: `scale(${1 + 0.06 * zoom})`, border: `3px solid ${zoom > 0.1 ? "#fde047" : "transparent"}` }} />
        <Box x={570} y={190} w={290} h={200} style={{ borderRadius: 12, background: "#16203a" }} />
        <div style={{ position: "absolute", left: cx - 40, top: cy - 40, width: 80 * click, height: 80 * click, borderRadius: 40, border: "4px solid #fde047", opacity: 1 - click * 0.6 }} />
        <div style={{ position: "absolute", left: cx, top: cy, fontSize: 38 }}>🖱️</div>
      </Box>
      <Box x={1040} y={150} style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.4 }}>클릭 한 번에<br /><span style={{ color: "#fde047" }}>리포트 생성</span></Box>
      <Box x={1040} y={330}><Chip bg="#1e3a8a">영역 확대</Chip></Box>
      <Box x={1040} y={410}><Chip bg="#1e3a8a">기능 자막</Chip></Box>
    </Stage>
  );
};

export const PromoVideo: React.FC = () => {
  const f = useCurrentFrame();
  const off = pop(f, 6, 10);
  const strike = clamp01(f, 25, 40);
  return (
    <Stage bg="radial-gradient(900px 500px at 60% 0,#be123c,transparent 70%),#180810" tag={<><Accent color="#fda4af">6~15초 세일</Accent> 프로모션</>}>
      <Box x={90} y={110} style={{ fontSize: 210, fontWeight: 900, lineHeight: 1, transform: `scale(${0.6 + 0.4 * off})`, transformOrigin: "left", color: "#fde047", textShadow: "0 10px 40px #be123c" }}>50<span style={{ fontSize: 110 }}>%</span> OFF</Box>
      <Box x={90} y={380} style={{ display: "flex", alignItems: "baseline", gap: 30 }}>
        <span style={{ fontSize: 60, color: "#fda4af", position: "relative" }}>₩39,000<i style={{ position: "absolute", left: 0, top: 34, height: 6, width: `${strike * 100}%`, background: "#fff" }} /></span>
        <span style={{ fontSize: 88, fontWeight: 900 }}>₩19,500</span>
      </Box>
      <Box x={90} y={500}><Chip size={30} bg="#fde047" color="#18181b">지금 구매 →</Chip></Box>
      <Box x={1010} y={150} w={480} h={170} style={{ borderRadius: 24, border: "4px dashed #fda4af", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontSize: 26, color: "#fda4af" }}>COUPON</div><div style={{ fontSize: 64, fontWeight: 900, letterSpacing: 6 }}>VIBE20</div>
      </Box>
      <Box x={1010} y={360} w={480} h={150} style={{ borderRadius: 24, background: "#ffffff14", display: "flex", alignItems: "center", justifyContent: "center", gap: 14, fontSize: 80, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>
        <span>02</span><span style={{ color: "#fda4af" }}>:</span><span>{String(59 - Math.floor(f / 3)).padStart(2, "0")}</span>
      </Box>
    </Stage>
  );
};

const PHOTOS = ["linear-gradient(135deg,#f97316,#be123c)", "linear-gradient(135deg,#0ea5e9,#1e3a8a)", "linear-gradient(135deg,#22c55e,#14532d)"];
export const PhotoSlideshow: React.FC = () => {
  const f = useCurrentFrame();
  const idx = Math.min(2, Math.floor(f / 30));
  const kb = (f % 30) / 30;
  return (
    <Stage bg="radial-gradient(900px 500px at 50% 0,#92400e,transparent 70%),#140d05" tag={<><Accent color="#fcd34d">켄 번즈</Accent> + 비트 동기 전환</>}>
      <Box x={290} y={100} w={1020} h={380} style={{ borderRadius: 18, overflow: "hidden", border: "3px solid #ffffff44" }}>
        {PHOTOS.map((g, i) => (
          <div key={i} style={{ position: "absolute", inset: 0, background: g, opacity: i === idx ? 1 : 0, transform: `scale(${1.05 + kb * 0.15}) translate(${-kb * 16}px,${-kb * 8}px)` }}>
            <div style={{ position: "absolute", left: 120 + i * 120, top: 100, width: 300, height: 300, borderRadius: 150, background: "#ffffff22" }} />
            <div style={{ position: "absolute", left: 520, top: 220, width: 360, height: 24, borderRadius: 12, background: "#ffffff33" }} />
          </div>
        ))}
        <div style={{ position: "absolute", bottom: 24, left: 0, right: 0, textAlign: "center", fontSize: 40, fontWeight: 900, textShadow: "0 4px 16px #000a" }}>{["첫 번째 순간", "두 번째 장소", "마지막 하이라이트"][idx]}</div>
      </Box>
      <Box x={290} y={500} w={1020} style={{ display: "flex", gap: 20, alignItems: "center" }}>
        {PHOTOS.map((g, i) => <div key={i} style={{ width: 120, height: 56, borderRadius: 8, background: g, border: i === idx ? "3px solid #fde047" : "3px solid transparent" }} />)}
        <div style={{ flex: 1, display: "flex", gap: 8, alignItems: "flex-end", height: 56 }}>{Array.from({ length: 24 }).map((_, i) => <div key={i} style={{ width: 8, height: i % 6 === 0 ? 56 : 24, background: i % 6 === 0 ? "#fde047" : "#ffffff44", borderRadius: 4 }} />)}</div>
      </Box>
    </Stage>
  );
};

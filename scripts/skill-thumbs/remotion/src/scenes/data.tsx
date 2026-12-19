import React from "react";
import { useCurrentFrame } from "remotion";
import { Accent, Box, Chip, Stage, clamp01, pop } from "../kit";

const BARS: [string, number, string][] = [["서울", 92, "#38bdf8"], ["부산", 71, "#818cf8"], ["대구", 58, "#34d399"], ["광주", 40, "#fbbf24"]];
export const ChartAnimation: React.FC = () => {
  const f = useCurrentFrame();
  const t = clamp01(f, 6, 60);
  const pts = [10, 30, 22, 52, 46, 78, 92];
  const shown = Math.floor(t * (pts.length - 1)) + 1;
  const line = pts.slice(0, shown).map((v, i) => `${i * 90},${190 - v * 1.8}`).join(" ");
  return (
    <Stage bg="radial-gradient(900px 500px at 20% 0,#075985,transparent 70%),#06121c" tag={<><Accent color="#7dd3fc">막대 경주 · 선 그래프 · 숫자 카운트업</Accent></>}>
      {BARS.map(([n, v, c], i) => (
        <Box key={n} x={90} y={130 + i * 100} w={720} style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span style={{ width: 70, fontSize: 30, fontWeight: 700 }}>{n}</span>
          <div style={{ width: v * 6.2 * t, height: 64, borderRadius: 12, background: c, minWidth: 8 }} />
          <span style={{ fontSize: 34, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>{Math.round(v * t)}</span>
        </Box>
      ))}
      <Box x={900} y={110} w={640} h={280} style={{ borderRadius: 16, background: "#0c2233", border: "2px solid #ffffff22" }}>
        <svg width={640} height={280} viewBox="-20 -10 660 280"><polyline points={line} fill="none" stroke="#38bdf8" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" transform="translate(20,40)" /></svg>
      </Box>
      <Box x={900} y={420} style={{ fontSize: 110, fontWeight: 900, color: "#7dd3fc", fontVariantNumeric: "tabular-nums" }}>{(1284 * t).toFixed(0)}<span style={{ fontSize: 40, color: "#fff" }}> 명</span></Box>
    </Stage>
  );
};

const INFO: [string, string, number, string][] = [["👥", "만족도", 92, "%"], ["⚡", "속도", 34, "x"], ["📈", "성장", 128, "%"]];
export const AnimatedInfographic: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage bg="radial-gradient(900px 500px at 50% 0,#9d174d,transparent 70%),#16060f" tag={<><Accent color="#f9a8d4">아이콘·핵심 숫자·연결선</Accent> 단계 공개</>}>
      {INFO.map(([ic, l, v, u], i) => {
        const p = pop(f, 8 + i * 18);
        return (
          <React.Fragment key={l}>
            <Box x={110 + i * 490} y={150} w={400} h={360} style={{ borderRadius: 30, background: "#ffffff12", border: "3px solid #f9a8d466", transform: `scale(${0.7 + 0.3 * p})`, opacity: p, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
              <div style={{ fontSize: 100 }}>{ic}</div>
              <div style={{ fontSize: 100, fontWeight: 900, color: "#f9a8d4", fontVariantNumeric: "tabular-nums" }}>{i === 1 ? (v / 10 * clamp01(f, 8 + i * 18, 50 + i * 18)).toFixed(1) : Math.round(v * clamp01(f, 8 + i * 18, 50 + i * 18))}{u}</div>
              <div style={{ fontSize: 34 }}>{l}</div>
            </Box>
            {i < 2 ? <Box x={520 + i * 490} y={325} w={90 * clamp01(f, 22 + i * 18, 36 + i * 18)} h={8} style={{ background: "#f9a8d4", borderRadius: 4 }} /> : null}
          </React.Fragment>
        );
      })}
    </Stage>
  );
};

export const PresentationVideo: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.min(3, Math.floor(f / 24));
  return (
    <Stage bg="radial-gradient(900px 500px at 70% 0,#155e75,transparent 70%),#06141a" tag={<><Accent color="#67e8f9">슬라이드</Accent> + 내레이션 자동 진행</>}>
      <Box x={70} y={130} w={160} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 160, height: 90, borderRadius: 8, background: "#ffffff14", border: i === n ? "3px solid #fde047" : "3px solid #ffffff22", fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>)}
      </Box>
      <Box x={270} y={110} w={900} h={410} style={{ borderRadius: 16, background: "#f8fafc", color: "#0f172a", padding: 50, boxShadow: "0 20px 60px #000a" }}>
        <div style={{ fontSize: 24, color: "#0891b2", fontWeight: 900 }}>SLIDE {n + 1} / 8</div>
        <div style={{ fontSize: 64, fontWeight: 900, margin: "10px 0 24px" }}>{["왜 AI 비서인가", "문제: 흩어진 메시지", "해결: 한곳에서 정리", "결과: 하루 2시간 절약"][n]}</div>
        {["핵심 한 줄", "근거 데이터", "다음 행동"].map((b, i) => <div key={b} style={{ fontSize: 34, opacity: clamp01(f, n * 24 + 4 + i * 6, n * 24 + 12 + i * 6) }}>• {b}</div>)}
      </Box>
      <Box x={1230} y={150} style={{ fontSize: 28, lineHeight: 2 }}><Chip bg="#155e75">내레이션 동기</Chip><br /><Chip bg="#155e75">자동 전환</Chip></Box>
      <Box x={270} y={545} w={900} h={10} style={{ background: "#ffffff22", borderRadius: 5 }}><div style={{ width: `${clamp01(f, 0, 90) * 100}%`, height: "100%", background: "#67e8f9", borderRadius: 5 }} /></Box>
    </Stage>
  );
};

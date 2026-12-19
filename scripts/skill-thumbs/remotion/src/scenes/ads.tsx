import React from "react";
import { useCurrentFrame } from "remotion";
import { Accent, Box, Chip, Stage, clamp01, pop } from "../kit";

const ROWS: [string, string][] = [["A", "오늘만 반값"], ["B", "첫 구매 무료배송"], ["C", "후기 4.9 ★"]];
const FRAMES: [number, number, string][] = [[200, 200, "1:1"], [130, 230, "9:16"], [280, 158, "16:9"]];

export const AdCreativeVideo: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Stage bg="radial-gradient(900px 500px at 20% 0,#a16207,transparent 70%),#150e04" tag={<><Accent color="#fde047">CSV 한 장</Accent> → 메시지별 광고 변형</>}>
      <Box x={70} y={130} w={380} h={340} style={{ borderRadius: 16, background: "#1f1608", border: "2px solid #ffffff22", padding: 22, fontSize: 26, lineHeight: 2 }}>
        <div style={{ color: "#fde047", fontWeight: 900 }}>ads.csv</div>
        {ROWS.map(([k, t], i) => <div key={k} style={{ opacity: clamp01(f, i * 12, i * 12 + 10), color: i === 1 ? "#fff" : "#fde68a" }}>{k}, {t}</div>)}
      </Box>
      <Box x={470} y={290} style={{ fontSize: 70, color: "#fde047" }}>→</Box>
      {FRAMES.map(([w, h, r], i) => {
        const x = 580 + [0, 230, 380][i] + (i === 2 ? 0 : 0);
        return (
          <Box key={r} x={x + (i === 2 ? 0 : 0)} y={i === 2 ? 330 : 130} w={w} h={h} style={{ borderRadius: 14, background: ["linear-gradient(135deg,#f59e0b,#b91c1c)", "linear-gradient(160deg,#6366f1,#0ea5e9)", "linear-gradient(135deg,#10b981,#065f46)"][i], transform: `scale(${0.85 + 0.15 * pop(f, 14 + i * 12)})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontSize: i === 1 ? 26 : 32, fontWeight: 900, textAlign: "center", padding: 10, border: "3px solid #ffffff44" }}>
            {ROWS[i][1]}<div style={{ fontSize: 22, color: "#ffffffcc", marginTop: 8 }}>{r}</div>
          </Box>
        );
      })}
      <Box x={1300} y={170}><Chip>1:1</Chip></Box><Box x={1300} y={240}><Chip>9:16</Chip></Box><Box x={1300} y={310}><Chip>16:9</Chip></Box>
    </Stage>
  );
};

const STEPS = ["훅", "티저", "공개", "몽타주", "엔드카드"];
export const LaunchVideo: React.FC = () => {
  const f = useCurrentFrame();
  const step = Math.min(4, Math.floor(f / 18));
  const reveal = pop(f, 36, 10);
  return (
    <Stage bg="radial-gradient(1000px 520px at 50% 40%,#3730a3,transparent 70%),#08061c" tag={<><Accent color="#a5b4fc">훅→티저→공개→몽타주→CTA</Accent> 런칭 영상</>}>
      <Box x={0} y={150} w={1600} style={{ textAlign: "center", fontSize: 40, color: "#a5b4fc", opacity: clamp01(f, 4, 18), letterSpacing: 6 }}>INTRODUCING</Box>
      <Box x={0} y={220} w={1600} style={{ textAlign: "center", fontSize: 170, fontWeight: 900, transform: `scale(${0.7 + 0.3 * reveal})`, textShadow: "0 0 80px #6366f1", opacity: reveal }}>VIBE <span style={{ color: "#a5b4fc" }}>v1</span></Box>
      <Box x={0} y={430} w={1600} style={{ textAlign: "center", fontSize: 36, opacity: clamp01(f, 50, 66) }}>오늘, 바이브코딩 스쿨에서 공개합니다</Box>
      <Box x={120} y={510} w={1360} style={{ display: "flex", gap: 14 }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ flex: 1, textAlign: "center", padding: "10px 0", borderRadius: 12, fontSize: 26, fontWeight: 900, background: i <= step ? "#6366f1" : "#ffffff14", border: i === step ? "3px solid #fde047" : "3px solid transparent" }}>{s}</div>
        ))}
      </Box>
    </Stage>
  );
};

export const TestimonialVideo: React.FC = () => {
  const f = useCurrentFrame();
  const stars = Math.floor(clamp01(f, 30, 60) * 5);
  return (
    <Stage bg="radial-gradient(900px 500px at 30% 0,#0f766e,transparent 70%),#04140f" tag={<><Accent color="#5eead4">인용구 단계 공개</Accent> + 별점 + 작성자</>}>
      <Box x={90} y={80} style={{ fontSize: 260, color: "#5eead4", lineHeight: 1, fontWeight: 900, opacity: 0.5 }}>“</Box>
      <Box x={330} y={140} w={1100} style={{ fontSize: 58, fontWeight: 900, lineHeight: 1.5 }}>
        <div style={{ opacity: clamp01(f, 6, 20) }}>코딩을 몰라도 한 주 만에</div>
        <div style={{ opacity: clamp01(f, 22, 36) }}><span style={{ background: "#14b8a6", padding: "0 12px", borderRadius: 8, color: "#042f2e" }}>내 홈페이지</span>가 생겼어요.</div>
      </Box>
      <Box x={330} y={400} style={{ fontSize: 56, color: "#fde047", letterSpacing: 8 }}>{"★".repeat(stars)}<span style={{ color: "#ffffff33" }}>{"★".repeat(5 - stars)}</span></Box>
      <Box x={330} y={490} style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 70, height: 70, borderRadius: 35, background: "linear-gradient(#5eead4,#0f766e)" }} />
        <div style={{ fontSize: 30, fontWeight: 700 }}>김수강 <span style={{ color: "#99f6e4", fontWeight: 500 }}>· 1기 수강생</span></div>
      </Box>
    </Stage>
  );
};

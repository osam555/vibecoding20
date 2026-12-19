import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Accent, Stage, useSpring } from "../kit";

// 세로 9:16 숏폼: 훅(0~3초) → 유지 → 루프. 휴대폰 화면 안에서 훅 자막이 튀어나오고 진행 막대가 찬다.
export const ShortFormVideo: React.FC = () => {
  const f = useCurrentFrame();
  const pop = useSpring(6, 9);
  const prog = interpolate(f, [0, 90], [0.1, 1]);
  return (
    <Stage bg="radial-gradient(900px 500px at 70% 0,#7c1d6f,transparent 70%),#10091f" tag={<><Accent color="#ff6ec7">훅 → 유지 → 루프</Accent> 9:16 숏폼</>}>
      <div style={{ position: "absolute", left: 600, top: 40, width: 340, height: 540, borderRadius: 42, background: "#0b0614", border: "4px solid #ffffff44", boxShadow: "0 30px 80px #000a", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,#fb7185,#8b5cf6 60%,#1e1b4b)" }} />
        <div style={{ position: "absolute", left: 24, right: 24, top: 150, textAlign: "center", fontSize: 54, fontWeight: 900, lineHeight: 1.15, transform: `scale(${0.6 + 0.4 * pop})`, opacity: pop, textShadow: "0 6px 20px #0008" }}>
          3초 안에<br /><span style={{ color: "#fde047" }}>잡아라!</span>
        </div>
        <div style={{ position: "absolute", left: 24, right: 24, bottom: 120, textAlign: "center", fontSize: 28, fontWeight: 700, background: "#000a", borderRadius: 14, padding: "8px 10px", opacity: interpolate(f, [30, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          첫 장면에 이유 제시
        </div>
        <div style={{ position: "absolute", left: 20, right: 20, bottom: 36, height: 8, borderRadius: 4, background: "#ffffff44" }}>
          <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: "#fff" }} />
        </div>
      </div>
      {[["HOOK", "0–3s", 130], ["RETAIN", "패턴 인터럽트", 250], ["LOOP", "마지막 = 첫 장면", 370]].map(([t, d, y]) => (
        <div key={t as string} style={{ position: "absolute", left: 1010, top: y as number, display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ padding: "10px 22px", borderRadius: 999, background: "#ffffff1c", border: "2px solid #ffffff44", fontSize: 28, fontWeight: 900 }}>{t}</div>
          <div style={{ fontSize: 26, color: "#e9d5ff" }}>{d}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 90, top: 250, width: 420, fontSize: 40, fontWeight: 900, lineHeight: 1.25 }}>첫 3초가<br /><span style={{ color: "#ff6ec7" }}>끝까지 보게 만든다</span></div>
    </Stage>
  );
};

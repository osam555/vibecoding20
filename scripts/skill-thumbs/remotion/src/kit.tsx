import React, { useEffect, useState } from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useDelayRender, useVideoConfig } from "remotion";

export const W = 1600;
export const H = 600;
export const FPS = 30;
export const DURATION = 90;

const FONT_URL = "https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@500;700;900&display=block";
const FONT_TIMEOUT_MS = 10000;

// 폰트가 로드될 때까지 렌더를 기다린다.
export const Stage: React.FC<{ bg?: string; tag?: React.ReactNode; children?: React.ReactNode }> = ({ bg = "#0b0f1a", tag, children }) => {
  const { delayRender, continueRender } = useDelayRender();
  const [handle] = useState(() => delayRender("font"));
  useEffect(() => {
    // 스타일시트가 먼저 적용돼야 document.fonts.load 가 실제 폰트를 가리킨다.
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_URL;
    const done = () => continueRender(handle);
    const loadFonts = () =>
      Promise.all([document.fonts.load('900 40px "Noto Sans KR"'), document.fonts.load('500 40px "Noto Sans KR"'), document.fonts.load('700 40px "Noto Sans KR"')])
        .catch(() => undefined)
        .finally(done);
    link.onload = () => void loadFonts();
    link.onerror = done;
    document.head.appendChild(link);
    const timer = window.setTimeout(done, FONT_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [continueRender, handle]);
  return (
    <AbsoluteFill style={{ background: bg, fontFamily: '"Noto Sans KR", sans-serif', color: "#fff", overflow: "hidden" }}>
      {children}
      {tag ? <div style={{ position: "absolute", left: 56, top: 38, fontSize: 30, fontWeight: 700, color: "#ffffffcc" }}>{tag}</div> : null}
    </AbsoluteFill>
  );
};

export const Accent: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = "#7ef0c4" }) => (
  <b style={{ color }}>{children}</b>
);

// 프레임 f 에서 0→1 로 올라가는 값(start 프레임부터 len 프레임 동안).
export const useRise = (start: number, len = 15) => {
  const f = useCurrentFrame();
  return interpolate(f, [start, start + len], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
};

export const useSpring = (start: number, damping = 14) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - start, fps, config: { damping } });
};

// 훅 없이 쓰는 순수 헬퍼(루프 안에서 써도 안전).
export const clamp01 = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const pop = (f: number, start: number, damping = 14) => spring({ frame: f - start, fps: FPS, config: { damping } });

export const Box: React.FC<{ x: number; y: number; w?: number; h?: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, ...style }}>{children}</div>
);

export const Chip: React.FC<{ children: React.ReactNode; color?: string; bg?: string; size?: number }> = ({ children, color = "#fff", bg = "#ffffff1c", size = 26 }) => (
  <span style={{ display: "inline-block", padding: "8px 20px", borderRadius: 999, background: bg, border: "2px solid #ffffff33", color, fontSize: size, fontWeight: 900 }}>{children}</span>
);

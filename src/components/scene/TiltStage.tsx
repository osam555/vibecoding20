"use client";

import { useEffect, useRef, type ReactNode } from "react";

const MAX_TILT_DEG = 7;
/** 따라오는 속도(ms). 화면 주사율과 상관없이 같은 느낌을 준다. */
const EASE_MS = 120;
const REST_EPSILON = 0.002;

/** 마우스를 따라 장면을 살짝 기울인다. 터치 기기와 '움직임 줄이기'에서는 아무 일도 하지 않는다. */
export function TiltStage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const area = el.closest<HTMLElement>("section") ?? el;
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const k = 1 - Math.exp(-Math.min(last ? now - last : 16, 50) / EASE_MS);
      last = now;
      current = { x: current.x + (target.x - current.x) * k, y: current.y + (target.y - current.y) * k };
      const settled =
        Math.abs(target.x - current.x) < REST_EPSILON && Math.abs(target.y - current.y) < REST_EPSILON;
      el.style.transform = `rotateX(${(-current.y * MAX_TILT_DEG).toFixed(2)}deg) rotateY(${(current.x * MAX_TILT_DEG).toFixed(2)}deg)`;
      frame = settled ? 0 : requestAnimationFrame(tick);
      if (settled) last = 0;
    };
    const aim = (x: number, y: number) => {
      target = { x, y };
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (!allowed.matches || e.pointerType === "touch") return;
      const r = area.getBoundingClientRect();
      aim(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const onLeave = () => aim(0, 0);

    area.addEventListener("pointermove", onMove, { passive: true });
    area.addEventListener("pointerleave", onLeave);
    return () => {
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="sc-tilt">
      {children}
    </div>
  );
}

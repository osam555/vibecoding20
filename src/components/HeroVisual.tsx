"use client";

import { useEffect, useRef } from "react";
import { KvcfGlobe } from "./KvcfGlobe";

/** Maximum 3D tilt (deg) at the hero edges. */
const MAX_TILT_X = 12;
const MAX_TILT_Y = 12;
/** Subtle parallax drift (px) that follows the cursor. */
const MAX_SHIFT = 10;
/** How far the spotlight may travel from the globe center (fraction of the stage's smaller side). */
const SPOT_REACH = 0.30;
/** Smoothing time constant (ms) ~ spring-like follow, frame-rate independent. */
const EASE_MS = 110;

type Snapshot = {
  reduced: boolean;
  finePointer: boolean;
};

export function HeroVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const rimRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const tilt = tiltRef.current;
    const rim = rimRef.current;
    const sheen = sheenRef.current;
    if (!stage || !tilt || !rim || !sheen) return;

    const hero = stage.closest<HTMLElement>(".hero-section") ?? stage;
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const env: Snapshot = {
      reduced: reduceQuery.matches,
      finePointer: hoverQuery.matches,
    };
    let enabled = !env.reduced && env.finePointer;

    // Normalized cursor target (-1..1) relative to the hero section.
    let targetX = 0;
    let targetY = 0;
    // Spotlight target offset (px) relative to the globe center, clamped to its disc.
    let targetSpotX = 0;
    let targetSpotY = 0;
    // Eased values actually painted.
    let curX = 0;
    let curY = 0;
    let curSpotX = 0;
    let curSpotY = 0;
    let active = false;
    let raf = 0;
    let last = 0;

    const apply = () => {
      const rx = (-curY * MAX_TILT_X).toFixed(2);
      const ry = (curX * MAX_TILT_Y).toFixed(2);
      const tx = (curX * MAX_SHIFT).toFixed(2);
      const ty = (curY * MAX_SHIFT).toFixed(2);
      tilt.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(${tx}px, ${ty}px, 0)`;

      rim.style.transform = `translate(-50%, -50%) translate3d(${curSpotX.toFixed(1)}px, ${curSpotY.toFixed(1)}px, 0)`;
      sheen.style.transform = `translate(-50%, -50%) translate3d(${(curSpotX * 0.74).toFixed(1)}px, ${(curSpotY * 0.74).toFixed(1)}px, 0)`;
    };

    const settled = () =>
      Math.abs(curX - targetX) < 0.0015 &&
      Math.abs(curY - targetY) < 0.0015 &&
      Math.abs(curSpotX - targetSpotX) < 0.08 &&
      Math.abs(curSpotY - targetSpotY) < 0.08 &&
      !active;

    const tick = (now: number) => {
      raf = 0;
      const dt = last ? Math.min(now - last, 50) : 16.67;
      last = now;
      const k = 1 - Math.exp(-dt / EASE_MS);
      curX += (targetX - curX) * k;
      curY += (targetY - curY) * k;
      curSpotX += (targetSpotX - curSpotX) * k;
      curSpotY += (targetSpotY - curSpotY) * k;
      apply();
      if (!settled()) {
        raf = requestAnimationFrame(tick);
      } else {
        // Snap to the rest pose and stop the loop until the next pointer move.
        curX = targetX;
        curY = targetY;
        curSpotX = targetSpotX;
        curSpotY = targetSpotY;
        apply();
        last = 0;
      }
    };

    const wake = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!enabled || e.pointerType === "touch") return;
      const hr = hero.getBoundingClientRect();
      const sr = stage.getBoundingClientRect();
      if (hr.width <= 0 || hr.height <= 0 || sr.width <= 0 || sr.height <= 0) return;

      // -1..1 across the hero section (center = 0).
      const nx = Math.max(-1, Math.min(1, (e.clientX - (hr.left + hr.width / 2)) / (hr.width / 2)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - (hr.top + hr.height / 2)) / (hr.height / 2)));

      // Spotlight follows the cursor, softly clamped inside the globe disc.
      const maxReach = Math.min(sr.width, sr.height) * SPOT_REACH;
      let sx = e.clientX - (sr.left + sr.width / 2);
      let sy = e.clientY - (sr.top + sr.height / 2);
      const dist = Math.hypot(sx, sy);
      if (dist > maxReach) {
        const f = maxReach / dist;
        sx *= f;
        sy *= f;
      }

      if (!active) {
        active = true;
        stage.classList.add("hv-interactive");
      }
      targetX = nx;
      targetY = ny;
      targetSpotX = sx;
      targetSpotY = sy;
      wake();
    };

    const onPointerLeave = () => {
      if (!active && targetX === 0 && targetY === 0) return;
      active = false;
      stage.classList.remove("hv-interactive");
      targetX = 0;
      targetY = 0;
      targetSpotX = 0;
      targetSpotY = 0;
      if (enabled) wake();
    };

    const reset = () => {
      active = false;
      stage.classList.remove("hv-interactive");
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
      targetX = 0;
      targetY = 0;
      targetSpotX = 0;
      targetSpotY = 0;
      curX = 0;
      curY = 0;
      curSpotX = 0;
      curSpotY = 0;
      tilt.style.transform = "";
      rim.style.transform = "";
      sheen.style.transform = "";
    };

    const syncEnv = () => {
      env.reduced = reduceQuery.matches;
      env.finePointer = hoverQuery.matches;
      enabled = !env.reduced && env.finePointer;
      if (!enabled) reset();
    };

    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave);
    hero.addEventListener("pointercancel", onPointerLeave);
    reduceQuery.addEventListener("change", syncEnv);
    hoverQuery.addEventListener("change", syncEnv);

    return () => {
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      hero.removeEventListener("pointercancel", onPointerLeave);
      reduceQuery.removeEventListener("change", syncEnv);
      hoverQuery.removeEventListener("change", syncEnv);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="hero-visual" ref={stageRef} aria-hidden="true">
      {/* Glow backdrop */}
      <div className="hv-glow" />

      {/* Pointer-following rim glow behind the globe */}
      <div className="hv-rim" ref={rimRef} />

      {/* 3D tilt stage: mouse parallax rotates and shifts the globe */}
      <div className="hv-tilt" ref={tiltRef}>
        {/* Main visual image */}
        <div className="hv-main-image">
          <KvcfGlobe />
        </div>
      </div>

      {/* Pointer-following surface highlight */}
      <div className="hv-sheen" ref={sheenRef} />

      {/* Floating particles */}
      <div className="hv-particle hv-p1 pointer-events-none" />
      <div className="hv-particle hv-p2 pointer-events-none" />
      <div className="hv-particle hv-p3 pointer-events-none" />
      <div className="hv-particle hv-p4 pointer-events-none" />
      <div className="hv-particle hv-p5 pointer-events-none" />
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const DURATION_MS = 1200;
const FADE_MS = 50;
const PEAK_GAIN = 0.15;

export const HEARING_TEST_STEPS = [
  { hz: 8000, label: "8,000Hz", age: "70대" },
  { hz: 9000, label: "9,000Hz", age: "60대" },
  { hz: 10000, label: "10,000Hz", age: "50~60대" },
  { hz: 11000, label: "11,000Hz", age: "50대" },
  { hz: 12000, label: "12,000Hz", age: "40~50대" },
  { hz: 13000, label: "13,000Hz", age: "40대" },
] as const;

type ActiveTone = {
  ctx: AudioContext;
  osc: OscillatorNode;
  gain: GainNode;
};

/**
 * 8,000~13,000Hz · 1,000Hz 간격 6단계 가청주파수 간편 테스트.
 * 강의 본문(lesson-01.md)의 `<div data-widget="hearing-frequency-test">` 자리에
 * Markdown.tsx가 이 컴포넌트를 바로 그린다.
 *
 * 버튼을 누르면 Web Audio API로 순수 사인파를 1.2초 재생한다(최대 gain 0.15, 앞뒤 50ms 페이드).
 */
export function HearingFrequencyTest() {
  const [playing, setPlaying] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const activeRef = useRef<ActiveTone | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stop = useCallback(() => {
    const cur = activeRef.current;
    activeRef.current = null;
    clearTimer();
    if (cur) {
      cur.osc.onended = null;
      try {
        const now = cur.ctx.currentTime;
        cur.gain.gain.cancelScheduledValues(now);
        cur.gain.gain.setValueAtTime(cur.gain.gain.value, now);
        cur.gain.gain.linearRampToValueAtTime(0, now + 0.03);
        cur.osc.stop(now + 0.04);
      } catch {
        /* 이미 끝난 소리 */
      }
    }
    setPlaying(null);
  }, [clearTimer]);

  const play = useCallback(
    (hz: number) => {
      stop();
      try {
        const AudioCtor =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtor) {
          setError("이 브라우저에서는 소리를 재생할 수 없습니다.");
          return;
        }
        if (!ctxRef.current) ctxRef.current = new AudioCtor();
        const ctx = ctxRef.current;
        if (ctx.state === "suspended") void ctx.resume();

        const start = ctx.currentTime + 0.01;
        const end = start + DURATION_MS / 1000;
        const fade = FADE_MS / 1000;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(hz, start);

        // 앞 50ms 페이드인 → 0.15 유지 → 뒤 50ms 페이드아웃. 갑자기 큰 소리가 나지 않게 한다.
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(PEAK_GAIN, start + fade);
        gain.gain.setValueAtTime(PEAK_GAIN, end - fade);
        gain.gain.linearRampToValueAtTime(0, end);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(end + 0.02);

        activeRef.current = { ctx, osc, gain };
        osc.onended = () => {
          if (activeRef.current?.osc === osc) {
            activeRef.current = null;
            clearTimer();
            setPlaying(null);
          }
        };

        setError(null);
        setPlaying(hz);
        clearTimer();
        timerRef.current = window.setTimeout(() => {
          if (activeRef.current?.osc === osc) {
            activeRef.current = null;
            setPlaying(null);
          }
          timerRef.current = null;
        }, DURATION_MS + 60);
      } catch {
        setError("소리를 재생하지 못했습니다. 기기의 볼륨과 브라우저 설정을 확인해 주세요.");
        setPlaying(null);
      }
    },
    [clearTimer, stop],
  );

  // 화면을 떠나면 소리를 멈추고 AudioContext를 닫는다.
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      const cur = activeRef.current;
      activeRef.current = null;
      if (cur) {
        cur.osc.onended = null;
        try {
          cur.osc.stop();
        } catch {
          /* 이미 끝난 소리 */
        }
      }
      if (ctxRef.current) {
        void ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return (
    <section className="hearing-test" aria-label="가청주파수 간편 테스트">
      <div className="hearing-test-head">
        <span className="hearing-test-badge">🎧 가청주파수 간편 테스트</span>
        <h3 className="hearing-test-title">8,000~13,000Hz · 1,000Hz 간격 6단계</h3>
        <p className="hearing-test-lead">
          볼륨을 적당히 낮추고 들어보세요. 이어폰/스피커 환경에 따라 차이가 있습니다.
        </p>
      </div>

      <div className="hearing-test-grid" role="group" aria-label="주파수 선택">
        {HEARING_TEST_STEPS.map((step) => {
          const active = playing === step.hz;
          return (
            <button
              key={step.hz}
              type="button"
              className={`hearing-test-btn${active ? " is-playing" : ""}`}
              aria-pressed={active}
              onClick={() => (active ? stop() : play(step.hz))}
            >
              <span className="hearing-test-hz">{step.label}</span>
              <span className="hearing-test-age">참고 연령대 {step.age}</span>
              <span className="hearing-test-state">{active ? "♪ 재생 중" : "▶ 듣기"}</span>
            </button>
          );
        })}
      </div>

      <div className="hearing-test-controls">
        <button
          type="button"
          className="hearing-test-stop"
          onClick={stop}
          disabled={playing === null}
        >
          ■ 정지
        </button>
        <span className="hearing-test-now" role="status" aria-live="polite">
          {playing !== null
            ? `${playing.toLocaleString("ko-KR")}Hz 순수 사인파 재생 중 (약 1.2초)`
            : "버튼을 누르면 1.2초 동안 순수한 사인파 소리가 납니다."}
        </span>
      </div>

      {error && (
        <p className="hearing-test-error" role="alert">
          {error}
        </p>
      )}
      <p className="hearing-test-note">※ 의료 측정이 아니며, 개인차 및 기기/환경 차이가 있습니다.</p>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  /** 클립보드에 복사할 문장 */
  text: string;
  /** 기본 버튼 문구 */
  label?: string;
  /** 복사 완료 문구 */
  copiedLabel?: string;
  /** 버튼 스타일 */
  className?: string;
  /** 스크린리더용 이름 (기본: label) */
  ariaLabel?: string;
};

/** 원클릭 복사 버튼 — https 가 아닌 곳에서도 textarea 폴백으로 복사한다. */
export function CopyButton({
  text,
  label = "복사하기 📋",
  copiedLabel = "복사됨 ✅",
  className,
  ariaLabel,
}: Props) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!ok) throw new Error("copy failed");
      }
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={ariaLabel ?? label}
      aria-live="polite"
      className={
        className ??
        "shrink-0 rounded-xl border border-amber-300/60 bg-amber-300/10 px-3.5 py-2 text-sm font-black text-amber-200 transition hover:bg-amber-300 hover:text-[#1f1700] active:scale-[0.98] sm:px-4 sm:py-2.5 sm:text-base"
      }
    >
      {status === "copied"
        ? copiedLabel
        : status === "failed"
          ? "복사 실패 — 다시 눌러 주세요"
          : label}
    </button>
  );
}

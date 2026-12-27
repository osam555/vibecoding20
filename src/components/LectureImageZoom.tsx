"use client";

import { useEffect, useState } from "react";

type ZoomImage = {
  src: string;
  caption: string;
};

/**
 * `.slide-zoom`로 감싼 강의 포스터(16:9)를 누르면 화면 전체 오버레이로 크게 보여 준다.
 * - 작은 화면: 이미지를 누르면 더 크게(스크롤·확대) ↔ 화면에 맞춤을 오간다.
 * - 키보드: Esc로 닫기. 바깥(어두운 배경)을 눌러도 닫힌다.
 * - JavaScript가 없거나 새 탭으로 열기(Ctrl/⌘+클릭)를 누르면 원본 PNG가 새 탭에서 열린다.
 */
export function LectureImageZoom() {
  const [zoom, setZoom] = useState<ZoomImage | null>(null);
  const [zoomedIn, setZoomedIn] = useState(false);

  // .slide-zoom 링크 클릭을 위임받아 오버레이를 연다.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as Element | null;
      const link = target?.closest?.("a.slide-zoom") as HTMLAnchorElement | null;
      if (!link) return;
      const img = link.querySelector("img");
      const src = link.getAttribute("href") || img?.currentSrc || img?.src;
      if (!src) return;
      e.preventDefault();
      setZoomedIn(false);
      setZoom({ src, caption: link.dataset.caption || img?.alt || "포스터 크게 보기" });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // 열려 있는 동안 Esc로 닫고, 뒤 화면이 스크롤되지 않게 잠근다.
  useEffect(() => {
    if (!zoom) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setZoom(null);
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [zoom]);

  if (!zoom) return null;

  return (
    <div
      className="slide-zoom-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={zoom.caption}
      onClick={(e) => {
        if (e.target === e.currentTarget) setZoom(null);
      }}
    >
      <div className="slide-zoom-bar">
        <span className="slide-zoom-caption">{zoom.caption}</span>
        <span className="slide-zoom-actions">
          <button
            type="button"
            className="slide-zoom-btn"
            onClick={() => setZoomedIn((v) => !v)}
          >
            {zoomedIn ? "화면에 맞춤" : "더 크게"}
          </button>
          <a
            className="slide-zoom-btn"
            href={zoom.src}
            target="_blank"
            rel="noopener noreferrer"
          >
            원본 열기 ↗
          </a>
          <button
            type="button"
            className="slide-zoom-btn"
            autoFocus
            onClick={() => setZoom(null)}
          >
            닫기 ✕
          </button>
        </span>
      </div>
      <div className={`slide-zoom-stage${zoomedIn ? " is-zoomed" : ""}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- 확대 오버레이에는 원본 해상도 그대로 보여 준다 */}
        <img
          src={zoom.src}
          alt={zoom.caption}
          onClick={() => setZoomedIn((v) => !v)}
          title={zoomedIn ? "누르면 화면에 맞춰 돌아갑니다" : "누르면 더 크게 볼 수 있습니다"}
        />
      </div>
    </div>
  );
}

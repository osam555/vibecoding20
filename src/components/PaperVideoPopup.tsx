"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { track } from "@vercel/analytics";
import {
  PAPER_VIDEO_POPUP,
  createDismissal,
  isDismissedNow,
  serializeDismissal,
  shouldShowPaperPopup,
  wrapSlideIndex,
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
} from "@/lib/paper-video-popup";
import {
  ONBOARDING_SURVEY,
  ONBOARDING_SURVEY_EVENT,
  shouldHoldPaperCardForOnboarding,
} from "@/lib/onboarding-survey";

const YOUTUBE_ALLOW =
  "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

/** localStorage 의 "오늘 하루 안 보기" 값을 읽기만 하는 외부 저장소 구독 (변경 알림 없음). */
function subscribeNothing() {
  return () => {};
}

type PaperPopupEventName =
  | "paper_popup_impression"
  | "paper_popup_open"
  | "paper_popup_cta_click"
  | "paper_popup_slide"
  | "paper_popup_dismiss";

/**
 * 팝업 자체 지표는 기존 Vercel Web Analytics(`track`) 로만 보낸다.
 * Meta 픽셀(fbq) 등 광고 표준 이벤트에는 절대 섞지 않는다 (2026-12-31 뮤즈 58행 합의).
 * 분석 스크립트가 막혀 있어도 팝업 동작에는 영향이 없다.
 */
function trackPaperPopup(
  event: PaperPopupEventName,
  props: Record<string, string> = {},
) {
  try {
    void track(event, {
      source: "paper_popup_vc",
      videoId: PAPER_VIDEO_POPUP.videoId,
      ...props,
    });
  } catch {
    /* 분석 도구가 없거나 막힌 환경 — 무시 */
  }
}

/**
 * 논문영상 시리즈 플로팅 미니 카드 + 클릭 시 유튜브 모달 팝업.
 *
 * - 접속 즉시 화면을 가리는 강제 팝업 없음: 오른쪽 아래(모바일은 하단) 작은 카드만 띄운다.
 * - 카드를 누르면 페이지 이동 없이 가운데 모달에서 유튜브를 재생한다.
 * - "오늘 하루 안 보기"(localStorage) 로 다음 날 자정까지 숨긴다.
 * - 설정·제외 경로는 src/lib/paper-video-popup.ts 한 곳에서 관리한다.
 */
export function PaperVideoPopup() {
  const pathname = usePathname();
  const currentPath = pathname ?? "/";
  const config = PAPER_VIDEO_POPUP;

  // 첫 렌더(서버 HTML)에서는 undefined(아직 모름)이고, 브라우저에서만 localStorage 값을 읽는다.
  // 값이 undefined 면 "오늘 하루 안 보기" 여부를 알 수 전이므로 카드를 그리지 않는다(깜빡임 방지).
  const dismissedRaw = useSyncExternalStore<string | null | undefined>(
    subscribeNothing,
    () => {
      try {
        return window.localStorage.getItem(config.storageKey);
      } catch {
        return null;
      }
    },
    () => undefined,
  );
  const mounted = dismissedRaw !== undefined;
  const dismissedStored = isDismissedNow(dismissedRaw);

  // 첫 방문 관심 설문(OnboardingSurvey)과 겹치지 않게 순서를 지킨다:
  // 홈에서 설문이 아직 답하지 않은 상태(곧 자동으로 열림)이거나 설문 모달이 열려 있는 동안
  // 미니 카드를 미룬다. 설문을 답하거나 건너뛰면 그다음에 카드가 보인다.
  const onboardingRaw = useSyncExternalStore<string | null | undefined>(
    subscribeNothing,
    () => {
      try {
        return window.localStorage.getItem(ONBOARDING_SURVEY.storageKey);
      } catch {
        return null;
      }
    },
    () => undefined,
  );
  const onboardingPending =
    onboardingRaw !== undefined &&
    shouldHoldPaperCardForOnboarding(currentPath, onboardingRaw);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  useEffect(() => {
    function onSurveyEvent(event: Event) {
      const detail = (event as CustomEvent<{ open?: boolean }>).detail;
      if (typeof detail?.open === "boolean") setOnboardingOpen(detail.open);
    }
    window.addEventListener(ONBOARDING_SURVEY_EVENT, onSurveyEvent);
    return () => window.removeEventListener(ONBOARDING_SURVEY_EVENT, onSurveyEvent);
  }, []);

  // 방금 "오늘 하루 안 보기"를 누른 경우 (localStorage 저장에 실패해도 이번 화면에서는 숨긴다)
  const [dismissedNow, setDismissedNow] = useState(false);
  const [blockedBySection, setBlockedBySection] = useState(false);
  // 모달을 연 경로를 기억한다 — 다른 페이지로 이동하면 openPath 와 현재 경로가 달라져 자동으로 닫힌다.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath !== null && openPath === currentPath;
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = config.slides[wrapSlideIndex(slideIndex, config.slides.length)];
  const [thumbnailFailedFor, setThumbnailFailedFor] = useState<string | null>(null);
  const thumbnailSrc =
    thumbnailFailedFor === slide.videoId
      ? config.fallbackThumbnail
      : youtubeThumbnailUrl(slide.videoId);
  const touchStartXRef = useRef<number | null>(null);
  const suppressOpenUntilRef = useRef(0);

  const goSlide = useCallback(
    (delta: number) => {
      setSlideIndex((prev) => {
        const next = wrapSlideIndex(prev + delta, config.slides.length);
        trackPaperPopup("paper_popup_slide", {
          videoId: config.slides[next].videoId,
          slide: String(next + 1),
        });
        return next;
      });
    },
    [config.slides],
  );
  const selectSlide = useCallback(
    (index: number) => {
      setSlideIndex(index);
      trackPaperPopup("paper_popup_slide", {
        videoId: config.slides[index].videoId,
        slide: String(index + 1),
      });
    },
    [config.slides],
  );
  // 좌우로 밀기(스와이프): 40px 이상 밀면 이전/다음 편으로 넘긴다.
  const onTouchStart = useCallback((e: ReactTouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  }, []);
  const onTouchEnd = useCallback(
    (e: ReactTouchEvent) => {
      const startX = touchStartXRef.current;
      touchStartXRef.current = null;
      const endX = e.changedTouches[0]?.clientX;
      if (startX === null || endX === undefined) return;
      const dx = endX - startX;
      if (Math.abs(dx) < 40) return;
      suppressOpenUntilRef.current = Date.now() + 400;
      goSlide(dx < 0 ? 1 : -1);
    },
    [goSlide],
  );

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const impressionSentRef = useRef(false);

  const eligible = mounted && shouldShowPaperPopup(currentPath, config);
  const showCard = eligible && !dismissedStored && !dismissedNow;
  // DroidPodInstallNotice·JaksimCta 가 화면에 보이는 동안, 그리고 첫 방문 관심 설문이
  // 아직 끝나지 않았거나 열려 있는 동안에는 카드를 숨긴다(겹침 방지).
  const renderCard =
    showCard && !blockedBySection && !onboardingPending && !onboardingOpen;

  // 사전 준비 안내(DroidPodInstallNotice)와 작심 CTA(JaksimCta)가 화면에 걸쳐 있는 동안
  // 미니 카드를 숨겨, 전환에 중요한 안내·버튼을 가리지 않게 한다. 지나가면 다시 나타난다.
  useEffect(() => {
    if (!mounted) return;
    const targets = document.querySelectorAll<HTMLElement>(
      '.jaksim-cta, section[aria-labelledby="droidpod-prep-title"]',
    );
    if (targets.length === 0) {
      // 이전 페이지에서 숨김 상태였더라도, 대상이 없는 페이지에서는 다시 보여 준다.
      let cancelled = false;
      queueMicrotask(() => {
        if (!cancelled) setBlockedBySection(false);
      });
      return () => {
        cancelled = true;
      };
    }
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onScreen.add(entry.target);
          else onScreen.delete(entry.target);
        }
        setBlockedBySection(onScreen.size > 0);
      },
      { threshold: 0 },
    );
    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      onScreen.clear();
    };
  }, [mounted, currentPath]);

  // 미니 카드가 실제로 보인 순간 한 번만 노출 이벤트를 보낸다.
  useEffect(() => {
    if (renderCard && !impressionSentRef.current) {
      impressionSentRef.current = true;
      trackPaperPopup("paper_popup_impression");
    }
  }, [renderCard]);

  // 모달이 열려 있는 동안: 배경 스크롤 잠금, ESC 닫기, Tab 포커스 가두기, 닫으면 원래 자리로 포커스 복귀.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        setSlideIndex((prev) =>
          wrapSlideIndex(prev + (e.key === "ArrowRight" ? 1 : -1), PAPER_VIDEO_POPUP.slides.length),
        );
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setOpenPath(null);
        return;
      }
      if (e.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (e.shiftKey) {
        if (active === first || !root.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last || !root.contains(active)) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (opener && opener.isConnected) opener.focus();
    };
  }, [open]);

  const openModal = useCallback(() => {
    if (Date.now() < suppressOpenUntilRef.current) return;
    setOpenPath(currentPath);
    trackPaperPopup("paper_popup_open");
  }, [currentPath]);

  const closeModal = useCallback(() => {
    setOpenPath(null);
  }, []);

  // X 닫기와 "오늘 하루 안 보기" 모두 오늘(한국 시각) 자정까지 숨긴다.
  const dismissToday = useCallback(
    (via: "close_button" | "today_button") => {
      try {
        window.localStorage.setItem(
          config.storageKey,
          serializeDismissal(createDismissal(Date.now())),
        );
      } catch {
        /* 저장이 막혀도 이번 화면에서는 숨긴다 */
      }
      setDismissedNow(true);
      setOpenPath(null);
      trackPaperPopup("paper_popup_dismiss", { via });
    },
    [config.storageKey],
  );

  if (!showCard) return null;

  return (
    <>
      {renderCard && (
        <>
          {/* 모바일: 하단 얇은 컴팩트 카드 (↑ 맨 위로 버튼 위에 뜬다) / 데스크톱: 우측 하단 미니 카드 */}
          <aside
            aria-label={`${config.badge} — ${slide.label} ${slide.hook}`}
            data-paper-popup="card"
            className="fixed inset-x-3 bottom-[4.75rem] z-30 rounded-2xl border border-line bg-card shadow-[0_12px_36px_rgba(0,0,0,0.22)] md:inset-x-auto md:bottom-20 md:right-5 md:w-[360px]"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="relative">
              <button
                type="button"
                onClick={openModal}
                aria-haspopup="dialog"
                data-paper-popup="open"
                className="flex w-full items-center gap-2.5 rounded-2xl p-2.5 pr-9 text-left transition hover:bg-accent-soft/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:gap-3 md:p-3 md:pr-10"
              >
                <span className="relative block h-[44px] w-[78px] shrink-0 overflow-hidden rounded-lg bg-black md:h-[68px] md:w-[120px]">
                  {/* eslint-disable-next-line @next/next/no-img-element -- 유튜브 썸네일(작은 정적 JPG)을 그대로 쓰고, 실패하면 시리즈 썸네일로 바꾼다 */}
                  <img
                    src={thumbnailSrc}
                    alt=""
                    width={480}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    onError={() => setThumbnailFailedFor(slide.videoId)}
                    className="h-full w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-black/20"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/95 text-[#111] shadow md:h-8 md:w-8">
                      <svg
                        viewBox="0 0 24 24"
                        className="ml-0.5 h-3 w-3 md:h-4 md:w-4"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.3-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" />
                      </svg>
                    </span>
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="hidden w-fit rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-extrabold leading-tight text-accent md:inline-block">
                    {slide.label} · {slideIndex + 1}/{config.slides.length}
                  </span>
                  <span className="block text-[13.5px] font-black leading-snug text-foreground line-clamp-2 md:mt-1 md:text-[15px]">
                    {slide.hook}
                  </span>
                  <span className="mt-1 hidden items-center gap-1 text-[11px] font-bold text-accent md:flex">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3 w-3"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.54.84l10.3-6.86a1 1 0 0 0 0-1.68L9.54 4.3A1 1 0 0 0 8 5.14Z" />
                    </svg>
                    눌러서 바로 보기 · 좌우로 밀어 전체 보기
                  </span>
                </span>
              </button>
              <button
                type="button"
                onClick={() => dismissToday("close_button")}
                aria-label="닫기 — 오늘 하루 안 보기"
                title="오늘 하루 안 보기"
                data-paper-popup="close"
                className="absolute right-1.5 top-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-line/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:right-2 md:top-2"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-line px-2.5 py-1 md:px-3 md:py-1.5">
              <span className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => goSlide(-1)}
                  aria-label="이전 논문 보기"
                  data-paper-popup="slide-prev"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line text-sm font-black text-foreground transition hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  ‹
                </button>
                <span className="min-w-10 text-center text-[11px] font-black text-muted" aria-live="polite">
                  {slide.label} {slideIndex + 1}/{config.slides.length}
                </span>
                <button
                  type="button"
                  onClick={() => goSlide(1)}
                  aria-label="다음 논문 보기"
                  data-paper-popup="slide-next"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line text-sm font-black text-foreground transition hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  ›
                </button>
              </span>
              <button
                type="button"
                onClick={() => dismissToday("today_button")}
                data-paper-popup="dismiss-today"
                className="ml-auto shrink-0 rounded px-1 text-[11px] font-bold text-muted underline underline-offset-2 transition hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:text-xs"
              >
                오늘 하루 안 보기
              </button>
            </div>
          </aside>

          {/* 모바일에서 카드에 가리지 않도록 페이지 끝에 여유를 둔다 (카드가 뜰 때만). */}
          <div aria-hidden="true" className="h-[11rem] md:hidden" />
        </>
      )}

      {open && (
        <div
          data-paper-popup="backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-3 sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="paper-video-popup-title"
            data-paper-popup="modal"
            className="relative my-auto w-full max-w-[min(44rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-line bg-card text-foreground shadow-2xl"
          >
            <div className="flex items-start gap-2 px-3.5 pt-3.5 sm:px-5 sm:pt-5">
              <div className="min-w-0 flex-1">
                <span className="inline-block w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-extrabold leading-tight text-accent sm:text-xs">
                  {slide.label} · {slideIndex + 1}/{config.slides.length} — {config.badge}
                </span>
                <h2
                  id="paper-video-popup-title"
                  className="mt-1.5 text-[15px] font-black leading-snug tracking-tight sm:text-xl"
                >
                  {slide.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="팝업 닫기"
                data-paper-popup="modal-close"
                className="-mr-1 -mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition hover:bg-line/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div className="mt-3 px-3.5 sm:px-5" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
              <div
                className="relative w-full overflow-hidden rounded-xl bg-black"
                style={{ aspectRatio: "16 / 9" }}
              >
                <iframe
                  key={slide.videoId}
                  src={youtubeEmbedUrl(slide.videoId)}
                  title={slide.title}
                  className="absolute inset-0 h-full w-full border-0"
                  allow={YOUTUBE_ALLOW}
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <button
                  type="button"
                  onClick={() => goSlide(-1)}
                  aria-label="이전 논문 보기"
                  data-paper-popup="modal-slide-prev"
                  className="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl font-black text-white shadow transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => goSlide(1)}
                  aria-label="다음 논문 보기"
                  data-paper-popup="modal-slide-next"
                  className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl font-black text-white shadow transition hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  ›
                </button>
              </div>
              <div
                className="mt-2 flex gap-2 overflow-x-auto pb-1"
                role="tablist"
                aria-label="논문 전체 목록"
                data-paper-popup="slide-strip"
              >
                {config.slides.map((item, index) => (
                  <button
                    key={item.videoId}
                    type="button"
                    role="tab"
                    aria-selected={index === slideIndex}
                    aria-label={`${item.label} 보기`}
                    data-paper-popup={`slide-thumb-${index + 1}`}
                    onClick={() => selectSlide(index)}
                    className={`w-[86px] shrink-0 overflow-hidden rounded-lg border-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      index === slideIndex ? "border-accent" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- 유튜브 썸네일 작은 정적 JPG */}
                    <img src={youtubeThumbnailUrl(item.videoId)} alt="" width={480} height={360} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
                    <span className="block truncate bg-card px-1 py-0.5 text-center text-[10px] font-black text-foreground">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="px-3.5 pb-4 pt-3.5 sm:px-5 sm:pb-5">
              <div className="grid gap-2 sm:grid-cols-2">
                {config.ctas.map((cta, index) => (
                  <a
                    key={cta.href}
                    href={cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-paper-popup={index === 0 ? "cta-primary" : "cta-secondary"}
                    onClick={() =>
                      trackPaperPopup("paper_popup_cta_click", {
                        cta: index === 0 ? "hearing_age" : "jaksim",
                      })
                    }
                    className={
                      index === 0
                        ? "inline-flex min-h-[48px] items-center justify-center rounded-xl bg-accent px-4 py-3 text-center text-[15px] font-black leading-snug text-white transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:text-base"
                        : "inline-flex min-h-[48px] items-center justify-center rounded-xl border-2 border-accent bg-card px-4 py-3 text-center text-[15px] font-black leading-snug text-accent transition hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 sm:text-base"
                    }
                  >
                    {cta.label} ↗
                  </a>
                ))}
              </div>

              <div className="mt-3 flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <Link
                  href={config.seriesHref}
                  onClick={closeModal}
                  data-paper-popup="series-link"
                  className="w-fit text-[13px] font-bold text-accent underline underline-offset-4 transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
                >
                  {config.seriesLabel} →
                </Link>
                <Link
                  href={slide.lessonHref}
                  onClick={closeModal}
                  data-paper-popup="lesson-link"
                  className="w-fit text-[13px] font-bold text-accent underline underline-offset-4 transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
                >
                  {slide.label} 강좌 보기 →
                </Link>
                <p className="text-[11px] leading-relaxed text-muted sm:text-right sm:text-xs">
                  {config.disclaimer}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

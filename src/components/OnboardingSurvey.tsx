"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { track } from "@vercel/analytics";
import { COURSES, type Course } from "@/lib/courses";
import { LevelBadge } from "@/components/LevelBadge";
import {
  ONBOARDING_SURVEY,
  ONBOARDING_SURVEY_EVENT,
  createSelectedState,
  createSkippedState,
  getInterestOption,
  isAutoOpenPath,
  isOnboardingDecided,
  serializeOnboardingState,
  shouldAutoOpenSurvey,
  type InterestId,
  type OnboardingState,
} from "@/lib/onboarding-survey";

type OnboardingEventName =
  | "onboarding_interest_impression"
  | "onboarding_interest_selected"
  | "onboarding_interest_skip"
  | "onboarding_interest_course_click"
  | "onboarding_interest_reopen";

type OnboardingAnalyticsHook = (
  event: OnboardingEventName,
  props: Record<string, string>,
) => void;

/**
 * 설문 지표는 기존 Vercel Web Analytics(`track`)로 보낸다.
 * PostHog 등 다른 도구가 나중에 붙으면 `window.__vc20Track(event, props)` 를 정의하기만 하면 함께 전달된다.
 * 분석 스크립트가 없거나 막혀 있어도 설문 동작에는 영향이 없다.
 */
function trackOnboarding(
  event: OnboardingEventName,
  props: Record<string, string> = {},
) {
  const payload = { source: "onboarding_survey_vc", ...props };
  try {
    void track(event, payload);
  } catch {
    /* 분석 도구가 없거나 막힌 환경 — 무시 */
  }
  try {
    if (typeof window === "undefined") return;
    const hook = (window as Window & { __vc20Track?: OnboardingAnalyticsHook })
      .__vc20Track;
    if (typeof hook === "function") hook(event, payload);
  } catch {
    /* 옵셔널 훅 오류 — 무시 */
  }
}

/** localStorage 값을 읽기만 하는 외부 저장소 구독 (설문 이벤트가 올 때만 다시 읽는다). */
function subscribeOnboardingStorage(onChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const onSurveyEvent = () => onChange();
  window.addEventListener(ONBOARDING_SURVEY_EVENT, onSurveyEvent);
  window.addEventListener("storage", onSurveyEvent);
  return () => {
    window.removeEventListener(ONBOARDING_SURVEY_EVENT, onSurveyEvent);
    window.removeEventListener("storage", onSurveyEvent);
  };
}

function readOnboardingRaw(): string | null {
  try {
    return window.localStorage.getItem(ONBOARDING_SURVEY.storageKey);
  } catch {
    return null;
  }
}

type CloseVia = "skip_button" | "close_button" | "backdrop" | "escape";

/**
 * 첫 방문 1탭 관심 분야 온보딩 설문 (홈 전용).
 *
 * - 홈(`/`)에 처음 오면 「지금 가장 먼저 해 보고 싶은 건?」 모달이 자동으로 열린다.
 * - 4개 분야 중 하나를 누르면 그 분야 추천 강좌 3개 카드를 바로 보여 주고, 누르면 강좌로 이동한다.
 * - 선택·건너뛰기 상태는 localStorage 에 저장해 재방문 시 자동으로 열지 않는다.
 * - 히어로의 작은 버튼으로 언제든 다시 열 수 있다.
 * - 모달이 열려 있거나 아직 답하지 않은 동안에는 논문영상 미니 카드(PaperVideoPopup)를 미룬다.
 */
export function OnboardingSurvey() {
  const pathname = usePathname();
  const currentPath = pathname ?? "/";
  const config = ONBOARDING_SURVEY;

  // 서버 렌더에서는 undefined(아직 모름), 브라우저에서만 localStorage 값을 읽는다.
  const decidedRaw = useSyncExternalStore<string | null | undefined>(
    subscribeOnboardingStorage,
    readOnboardingRaw,
    () => undefined,
  );
  const mounted = decidedRaw !== undefined;
  const decided = isOnboardingDecided(decidedRaw);

  // 모달을 연 경로를 기억한다 — 다른 페이지로 이동하면 openPath 와 현재 경로가 달라져 자동으로 닫힌다.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [selected, setSelected] = useState<InterestId | null>(null);
  const [autoOpened, setAutoOpened] = useState(false);
  const open = openPath !== null && openPath === currentPath;

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const impressionSentRef = useRef(false);
  const decidedRawRef = useRef<string | null | undefined>(decidedRaw);

  useEffect(() => {
    decidedRawRef.current = decidedRaw;
  }, [decidedRaw]);

  const persistState = useCallback((state: OnboardingState) => {
    try {
      window.localStorage.setItem(
        config.storageKey,
        serializeOnboardingState(state),
      );
    } catch {
      /* 저장이 막혀도 이번 화면에서는 동작한다 */
    }
    try {
      window.dispatchEvent(new Event(ONBOARDING_SURVEY_EVENT));
    } catch {
      /* ignore */
    }
  }, [config.storageKey]);

  // 첫 방문이면 첫 화면이 그려진 뒤 잠깐 뒤에 모달을 연다.
  useEffect(() => {
    if (!mounted || autoOpened) return;
    if (!shouldAutoOpenSurvey(currentPath, decidedRaw, config)) return;
    const timer = window.setTimeout(() => {
      setAutoOpened(true);
      setSelected(null);
      setOpenPath(currentPath);
    }, config.autoOpenDelayMs);
    return () => window.clearTimeout(timer);
  }, [mounted, autoOpened, currentPath, decidedRaw, config]);

  // 모달 열림 상태를 논문영상 미니 카드에 알린다 (열려 있는 동안 미니 카드를 숨김).
  useEffect(() => {
    if (!mounted) return;
    try {
      window.dispatchEvent(
        new CustomEvent(ONBOARDING_SURVEY_EVENT, { detail: { open } }),
      );
    } catch {
      /* ignore */
    }
  }, [open, mounted]);

  useEffect(() => {
    if (!mounted) return;
    return () => {
      try {
        window.dispatchEvent(
          new CustomEvent(ONBOARDING_SURVEY_EVENT, { detail: { open: false } }),
        );
      } catch {
        /* ignore */
      }
    };
  }, [mounted]);

  // 모달이 실제로 보인 순간 한 번만 노출 이벤트를 보낸다.
  useEffect(() => {
    if (open && !impressionSentRef.current) {
      impressionSentRef.current = true;
      trackOnboarding("onboarding_interest_impression");
    }
  }, [open]);

  const closeSurvey = useCallback(
    (via: CloseVia) => {
      if (!isOnboardingDecided(decidedRawRef.current)) {
        persistState(createSkippedState(Date.now()));
        trackOnboarding("onboarding_interest_skip", { via });
      }
      setOpenPath(null);
      setSelected(null);
    },
    [persistState],
  );

  const openSurvey = useCallback(() => {
    setSelected(null);
    setOpenPath(currentPath);
    trackOnboarding("onboarding_interest_reopen", { via: "trigger_button" });
  }, [currentPath]);

  const selectInterest = useCallback(
    (id: InterestId) => {
      persistState(createSelectedState(id, Date.now()));
      setSelected(id);
      trackOnboarding("onboarding_interest_selected", { interest: id });
    },
    [persistState],
  );

  // 선택 결과가 나타나면 제목으로 포커스를 옮겨 스크린리더가 결과를 바로 읽게 한다.
  useEffect(() => {
    if (open && selected) titleRef.current?.focus();
  }, [open, selected]);

  // 모달이 열려 있는 동안: 배경 스크롤 잠금, ESC 닫기, Tab 포커스 가두기, 닫으면 원래 자리로 포커스 복귀.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeSurvey("escape");
        return;
      }
      if (e.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusables = Array.from(
        root.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [open, closeSurvey]);

  const selectedOption = selected ? getInterestOption(selected) : undefined;
  const recommendedCourses: Course[] = selectedOption
    ? selectedOption.courses
        .map((slug) => COURSES.find((course) => course.slug === slug))
        .filter((course): course is Course => Boolean(course))
    : [];

  const triggerLabel = mounted && decided
    ? "관심 분야 다시 고르기"
    : "처음이신가요? 1탭으로 내 분야 고르기";

  return (
    <>
      {/* 다시 열기 작은 버튼 — 첫 방문 설문을 여는 홈에서만, 왼쪽 아래에 작게 띄운다.
          ("↑ 맨 위로"·논문영상 미니 카드는 오른쪽 아래라 겹치지 않는다) */}
      {isAutoOpenPath(currentPath) && (
        <button
          type="button"
          onClick={openSurvey}
          data-onboarding-survey="trigger"
          className="fixed bottom-5 left-3 z-30 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-card/95 px-3 py-1.5 text-[12px] font-bold text-muted shadow-sm backdrop-blur transition hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:left-5 sm:text-[13px]"
        >
          <span aria-hidden="true">{mounted && decided ? "🎯" : "👋"}</span>
          {triggerLabel}
        </button>
      )}
      {open && (
        <div
          data-onboarding-survey="backdrop"
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-black/70 p-3 sm:p-6"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeSurvey("backdrop");
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="onboarding-survey-title"
            data-onboarding-survey="modal"
            className="relative my-auto w-full max-w-[min(40rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-line bg-card text-foreground shadow-2xl"
          >
            <div className="flex items-start gap-2 px-4 pt-4 sm:px-6 sm:pt-6">
              <div className="min-w-0 flex-1">
                <span className="inline-block w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-extrabold leading-tight text-accent sm:text-xs">
                  {selected ? "1탭 관심 분야 · 추천 강좌" : "처음 오셨나요? · 1탭이면 끝"}
                </span>
                <h2
                  id="onboarding-survey-title"
                  ref={titleRef}
                  tabIndex={-1}
                  className="mt-2 text-lg font-black leading-snug tracking-tight focus:outline-none sm:text-2xl"
                >
                  {selectedOption
                    ? `${selectedOption.emoji} ${selectedOption.label} — 먼저 볼 강좌 3개`
                    : config.question}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => closeSurvey("close_button")}
                aria-label="설문 닫기"
                data-onboarding-survey="close"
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

            <div className="px-4 pb-5 pt-2 sm:px-6 sm:pb-6">
              {!selectedOption ? (
                <>
                  <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                    하나만 누르면 바로 시작할 강좌 3개를 골라 드립니다. 나중에 홈 화면의 작은 버튼으로 다시 열 수 있어요.
                  </p>
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {config.options.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => selectInterest(option.id)}
                        data-onboarding-survey="option"
                        data-interest={option.id}
                        className="group flex w-full items-start gap-3 rounded-xl border border-line bg-background p-3.5 text-left transition hover:border-accent hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span aria-hidden="true" className="text-xl leading-none">
                          {option.emoji}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-base font-black leading-snug group-hover:text-accent">
                            {option.label}
                          </span>
                          <span className="mt-1 block text-[13px] font-medium leading-relaxed text-muted">
                            {option.hint}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => closeSurvey("skip_button")}
                      data-onboarding-survey="skip"
                      className="inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-bold text-muted underline underline-offset-4 transition hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      건너뛰기
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                    {selectedOption.hint} — 카드를 누르면 강좌로 바로 이동합니다.
                  </p>
                  <div className="mt-4 grid gap-2.5">
                    {recommendedCourses.map((course, index) => (
                      <Link
                        key={course.slug}
                        href={`/lectures/${course.slug}`}
                        onClick={() => {
                          trackOnboarding("onboarding_interest_course_click", {
                            interest: selectedOption.id,
                            course: course.slug,
                          });
                          setOpenPath(null);
                          setSelected(null);
                        }}
                        data-onboarding-survey="course"
                        data-course={course.slug}
                        className="group flex items-start gap-3 rounded-xl border border-line bg-background p-3.5 transition hover:border-accent hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-black text-white"
                        >
                          {index + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-2">
                            <LevelBadge level={course.level} />
                            <span className="text-xs font-bold text-muted">
                              {course.labels[0]} · {course.labels[1]}
                            </span>
                          </span>
                          <span className="mt-1.5 block text-base font-black leading-snug group-hover:text-accent">
                            {course.title}
                          </span>
                          <span className="mt-1 block text-[13px] leading-relaxed text-muted line-clamp-2">
                            {course.tagline}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="mt-1 shrink-0 text-base font-black text-accent"
                        >
                          →
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      data-onboarding-survey="change"
                      className="inline-flex min-h-[44px] items-center rounded-full px-3 text-sm font-bold text-muted transition hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      ← 다른 분야 고르기
                    </button>
                    <Link
                      href="/lectures"
                      onClick={() => {
                        setOpenPath(null);
                        setSelected(null);
                      }}
                      className="inline-flex min-h-[44px] items-center rounded-full px-3 text-sm font-bold text-accent underline underline-offset-4 transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      강좌 전체 목록 보기 →
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

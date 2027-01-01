/**
 * 첫 방문 1탭 관심 분야 온보딩 설문 설정 · 상태 헬퍼 (관리 지점 1곳).
 *
 * ── 흐름 ───────────────────────────────────────────────────────────────
 * 1. 첫 방문(홈 `/`)에서 「지금 가장 먼저 해 보고 싶은 건?」 모달을 연다.
 * 2. 4개 분야 중 하나를 누르면(1탭) 그 분야 추천 강좌 3개 카드를 바로 보여 준다.
 * 3. 카드를 누르면 `/lectures/{slug}` 로 이동한다.
 * 4. 선택·건너뛰기(닫기) 상태는 localStorage(`vc20-onboarding-survey-v1`)에 저장해
 *    재방문 시 자동으로 다시 열지 않는다. 홈 히어로의 작은 버튼으로 다시 열 수 있다.
 *
 * ── 기존 팝업(논문영상 미니 카드)과 겹침 방지 ──────────────────────────
 * 홈에서 설문이 아직 답하지 않은 상태(보류)이거나 설문 모달이 열려 있는 동안
 * `shouldHoldPaperCardForOnboarding` 이 true 가 되어 논문영상 미니 카드를 미룬다.
 * 설문을 답하거나 건너뛰면 미니 카드가 그다음으로 보인다(순서 보장).
 *
 * ── 선택지의 강좌 slug ────────────────────────────────────────────────
 * 모두 `src/lib/courses.ts` 의 COURSES 에 실제로 있는 강좌다
 * (`scripts/onboarding-survey.test.mjs` 가 12개 slug · 중복 없음 · 실재 여부를 검증).
 * 강좌 slug 를 바꾸면 이 파일의 `courses` 만 고치면 된다.
 */

export type InterestId = "assistant" | "homepage" | "video" | "english";

export type InterestOption = {
  id: InterestId;
  /** 버튼 앞에 붙는 번호 이모지 (1️⃣~4️⃣) */
  emoji: string;
  /** 버튼 제목 */
  label: string;
  /** 버튼 아래 한 줄 설명 */
  hint: string;
  /** 선택 즉시 보여 줄 추천 강좌 3개 — COURSES 의 slug, 쉬운 순서 */
  courses: readonly [string, string, string];
};

export type OnboardingSurveyConfig = {
  /** false 로 바꾸면 설문 모달·다시 열기 버튼·미니 카드 보류가 모두 꺼진다. */
  enabled: boolean;
  /** 선택/건너뛰기 상태를 담는 localStorage 키 */
  storageKey: string;
  /** 모달 제목(질문) */
  question: string;
  /** 4개 분야 선택지 */
  options: readonly InterestOption[];
  /** 이 경로에서만 첫 방문 설문을 자동으로 연다 (홈 진입점) */
  autoOpenPaths: readonly string[];
  /** 모달을 자동으로 여는 지연(ms) — 첫 화면이 먼저 그려지도록 잠깐 기다린다 */
  autoOpenDelayMs: number;
};

export const ONBOARDING_SURVEY: OnboardingSurveyConfig = {
  enabled: true,
  storageKey: "vc20-onboarding-survey-v1",
  question: "지금 가장 먼저 해 보고 싶은 건?",
  autoOpenPaths: ["/"],
  autoOpenDelayMs: 700,
  options: [
    {
      id: "assistant",
      emoji: "1️⃣",
      label: "나만의 AI 비서",
      hint: "피클 시작 · 아침 브리핑 · 카톡 자동화",
      courses: ["pickle-100x", "kakao-droidpod", "pickle-ai-assistant"],
    },
    {
      id: "homepage",
      emoji: "2️⃣",
      label: "내 홈페이지 만들기",
      hint: "코딩 없이 1장 공개 · SEO · AI 검색",
      courses: ["landing-page", "agent-homepage", "muse-homepage-vercel"],
    },
    {
      id: "video",
      emoji: "3️⃣",
      label: "영상·홍보·광고",
      hint: "숏폼 제작 · 인스타 손자병법 · 광고 분석",
      courses: ["reels-factory", "instagram-sonja", "instagram-ad-concepts"],
    },
    {
      id: "english",
      emoji: "4️⃣",
      label: "영어·청각회춘",
      hint: "대충영어 · 무손실 논문 9선 · 6개 앱 추천기",
      courses: ["jaksim-special", "sound-brain-papers", "five-apps"],
    },
  ],
};

/**
 * 설문 모달의 열림 상태를 논문영상 미니 카드(PaperVideoPopup)에 알리는 window 이벤트.
 * detail: `{ open: boolean }` — 설문 모달이 열려 있는 동안 미니 카드를 숨긴다.
 * detail 이 없는 같은 이벤트는 localStorage 재읽기 신호로도 쓴다.
 */
export const ONBOARDING_SURVEY_EVENT = "vc20:onboarding-survey";

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** 한국 시각 기준 날짜 문자열 (YYYY-MM-DD) */
export function kstDateString(now: number): string {
  return new Date(now + KST_OFFSET_MS).toISOString().slice(0, 10);
}

export type OnboardingStatus = "selected" | "skipped";

/** localStorage(`vc20-onboarding-survey-v1`)에 저장하는 값 */
export type OnboardingState = {
  version: 1;
  status: OnboardingStatus;
  /** 선택한 분야 id (건너뛰기면 null) */
  interest: InterestId | null;
  /** 선택·건너뛰기 시각 (epoch ms) */
  decidedAt: number;
  /** 결정한 날짜 (YYYY-MM-DD, 한국 시각) */
  date: string;
};

export function isInterestId(value: unknown): value is InterestId {
  return ONBOARDING_SURVEY.options.some((option) => option.id === value);
}

export function getInterestOption(id: InterestId): InterestOption | undefined {
  return ONBOARDING_SURVEY.options.find((option) => option.id === id);
}

export function createSelectedState(interest: InterestId, now: number): OnboardingState {
  return {
    version: 1,
    status: "selected",
    interest,
    decidedAt: now,
    date: kstDateString(now),
  };
}

export function createSkippedState(now: number): OnboardingState {
  return {
    version: 1,
    status: "skipped",
    interest: null,
    decidedAt: now,
    date: kstDateString(now),
  };
}

export function serializeOnboardingState(state: OnboardingState): string {
  return JSON.stringify(state);
}

/**
 * 저장 값을 읽는다. 망가진 값 · 모르는 분야 · 형식이 다른 값은 null(아직 안 답함)로 본다.
 */
export function parseOnboardingState(raw: string | null | undefined): OnboardingState | null {
  if (!raw) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") return null;
  const value = parsed as Partial<OnboardingState>;
  if (value.version !== 1) return null;
  if (value.status !== "selected" && value.status !== "skipped") return null;
  if (typeof value.decidedAt !== "number" || !Number.isFinite(value.decidedAt)) return null;
  if (typeof value.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value.date)) return null;
  if (value.status === "selected") {
    if (!isInterestId(value.interest)) return null;
  } else if (value.interest !== null && value.interest !== undefined) {
    if (!isInterestId(value.interest)) return null;
  }
  return {
    version: 1,
    status: value.status,
    interest: value.status === "selected" ? (value.interest as InterestId) : null,
    decidedAt: value.decidedAt,
    date: value.date,
  };
}

/** 이미 선택했거나 건너뛴 상태인지 (재방문 시 자동으로 열지 않는다) */
export function isOnboardingDecided(raw: string | null | undefined): boolean {
  return parseOnboardingState(raw) !== null;
}

/** 경로를 정규화한다 (끝 슬래시 제거, 루트는 "/") */
export function normalizePath(pathname: string): string {
  const path = pathname.split(/[?#]/, 1)[0].replace(/\/+$/, "");
  return path || "/";
}

/** 자동으로 열 경로(홈)인지 */
export function isAutoOpenPath(
  pathname: string,
  config: Pick<OnboardingSurveyConfig, "autoOpenPaths"> = ONBOARDING_SURVEY,
): boolean {
  const path = normalizePath(pathname);
  return config.autoOpenPaths.some((candidate) => normalizePath(candidate) === path);
}

/** 지금 이 경로에서 설문을 자동으로 열어야 하는지 (설정 on + 홈 + 아직 안 답함) */
export function shouldAutoOpenSurvey(
  pathname: string,
  raw: string | null | undefined,
  config: Pick<OnboardingSurveyConfig, "enabled" | "autoOpenPaths" | "storageKey"> = ONBOARDING_SURVEY,
): boolean {
  return config.enabled && isAutoOpenPath(pathname, config) && !isOnboardingDecided(raw);
}

/**
 * 논문영상 미니 카드를 잠시 미뤄야 하는지.
 * 홈에서 설문이 아직 답하지 않은 상태(곧 자동으로 열림)이면 미니 카드를 먼저 띄우지 않는다.
 */
export function shouldHoldPaperCardForOnboarding(
  pathname: string,
  raw: string | null | undefined,
  config: Pick<OnboardingSurveyConfig, "enabled" | "autoOpenPaths" | "storageKey"> = ONBOARDING_SURVEY,
): boolean {
  return shouldAutoOpenSurvey(pathname, raw, config);
}

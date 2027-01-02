import { COURSES, type Course } from "@/lib/courses";
import { CORNERS, coursesForCorner, type Corner } from "@/lib/corners";

/**
 * 강좌 목록(/lectures)의 단일 분류 체계.
 * 주제 탭은 /corners의 7개 주제(CORNERS)와 같은 기준(coursesForCorner)을 쓴다.
 * 난이도 칩의 key는 주소(?level=...)에 쓰고, label은 courses.ts의 level 값과 맞춘다.
 */
export const LEVEL_FILTERS = [
  { key: "beginner", label: "왕초보" },
  { key: "elementary", label: "초급" },
  { key: "intermediate", label: "중급" },
  { key: "advanced", label: "고급" },
] as const satisfies readonly { key: string; label: Course["level"] }[];

export type LevelKey = (typeof LEVEL_FILTERS)[number]["key"];

export const ALL_TOPIC_DESCRIPTION =
  "대충영어 코딩스쿨(대충코딩)의 전체 강좌입니다. 주제 탭으로 범위를 좁히고, 난이도 칩과 검색으로 내게 맞는 강좌를 찾아보세요.";

/** 주제(코너 slug)별 강좌 목록 상단 설명 */
export const TOPIC_DESCRIPTIONS: Record<string, string> = {
  "english-lossless":
    "작심 3개월 특강, 대충영어 5단계, 청각나이 측정, 무손실 음원과 장비, 특강 질의응답까지 — 귀로 듣고 익히는 무손실 대충영어 강좌를 한곳에 모았습니다.",
  kakao:
    "드로이드팟 설치 없이 바로 하는 카카오 채널 문의자 243명 발송·정리부터, 공식 채널·개인 계정·오픈채팅을 구분해 내 상황에 맞는 길부터 고르세요.",
  instagram:
    "인스타 손자병법, 광고 인기 영상 분석, 뮤즈로 인스타 자동화, 릴스 공장, SNS 배포까지 — 조회보다 손님이 오는 인스타 강좌를 한곳에 모았습니다.",
  shorts:
    "쇼츠 헌터·대본 작성·릴팩형 제작·자동 업로드 프로그램부터 릴스 공장, 모션그래픽 쇼츠, 롱폼 영상 자동화까지 소재 찾기·대본·음성·편집·업로드를 한곳에 모았습니다.",
  youtube:
    "라이브 강의 재활용, 자동 업로드, 홈페이지 기초 유튜브 따라하기까지 — 강의 녹화본을 유튜브 자산으로 바꾸는 강좌를 모았습니다.",
  homepage:
    "처음이라면 '에이전트로 홈피 구축'부터. 뮤즈로 홈페이지 만들기, 랜딩페이지, 웹 서비스 만들기 20강, 홈페이지 고급과 앤티그래비티까지 말로 시켜 만드는 홈페이지 강좌를 모았습니다.",
  automation:
    "피클 100배 사용하기, 1인 AI 비서 팀, AI 4대장 단톡방, 클로드 스킬, 개인 위키와 블로그 자동화까지 — AI에게 일을 맡기는 자동화 강좌를 한곳에 모았습니다.",
};

/**
 * 예전 /lectures?tab=... 주소를 새 주제 탭으로 이어 준다.
 * null은 전체 탭. 목록에 없는 값은 코너 slug로 보고 그대로 찾는다.
 */
const LEGACY_TABS: Record<string, string | null> = {
  all: null,
  "pickle-muse": "automation",
  "shorts-video": "shorts",
  "shorts-programs": "shorts",
  video: "shorts",
  kakao: "kakao",
  "homepage-automation": "homepage",
  vibe: "homepage",
  qa: "english-lossless",
};

/** ?tab= 값을 주제(Corner)로 바꾼다. 알 수 없으면 null(전체). */
export function resolveTopic(tab?: string): Corner | null {
  if (!tab) return null;
  const slug = tab in LEGACY_TABS ? LEGACY_TABS[tab] : tab;
  if (!slug) return null;
  return CORNERS.find((c) => c.slug === slug) ?? null;
}

/** ?level= key(또는 한글 난이도)와 옛 ?beginner=1을 난이도 칩 key로 바꾼다. */
export function resolveLevelKey(level?: string, beginner?: string): LevelKey | null {
  if (level) {
    const byKey = LEVEL_FILTERS.find((f) => f.key === level);
    if (byKey) return byKey.key;
    const byLabel = LEVEL_FILTERS.find((f) => f.label === level);
    if (byLabel) return byLabel.key;
  }
  if (beginner === "1") return "beginner";
  return null;
}

export function levelLabelOf(key: LevelKey): Course["level"] {
  return LEVEL_FILTERS.find((f) => f.key === key)!.label;
}

/** 「카카오톡 코너」처럼 붙은 ' 코너'를 떼고 주제 이름만 돌려준다. */
export function topicLabel(corner: Corner): string {
  return corner.title.replace(/\s*코너$/, "");
}

/**
 * 주제 안에서 보여 줄 우선 순서. 예전 탭에서 쓰던 추천 순서를 그대로 살린다.
 * 여기 없는 강좌는 원래 COURSES 순서대로 뒤에 붙는다.
 */
const TOPIC_ORDER: Record<string, readonly string[]> = {
  "english-lossless": [
    "jaksim-special",
    "lossless-audio",
    "five-apps",
    "sound-brain-papers",
    "sound-life-documentary",
    "qa-daechung-5steps",
    "qa-hearing-age-measurement",
    "qa-subtitle-on-off",
    "qa-app-wav-ai-tts",
    "qa-lossless-how-to-listen",
    "qa-speed-feels-different",
  ],
  kakao: [
    "kakao-channel-outreach",
    "miniapp-crm",
    "kakao-send-lecture",
    "kakao-5years-story",
    "kakao-droidpod",
    "kakao-joyride",
    "kakao-personal-automation",
    "kakao-chatbot",
  ],
  instagram: ["instagram-sonja", "muse-instagram", "instagram-ad-concepts", "reels-factory", "sns"],
  shorts: [
    "reels-factory",
    "shorts-hunter",
    "script-writer",
    "reelpack",
    "auto-upload",
    "topic-shorts",
    "shorts",
    "video-automation",
    "book-shorts-promo",
  ],
  homepage: [
    "agent-homepage",
    "muse-homepage-vercel",
    "vibe-coding",
    "landing-page",
    "antigravity",
    "homepage-youtube",
    "homepage-cli",
    "qa-site-stuck-community",
  ],
  automation: [
    "openbot",
    "ai-four-chat",
    "pickle-100x",
    "pickle-ai-assistant",
    "claude-skills-prompt",
    "unified-inbox",
    "aside",
    "naver-blog",
    "personal-wiki",
  ],
};

/** 주제 탭에 속한 강좌. corner가 null이면 전체 강좌. */
export function topicCourses(corner: Corner | null): Course[] {
  if (!corner) return COURSES;
  const courses = coursesForCorner(corner);
  const order = TOPIC_ORDER[corner.slug];
  if (!order) return courses;
  const bySlug = new Map(courses.map((c) => [c.slug, c]));
  const ordered: Course[] = [];
  for (const slug of order) {
    const course = bySlug.get(slug);
    if (!course) continue;
    ordered.push(course);
    bySlug.delete(slug);
  }
  return [...ordered, ...courses.filter((c) => bySlug.has(c.slug))];
}

export function countByLevel(courses: readonly Course[]): Record<Course["level"], number> {
  const counts: Record<Course["level"], number> = { 왕초보: 0, 초급: 0, 중급: 0, 고급: 0 };
  for (const c of courses) counts[c.level] += 1;
  return counts;
}

/** /lectures 주소를 만든다. 값이 없는 항목은 넣지 않는다. */
export function lecturesHref(opts: { topic?: string | null; level?: LevelKey | null; q?: string | null } = {}): string {
  const params = new URLSearchParams();
  if (opts.topic) params.set("tab", opts.topic);
  if (opts.level) params.set("level", opts.level);
  if (opts.q) params.set("q", opts.q);
  const query = params.toString();
  return query ? `/lectures?${query}` : "/lectures";
}

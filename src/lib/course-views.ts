/** 인기강좌 Top 10 슬라이드에 보여 줄 강좌 순서. 조회수도 이 순서로 읽는다. */
export const TOP10_COURSE_SLUGS = [
  "agent-homepage",
  "pickle-100x",
  "muse-homepage-vercel",
  "kakao-droidpod",
  "shorts-hunter",
  "instagram-ad-concepts",
  "miniapp-crm",
  "jaksim-special",
  "shorts-automation-plan",
  "kakao-5years-story",
] as const;

export type CourseViews = Record<string, number>;

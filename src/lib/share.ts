import type { Metadata } from "next";
import { COURSES, type Course } from "@/lib/courses";
import type { Lesson } from "@/lib/lessons";

/**
 * 카톡 등으로 주소를 공유할 때 나오는 그림을 한곳에서 정한다. 고르는 순서:
 *   1 own     그 페이지가 이미 가진 그림
 *   2 youtube 그 페이지에 임베드된 유튜브 영상의 썸네일
 *   3 course  그 강좌의 그림
 *   4 made    아무것도 없을 때 만든 그림 (scripts/make-share-images.mjs)
 * 모두 정적 파일이라 공유될 때 서버가 그림을 만들지 않는다.
 * width·height 는 파일의 실제 크기다. 시험: npm run build && npm run test:share
 */
export type ShareImage = { url: string; width: number; height: number };

const SITE_NAME = "대충영어 코딩스쿨";
const WIDE = { width: 1200, height: 630 };

const made = (name: string): ShareImage => ({ url: `/share/${name}.jpg`, ...WIDE });
const youtube = (id: string): ShareImage => ({
  url: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
  width: 1280,
  height: 720,
});
/** 홈 첫 화면 카드에서 그 강좌를 나타내는 그림 */
const homeCard = (name: string): ShareImage => ({ url: `/hero-${name}.jpg`, width: 1264, height: 848 });

const COURSE_IMAGES: Record<string, ShareImage> = {
  // 1 own
  "agent-homepage": { url: "/images/lectures/agent-homepage-og.png", ...WIDE },
  "miniapp-crm": { url: "/images/lectures/miniapp-crm-og-1200x630.jpg", ...WIDE },
  "kakao-5years-story": { url: "/images/lectures/kakao-5years-story-og-1280x720.jpg", width: 1280, height: 720 },
  "pickle-100x": { url: "/images/lectures/pickle-100x-og-1280x720.jpg", width: 1280, height: 720 },
  // 2026-12-30 새 썸네일(한글 타이틀 + 샘플 목업 1200×630). 카톡 캐시를 피하려고 파일명에 날짜를 붙였다.
  "landing-page": { url: "/share/landing-page-thumb-20261230.png", ...WIDE },
  // 2026-12-31 소리·뇌 연구 논문 9선 — 핵심 한 줄을 담은 새 한글 썸네일(1200×630).
  "sound-brain-papers": { url: "/share/sound-brain-papers-thumb-20261231.png", ...WIDE },
  // 2027-01-02 카카오 채널 문의자 243명 실전 기록 — 핵심 숫자를 담은 한글 썸네일(1200×630).
  "kakao-channel-outreach": { url: "/share/course-kakao-channel-outreach.jpg", ...WIDE },
  // 질의응답 7개 강좌와 라이브 강의→강좌: 카톡이 못 여는 SVG 원본을 같은 그림 JPG(1200x630)로 만든다.
  // 다시 만들 때: node scripts/make-share-images.mjs svg
  "qa-speed-feels-different": { url: "/share/course-qa-speed-feels-different.jpg", ...WIDE },
  "qa-daechung-5steps": { url: "/share/course-qa-daechung-5steps.jpg", ...WIDE },
  "qa-hearing-age-measurement": { url: "/share/course-qa-hearing-age-measurement.jpg", ...WIDE },
  "qa-app-wav-ai-tts": { url: "/share/course-qa-app-wav-ai-tts.jpg", ...WIDE },
  "qa-lossless-how-to-listen": { url: "/share/course-qa-lossless-how-to-listen.jpg", ...WIDE },
  "lossless-audio": { url: "/share/course-qa-lossless-how-to-listen.jpg", ...WIDE },
  "qa-subtitle-on-off": { url: "/share/course-qa-subtitle-on-off.jpg", ...WIDE },
  "qa-site-stuck-community": { url: "/share/course-qa-site-stuck-community.jpg", ...WIDE },
  "live-recording-to-course": { url: "/share/course-live-recording-to-course.jpg", ...WIDE },
  "jaksim-special": {
    url: "/images/jaksim-special/jaksim-3pillars-poster-simple-16x9.png",
    width: 1920,
    height: 1080,
  },
  shorts: homeCard("shorts"),
  "naver-blog": homeCard("blog"),
  "vibe-coding": homeCard("webapp"),
  // 2 youtube
  "reels-factory": youtube("EP9KYNJ3OUw"),
  "instagram-sonja": youtube("LG-SmrwO0oI"),
  "muse-homepage-vercel": youtube("l9X4z-XSa80"),
  "pickle-ai-assistant": youtube("TTYu6Bma7JQ"),
  "claude-skills-prompt": youtube("muPWZzkaKPk"),
  "muse-instagram": youtube("QKb0kzep5FM"),
  "kakao-droidpod": youtube("57wGPSrlNj0"),
  "kakao-joyride": youtube("ucrqeu9T0aI"),
  "kakao-personal-automation": youtube("dpCMlsstt2o"),
  "kakao-chatbot": youtube("cUt4jGWf7rw"),
  "topic-shorts": youtube("oCRQP5S-900"),
  "unified-inbox": youtube("-ANcJq8xuzs"),
  "personal-wiki": youtube("38wjz18ienc"),
  "homepage-youtube": youtube("B2dL7IKib7Q"),
  // 같은 영상을 적어 둔 강좌가 6개다. 영상을 임베드하고 내용을 정리한 이 강좌만 썸네일을 쓴다.
  "overseas-shorts-automation": youtube("Kuu1Mjc0m2o"),
};

export function courseShareImage(course: Course): ShareImage {
  // 4 made. 새 강좌에 그림도 영상도 없으면 scripts/make-share-images.mjs 에 한 줄 더하고 다시 만든다.
  return COURSE_IMAGES[course.slug] ?? made(`course-${course.slug}`);
}

/** 1 own: 본문에 그림이 있는 강의. 세로 그림(miniapp-crm)은 잘리지 않게 통째로 가로판에 올렸다. */
const LESSON_IMAGES: Record<string, ShareImage> = {
  ...Object.fromEntries([1, 2, 3, 4, 5, 6].map((n) => [`miniapp-crm/lesson-0${n}`, made(`miniapp-crm-lesson-0${n}`)])),
  "personal-wiki/lesson-13": { url: "/images/lectures/personal-wiki-13.jpg", width: 1280, height: 720 },
  // 1강의 첫 그림은 '잘못 나온 처음 판' 예시라서 두 번째 그림을 쓴다.
  "topic-shorts/lesson-01": { url: "/images/topic-shorts/frame_family.jpg", width: 960, height: 540 },
  "topic-shorts/lesson-06": { url: "/images/topic-shorts/s01_book.jpg", width: 720, height: 405 },
  "topic-shorts/lesson-07": { url: "/images/topic-shorts/key_book.jpg", width: 960, height: 540 },
  // 작심 특강: 본문의 16:9 특강 포스터를 그대로 공유 그림으로 쓴다.
  "jaksim-special/lesson-01": {
    url: "/images/jaksim-special/jaksim-sound-pollution-16x9.png",
    width: 1920,
    height: 1080,
  },
  "jaksim-special/lesson-02": {
    url: "/images/jaksim-special/jaksim-pillar-02a-english-why-16x9.png",
    width: 1920,
    height: 1080,
  },
  "jaksim-special/lesson-03": {
    url: "/images/jaksim-special/jaksim-pillar-03-ai-16x9.png",
    width: 1920,
    height: 1080,
  },
};

const EMBED = /<iframe[^>]+src="https:\/\/www\.youtube(?:-nocookie)?\.com\/embed\/([\w-]{11})/;

export function lessonShareImage(lesson: Lesson): ShareImage | undefined {
  const own = LESSON_IMAGES[`${lesson.course}/${lesson.slug}`];
  if (own) return own;
  const video = lesson.content.match(EMBED)?.[1];
  if (video) return youtube(video);
  const course = COURSES.find((c) => c.slug === lesson.course);
  return course && courseShareImage(course);
}

/** 홈페이지 구축사례: 각 사례 페이지에 실린 그 홈페이지의 그림 */
export const CASE_IMAGES = {
  youngliving: { url: "/cases/youngliving/og.png", ...WIDE },
  "uforia-plus": { url: "https://uforia-plus-renewal.vercel.app/og-light-v2.jpg", ...WIDE },
  punolchi: { url: "https://www.punolchi.com/gallery/gamsa-sarang-namu.jpg", width: 802, height: 900 },
  "pmi-korea-leader-club": {
    url: "https://pmi-korea-leader-club.vercel.app/products/power-cocktail/opengraph-image",
    ...WIDE,
  },
  "24hrs": { url: "https://24hrs-site.vercel.app/images/hero-3581.jpg", width: 1600, height: 1600 },
  makeupforl: {
    url: "https://firebasestorage.googleapis.com/v0/b/makeupforl.firebasestorage.app/o/site%2Fmain-vis.jpg?alt=media&token=2b94a52a-ca14-424f-b7b3-ad06b3cfadb2",
    width: 1920,
    height: 980,
  },
  // 카톡은 SVG 를 그리지 못해 같은 그림을 JPG 로 바꿨다.
  "k-feat": made("case-k-feat"),
} satisfies Record<string, ShareImage>;

/** 홈·목록 페이지. 그 아래 글(스킬·기초·아이디어·GitHub)은 자기 그림이 없으면 목록 그림을 쓴다. */
export const PAGE_IMAGES = {
  // 2026-12-28 새 대표 OG(실제 원본 합성: 피클 카톡 자동화 · 대충영어 앱·웨이브 속청 표지 · 오감웰니스 · 오쌤). 미리보기 캐시를 피하려고 파일명에 날짜를 붙였다.
  home: { url: "/share/home-20261228.jpg", ...WIDE },
  lectures: made("lectures"),
  skills: made("skills"),
  prompts: made("prompts"),
  github: made("github"),
  top100: made("top100"),
  homepage: made("homepage"),
  shortsPrograms: made("shorts-programs"),
  basics: made("basics"),
  ideas: made("ideas"),
  tips: made("tips"),
  // 「작심 3개월」 시리즈 코너 (/jaksim) — 특강 전체 요약 16:9 포스터를 그대로 공유 그림으로 쓴다.
  jaksim: {
    url: "/images/jaksim-special/jaksim-3pillars-poster-simple-16x9.png",
    width: 1920,
    height: 1080,
  },
} satisfies Record<string, ShareImage>;

type ShareInput = { title: string; description?: string; path: string; image: ShareImage; alt?: string };

export function shareMetadata({ title, description, path, image, alt }: ShareInput): Pick<Metadata, "openGraph" | "twitter"> {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`;
  return {
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      images: [{ ...image, alt: alt ?? title }],
      locale: "ko_KR",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}

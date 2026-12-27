import type { Course } from "@/lib/courses";

export const SITE_URL = "https://vibecoding20.vercel.app";
export const SITE_NAME = "대충영어 코딩스쿨";
export const SITE_ALTERNATE_NAMES = [
  "대충 코딩 스쿨",
  "대충코딩",
  "대충영어 코딩 스쿨",
  "vibecoding20",
];
export const SITE_KEYWORDS = [
  "대충영어 코딩스쿨",
  "대충코딩",
  "대충 코딩 스쿨",
  "바이브코딩",
  "바이브 코딩",
  "vibe coding",
  "AI 에이전트",
  "홈페이지 만들기",
  "카톡 자동화",
  "쇼츠 자동화",
  "뮤즈",
  "피클",
  "Claude Code",
  "왕초보 코딩",
  "시니어 AI",
];
export const SITE_DESCRIPTION =
  "대충영어 코딩스쿨(대충코딩)은 코딩을 몰라도 바이브코딩 방식으로 AI 에이전트(뮤즈·피클·Claude Code)에게 말로 지시해 홈페이지·앱·쇼츠·카톡 자동화를 만드는 무료 강좌입니다. 왕초보·시니어 눈높이로 하루 1강, 복사해 쓰는 프롬프트까지 제공합니다.";

const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

/** 검색엔진·AI 답변엔진이 사이트 주체와 주제를 정확히 인용하도록 하는 구조화 데이터 */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAMES,
  description: SITE_DESCRIPTION,
  knowsAbout: ["바이브코딩", "바이브 코딩", "AI 에이전트", "홈페이지 만들기", "카톡 자동화", "쇼츠 자동화"],
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  email: "osam@brain-hz.com",
  sameAs: ["https://brain-hz.com/", "https://www.youtube.com/@brain-hzcom"],
  parentOrganization: { "@type": "Organization", name: "(주)에듀오", url: "https://brain-hz.com/" },
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAMES,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS.join(", "),
  inLanguage: "ko-KR",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export function faqJsonLd(faq: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function courseJsonLd(course: Course, lessonCount: number, totalMinutes: number, imageUrl: string) {
  const url = `${SITE_URL}/lectures/${course.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: course.title,
    description: course.description,
    url,
    image: abs(imageUrl),
    inLanguage: "ko-KR",
    isAccessibleForFree: true,
    educationalLevel: course.level,
    teaches: course.outcome,
    audience: { "@type": "Audience", audienceType: course.audience },
    provider: { "@id": `${SITE_URL}/#organization` },
    ...(course.uploadedAt ? { datePublished: course.uploadedAt } : {}),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      ...(totalMinutes > 0 ? { courseWorkload: `PT${Math.max(1, Math.round(totalMinutes / 60))}H` } : {}),
    },
    numberOfCredits: lessonCount,
  };
}

export function breadcrumbJsonLd(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

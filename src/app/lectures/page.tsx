import type { Metadata } from "next";
import Link from "next/link";
import { COURSES } from "@/lib/courses";
import { getAllLessons } from "@/lib/lessons";
import { CourseCard } from "@/components/CourseCard";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "강좌",
  description: "피클·뮤즈 에이전트 수익화, 쇼츠 자동화 프로그램, 카톡 자동화, 바이브 코딩, 영상 제작 자동화 강좌",
  openGraph: {
    title: "강좌 · 대충 코딩 스쿨 대충영어",
    description: "피클·뮤즈 에이전트 수익화, 쇼츠 자동화 프로그램, 카톡 자동화, 바이브 코딩, 영상 제작 자동화 강좌",
    url: "https://vibecoding20.vercel.app/lectures",
    siteName: "대충 코딩 스쿨 · 대충영어",
    images: [{ url: "/hero-globe.jpg", width: 1200, height: 630, alt: "대충 코딩 스쿨 강좌" }],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "강좌 · 대충 코딩 스쿨 대충영어",
    description: "피클·뮤즈 에이전트 수익화, 쇼츠 자동화 프로그램, 카톡 자동화, 바이브 코딩, 영상 제작 자동화 강좌",
    images: ["/hero-globe.jpg"],
  },
};

const PICKLE_MUSE_ORDER = [
  "pickle-ai-assistant",
  "muse-instagram",
  "overseas-shorts-automation",
  "shorts-automation-plan",
  "claude-skills-prompt",
  "agent-homepage",
] as const;

const SHORTS_PROGRAM_ORDER = [
  "shorts-hunter",
  "script-writer",
  "reelpack",
  "auto-upload",
] as const;

const KAKAO_ORDER = [
  "kakao-droidpod",
  "kakao-joyride",
  "kakao-personal-automation",
  "kakao-chatbot",
] as const;

const VIDEO_ORDER = [
  "topic-shorts",
  "shorts",
  "video-automation",
  "book-shorts-promo",
] as const;

const TABS = [
  {
    id: "pickle-muse",
    label: "피클·뮤즈 에이전트 수익화",
    description:
      "피클과 뮤즈 에이전트로 조사·콘텐츠·발행·쇼츠 제작을 자동화하고 수익화로 잇는 강좌입니다.",
  },
  {
    id: "shorts-programs",
    label: "쇼츠 자동화 프로그램",
    description:
      "쇼츠 헌터부터 대본 작성, 릴팩형 자동 제작, 자동 업로드까지 클릭해서 바로 쓰는 웹 프로그램입니다.",
  },
  {
    id: "kakao",
    label: "카톡 자동화",
    description:
      "공식 채널·개인 계정·오픈채팅을 구분해 내 길부터 고르고, 개인 계정 자동화와 오픈채팅 챗봇 실습으로 이어지는 코너입니다.",
  },
  {
    id: "vibe",
    label: "바이브 코딩",
    description:
      "처음이라면 '홈페이지 만들기'부터. 로그인·데이터가 필요한 서비스는 '웹 서비스 만들기 20강', 콘텐츠 자동화는 '네이버 블로그·SNS' 강좌 중 내 채널에 맞는 것부터.",
  },
  {
    id: "video",
    label: "영상 제작 자동화",
    description:
      "쇼츠·롱폼 영상을 소재 찾기부터 대본·음성·편집·업로드까지 자동화하는 강좌입니다. 모션그래픽 쇼츠와 쇼츠·영상 자동화 파이프라인을 한곳에 모았습니다.",
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default async function LecturesPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const activeTab: TabId =
    tab === "shorts-programs"
      ? "shorts-programs"
      : tab === "kakao"
        ? "kakao"
        : tab === "vibe"
        ? "vibe"
        : tab === "video"
          ? "video"
          : "pickle-muse";
  const active = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const orderedCourses = (order: readonly string[], track: TabId) => {
    const ordered = order
      .map((slug) => COURSES.find((c) => c.slug === slug))
      .filter((c) => c !== undefined);
    const rest = COURSES.filter(
      (c) => c.track === track && !order.includes(c.slug),
    );
    return [...ordered, ...rest];
  };
  const pickleMuseCourses = orderedCourses(PICKLE_MUSE_ORDER, "pickle-muse");
  const shortsProgramCourses = orderedCourses(
    SHORTS_PROGRAM_ORDER,
    "shorts-programs",
  );
  const kakaoCourses = orderedCourses(KAKAO_ORDER, "kakao");
  const videoCourses = orderedCourses(VIDEO_ORDER, "video");
  const vibeCourses = COURSES.filter(
    (c) =>
      c.track !== "pickle-muse" &&
      c.track !== "shorts-programs" &&
      c.track !== "kakao" &&
      c.track !== "video",
  );
  const courses =
    activeTab === "pickle-muse"
      ? pickleMuseCourses
      : activeTab === "shorts-programs"
        ? shortsProgramCourses
        : activeTab === "kakao"
        ? kakaoCourses
        : activeTab === "video"
          ? videoCourses
          : vibeCourses;
  const counts: Record<TabId, number> = {
    "pickle-muse": pickleMuseCourses.length,
    "shorts-programs": shortsProgramCourses.length,
    kakao: kakaoCourses.length,
    vibe: vibeCourses.length,
    video: videoCourses.length,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <SectionHeader eyebrow="Courses" title="강좌" description={active.description} />
      <nav aria-label="강좌 분류" className="mb-8 flex flex-wrap gap-3">
        {TABS.map((t) => {
          const isActive = t.id === activeTab;
          return (
            <Link
              key={t.id}
              href={`/lectures?tab=${t.id}`}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "rounded-full bg-accent px-6 py-3.5 text-lg font-black text-white"
                  : "rounded-full border border-line bg-card px-6 py-3.5 text-lg font-black text-muted transition hover:border-accent hover:text-accent"
              }
            >
              {t.label} <span className="opacity-80">{counts[t.id]}개</span>
            </Link>
          );
        })}
      </nav>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <CourseCard key={c.slug} course={c} lessonCount={getAllLessons(c.slug).length} />
        ))}
      </div>
    </div>
  );
}

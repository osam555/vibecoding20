import type { Metadata } from "next";
import Link from "next/link";
import { COURSES } from "@/lib/courses";
import { getAllLessons } from "@/lib/lessons";
import { CourseCard } from "@/components/CourseCard";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "강좌",
  description: "피클·뮤즈 에이전트 수익화 강좌와 바이브 코딩 강좌",
};

const PICKLE_MUSE_ORDER = [
  "pickle-ai-assistant",
  "muse-instagram",
  "overseas-shorts-automation",
  "claude-skills-prompt",
  "topic-shorts",
  "shorts-automation-plan",
] as const;

const TABS = [
  {
    id: "pickle-muse",
    label: "피클·뮤즈 에이전트 수익화",
    description:
      "피클과 뮤즈 에이전트로 조사·콘텐츠·발행·쇼츠 제작을 자동화하고 수익화로 잇는 강좌입니다.",
  },
  {
    id: "vibe",
    label: "바이브 코딩",
    description:
      "처음이라면 '홈페이지 만들기'부터. 로그인·데이터가 필요한 서비스는 '웹 서비스 만들기 20강', 콘텐츠 자동화는 '쇼츠·네이버 블로그·SNS' 세 강좌 중 내 채널에 맞는 것부터.",
  },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default async function LecturesPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const activeTab: TabId = tab === "vibe" ? "vibe" : "pickle-muse";
  const active = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  const pickleMuseCourses = PICKLE_MUSE_ORDER.map((slug) =>
    COURSES.find((c) => c.slug === slug),
  ).filter((c) => c !== undefined);
  const vibeCourses = COURSES.filter((c) => c.track !== "pickle-muse");
  const courses = activeTab === "pickle-muse" ? pickleMuseCourses : vibeCourses;
  const counts: Record<TabId, number> = {
    "pickle-muse": pickleMuseCourses.length,
    vibe: vibeCourses.length,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <SectionHeader eyebrow="Courses" title="강좌" description={active.description} />
      <nav aria-label="강좌 분류" className="mb-8 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const isActive = t.id === activeTab;
          return (
            <Link
              key={t.id}
              href={`/lectures?tab=${t.id}`}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "rounded-full bg-accent px-4 py-2 text-sm font-bold text-white"
                  : "rounded-full border border-line bg-card px-4 py-2 text-sm font-bold text-muted transition hover:border-accent hover:text-accent"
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

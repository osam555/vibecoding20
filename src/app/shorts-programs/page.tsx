import type { Metadata } from "next";
import { COURSES } from "@/lib/courses";
import { getAllLessons } from "@/lib/lessons";
import { CourseCard } from "@/components/CourseCard";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "쇼츠 자동화 프로그램",
  description: "쇼츠 헌터부터 대본 작성, 릴팩형 자동 제작, 자동 업로드까지 클릭해서 바로 쓰는 웹 프로그램",
  openGraph: {
    title: "쇼츠 자동화 프로그램 · 대충영어 코딩스쿨",
    description: "쇼츠 헌터부터 대본 작성, 릴팩형 자동 제작, 자동 업로드까지 클릭해서 바로 쓰는 웹 프로그램",
    url: "https://vibecoding20.vercel.app/shorts-programs",
    siteName: "대충영어 코딩스쿨",
    images: [{ url: "/hero-shorts.jpg", width: 1200, height: 630, alt: "쇼츠 자동화 프로그램" }],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "쇼츠 자동화 프로그램 · 대충영어 코딩스쿨",
    description: "쇼츠 헌터부터 대본 작성, 릴팩형 자동 제작, 자동 업로드까지 클릭해서 바로 쓰는 웹 프로그램",
    images: ["/hero-shorts.jpg"],
  },
};

const ORDER = ["shorts-hunter", "script-writer", "reelpack", "auto-upload"] as const;

export default function ShortsProgramsPage() {
  const ordered = ORDER.map((slug) => COURSES.find((c) => c.slug === slug)).filter((c) => c !== undefined);
  const rest = COURSES.filter((c) => c.track === "shorts-programs" && !ORDER.includes(c.slug as (typeof ORDER)[number]));
  const courses = [...ordered, ...rest];
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <SectionHeader
        scene="programs"
        eyebrow="Shorts Programs"
        title="쇼츠 자동화 프로그램"
        description="쇼츠 헌터부터 대본 작성, 릴팩형 자동 제작, 자동 업로드까지 클릭해서 바로 쓰는 웹 프로그램입니다."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <CourseCard key={c.slug} course={c} lessonCount={getAllLessons(c.slug).length} />
        ))}
      </div>
    </div>
  );
}

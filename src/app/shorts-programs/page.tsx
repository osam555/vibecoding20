import type { Metadata } from "next";
import { COURSES } from "@/lib/courses";
import { getAllLessons } from "@/lib/lessons";
import { CourseCard } from "@/components/CourseCard";
import { SectionHeader } from "@/components/SectionHeader";
import { PAGE_IMAGES, shareMetadata } from "@/lib/share";

const title = "쇼츠 자동화 프로그램";
const description =
  "쇼츠 헌터부터 대본 작성, 릴팩형 자동 제작, 자동 업로드까지 클릭해서 바로 쓰는 웹 프로그램";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({ title, description, path: "/shorts-programs", image: PAGE_IMAGES.shortsPrograms }),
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

import type { Metadata } from "next";
import Link from "next/link";
import { COURSES } from "@/lib/courses";
import { getAllLessons } from "@/lib/lessons";
import { CourseCard } from "@/components/CourseCard";
import { KeywordChips } from "@/components/KeywordChips";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, SITE_URL } from "@/lib/seo";
import { shareMetadata } from "@/lib/share";

const title = "질의응답 코너 — 특강에서 실제로 나온 질문과 답변";
const description =
  "작심 3개월 특강에서 실제로 나온 질문과 답변을 모은 질의응답 코너입니다. 무손실 음원 듣는 법, 대충영어 5단계와 소리영작, 청각나이 측정, 속청 자막 등 앞으로 계속 쌓이는 코너입니다.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["질의응답", "무손실 음원 듣는 법", "대충영어 5단계", "소리영작", "청각나이 측정", "속청 자막"],
  alternates: { canonical: "/qa" },
  ...shareMetadata({
    title,
    description,
    path: "/qa",
    image: { url: "/share/course-qa-lossless-how-to-listen.jpg", width: 1200, height: 630 },
  }),
};

export default function QaPage() {
  const qaCourses = COURSES.filter((c) => c.track === "qa");
  const faq = qaCourses.flatMap((c) => c.faq ?? []);
  const jsonLd = [
    faqJsonLd(faq),
    breadcrumbJsonLd([
      { name: "홈", path: "/" },
      { name: "질의응답", path: "/qa" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: title,
      itemListElement: qaCourses.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.title,
        url: `${SITE_URL}/lectures/${c.slug}`,
      })),
    },
  ];
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <JsonLd data={jsonLd} />
      <p className="text-sm font-black uppercase tracking-wide text-accent">Q&amp;A</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">질의응답</h1>
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">
        특강에서 실제로 나온 질문과 답변입니다. 앞으로 계속 쌓이는 코너입니다.
      </p>
      <p className="mt-3 text-base">
        <Link href="/lectures/jaksim-special" className="font-bold text-accent hover:underline">
          작심 3개월 과정 특강 강좌 보기 →
        </Link>
        <span className="mx-2 text-muted">·</span>
        <Link href="/lectures?tab=english-lossless" className="font-bold text-accent hover:underline">
          강좌 목록에서 무손실 대충영어 주제 보기 →
        </Link>
      </p>
      <KeywordChips keywords={["무손실", "소리영작", "청각나이", "속청 자막", "DAC 동글", "JBL Charge 6"]} title="인기·추천 키워드" />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {qaCourses.map((c) => (
          <CourseCard key={c.slug} course={c} lessonCount={getAllLessons(c.slug).length} />
        ))}
      </div>
    </div>
  );
}

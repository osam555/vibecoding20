import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CORNERS,
  coursesForCornerByLevel,
  featuredCoursesForCorner,
  getCorner,
} from "@/lib/corners";
import { lecturesHref, topicLabel } from "@/lib/lecture-topics";
import { getAllLessons } from "@/lib/lessons";
import { PAGE_IMAGES, shareMetadata } from "@/lib/share";
import { CourseCard } from "@/components/CourseCard";

export function generateStaticParams() {
  return CORNERS.map((c) => ({ corner: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ corner: string }>;
}): Promise<Metadata> {
  const { corner: slug } = await params;
  const corner = getCorner(slug);
  if (!corner) return {};
  const pageTitle = `${topicLabel(corner)} 추천 코스`;
  return {
    title: pageTitle,
    description: corner.description,
    alternates: { canonical: `/corners/${corner.slug}` },
    ...shareMetadata({
      title: pageTitle,
      description: corner.description,
      path: `/corners/${corner.slug}`,
      image: PAGE_IMAGES.lectures,
    }),
  };
}

export default async function CornerPage({
  params,
}: {
  params: Promise<{ corner: string }>;
}) {
  const { corner: slug } = await params;
  const corner = getCorner(slug);
  if (!corner) notFound();
  const featured = featuredCoursesForCorner(corner);
  const featuredSlugs = new Set(featured.map((c) => c.slug));
  const courses = coursesForCornerByLevel(corner);
  const rest = courses.filter((c) => !featuredSlugs.has(c.slug));
  const topicHref = lecturesHref({ topic: corner.slug });

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-black">
        <Link href="/corners" className="text-accent hover:opacity-80">
          ← 추천 코스 목록
        </Link>
        <Link href={topicHref} className="text-accent underline underline-offset-4 hover:opacity-80">
          이 주제의 전체 강좌 필터로 보기 →
        </Link>
        <Link href="/lectures" className="text-muted hover:text-accent">
          전체 강좌 보기 →
        </Link>
      </div>
      <p className="mt-6 text-sm font-black uppercase tracking-widest text-accent">추천 코스</p>
      <h1 className="mt-1 text-3xl font-black tracking-tight sm:text-4xl">
        {topicLabel(corner)} 추천 코스
      </h1>
      <p className="mt-2 text-lg font-bold text-accent">{corner.tagline}</p>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">{corner.description}</p>
      <p className="mt-4 text-base font-bold" role="status">
        이 주제 강좌 {courses.length}개 · 추천 순서 {featured.length}개
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href={topicHref}
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-accent bg-card px-4 text-sm font-black text-accent transition hover:bg-accent hover:text-white"
        >
          {topicLabel(corner)} 주제 강좌 {courses.length}개 필터로 보기 →
        </Link>
        <Link
          href="/lectures"
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-line bg-card px-4 text-sm font-black text-muted transition hover:border-accent hover:text-accent"
        >
          전체 강좌 목록 보기 →
        </Link>
      </div>

      <nav aria-label="다른 주제" className="mt-6 flex flex-wrap gap-2">
        {CORNERS.map((c) => (
          <Link
            key={c.slug}
            href={`/corners/${c.slug}`}
            aria-current={c.slug === corner.slug ? "page" : undefined}
            className={
              c.slug === corner.slug
                ? "inline-flex h-9 items-center justify-center rounded-full bg-[#14532d] px-4 text-sm font-black leading-none text-white"
                : "inline-flex h-9 items-center justify-center rounded-full border border-line bg-card px-4 text-sm font-black leading-none text-muted transition hover:border-accent hover:text-accent"
            }
          >
            {topicLabel(c)}
          </Link>
        ))}
      </nav>

      <section aria-label="추천 순서" className="mt-10">
        <h2 className="text-2xl font-black tracking-tight">추천 순서 {featured.length}개</h2>
        <p className="mt-1 text-sm font-bold text-muted">
          처음이면 이 순서대로 보세요. 쉬운 강좌부터 놓았습니다.
        </p>
        <ol className="mt-4 grid gap-4 sm:grid-cols-2">
          {featured.map((c, i) => (
            <li key={c.slug} className="relative">
              <span className="absolute -top-3 left-4 z-10 inline-flex h-7 items-center justify-center rounded-full bg-[#14532d] px-3 text-[13px] font-black leading-none text-white">
                추천 {i + 1} · {c.level}
              </span>
              <CourseCard course={c} lessonCount={getAllLessons(c.slug).length} />
            </li>
          ))}
        </ol>
      </section>

      {rest.length > 0 && (
        <section aria-label="나머지 강좌" className="mt-10">
          <h2 className="text-2xl font-black tracking-tight">나머지 강좌 {rest.length}개</h2>
          <p className="mt-1 text-sm font-bold text-muted">쉬운 강좌부터 놓았습니다.</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {rest.map((c) => (
              <CourseCard key={c.slug} course={c} lessonCount={getAllLessons(c.slug).length} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-6 text-sm font-black">
        <Link href="/corners" className="text-accent hover:opacity-80">
          ← 추천 코스 목록
        </Link>
        <Link href={topicHref} className="text-accent hover:opacity-80">
          이 주제의 전체 강좌 필터로 보기 →
        </Link>
        <Link href="/lectures" className="text-muted hover:text-accent">
          전체 강좌 보기 →
        </Link>
      </div>
    </div>
  );
}

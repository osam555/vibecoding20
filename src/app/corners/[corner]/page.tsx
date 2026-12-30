import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CORNERS, coursesForCorner, getCorner } from "@/lib/corners";
import { getAllLessons } from "@/lib/lessons";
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
  return {
    title: corner.title,
    description: corner.description,
    alternates: { canonical: `/corners/${corner.slug}` },
    openGraph: {
      title: corner.title,
      description: corner.description,
      url: `/corners/${corner.slug}`,
    },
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
  const courses = coursesForCorner(corner);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Link href="/corners" className="text-sm font-black text-accent hover:opacity-80">
        ← 채널별 코너 전체
      </Link>
      <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">{corner.title}</h1>
      <p className="mt-2 text-lg font-bold text-accent">{corner.tagline}</p>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">{corner.description}</p>
      <p className="mt-4 text-base font-bold" role="status">
        이 코너 강좌 {courses.length}개
      </p>

      <nav aria-label="다른 코너" className="mt-6 flex flex-wrap gap-2">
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
            {c.title.replace(" 코너", "")}
          </Link>
        ))}
      </nav>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {courses.map((c) => (
          <CourseCard key={c.slug} course={c} lessonCount={getAllLessons(c.slug).length} />
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import type { LessonMeta } from "@/lib/lessons";
import { lessonHref } from "@/lib/lessons";
import { ShareButtons } from "@/components/ShareButtons";

export function LessonCard({ lesson }: { lesson: LessonMeta }) {
  const href = lessonHref(lesson.course, lesson.slug);
  return (
    <article className="sc-card group rounded-xl border border-line bg-card p-4 hover:border-accent">
      <Link href={href} className="flex gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft font-mono text-sm font-bold text-accent">
          {String(lesson.number).padStart(2, "0")}
        </div>
        <div className="min-w-0">
          <h3 className="font-bold leading-snug group-hover:text-accent">{lesson.title}</h3>
          <p className="mt-1 text-sm text-muted">{lesson.subtitle}</p>
          <p className="mt-2 text-xs text-muted">
            약 {lesson.minutes}분{lesson.hasOs && " · Windows/macOS"}
          </p>
          <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#14532d] px-4 py-2 text-base font-extrabold text-white shadow-sm">
            들어가기 →
          </span>
        </div>
      </Link>
      <ShareButtons compact title={lesson.title} description={lesson.subtitle} path={href} />
    </article>
  );
}

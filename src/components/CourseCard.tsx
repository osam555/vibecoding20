import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/lib/courses";
import { YoutubeCopyButton } from "@/components/YoutubeCopyButton";

export function CourseCard({ course, lessonCount }: { course: Course; lessonCount: number }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-line bg-card p-6 transition hover:border-accent hover:shadow-sm">
      <Link href={`/lectures/${course.slug}`} className="flex flex-col">
        {course.ogImage && (
          <span className="relative mb-4 block overflow-hidden rounded-xl border border-line">
            <Image
              src={course.ogImage}
              alt={`${course.title} 임베드 영상 썸네일`}
              width={1280}
              height={720}
              className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2.5 py-1 text-xs font-bold text-white">
              ▶ 영상 포함
            </span>
          </span>
        )}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-accent-soft px-2 py-0.5 font-bold text-accent">{course.level}</span>
          {course.badge && (
            <span className="rounded-full border border-line px-2 py-0.5 font-bold text-muted">{course.badge}</span>
          )}
          <span className="text-muted">{lessonCount}강</span>
          {course.uploadedAt && <span className="text-muted">업로드 {course.uploadedAt}</span>}
        </div>
        <h3 className="mt-3 text-xl font-black tracking-tight group-hover:text-accent">{course.title}</h3>
      </Link>
      {course.youtubeUrl && <YoutubeCopyButton url={course.youtubeUrl} />}
      <Link href={`/lectures/${course.slug}`} className="flex flex-1 flex-col">
        <p className="mt-3 font-medium">{course.tagline}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{course.description}</p>
        <dl className="mt-5 grid gap-2 border-t border-line pt-4 text-sm">
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 text-muted">대상</dt>
            <dd>{course.audience}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-14 shrink-0 text-muted">결과물</dt>
            <dd>{course.outcome}</dd>
          </div>
        </dl>
      </Link>
    </article>
  );
}

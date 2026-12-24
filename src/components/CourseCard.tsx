"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/lib/courses";
import { WindowBar } from "@/components/scene/WindowBar";
import { YoutubeCopyButton } from "@/components/YoutubeCopyButton";

export function CourseCard({ course, lessonCount }: { course: Course; lessonCount: number }) {
  const isProgram = Boolean(course.programUrl);
  const [expanded, setExpanded] = useState(false);
  return (
    <article
      className={`sc-card group flex flex-col rounded-2xl border bg-card p-6 hover:border-accent ${
        isProgram ? "border-accent ring-1 ring-accent/40" : "border-line"
      }`}
    >
      <Link href={course.programUrl ?? `/lectures/${course.slug}`} className="flex flex-col">
        {course.ogImage && (
          <span className="sc-thumb relative mb-4 block">
            <WindowBar />
            <Image
              src={course.ogImage}
              alt={`${course.title} 썸네일`}
              width={1280}
              height={720}
              className="aspect-video w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            />
            {isProgram ? (
              <span className="absolute bottom-2 left-2 rounded-full bg-accent px-3 py-1 text-xs font-black text-white">
                🛠 프로그램 · 클릭하면 바로 실행
              </span>
            ) : course.youtubeUrl ? (
              <span className="absolute bottom-2 left-2 rounded-full bg-black/70 px-2.5 py-1 text-xs font-bold text-white">
                ▶ 영상 포함
              </span>
            ) : (
              <span className="absolute bottom-2 left-2 rounded-full bg-amber-300 px-2.5 py-1 text-xs font-black text-[#1f1700]">
                ✦ 실전 사례 10+1
              </span>
            )}
          </span>
        )}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {isProgram && (
            <span className="rounded-full bg-accent px-2.5 py-0.5 font-black text-white">🛠 프로그램</span>
          )}
          <span className="rounded-full bg-accent-soft px-2 py-0.5 font-bold text-accent">{course.level}</span>
          {course.badge && (
            <span className="rounded-full border border-line px-2 py-0.5 font-bold text-muted">{course.badge}</span>
          )}
          {lessonCount > 0 && <span className="text-muted">{lessonCount}강</span>}
          {course.uploadedAt && <span className="text-muted">업로드 {course.uploadedAt}</span>}
        </div>
        <h3 className="mt-3 text-xl font-black tracking-tight group-hover:text-accent">{course.title}</h3>
      </Link>
      {course.programUrl && (
        <Link
          href={course.programUrl}
          className="mt-3 block rounded-xl bg-accent px-4 py-3 text-center text-base font-black text-white transition hover:opacity-90"
        >
          ▶ 프로그램 바로 실행하기
        </Link>
      )}
      {course.youtubeUrl && !isProgram && <YoutubeCopyButton url={course.youtubeUrl} />}
      <div className="flex flex-1 flex-col">
        <p className="mt-3 font-medium">{course.tagline}</p>
        <p className={`mt-3 text-sm leading-relaxed text-muted ${expanded ? "" : "line-clamp-3"}`}>
          {course.description}
        </p>
        {course.needs && (
          <p className="mt-3 text-sm leading-relaxed">
            <span className="font-bold text-accent">준비물</span>{" "}
            <span className="text-muted">— {course.needs}</span>
          </p>
        )}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-2 self-start text-sm font-bold text-accent transition hover:opacity-80"
        >
          {expanded ? "설명 접기 ▲" : "설명 더 보기 ▼"}
        </button>
        {expanded && (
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
        )}
        <Link
          href={`/lectures/${course.slug}`}
          className="mt-4 text-sm font-bold text-accent transition hover:opacity-80"
        >
          {isProgram ? "강좌 설명 보기 →" : "강좌 보기 →"}
        </Link>
      </div>
    </article>
  );
}

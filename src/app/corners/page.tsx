import type { Metadata } from "next";
import Link from "next/link";
import { CORNERS, coursesForCorner, featuredCoursesForCorner } from "@/lib/corners";
import { lecturesHref, topicLabel } from "@/lib/lecture-topics";
import { PAGE_IMAGES, shareMetadata } from "@/lib/share";

const title = "목적별 추천 코스";
const description =
  "무엇부터 봐야 할지 막막할 때, 무손실 대충영어·카카오톡·인스타·쇼츠·유튜브·홈페이지·자동화 7개 주제를 순서대로 따라가는 강좌 로드맵입니다.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/corners" },
  ...shareMetadata({ title, description, path: "/corners", image: PAGE_IMAGES.lectures }),
};

export default function CornersPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <p className="text-sm font-black uppercase tracking-widest text-accent">Guided paths</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">목적별 추천 코스</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        무엇부터 봐야 할지 막막할 때, 주제별로 순서대로 따라가는 로드맵입니다. 강좌 분류는{" "}
        <Link href="/lectures" className="font-black text-accent underline underline-offset-4">
          강좌 목록
        </Link>
        의 주제 탭 하나로 통일되어 있고, 이 페이지는 그 주제 안에서 어떤 순서로 보면 좋은지 안내합니다.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {CORNERS.map((corner) => {
          const count = coursesForCorner(corner).length;
          return (
            <article
              key={corner.slug}
              className="flex flex-col rounded-2xl border border-line bg-card p-6 transition hover:border-accent"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-7 items-center justify-center rounded-full bg-emerald-100 px-2.5 text-[13px] font-black leading-none text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                  추천 코스 · 강좌 {count}개
                </span>
              </div>
              <h2 className="mt-3 text-2xl font-black tracking-tight">
                <Link href={`/corners/${corner.slug}`} className="hover:text-accent">
                  {topicLabel(corner)} <span className="text-base font-bold text-muted">추천 코스</span>
                </Link>
              </h2>
              <p className="mt-1 font-bold text-accent">{corner.tagline}</p>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{corner.description}</p>
              <p className="mt-3 text-sm font-bold leading-relaxed">
                추천 순서:{" "}
                {featuredCoursesForCorner(corner)
                  .map((c, i) => `${i + 1}. ${c.title.split(" — ")[0]} (${c.level})`)
                  .join(" → ")}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/corners/${corner.slug}`}
                  className="inline-flex h-10 items-center justify-center rounded-full bg-[#14532d] px-4 text-sm font-black leading-none text-white transition hover:opacity-90"
                >
                  순서대로 보기 →
                </Link>
                <Link
                  href={lecturesHref({ topic: corner.slug })}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-line bg-background px-4 text-sm font-black leading-none text-foreground transition hover:border-accent hover:text-accent"
                >
                  이 주제 강좌 {count}개 →
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-8 text-sm text-muted">
        전체 강좌는{" "}
        <Link href="/lectures" className="font-black text-accent underline underline-offset-4">
          강좌 목록
        </Link>
        에서 7개 주제 탭·난이도(왕초보·초급·중급·고급)·검색으로 찾을 수 있습니다.
      </p>
    </div>
  );
}

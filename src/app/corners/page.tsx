import type { Metadata } from "next";
import Link from "next/link";
import { CORNERS, coursesForCorner, featuredCoursesForCorner } from "@/lib/corners";

const title = "채널별 코너";
const description =
  "대충 코딩 스쿨 강좌를 무손실 대충영어·카카오톡·인스타·쇼츠·유튜브·홈페이지·자동화 채널별 코너로 모아 봅니다.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/corners" },
  openGraph: { title, description, url: "/corners" },
};

export default function CornersPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <p className="text-sm font-black uppercase tracking-widest text-accent">Corners</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">채널별 코너</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">
        내 채널부터 고르세요. 무손실 대충영어, 카카오톡, 인스타처럼 쓰는 채널별로 기존 강좌를 모아
        보여드립니다. 강좌는 복제하지 않고 한곳에서만 관리합니다.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {CORNERS.map((corner) => {
          const count = coursesForCorner(corner).length;
          return (
            <Link
              key={corner.slug}
              href={`/corners/${corner.slug}`}
              className="group rounded-2xl border border-line bg-card p-6 transition hover:border-accent"
            >
              <span className="inline-flex h-7 items-center justify-center rounded-full bg-emerald-100 px-2.5 text-[13px] font-black leading-none text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                강좌 {count}개
              </span>
              <h2 className="mt-3 text-2xl font-black tracking-tight">{corner.title}</h2>
              <p className="mt-1 font-bold text-accent">{corner.tagline}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{corner.description}</p>
              <p className="mt-3 text-sm font-bold leading-relaxed">
                대표 강좌:{" "}
                {featuredCoursesForCorner(corner)
                  .map((c, i) => `${i + 1}. ${c.title.split(" — ")[0]} (${c.level})`)
                  .join(" → ")}
              </p>
              <span className="mt-4 inline-flex h-9 items-center justify-center rounded-full bg-[#14532d] px-4 text-sm font-black leading-none text-white">
                코너 들어가기 →
              </span>
            </Link>
          );
        })}
      </div>
      <p className="mt-8 text-sm text-muted">
        전체 강좌는{" "}
        <Link href="/lectures" className="font-black text-accent underline underline-offset-4">
          강좌 목록
        </Link>
        에서 등급·키워드로도 찾을 수 있습니다.
      </p>
    </div>
  );
}

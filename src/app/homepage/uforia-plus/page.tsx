import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CASE_IMAGES, shareMetadata } from "@/lib/share";

const title = "홈피 구축사례 · 유포리아 플러스 — 고급 화장품 명품 분위기 3개 언어 홈페이지";
const description =
  "일본 도쿄의 뷰티·웰니스 기업 유포리아 플러스 홈페이지를 명품 화장품 분위기로 새로 만들고, 일본어 기본·한국어·영어 서브도메인으로 나눈 구축사례.";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({ title, description, path: "/homepage/uforia-plus", image: CASE_IMAGES["uforia-plus"], alt: "유포리아 플러스 홈페이지" }),
};

function H2({ num, children }: { num: string; children: React.ReactNode }) {
  return (
    <h2 className="mt-14 flex items-baseline gap-3 text-2xl font-black tracking-tight">
      <span className="text-base font-bold text-accent">{num}</span>
      {children}
    </h2>
  );
}

export default function CasePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <nav className="text-sm text-muted">
        <Link href="/homepage" className="hover:text-foreground">← 홈피 구축사례</Link>
        <span className="mx-2">·</span>
        <span>뷰티·웰니스 기업 홈페이지</span>
      </nav>
      <header className="mt-6 border-b border-line pb-8">
        <p className="text-sm font-bold text-accent">뷰티·웰니스 기업 · uforia-plus-renewal.vercel.app</p>
        <h1 className="mt-2 text-3xl font-black leading-tight tracking-tight">
          유포리아 플러스 — 고급 화장품 명품 분위기 3개 언어 홈페이지
        </h1>
        <p className="mt-3 text-muted">구축 2026-12-19 · 기업 홈페이지</p>
      </header>
      <div className="relative mt-8 aspect-[1200/630] w-full overflow-hidden rounded-xl border border-line">
        <Image src="https://uforia-plus-renewal.vercel.app/og-light-v2.jpg" alt="유포리아 플러스 홈페이지" fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
      </div>
      <H2 num="01">무엇을 만들었나</H2>
      <p className="mt-4 leading-relaxed">
        일본 도쿄의 뷰티·웰니스 기업 유포리아 플러스(UFORIA PLUS) 홈페이지를 새로 만들었습니다.
        화장품 브랜드에 맞는 고급스러운 분위기를 위해 밝은 테마를 기본으로 하고 다크 테마도 함께 넣었고,
        히어로 이미지와 스크롤 움직임으로 명품 화장품 홈페이지의 느낌을 살렸습니다.
      </p>
      <H2 num="02">언어별 서브도메인</H2>
      <p className="mt-4 leading-relaxed">
        일본어를 기본으로 하고 한국어와 영어는 서브도메인으로 나눠 배포했습니다.
        각 주소는 해당 언어만 기본으로 열리고, 메타 제목·설명·썸네일도 그 언어에 맞게 나옵니다.
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
        <li>일본어(기본): uforia-plus-renewal.vercel.app</li>
        <li>한국어: uforia-plus-ko.vercel.app</li>
        <li>영어: uforia-plus-en.vercel.app</li>
      </ul>
      <H2 num="03">배운 점</H2>
      <p className="mt-4 leading-relaxed">
        공유 썸네일은 언어마다 따로 만들어야 하고, canonical 주소가 실제 배포 주소와 어긋나면
        썸네일이 안 보일 수 있습니다. 언어별로 주소를 나누면 메타 정보를 언어에 맞게 정확히 보여 줄 수 있습니다.
      </p>
      <p className="mt-10">
        <a href="https://uforia-plus-renewal.vercel.app/" target="_blank" rel="noreferrer" className="font-bold text-accent hover:underline">
          사이트 열기 →
        </a>
      </p>
    </article>
  );
}

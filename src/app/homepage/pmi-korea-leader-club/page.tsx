import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CASE_IMAGES, shareMetadata } from "@/lib/share";

const title = "홈피 구축사례 · PMI Korea Leader Club — FitLine 영양 루틴 안내";
const description =
  "아침·저녁 루틴에 맞는 FitLine 제품을 쉬운 말로 안내하는 PMI Korea Leader Club 사이트.";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({ title, description, path: "/homepage/pmi-korea-leader-club", image: CASE_IMAGES["pmi-korea-leader-club"], alt: "FitLine 파워칵테일 제품 사진" }),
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
        <span>FitLine 제품 안내 홈페이지</span>
      </nav>
      <header className="mt-6 border-b border-line pb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-accent">Case · 구축 2026-12-10</p>
        <h1 className="text-3xl font-black leading-tight tracking-tight break-keep sm:text-4xl">PMI Korea Leader Club — FitLine 영양 루틴 안내</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted break-keep">어려운 성분표 대신 쉬운 말로 제품을 설명하는 FitLine 영양 루틴 안내 사이트입니다. 아침·저녁 루틴에 맞는 제품을 찾고, 궁금한 점은 물어보기와 전화로 확인하게 안내합니다.</p>
        <p className="mt-5 flex flex-wrap gap-2 text-sm">
          <a href="https://pmi-korea-leader-club.vercel.app/" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 font-bold text-white hover:opacity-90">
            pmi-korea-leader-club.vercel.app 열기 ↗
          </a>
          <Link href="/lectures" className="rounded-lg border border-line bg-card px-4 py-2 font-bold hover:border-accent">
            같은 걸 만들고 싶다면
          </Link>
        </p>
      </header>

      <figure className="mt-8 overflow-hidden rounded-xl border border-line bg-card">
        <div className="relative aspect-[1200/630] w-full">
          <Image src="https://pmi-korea-leader-club.vercel.app/products/power-cocktail/opengraph-image" alt="FitLine 파워칵테일 제품 사진" fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
        </div>
        <figcaption className="px-4 py-3 text-sm text-muted">
          FitLine 파워칵테일 제품 사진 · 구축 2026-12-10 (Vercel 프로젝트 생성일 기준)
        </figcaption>
      </figure>

      <H2 num="①">무엇을 담았나</H2>
      <div className="prose-lesson mt-4 space-y-4 leading-relaxed break-keep">
        <ul>
          <li><strong>루틴별 제품 찾기</strong> — 언제 드시는지에 따라 아침·저녁 루틴 제품을 안내합니다.</li>
          <li><strong>많이 찾는 제품</strong> — 파워칵테일, 리스토레이트, 제너레이션 50+, 듀오, 오메가 3, 디-드링크와 가격 표시.</li>
          <li><strong>도움받기</strong> — 물어보기, 자주 묻는 질문, 전화 상담 안내.</li>
          <li><strong>글자 크기와 언어</strong> — 글자 크기 조절과 English 전환을 제공합니다.</li>
        </ul>
      </div>

      <H2 num="②">설계 포인트</H2>
      <div className="prose-lesson mt-4 space-y-4 leading-relaxed break-keep">
        <ul>
          <li><strong>쉬운 말 우선.</strong> 성분 나열보다 아침 한 잔, 저녁 한 잔처럼 먹는 때와 방식으로 설명합니다.</li>
          <li><strong>상담으로 바로 연결.</strong> 제품 보기와 물어보기, 전화 상담을 첫 화면에서 함께 제시합니다.</li>
        </ul>
      </div>

    </article>
  );
}

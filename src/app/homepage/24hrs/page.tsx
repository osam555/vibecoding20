import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CASE_IMAGES, shareMetadata } from "@/lib/share";

const title = "홈피 구축사례 · 24아워즈 기능성신발 홈페이지 — 발 측정·무료 착화 체험 예약";
const description =
  "서서 일하는 사람을 위한 기능성 워킹화 24아워즈 사이트. 1분 발 상담, 브랜드 이야기, 40분 무료 체험 예약과 제품 소개.";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({ title, description, path: "/homepage/24hrs", image: CASE_IMAGES["24hrs"], alt: "24아워즈 데일리 워킹화 3581 블랙" }),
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
        <span>기능성 워킹화 브랜드 홈페이지</span>
      </nav>
      <header className="mt-6 border-b border-line pb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-accent">Case · 구축 2026-11-02</p>
        <h1 className="text-3xl font-black leading-tight tracking-tight break-keep sm:text-4xl">24아워즈 기능성신발 홈페이지 — 발 측정·무료 착화 체험 예약</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted break-keep">사지 말고 먼저 신어 보라는 제안으로 시작하는 기능성 워킹화 사이트입니다. 내 발을 측정하고 직접 걸어 본 뒤 편할 때만 고르게 안내합니다.</p>
        <p className="mt-5 flex flex-wrap gap-2 text-sm">
          <a href="https://24hrs-site.vercel.app/" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 font-bold text-white hover:opacity-90">
            24hrs-site.vercel.app 열기 ↗
          </a>
          <Link href="/lectures" className="rounded-lg border border-line bg-card px-4 py-2 font-bold hover:border-accent">
            같은 걸 만들고 싶다면
          </Link>
        </p>
      </header>

      <figure className="mt-8 overflow-hidden rounded-xl border border-line bg-card">
        <div className="relative aspect-[1200/630] w-full">
          <Image src="https://24hrs-site.vercel.app/images/hero-3581.jpg" alt="24아워즈 데일리 워킹화 3581 블랙" fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
        </div>
        <figcaption className="px-4 py-3 text-sm text-muted">
          24아워즈 데일리 워킹화 3581 블랙 · 구축 2026-11-02 (Vercel 프로젝트 생성일 기준)
        </figcaption>
      </figure>

      <H2 num="①">무엇을 담았나</H2>
      <div className="prose-lesson mt-4 space-y-4 leading-relaxed break-keep">
        <ul>
          <li><strong>1분 발 상담</strong> — 질문 네 개로 발 상태를 짚어 주는 입구.</li>
          <li><strong>브랜드 이야기</strong> — 2013년부터 이어진 개발 과정과 2019 대한민국 세계여성발명대회 금상 수상 기록.</li>
          <li><strong>무료 체험 안내</strong> — 발 측정 약 10분, 1:1 상담 약 15분, 직접 신어 보기 약 15분, 총 40분 예약제.</li>
          <li><strong>제품 소개</strong> — 데일리 워킹화 3581, 라이트 워킹화 3582와 스니커즈·슬립온·신사화 등 전체 제품.</li>
          <li><strong>고객 이야기와 자주 묻는 질문</strong> — 착화 경험 영상, 무료 체험·예약·사이즈 조정·A/S 안내.</li>
        </ul>
      </div>

      <H2 num="②">설계 포인트</H2>
      <div className="prose-lesson mt-4 space-y-4 leading-relaxed break-keep">
        <ul>
          <li><strong>판매보다 발견.</strong> 제품보다 발 이야기를 먼저 듣는 순서로 페이지를 짰습니다.</li>
          <li><strong>체험 예약이 중심 행동.</strong> 측정·상담·착화 무료, 구매 강요 없음, 예약제 40분을 첫 화면에서 분명히 말합니다.</li>
          <li><strong>대상별 진입.</strong> 서서 일하는 사람, 오래 걷는 사람, 부모님 신발을 찾는 사람 등 하루의 모습으로 나눠 안내합니다.</li>
        </ul>
      </div>

    </article>
  );
}

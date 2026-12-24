import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CASE_IMAGES, shareMetadata } from "@/lib/share";

const title = "홈피 구축사례 · K-FEAT 한국푸드표현예술치료협회 회원 화면 시안";
const description =
  "한국푸드표현예술치료협회(K-FEAT)의 회원 화면 시안 사이트.";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({ title, description, path: "/homepage/k-feat", image: CASE_IMAGES["k-feat"], alt: "K-FEAT 한국푸드표현예술치료협회 회원 화면 시안" }),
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
        <span>협회 회원 화면 시안</span>
      </nav>
      <header className="mt-6 border-b border-line pb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-accent">Case · 구축일 확인 중</p>
        <h1 className="text-3xl font-black leading-tight tracking-tight break-keep sm:text-4xl">K-FEAT 한국푸드표현예술치료협회 — 회원 화면 시안</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted break-keep">한국푸드표현예술치료협회(Korea Food Expressive Arts Therapy Association)의 회원 화면 시안입니다. 협회 회원용 화면 구성을 먼저 보여 주는 단계의 사이트입니다.</p>
        <p className="mt-5 flex flex-wrap gap-2 text-sm">
          <a href="https://k-feat.kr/" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 font-bold text-white hover:opacity-90">
            k-feat.kr 열기 ↗
          </a>
          <Link href="/lectures" className="rounded-lg border border-line bg-card px-4 py-2 font-bold hover:border-accent">
            같은 걸 만들고 싶다면
          </Link>
        </p>
      </header>

      <figure className="mt-8 overflow-hidden rounded-xl border border-line bg-card">
        <div className="relative aspect-[1200/630] w-full">
          <Image src="/cases/k-feat/og.svg" alt="K-FEAT 한국푸드표현예술치료협회 회원 화면 시안" fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
        </div>
        <figcaption className="px-4 py-3 text-sm text-muted">
          K-FEAT 한국푸드표현예술치료협회 회원 화면 시안 · 구축일 확인 중 · 시안 단계
        </figcaption>
      </figure>

      <H2 num="①">무엇을 담았나</H2>
      <div className="prose-lesson mt-4 space-y-4 leading-relaxed break-keep">
        <ul>
          <li><strong>협회 소개</strong> — 한국푸드표현예술치료협회 이름과 영문 명칭을 전면에 표시.</li>
          <li><strong>회원 화면 시안</strong> — 회원용 화면 구성을 시안 형태로 먼저 공개.</li>
        </ul>
      </div>

      <H2 num="②">설계 포인트</H2>
      <div className="prose-lesson mt-4 space-y-4 leading-relaxed break-keep">
        <ul>
          <li><strong>시안 먼저, 본구축은 다음.</strong> 회원 화면을 시안으로 보여 주고 확인받은 뒤 넓혀 가는 순서입니다.</li>
          <li><strong>푸놀치와 이어지는 주제.</strong> 푸드표현예술치료라는 같은 분야의 협회 사이트입니다.</li>
        </ul>
      </div>
    </article>
  );
}

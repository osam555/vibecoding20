import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CASE_IMAGES, shareMetadata } from "@/lib/share";

const title = "홈피 구축사례 · 푸놀치 마음밥상 홈페이지 — 하루 5분, 밥상 위의 심리학";
const description =
  "김지유 박사의 푸놀치(PuNolChi) 소개 사이트. 마음밥상, 아카데미 코칭 과정, 책 소개와 갤러리.";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({ title, description, path: "/homepage/punolchi", image: CASE_IMAGES.punolchi, alt: "케일 잎과 새싹으로 표현한 감사사랑나무" }),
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
        <span>푸드표현예술치료 브랜드 홈페이지</span>
      </nav>
      <header className="mt-6 border-b border-line pb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-accent">Case · 구축일 확인 중</p>
        <h1 className="text-3xl font-black leading-tight tracking-tight break-keep sm:text-4xl">푸놀치 마음밥상 홈페이지 — 하루 5분, 밥상 위의 심리학</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted break-keep">밥상 앞 5분, 내 안에 이미 있는 사랑과 평화를 꺼내 나누는 푸놀치(Pu Nol Chi) 소개 사이트입니다. 하나의 밥상, 하나의 마음, 하나의 지구를 내세웁니다.</p>
        <p className="mt-5 flex flex-wrap gap-2 text-sm">
          <a href="https://www.punolchi.com/" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 font-bold text-white hover:opacity-90">
            punolchi.com 열기 ↗
          </a>
          <Link href="/lectures" className="rounded-lg border border-line bg-card px-4 py-2 font-bold hover:border-accent">
            같은 걸 만들고 싶다면
          </Link>
        </p>
      </header>

      <figure className="mt-8 overflow-hidden rounded-xl border border-line bg-card">
        <div className="relative aspect-[1200/630] w-full">
          <Image src="https://www.punolchi.com/gallery/gamsa-sarang-namu.jpg" alt="케일 잎과 새싹으로 표현한 감사사랑나무" fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
        </div>
        <figcaption className="px-4 py-3 text-sm text-muted">
          케일 잎과 새싹으로 표현한 감사사랑나무 · 구축일 확인 중
        </figcaption>
      </figure>

      <H2 num="①">무엇을 담았나</H2>
      <div className="prose-lesson mt-4 space-y-4 leading-relaxed break-keep">
        <ul>
          <li><strong>푸놀치 소개</strong> — 밥상 위의 심리학이라는 핵심 정의와 개발자 김지유 박사 프로필.</li>
          <li><strong>오늘의 5분 마음밥상</strong> — 마음 상태에 맞는 하루 5분 실천과 함께 읽을 이야기.</li>
          <li><strong>푸놀치 마음소풍</strong> — 일기장 형식으로 이어지는 글과 사진, 18가지 마음밥상 테마.</li>
          <li><strong>아카데미</strong> — 긍정코칭, 행복코칭, 뇌가 웃는 힐링밥상, DreaM 코칭 과정.</li>
          <li><strong>책과 갤러리</strong> — 저서 소개와 음식 표현 작품 사진.</li>
        </ul>
      </div>

      <H2 num="②">설계 포인트</H2>
      <div className="prose-lesson mt-4 space-y-4 leading-relaxed break-keep">
        <ul>
          <li><strong>마음에서 시작하는 입구.</strong> 지금 마음에 가까운 문을 열어 보라는 안내로 방문자를 실천으로 이끕니다.</li>
          <li><strong>개념·실천·과정의 순서.</strong> 소개에서 마음밥상, 아카데미, 책으로 이어지는 한 페이지 흐름입니다.</li>
        </ul>
      </div>

    </article>
  );
}

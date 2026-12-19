import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "홈피 구축사례 · 메이크업포엘 — 강남 논현동 혼주 전문 메이크업샵",
  description: "혼주 메이크업을 중심으로 웨딩·가족·기업행사·화보까지 안내하는 메이크업포엘 홈페이지. 1:1 사전 컨설팅, 100문100답, 고객후기.",
  openGraph: {
    images: [{ url: "https://firebasestorage.googleapis.com/v0/b/makeupforl.firebasestorage.app/o/site%2Fmain-vis.jpg?alt=media&token=2b94a52a-ca14-424f-b7b3-ad06b3cfadb2", width: 1200, height: 630, alt: "메이크업포엘 혼주 메이크업" }],
  },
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
        <span>혼주 전문 메이크업샵 홈페이지</span>
      </nav>
      <header className="mt-6 border-b border-line pb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-wide text-accent">Case · 구축 2025-12-05</p>
        <h1 className="text-3xl font-black leading-tight tracking-tight break-keep sm:text-4xl">메이크업포엘 — 강남 논현동 혼주 전문 메이크업샵</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted break-keep">메이크업 25년, 1만 명의 얼굴을 내세우는 혼주 전문 메이크업샵 홈페이지입니다. 메이크업 전 1:1 사전 컨설팅으로 시작하고, 100% 예약제로 진행한다고 안내합니다.</p>
        <p className="mt-5 flex flex-wrap gap-2 text-sm">
          <a href="https://makeupforl.co.kr/" target="_blank" rel="noopener noreferrer" className="rounded-lg bg-accent px-4 py-2 font-bold text-white hover:opacity-90">
            makeupforl.co.kr 열기 ↗
          </a>
          <Link href="/lectures" className="rounded-lg border border-line bg-card px-4 py-2 font-bold hover:border-accent">
            같은 걸 만들고 싶다면
          </Link>
        </p>
      </header>

      <figure className="mt-8 overflow-hidden rounded-xl border border-line bg-card">
        <div className="relative aspect-[1200/630] w-full">
          <Image src="https://firebasestorage.googleapis.com/v0/b/makeupforl.firebasestorage.app/o/site%2Fmain-vis.jpg?alt=media&token=2b94a52a-ca14-424f-b7b3-ad06b3cfadb2" alt="메이크업포엘 혼주 메이크업" fill sizes="(min-width: 768px) 720px, 100vw" className="object-cover" />
        </div>
        <figcaption className="px-4 py-3 text-sm text-muted">
          메이크업포엘 혼주 메이크업 · 구축 2025-12-05 (Vercel 프로젝트 생성일 기준)
        </figcaption>
      </figure>

      <H2 num="①">무엇을 담았나</H2>
      <div className="prose-lesson mt-4 space-y-4 leading-relaxed break-keep">
        <ul>
          <li><strong>혼주 전문 소개</strong> — 신부 전문 샵의 부수 서비스가 아니라 혼주 한 분께 집중한다는 전문점 선언.</li>
          <li><strong>1:1 사전 컨설팅</strong> — 퍼스널컬러 진단과 어울리는 헤어스타일 점검을 먼저 하고 당일에 임하는 과정 안내.</li>
          <li><strong>100문100답</strong> — 혼주가 가장 많이 묻는 질문 98개 문항에 원장이 직접 답하고, 원장 음성으로도 들을 수 있게 구성.</li>
          <li><strong>고객후기</strong> — 예식을 마친 혼주와 자녀분들이 보낸 문자 후기.</li>
          <li><strong>상담 연결</strong> — 전화 상담 시간과 인스타그램·유튜브·네이버 블로그·카카오톡 채널·네이버 플레이스 링크.</li>
        </ul>
      </div>

      <H2 num="②">설계 포인트</H2>
      <div className="prose-lesson mt-4 space-y-4 leading-relaxed break-keep">
        <ul>
          <li><strong>전문성을 숫자로.</strong> 25년 경력, 누적 고객 1만 명+, 아티스트·컬러 컨설턴트 55명을 첫 화면에 제시합니다.</li>
          <li><strong>불안을 질문으로 해소.</strong> 혼주의 걱정을 100문100답으로 모아 주제별로 읽고 음성으로도 듣게 했습니다.</li>
          <li><strong>예약제 과정 명시.</strong> 사전 컨설팅 후 100% 예약제라는 진행 방식을 분명히 말합니다.</li>
        </ul>
      </div>
    </article>
  );
}

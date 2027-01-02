"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * 홈 첫 화면 「피클 실전 사례 10선」 가로 슬라이드(캐러셀).
 *
 * - 카드는 **쉬움 → 보통 → 심화 오름차순**으로 놓는다(대표 지시 2027-01-02).
 *   난이도는 색 배지(쉬움 초록 · 보통 파랑 · 심화 주황)와 3칸 막대로 한눈에 구분한다.
 * - 모든 링크는 실제로 공개된 강좌·페이지 경로만 쓴다(404 금지, 개인정보 0건).
 * - 카드마다 16:9 썸네일(public/share/pickle-case-01~10.jpg)을 둔다. 난이도 색과 같은
 *   에메랄드(쉬움)·스카이(보통)·오렌지(심화) 계열의 시리즈 그림이라 10장이 한 벌로 보인다.
 *   PC는 왼쪽 그림 + 오른쪽 글, 모바일은 위 그림 + 아래 글.
 * - 모바일은 가로 스와이프(네이티브 scroll-snap), PC는 좌/우 화살표와 점 인디케이터,
 *   현재 번호(1 / 10)로 위치를 보여 준다.
 */

type Difficulty = "쉬움" | "보통" | "심화";

type PickleCase = {
  difficulty: Difficulty;
  topic: string;
  title: string;
  desc: string;
  href: string;
  cta: string;
  /** 16:9 카드 썸네일 (1200x675 JPEG) */
  thumb: string;
  /** 썸네일 그림 설명(그림이 안 뜰 때도 무엇이었는지 알 수 있게) */
  thumbAlt: string;
};

const CASES: readonly PickleCase[] = [
  {
    difficulty: "쉬움",
    topic: "자동 예약",
    title: "매일 아침 브리핑 자동 예약",
    desc: "설치 없이 연결만 하면 끝 — 메일·일정·할 일을 매일 아침 자동으로 챙깁니다.",
    href: "/jaksim#ai-1",
    cta: "1회 커리큘럼 보기 →",
    thumb: "/share/pickle-case-01.jpg",
    thumbAlt: "해가 뜬 아침 체크리스트와 7시 시계 일러스트",
  },
  {
    difficulty: "쉬움",
    topic: "커리큘럼",
    title: "작심 3개월 AI 자동화 27개 커리큘럼",
    desc: "매달 3회·총 9회, 회차마다 쉬움 2개 + 중요 1개 — 27개 로드맵 그대로 따라 하기.",
    href: "/jaksim#ai-curriculum",
    cta: "27개 커리큘럼 보기 →",
    thumb: "/share/pickle-case-02.jpg",
    thumbAlt: "3×3 과정 타일과 27 숫자 배지 일러스트",
  },
  {
    difficulty: "쉬움",
    topic: "카톡 발송",
    title: "카카오 채널 243명 발송·정리",
    desc: "드로이드팟 설치 없이 누구나! 3년치 문의방 243명 중 153명 발송·실패 0건·연락처 37명 정리.",
    href: "/lectures/kakao-channel-outreach",
    cta: "강좌 보기 →",
    thumb: "/share/pickle-case-03.jpg",
    thumbAlt: "카톡 말풍선 여러 개와 종이비행기 배지 일러스트",
  },
  {
    difficulty: "쉬움",
    topic: "미니앱",
    title: "피클 미니앱으로 고객·매출 관리",
    desc: "출석·입금·고정지출·추천기를 1탭으로 — 수첩·엑셀 없이 끝내는 고객관리.",
    href: "/lectures/miniapp-crm",
    cta: "강좌 보기 →",
    thumb: "/share/pickle-case-04.jpg",
    thumbAlt: "폰 속 매출 막대그래프와 체크 타일 일러스트",
  },
  {
    difficulty: "보통",
    topic: "홈페이지",
    title: "코딩 없이 내 홈페이지 공개",
    desc: "에이전트로 첫 화면 1장부터 실제 주소(Vercel) 공개까지 — 코딩 없이 말로 시켜서.",
    href: "/lectures/agent-homepage",
    cta: "강좌 보기 →",
    thumb: "/share/pickle-case-05.jpg",
    thumbAlt: "브라우저 창 속 홈페이지 첫 화면과 커서 일러스트",
  },
  {
    difficulty: "보통",
    topic: "인스타 시리즈",
    title: "인스타 손자병법 6편 시리즈",
    desc: "기획·영상·웹 코너를 한 번에 — 실제 계정 숫자로 고치는 6수 시리즈.",
    href: "/lectures/instagram-sonja",
    cta: "강좌 보기 →",
    thumb: "/share/pickle-case-06.jpg",
    thumbAlt: "릴스 카드 6장과 숫자 6 배지 일러스트",
  },
  {
    difficulty: "보통",
    topic: "논문 영상",
    title: "소리·뇌 연구 논문 9선 영상화",
    desc: "무손실 대충영어의 근거가 된 논문 9편을 전편 영상으로 — 전문 용어 없이 쉽게.",
    href: "/lectures/sound-brain-papers",
    cta: "강좌 보기 →",
    thumb: "/share/pickle-case-07.jpg",
    thumbAlt: "논문 종이 위 소리 파형과 재생 버튼, 숫자 9 배지 일러스트",
  },
  {
    difficulty: "심화",
    topic: "AI 비서 팀",
    title: "피클로 1인 AI 비서 팀 운영",
    desc: "피클은 실행·검수, 뮤즈는 기획·대본 — 역할을 나눠 팀처럼 굴리기.",
    href: "/lectures/pickle-ai-assistant",
    cta: "강좌 보기 →",
    thumb: "/share/pickle-case-08.jpg",
    thumbAlt: "가운데 별 허브와 4개 역할 노드가 이어진 일러스트",
  },
  {
    difficulty: "심화",
    topic: "자료 포털",
    title: "5년치 카톡 이야기 자료 포털",
    desc: "5년치 카톡방 백업부터 웹 검색 포털까지 — 쌓아 둔 자료를 다시 꺼내 쓰기.",
    href: "/lectures/kakao-5years-story",
    cta: "강좌 보기 →",
    thumb: "/share/pickle-case-09.jpg",
    thumbAlt: "검색창과 대화 결과 목록, 보관 배지 일러스트",
  },
  {
    difficulty: "심화",
    topic: "단톡방 자동화",
    title: "카톡 단톡방 홍보·리마인드 자동화",
    desc: "DroidPod 예약 발송·중복 방지·결과 검증까지 — 단톡방 홍보를 자동으로 돌리기.",
    href: "/lectures/kakao-droidpod",
    cta: "강좌 보기 →",
    thumb: "/share/pickle-case-10.jpg",
    thumbAlt: "달력에서 단톡방 말풍선 3개로 보내는 화살표와 시계 일러스트",
  },
];

/** 난이도별 색·막대 칸 수. 배지는 흰 글씨 고정색이라 밝은/어두운 테마 모두에서 또렷하다. */
const DIFFICULTY_STYLE: Record<
  Difficulty,
  { badge: string; bar: string; topBorder: string; dot: string; number: string; level: number }
> = {
  쉬움: {
    badge: "bg-emerald-600 text-white",
    bar: "bg-emerald-600",
    topBorder: "border-t-emerald-600",
    dot: "bg-emerald-600",
    number: "text-emerald-600",
    level: 1,
  },
  보통: {
    badge: "bg-sky-700 text-white",
    bar: "bg-sky-700",
    topBorder: "border-t-sky-700",
    dot: "bg-sky-700",
    number: "text-sky-700",
    level: 2,
  },
  심화: {
    badge: "bg-orange-600 text-white",
    bar: "bg-orange-600",
    topBorder: "border-t-orange-600",
    dot: "bg-orange-600",
    number: "text-orange-600",
    level: 3,
  },
};

const DIFFICULTY_ORDER: readonly Difficulty[] = ["쉬움", "보통", "심화"];

/** 배지 안의 3칸 난이도 막대 (1칸 쉬움 · 2칸 보통 · 3칸 심화). */
function LevelMeter({ level }: { level: number }) {
  return (
    <span aria-hidden="true" className="inline-flex items-end gap-[3px]">
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={`block w-[3px] rounded-sm bg-current ${
            n === 1 ? "h-[7px]" : n === 2 ? "h-[10px]" : "h-[13px]"
          } ${n <= level ? "opacity-100" : "opacity-30"}`}
        />
      ))}
    </span>
  );
}

export function PickleCaseSlider() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback((next: number) => {
    const el = trackRef.current;
    if (!el) return;
    const target = ((next % CASES.length) + CASES.length) % CASES.length;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: target * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
    setIndex(target);
  }, []);

  // 스와이프·트랙패드로 움직인 위치를 읽어 현재 번호와 점 인디케이터를 맞춘다.
  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const width = el.clientWidth;
    if (width <= 0) return;
    const next = Math.max(0, Math.min(CASES.length - 1, Math.round(el.scrollLeft / width)));
    setIndex((prev) => (prev === next ? prev : next));
  }, []);

  // 창 크기가 바뀌면 지금 보고 있는 카드에 그대로 맞춰 둔다.
  useEffect(() => {
    const fit = () => {
      const el = trackRef.current;
      if (!el) return;
      el.scrollTo({ left: index * el.clientWidth });
    };
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [index]);

  return (
    <section id="pickle-cases" aria-labelledby="pickle-cases-title" className="mx-auto max-w-5xl scroll-mt-20 px-4 pt-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-black uppercase tracking-widest text-accent">Pickle in action</p>
          <h2 id="pickle-cases-title" className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
            피클 실전 사례 10선
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            <strong className="font-black text-foreground">쉬움 → 보통 → 심화 순</strong> — 실제로 돌아간 사례를
            좌우로 넘겨 보고, 사례마다 연결된 강좌·페이지로 바로 이어집니다.
          </p>
        </div>
        <ul className="flex shrink-0 items-center gap-1.5" aria-label="난이도 색 구분">
          {DIFFICULTY_ORDER.map((d) => (
            <li key={d} className={`rounded-full px-2.5 py-1 text-xs font-black ${DIFFICULTY_STYLE[d].badge}`}>
              {d}
            </li>
          ))}
        </ul>
      </div>

      <div
        className="relative mt-5"
        role="region"
        aria-roledescription="carousel"
        aria-label="피클 실전 사례 10선 — 쉬움에서 심화 순"
        data-pickle-case-slider
      >
        <div
          ref={trackRef}
          onScroll={handleScroll}
          tabIndex={0}
          aria-label="피클 실전 사례 슬라이드 — 좌우 방향키로도 넘길 수 있습니다"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(index - 1);
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              goTo(index + 1);
            }
          }}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CASES.map((c, i) => {
            const style = DIFFICULTY_STYLE[c.difficulty];
            return (
              <div key={c.href} className="w-full shrink-0 snap-start snap-always">
                <article
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} / ${CASES.length} · ${c.difficulty} · ${c.title}`}
                  data-pickle-case={i + 1}
                  data-difficulty={c.difficulty}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-t-4 border-line bg-card transition hover:shadow-lg sm:flex-row ${style.topBorder}`}
                >
                  {/* 썸네일 — 모바일: 위(전폭 16:9) / PC: 왼쪽(46% 16:9) */}
                  <div
                    data-pickle-case-thumb
                    className="relative aspect-video w-full shrink-0 overflow-hidden border-b border-line bg-line/40 sm:w-[46%] sm:self-center sm:border-b-0 sm:border-r"
                  >
                    <Image
                      src={c.thumb}
                      alt={c.thumbAlt}
                      fill
                      sizes="(min-width: 1088px) 456px, (min-width: 640px) 46vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                  {/* 글 — 배지·번호·제목·설명·링크 */}
                  <div className="flex min-w-0 flex-1 flex-col p-5 sm:px-7 sm:py-6">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-black leading-none ${style.badge}`}
                        >
                          <LevelMeter level={style.level} />
                          {c.difficulty}
                        </span>
                        <span className="rounded-full border border-line px-3 py-1 text-xs font-bold leading-none text-muted">
                          {c.topic}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`shrink-0 font-mono text-3xl font-black leading-none tabular-nums sm:text-4xl ${style.number}`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-black leading-snug tracking-tight break-keep sm:text-2xl">
                      {c.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">{c.desc}</p>

                    <div className="mt-4 flex items-center">
                      <Link
                        href={c.href}
                        className="text-sm font-black text-accent after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none sm:text-base"
                      >
                        {c.cta}
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* 조작 줄 — PC 좌/우 화살표 · 점 인디케이터 · 현재 번호(1 / 10) */}
        <div className="mt-4 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="이전 사례"
            data-pickle-case-prev
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-card text-2xl font-black leading-none transition hover:border-accent hover:text-accent"
          >
            <span aria-hidden="true">‹</span>
          </button>

          <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-1.5">
            {CASES.map((c, i) => (
              <button
                key={c.href}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`${i + 1}번째 사례 — ${c.title} (${c.difficulty})`}
                aria-current={i === index ? "true" : undefined}
                data-pickle-case-dot={i + 1}
                data-difficulty={c.difficulty}
                className={`h-2.5 rounded-full transition-all ${
                  i === index ? `w-6 ${DIFFICULTY_STYLE[c.difficulty].dot}` : "w-2.5 bg-muted/40 hover:bg-muted"
                }`}
              />
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span
              aria-live="polite"
              data-pickle-case-count
              className="min-w-[3.25rem] text-center font-mono text-sm font-black tabular-nums"
            >
              {index + 1} / {CASES.length}
            </span>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="다음 사례"
              data-pickle-case-next
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-card text-2xl font-black leading-none transition hover:border-accent hover:text-accent"
            >
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

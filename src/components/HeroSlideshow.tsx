"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { recordCourseView } from "@/lib/course-view-client";

/**
 * 인기강좌 Top 10 슬라이드.
 * 후보는 실제 강좌 썸네일(ogImage)이 있는 강좌 10개이고, **순위는 실제 조회수
 * 내림차순**이다(2026-12-31 수정 — 전에는 고정 순서에 조회수 숫자만 붙어
 * 1위 45회·8위 14회·3위 1회처럼 순위가 숫자와 어긋났다).
 * 썸네일 안에 이미 큰 제목이 있어 강좌 제목은 이미지 아래 캡션 바에
 * 순위와 함께 따로 보여준다.
 */
const SLIDES = [
  {
    // 첫 장은 사이트 대표 썸네일(실제 앱·책·오감웰니스·오쌤 원본 합성). 그 뒤로 인기강좌 Top 10이 이어진다.
    src: "/share/home-20261228.jpg",
    label: "대충 코딩 스쿨",
    desc: "말로 시키는 AI로 홈페이지·앱·쇼츠까지",
    href: "/lectures",
    slug: "",
  },
  {
    src: "/images/lectures/agent-homepage-og.png",
    label: "에이전트로 홈피 구축",
    desc: "말로 시켜서 만드는 내 주소",
    href: "/lectures/agent-homepage",
    slug: "agent-homepage",
  },
  {
    src: "/images/lectures/pickle-100x-og-1280x720.jpg",
    label: "피클 100배 사용하기",
    desc: "전화·카톡 0번, 실전 사례 10+1",
    href: "/lectures/pickle-100x",
    slug: "pickle-100x",
  },
  {
    src: "/images/slider/top10-muse-homepage.svg",
    label: "뮤즈로 홈페이지 만들고 버쎌로 배포하기",
    desc: "말로 지시하면 홈페이지 완성",
    href: "/lectures/muse-homepage-vercel",
    slug: "muse-homepage-vercel",
  },
  {
    src: "/images/slider/top10-kakao-droidpod.svg",
    label: "피클로 카톡 발송 자동화",
    desc: "카톡 안내를 자동으로 보내기",
    href: "/lectures/kakao-droidpod",
    slug: "kakao-droidpod",
  },
  {
    src: "/share/course-shorts-hunter.jpg",
    label: "쇼츠 헌터 v1.1 — 소재 후보 찾기",
    desc: "터지는 쇼츠 소재를 골라내기",
    href: "/lectures/shorts-hunter",
    slug: "shorts-hunter",
  },
  {
    src: "/share/course-instagram-ad-concepts.svg",
    label: "인스타 광고 인기 영상 분석 — 첫 3초가 다릅니다",
    desc: "잘되는 홍보영상의 공통점",
    href: "/lectures/instagram-ad-concepts",
    slug: "instagram-ad-concepts",
  },
  {
    src: "/images/lectures/miniapp-crm-og-1200x630.jpg",
    label: "피클 미니앱으로 고객관리 & 지인 신년 인사 한 번에 정리하기",
    desc: "수첩·엑셀 없이 버튼 세 개로 끝내기",
    href: "/lectures/miniapp-crm",
    slug: "miniapp-crm",
  },
  {
    src: "/share/course-jaksim-special.svg",
    label: "작심 3개월 과정 특강 — 청각회춘·대충영어·AI 자동화",
    desc: "귀부터 확인하는 특강 강좌",
    href: "/lectures/jaksim-special",
    slug: "jaksim-special",
  },
  {
    src: "/share/course-shorts-automation-plan.jpg",
    label: "쇼츠 자동화 4개 프로그램 기획",
    desc: "짧은 영상을 자동으로 만들기",
    href: "/lectures/shorts-automation-plan",
    slug: "shorts-automation-plan",
  },
  {
    src: "/images/lectures/kakao-5years-story-og-1280x720.jpg",
    label: "5년치 카톡 특강·강사방 전수 정리 & 183건 자동 발송 실전",
    desc: "쌓인 카톡을 한 번에 정리하기",
    href: "/lectures/kakao-5years-story",
    slug: "kakao-5years-story",
  },
] as const;

const INTERVAL_MS = 3500;
/** 조회수가 이보다 적으면 숫자를 보여 주지 않고 「강좌 보기 →」만 둔다. */
const MIN_VIEWS_TO_SHOW = 10;

/** 첫 화면 오른쪽: 인기강좌 Top 10 썸네일을 순위대로 자동 전환해 보여준다. */
export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [views, setViews] = useState<Record<string, number> | null>(null);

  /* 대표 슬라이드(첫 장)는 고정하고, 강좌 10개는 조회수 내림차순으로 정렬한다.
     조회수를 아직 못 읽었으면 원래 순서를 유지하고(숫자를 지어내지 않는다),
     동점이면 원래 순서를 지킨다(안정 정렬). 15초마다 조회수를 다시 읽으므로
     순위가 바뀌면 슬라이드 순서도 따라 바뀐다 — 표시 숫자는 늘 내림차순이다. */
  const slides = useMemo(() => {
    const [cover, ...courses] = SLIDES;
    if (!views) return SLIDES;
    const ranked = courses
      .map((slide, i) => ({ slide, i, count: views[slide.slug] ?? 0 }))
      .sort((a, b) => b.count - a.count || a.i - b.i)
      .map(({ slide }) => slide);
    return [cover, ...ranked];
  }, [views]);

  const refreshViews = useCallback(() => {
    fetch("/api/course-views", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { views?: Record<string, number> } | null) => {
        if (data?.views) setViews(data.views);
      })
      .catch(() => {
        // 조회수를 못 읽으면 숫자를 지어내지 않고 「강좌 보기 →」만 둔다.
      });
  }, []);

  // 처음 한 번만 읽으면 다른 브라우저에서 오른 조회수가 새로고침 전에는
  // 안 보인다. 주기적으로, 또 탭으로 돌아올 때 다시 읽어 반영한다.
  useEffect(() => {
    refreshViews();
    const id = window.setInterval(refreshViews, 15000);
    const onVisible = () => {
      if (document.visibilityState === "visible") refreshViews();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("focus", refreshViews);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("focus", refreshViews);
    };
  }, [refreshViews]);

  const countedRef = useRef<Set<string>>(new Set());
  const countView = useCallback(
    (slug: string) => {
      if (countedRef.current.has(slug)) return;
      countedRef.current.add(slug);
      if (!slug) return;
      void recordCourseView(slug).then((count) => {
        if (count !== null) {
          setViews((prev) => ({ ...(prev ?? {}), [slug]: count }));
        } else {
          refreshViews();
        }
      });
    },
    [refreshViews],
  );

  // 홈 첫 화면에서 처음 보이는 1위 슬라이드를 본 것도 조회로 센다.
  // 자동으로 넘어간 슬라이드는 세지 않고, 직접 골라 본 강좌는 go에서 센다.
  useEffect(() => {
    const id = window.setTimeout(() => {
      if (document.visibilityState === "visible") countView(slides[0].slug);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [countView]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(id);
  }, [paused]);

  const go = (next: number) => {
    const target = ((next % slides.length) + slides.length) % slides.length;
    setIndex(target);
    countView(slides[target].slug);
  };

  const slide = slides[index];
  const viewCount = index === 0 || !views ? null : (views[slide.slug] ?? 0);
  const showViews = viewCount !== null && viewCount >= MIN_VIEWS_TO_SHOW;

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-line/60 bg-card shadow-2xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="대충 코딩 스쿨 대표와 인기강좌 Top 10"
      data-hero-slideshow
      data-hero-course-thumbs
      data-hero-popular-top10
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-center px-4 py-3">
        <span
          className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-white"
          data-hero-top10-label="outside-above"
        >
          {index === 0 ? "대충 코딩 스쿨 대표" : `인기강좌 Top 10 · ${index}위`}
        </span>
      </div>

      <div className="relative aspect-[16/9] w-full">
        {slides.map((item, i) => (
          <Link
            key={item.href}
            href={item.href}
            aria-label={`${item.label} 강좌 보러 가기`}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={item.src}
              alt={`${item.label} 강좌 썸네일`}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              priority={i === 0}
              className={i === 0 ? "bg-[#082f38] object-contain" : "object-cover"}
            />
          </Link>
        ))}

        <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white">
          {index === 0 ? "대표" : `${index} / ${slides.length - 1}`}
        </span>
      </div>

      <div className="border-t border-line/60 px-5 py-4">
        <Link
          href={slide.href}
          className="block"
          aria-label={`${slide.label} 강좌 보러 가기`}
        >
          <span className="block min-h-[3.25rem] text-base font-black leading-snug sm:text-lg">
            {index === 0 ? slide.label : `${index}위 · ${slide.label}`}
          </span>
          <span className="mt-1 flex items-center justify-between gap-3 text-sm font-medium text-muted">
            <span className="truncate">{slide.desc}</span>
            <span className="shrink-0 font-bold text-accent" data-course-views>
              {showViews
                ? `조회수 ${viewCount.toLocaleString("ko-KR")}회 · 강좌 보기 →`
                : "강좌 보기 →"}
            </span>
          </span>
        </Link>

        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="이전 인기강좌"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line/60 text-xl font-black transition hover:border-accent hover:text-accent"
          >
            ‹
          </button>
          <div className="flex items-center gap-1.5">
            {slides.map((item, i) => (
              <button
                key={item.href}
                type="button"
                onClick={() => go(i)}
                aria-label={`${item.label} 썸네일 보기`}
                aria-current={i === index}
                className={`h-3 rounded-full transition-all ${
                  i === index ? "w-6 bg-accent" : "w-2.5 bg-muted/40 hover:bg-muted"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="다음 인기강좌"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line/60 text-xl font-black transition hover:border-accent hover:text-accent"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

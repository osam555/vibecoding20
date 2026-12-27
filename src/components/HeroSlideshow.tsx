"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * 실제 강좌 카드에 쓰는 썸네일(ogImage)을 그대로 가져온 슬라이드.
 * 썸네일 안에 이미 큰 제목이 들어 있어, 글자를 가리지 않도록
 * 강좌 제목은 이미지 아래 캡션 바에 따로 보여준다.
 */
const SLIDES = [
  {
    src: "https://i.ytimg.com/vi/l9X4z-XSa80/maxresdefault.jpg",
    label: "뮤즈로 홈페이지 만들고 버쎌로 배포하기",
    desc: "말로 지시하면 홈페이지 완성",
    href: "/lectures/muse-homepage-vercel",
  },
  {
    src: "/images/lectures/pickle-100x-og-1280x720.jpg",
    label: "피클 100배 사용하기",
    desc: "전화·카톡 0번, 실전 사례 10+1",
    href: "/lectures/pickle-100x",
  },
  {
    src: "/images/lectures/miniapp-crm-og-1200x630.jpg",
    label: "피클 미니앱으로 고객관리 & 지인 신년 인사 한 번에 정리하기",
    desc: "수첩·엑셀 없이 버튼 세 개로 끝내기",
    href: "/lectures/miniapp-crm",
  },
  {
    src: "/images/lectures/agent-homepage-og.png",
    label: "에이전트로 홈피 구축",
    desc: "말로 시켜서 만드는 내 주소",
    href: "/lectures/agent-homepage",
  },
  {
    src: "/share/course-shorts-automation-plan.jpg",
    label: "쇼츠 자동화 4개 프로그램 기획",
    desc: "짧은 영상을 자동으로 만들기",
    href: "/lectures/shorts-automation-plan",
  },
  {
    src: "/share/course-instagram-ad-concepts.svg",
    label: "인스타 광고 인기 영상 분석 — 첫 3초가 다릅니다",
    desc: "잘되는 홍보영상의 공통점",
    href: "/lectures/instagram-ad-concepts",
  },
  {
    src: "/share/course-jaksim-special.svg",
    label: "작심 3개월 과정 특강 — 청각회춘·대충영어·AI 자동화",
    desc: "귀부터 확인하는 특강 강좌",
    href: "/lectures/jaksim-special",
  },
] as const;

const INTERVAL_MS = 3500;

/** 첫 화면 오른쪽: 실제 강좌 썸네일을 자동 전환해 보여준다. */
export function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(id);
  }, [paused]);

  const go = (next: number) =>
    setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length);

  const slide = SLIDES[index];

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-line/60 bg-card shadow-2xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="실제 강좌 썸네일 모음"
      data-hero-slideshow
      data-hero-course-thumbs
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[16/9] w-full">
        {SLIDES.map((item, i) => (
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
              className="object-cover"
            />
          </Link>
        ))}

        <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white">
          실제 강좌 썸네일
        </span>
        <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white">
          {index + 1} / {SLIDES.length}
        </span>
      </div>

      <div className="border-t border-line/60 px-5 py-4">
        <Link
          href={slide.href}
          className="block"
          aria-label={`${slide.label} 강좌 보러 가기`}
        >
          <span className="block min-h-[3.25rem] text-base font-black leading-snug sm:text-lg">
            {slide.label}
          </span>
          <span className="mt-1 flex items-center justify-between gap-3 text-sm font-medium text-muted">
            <span className="truncate">{slide.desc}</span>
            <span className="shrink-0 font-bold text-accent">강좌 보기 →</span>
          </span>
        </Link>

        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="이전 강좌 썸네일"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line/60 text-xl font-black transition hover:border-accent hover:text-accent"
          >
            ‹
          </button>
          <div className="flex items-center gap-2">
            {SLIDES.map((item, i) => (
              <button
                key={item.href}
                type="button"
                onClick={() => go(i)}
                aria-label={`${item.label} 썸네일 보기`}
                aria-current={i === index}
                className={`h-3 rounded-full transition-all ${
                  i === index ? "w-7 bg-accent" : "w-3 bg-muted/40 hover:bg-muted"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="다음 강좌 썸네일"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line/60 text-xl font-black transition hover:border-accent hover:text-accent"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

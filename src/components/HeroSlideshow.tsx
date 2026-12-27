"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const SLIDES = [
  { src: "/homepage_sample_cafe.jpg", label: "카페 홈페이지", desc: "가게 소개부터 예약 안내까지", href: "/homepage" },
  { src: "/landing_sample_course.jpg", label: "강좌 랜딩페이지", desc: "신청 받는 한 페이지 만들기", href: "/lectures/landing-page" },
  { src: "/homepage_sample_company.jpg", label: "기업 홈페이지", desc: "회사 소개와 문의 받기", href: "/homepage" },
  { src: "/hero-shorts.jpg", label: "쇼츠 자동화", desc: "짧은 영상을 자동으로 만들기", href: "/lectures/shorts" },
  { src: "/homepage_sample_portfolio.jpg", label: "포트폴리오", desc: "내 작업과 경력을 한곳에", href: "/homepage" },
  { src: "/hero-blog.jpg", label: "블로그 자동화", desc: "글쓰기와 발행을 자동으로", href: "/lectures/naver-blog" },
  { src: "/hero-webapp.jpg", label: "웹 서비스", desc: "내 앱을 인터넷에 올리기", href: "/lectures/vibe-coding" },
] as const;

const INTERVAL_MS = 3500;

/** 첫 화면 오른쪽: 만들 수 있는 것들을 이미지로 자동 전환해 보여준다. */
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

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-line/60 bg-card shadow-2xl"
      role="region"
      aria-roledescription="carousel"
      aria-label="만들 수 있는 것들 이미지 모음"
      data-hero-slideshow
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/11]">
        {SLIDES.map((slide, i) => (
          <Link
            key={slide.src}
            href={slide.href}
            aria-label={`${slide.label} 보러 가기`}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.label}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              priority={i === 0}
              className={`object-cover transition-transform duration-[3500ms] ease-linear ${
                i === index ? "scale-105" : "scale-100"
              }`}
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pb-12 pt-16 text-white">
              <span className="block text-xl font-black sm:text-2xl">{slide.label}</span>
              <span className="mt-1 block text-sm font-medium text-white/90">{slide.desc}</span>
            </span>
          </Link>
        ))}

        <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white">
          {index + 1} / {SLIDES.length}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-3">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="이전 이미지"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-xl font-black text-white transition hover:bg-black/75"
        >
          ‹
        </button>
        <div className="flex items-center gap-2">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`${slide.label} 이미지 보기`}
              aria-current={i === index}
              className={`h-3 rounded-full transition-all ${
                i === index ? "w-7 bg-white" : "w-3 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="다음 이미지"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-xl font-black text-white transition hover:bg-black/75"
        >
          ›
        </button>
      </div>
    </div>
  );
}

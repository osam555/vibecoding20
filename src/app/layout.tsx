import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR, Geist_Mono } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";
import { MobileNav, NavLinks } from "@/components/NavLinks";
import { LogoAdminLink } from "@/components/LogoAdminLink";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FooterStats } from "@/components/FooterStats";
import { HeaderStats } from "@/components/HeaderStats";
import { PwaRegister } from "@/components/PwaRegister";
import { PaperVideoPopup } from "@/components/PaperVideoPopup";
import { OnboardingSurvey } from "@/components/OnboardingSurvey";
import { Analytics } from "@vercel/analytics/react";
import { PAGE_IMAGES, shareMetadata } from "@/lib/share";
import { JsonLd } from "@/components/JsonLd";
import { SITE_DESCRIPTION, SITE_KEYWORDS, organizationJsonLd, websiteJsonLd } from "@/lib/seo";

const sans = Noto_Sans_KR({
  variable: "--font-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vibecoding20.vercel.app"),
  title: {
    default: "대충영어 코딩스쿨(대충코딩) — 바이브코딩으로 홈페이지·앱 만들기",
    template: "%s · 대충영어 코딩스쿨",
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: "대충영어 코딩스쿨", url: "https://brain-hz.com/" }],
  creator: "대충영어 코딩스쿨",
  publisher: "(주)에듀오",
  category: "education",
  alternates: { canonical: "/" },
  verification: { google: "zzgEvppeG7h34tmvAdCcqFwTOizu-S92Zxyiuzh2WY0" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "대충영어 코딩스쿨",
  },
  // Next 16은 appleWebApp.capable을 mobile-web-app-capable로만 출력하므로
  // 구형 iOS Safari 홈 화면 전체 화면용 레거시 태그를 함께 넣는다.
  other: {
    "apple-mobile-web-app-capable": "yes",
  },
  ...shareMetadata({
    title: "대충영어 코딩스쿨(대충코딩) — 바이브코딩으로 홈페이지·앱 만들기",
    description: SITE_DESCRIPTION,
    path: "/",
    image: PAGE_IMAGES.home,
  }),
};

export const viewport: Viewport = {
  themeColor: "#2f8f5b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${sans.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          // Apply the saved theme before first paint to avoid a flash. Mirrors ThemeToggle.
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("lab-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body id="top" className="min-h-full flex flex-col bg-background text-foreground">
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <header className="sticky top-0 z-20 border-b border-line bg-background/85 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 md:px-8 lg:px-4 xl:px-8">
            <div className="flex shrink-0 items-center gap-3">
              <LogoAdminLink>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap sm:gap-2">
                  <span className="text-[15px] font-extrabold leading-none tracking-[-0.02em] text-foreground sm:text-[17px]">
                    대충영어
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                  />
                  <span className="text-[15px] font-normal leading-none tracking-[-0.02em] text-foreground/75 sm:text-[17px]">
                    코딩스쿨
                  </span>
                </span>
              </LogoAdminLink>
              <a
                href="https://brain-hz.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden h-9 items-center gap-2 rounded-full border border-line bg-card pl-1.5 pr-3.5 shadow-sm transition-colors hover:border-accent/40 hover:bg-accent-soft md:flex lg:hidden"
                title="대충영어 (brain-hz.com)"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm transition-transform group-hover:scale-105" aria-hidden="true">
                  <Image src="/daechung-logo.png" alt="" width={24} height={24} className="object-cover" />
                </span>
                <span className="text-[13px] font-extrabold leading-none text-foreground">brain-hz.com</span>
                <span className="text-[10px] font-bold leading-none text-muted">↗</span>
              </a>
            </div>
            <HeaderStats />
            <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
              <form action="/search" method="get" className="hidden items-center xl:flex" role="search">
                <label className="sr-only" htmlFor="header-search">사이트 검색</label>
                <input id="header-search" name="q" type="search" placeholder="검색 — 무손실" className="h-10 w-40 rounded-full border border-line bg-card px-4 text-sm outline-none focus:border-accent" />
              </form>
              <Link href="/search" aria-label="사이트 검색" className="hidden min-h-[44px] items-center rounded-full border border-line bg-card px-3 text-sm font-black text-muted transition hover:border-accent hover:text-accent sm:inline-flex xl:hidden">
                검색
              </Link>
              <NavLinks />
              <ThemeToggle />
              <MobileNav />
            </div>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto max-w-6xl px-6 md:px-8 lg:px-12 py-10 text-center text-sm text-muted">
            <p className="text-xl font-black text-foreground">대충영어 코딩스쿨 자료실</p>
            <p className="mt-3">
              문의:{" "}
              <a
                href="mailto:osam@brain-hz.com"
                className="font-bold text-red-600 underline-offset-4 hover:underline dark:text-red-400"
              >
                osam@brain-hz.com
              </a>
            </p>
            <div className="mx-auto mt-7 max-w-3xl border-y border-line py-5">
              <p>
                ⚠ 본 사이트의 모든 콘텐츠(강좌·자료·프로그램)는 저작권법의 보호를
                받습니다.
              </p>
              <p className="mt-2 font-bold text-red-600 dark:text-red-400">
                무단 복제, 재판매 및 재배포를 엄격히 금지합니다.
              </p>
            </div>
            <p className="mt-6">
              © {new Date().getFullYear()} 대충영어 코딩스쿨 ·{" "}
              <a href="https://brain-hz.com/" target="_blank" rel="noopener noreferrer" className="hover:text-accent underline font-medium">brain-hz.com</a>
              . All rights reserved.
            </p>
            <FooterStats />
            <p className="mt-6">
              <Link href="/lectures" className="font-bold text-foreground hover:text-accent">
                강좌 목록
              </Link>
              <span className="mx-2 text-muted">·</span>
              <Link href="/corners" className="font-bold text-foreground hover:text-accent">
                목적별 추천 코스
              </Link>
              <span className="ml-2 text-muted">— 무엇부터 볼지 순서대로</span>
            </p>
            <p className="mt-6">
              <Link
                href="/admin"
                data-admin-button
                aria-label="어드민 대시보드 (관리자 전용)"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-line bg-card px-5 text-sm font-black text-foreground shadow-sm transition hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="4" y="11" width="16" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                어드민 대시보드
              </Link>
            </p>
          </div>
        </footer>
        <a
          href="#top"
          aria-label="맨 위로 가기"
          className="fixed bottom-5 right-5 z-30 inline-flex min-h-[48px] items-center rounded-full border border-line bg-card px-4 text-sm font-black shadow-lg transition hover:border-accent hover:text-accent"
        >
          ↑ 맨 위로
        </a>
        <PwaRegister />
        {/* Analytics 가 window.va 대기열을 먼저 만들도록 그 뒤에 둔다 (페이퍼 팝업 track 이 바로 쌓이도록) */}
        <Analytics />
        <PaperVideoPopup />
        {/* 첫 방문 1탭 관심 분야 설문 (홈에서만 자동으로 열리고, 홈의 작은 버튼으로 다시 연다) */}
        <OnboardingSurvey />
      </body>
    </html>
  );
}

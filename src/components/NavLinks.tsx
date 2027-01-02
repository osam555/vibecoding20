"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** 24x24 선 아이콘 */
const ICONS = {
  agent: "M12 3v3M5 9h14v10H5zM9 13v2M15 13v2",
  play: "M4 5h16v14H4zM10 9l5 3-5 3z",
  chat: "M4 5h16v11H10l-5 4v-4H4z",
  code: "M8 8l-4 4 4 4M16 8l4 4-4 4M13 6l-2 12",
  film: "M4 5h16v14H4zM8 5v14M16 5v14M4 12h16",
  book: "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11",
  bulb: "M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11z",
  star: "M12 4l2.4 5 5.6.7-4.1 3.8 1.1 5.5-5-2.800-5 2.8 1.1-5.5L4 9.7 9.6 9z",
  list: "M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01",
} as const;

type SubItem = { href: string; label: string; desc: string; icon: keyof typeof ICONS };
type NavItem = { href: string; label: string; desktopLabel?: string; highlight?: boolean; hideGroupsOnMobile?: boolean; groups?: { title: string; items: SubItem[] }[] };

// 채널별 코너 세부 항목을 메뉴에서 바로 고를 수 있게 한다.
// 코너 목록·설명은 src/lib/corners.ts의 CORNERS와 맞춘다(클라이언트 번들에 강좌 전체를 넣지 않으려고 여기 적는다).
const CORNER_MENU_ITEMS: SubItem[] = [
  { href: "/corners/english-lossless", label: "무손실 대충영어", desc: "속청과 무손실 음원", icon: "play" },
  { href: "/corners/kakao", label: "카카오톡", desc: "카톡 자동화, 내 길부터 고르기", icon: "chat" },
  { href: "/corners/instagram", label: "인스타", desc: "조회보다 손님이 오는 인스타", icon: "star" },
  { href: "/corners/shorts", label: "쇼츠·영상제작", desc: "소재 찾기부터 자동 업로드까지", icon: "film" },
  { href: "/corners/youtube", label: "유튜브", desc: "강의 녹화본을 유튜브 자산으로", icon: "play" },
  { href: "/corners/homepage", label: "홈페이지", desc: "말로 시켜서 내 홈페이지 만들기", icon: "code" },
  { href: "/corners/automation", label: "자동화", desc: "피클·뮤즈·클로드로 일 맡기기", icon: "agent" },
  { href: "/corners", label: "채널별 코너 전체", desc: "7개 코너 한눈에 보기", icon: "list" },
];

// 강좌 메뉴에서는 카카오톡·인스타·쇼츠 자동화를 서브메뉴로 바로 고를 수 있게 한다.
const CHANNEL_AUTOMATION_ITEMS: SubItem[] = [
  { href: "/corners/kakao", label: "카카오톡 자동화", desc: "카톡 발송·고객관리 자동화", icon: "chat" },
  { href: "/corners/instagram", label: "인스타 자동화", desc: "릴스·캐러셀 제작과 업로드", icon: "star" },
  { href: "/corners/shorts", label: "쇼츠 자동화", desc: "소재·대본·제작·업로드 자동화", icon: "film" },
];

const NAV: NavItem[] = [
  {
    href: "/lectures",
    label: "강좌",
    groups: [
      {
        title: "강좌 분류",
        items: [
          { href: "/lectures?tab=pickle-muse", label: "피클·뮤즈 에이전트", desc: "AI 비서에게 일 맡기기", icon: "agent" },
          { href: "/lectures?tab=shorts-video", label: "쇼츠·영상제작", desc: "프로그램부터 대본·편집·업로드까지", icon: "film" },
          { href: "/lectures?tab=kakao", label: "카톡 자동화", desc: "내 상황에 맞는 방법 비교", icon: "chat" },
          { href: "/lectures?tab=homepage-automation", label: "홈페이지·자동화", desc: "홈페이지와 웹 서비스 만들기", icon: "code" },
        ],
      },
      { title: "채널별 코너", items: CHANNEL_AUTOMATION_ITEMS },
      {
        title: "함께 보면 좋은 자료",
        items: [
          { href: "/basics", label: "기초지식", desc: "깃·깃허브·배포 기초", icon: "book" },
          { href: "/tips", label: "짧은 팁", desc: "막힐 때 1분 해결", icon: "bulb" },
          { href: "/ideas", label: "프로젝트 아이디어", desc: "무엇을 만들지 고르기", icon: "list" },
        ],
      },
    ],
  },
  {
    href: "/corners",
    label: "코너",
    // 모바일에서는 강좌 메뉴 안에 같은 목록이 이미 있어 중복으로 길어지지 않게 숨긴다.
    hideGroupsOnMobile: true,
    groups: [{ title: "채널별 코너", items: CORNER_MENU_ITEMS }],
  },
  {
    href: "/jaksim",
    label: "작심 3개월",
    highlight: true,
  },
  {
    href: "/skills",
    label: "스킬",
    groups: [
      {
        title: "스킬",
        items: [
          { href: "/skills", label: "모션 그래픽", desc: "영상·애니메이션 스킬 모음", icon: "film" },
          { href: "/skills?tab=other", label: "기타 스킬", desc: "설치부터 외부 연결까지", icon: "code" },
        ],
      },
    ],
  },
  { href: "/prompts", label: "프롬프트" },
  {
    href: "/github",
    label: "GitHub",
    groups: [
      {
        title: "추천 오픈소스",
        items: [
          { href: "/github#tools", label: "오쌤 추천", desc: "강의에서 쓰는 도구", icon: "star" },
          { href: "/github#weekly", label: "주간 Top 10", desc: "매주 쌓이는 기록", icon: "list" },
          { href: "/github/top100", label: "GitHub Top 100", desc: "분류·검색으로 찾기", icon: "book" },
        ],
      },
    ],
  },
  { href: "/homepage", label: "홈피 구축사례" },
  { href: "/shorts-programs", label: "쇼츠 자동화 프로그램", desktopLabel: "쇼츠 프로그램" },
];

const HOVER_CLOSE_MS = 140;
const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-accent";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

function SubLink({ item, onSelect }: { item: SubItem; onSelect: () => void }) {
  return (
    <Link
      href={item.href}
      onClick={onSelect}
      className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 transition hover:bg-accent-soft ${FOCUS}`}
    >
      <span className="sc-ico" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d={ICONS[item.icon]} />
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-bold text-foreground group-hover:text-accent">{item.label}</span>
        <span className="block text-xs text-muted">{item.desc}</span>
      </span>
    </Link>
  );
}

function DesktopItem({ item, pathname }: { item: NavItem; pathname: string }) {
  // 마우스로 스치면 잠깐 열리고, 화살표 단추를 누르면 고정된다.
  const [mode, setMode] = useState<"closed" | "hover" | "pinned">("closed");
  const rootRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const open = mode !== "closed";
  const active = isActive(pathname, item.href);
  const panelId = `nav-panel-${item.href.slice(1)}`;
  const close = () => setMode("closed");

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (rootRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      setMode("closed");
    };
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setMode("closed");
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const tone = active ? "font-bold text-accent" : "text-muted hover:text-foreground";
  if (!item.groups) {
    return (
      <li>
        <Link
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          title={item.desktopLabel ? item.label : undefined}
          className={`block whitespace-nowrap rounded-lg px-2 py-1.5 transition ${
            item.highlight
              ? active
                ? "bg-accent font-bold text-white"
                : "bg-accent-soft font-bold text-accent hover:bg-accent hover:text-white"
              : `${active ? "bg-accent-soft" : ""} ${tone}`
          } ${FOCUS}`}
        >
          {item.desktopLabel ?? item.label}
        </Link>
      </li>
    );
  }

  return (
    <li
      ref={rootRef}
      className="sc-menu relative"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(timer.current);
        setMode((m) => (m === "closed" ? "hover" : m));
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setMode((m) => (m === "hover" ? "closed" : m)), HOVER_CLOSE_MS);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <span className={`flex items-center rounded-lg ${active ? "bg-accent-soft" : ""}`}>
        <Link
          href={item.href}
          onClick={close}
          aria-current={pathname === item.href ? "page" : undefined}
          className={`whitespace-nowrap rounded-lg py-1.5 pl-2 pr-1 transition ${tone} ${FOCUS}`}
        >
          {item.label}
        </Link>
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${item.label} 하위 메뉴`}
          onClick={() => setMode((m) => (m === "pinned" ? "closed" : "pinned"))}
          className={`rounded-lg p-1 text-muted transition hover:text-foreground ${FOCUS}`}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className={open ? "rotate-180" : ""}>
            <path d="M2 4l4 4 4-4" />
          </svg>
        </button>
      </span>
      <div id={panelId} hidden={!open} className="absolute left-1/2 top-full z-30 -translate-x-1/2 pt-3">
        <div
          className={`sc-menu-panel grid gap-x-4 p-3 ${
            item.groups.length > 2
              ? "w-[840px] max-w-[calc(100vw-2rem)] grid-cols-3"
              : item.groups.length > 1
                ? "w-[560px] grid-cols-2"
                : "w-[270px]"
          }`}
        >
          {item.groups.map((group) => (
            <div key={group.title}>
              <p className="px-2.5 pb-1 pt-1.5 text-xs font-bold text-accent">{group.title}</p>
              {group.items.map((sub) => (
                <SubLink key={sub.href} item={sub} onSelect={close} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </li>
  );
}

/** 넓은 화면(1024px 이상) 메뉴 */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="주 메뉴" className="hidden lg:block">
      <ul className="flex items-center text-sm">
        {NAV.map((item) => (
          <DesktopItem key={item.href} item={item} pathname={pathname} />
        ))}
      </ul>
    </nav>
  );
}

/** 좁은 화면 메뉴. details 를 써서 스크립트가 없어도 열린다. */
export function MobileNav() {
  const pathname = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = ref.current;
      if (e.key !== "Escape" || !el?.open) return;
      el.open = false;
      el.querySelector("summary")?.focus();
    };
    const onDown = (e: PointerEvent) => {
      const el = ref.current;
      if (el?.open && !el.contains(e.target as Node)) el.open = false;
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <details ref={ref} className="group/menu lg:hidden">
      <summary
        className={`flex h-10 cursor-pointer list-none items-center gap-2 rounded-lg border border-line bg-card px-2.5 text-sm font-bold [&::-webkit-details-marker]:hidden sm:px-3 ${FOCUS}`}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M2 4h12M2 8h12M2 12h12" className="group-open/menu:hidden" />
          <path d="M3 3l10 10M13 3 3 13" className="hidden group-open/menu:block" />
        </svg>
        메뉴
      </summary>
      <div className="sc-menu absolute inset-x-0 top-full px-3 pt-2">
        <nav
          aria-label="주 메뉴"
          className="sc-menu-panel mx-auto max-h-[calc(100dvh-5rem)] max-w-xl overflow-y-auto overscroll-contain p-3"
        >
          <ul className="divide-y divide-line">
            {NAV.map((item) => (
              <li key={item.href} className="py-1.5">
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`flex min-h-11 items-center justify-between rounded-xl px-2.5 text-base font-black ${
                    isActive(pathname, item.href) || item.highlight
                      ? "bg-accent-soft text-accent"
                      : "text-foreground"
                  } ${FOCUS}`}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-muted">→</span>
                </Link>
                {item.groups &&
                  !item.hideGroupsOnMobile &&
                  item.groups.map((group) => (
                    <div key={group.title}>
                      <p className="px-2.5 pb-1 pt-2 text-xs font-bold text-accent">{group.title}</p>
                      <div className="grid gap-x-2 sm:grid-cols-2">
                        {group.items.map((sub) => (
                          <SubLink key={sub.href} item={sub} onSelect={close} />
                        ))}
                      </div>
                    </div>
                  ))}
              </li>
            ))}
          </ul>
          <Link
            href="/search"
            onClick={close}
            className={`mt-2 flex min-h-11 items-center justify-between rounded-xl border border-line px-3 text-sm font-black text-foreground ${FOCUS}`}
          >
            사이트 검색 <span aria-hidden="true" className="text-muted">→</span>
          </Link>
          <Link
            href="/admin"
            onClick={close}
            data-admin-button
            aria-label="어드민 대시보드 (관리자 전용)"
            className={`mt-2 flex min-h-11 items-center justify-between rounded-xl border border-line px-3 text-sm font-black text-foreground ${FOCUS}`}
          >
            어드민 대시보드 <span aria-hidden="true" className="text-muted">→</span>
          </Link>
          <a
            href="https://brain-hz.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-2 flex min-h-11 items-center justify-between rounded-xl border border-line px-3 text-sm font-bold ${FOCUS}`}
          >
            brain-hz.com <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </details>
  );
}

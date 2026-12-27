"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

/**
 * 대충영어 로고: 한 번 누르면 홈, 빠르게 두 번 누르면(더블클릭/더블탭) 어드민.
 * 어드민 자체는 비밀번호로 잠겨 있어 이 링크만으로 통계가 열리지는 않는다.
 */
export function LogoAdminLink({ children }: { children: ReactNode }) {
  const router = useRouter();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    // 새 탭 열기 등 수정 키 클릭은 기본 동작 유지
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    // 키보드 Enter(detail 0)는 바로 홈으로
    if (event.detail === 0) return;

    event.preventDefault();

    if (timer.current) {
      // 두 번째 클릭: 어드민으로
      clearTimeout(timer.current);
      timer.current = null;
      router.push("/admin");
      return;
    }

    timer.current = setTimeout(() => {
      timer.current = null;
      router.push("/");
    }, 300);
  }

  return (
    <Link
      href="/"
      onClick={handleClick}
      data-logo-admin-double-click
      aria-label="대충영어 코딩스쿨 홈 (두 번 누르면 어드민)"
      title="한 번 누르면 홈 · 두 번 누르면 어드민"
      className="-ml-2.5 inline-flex h-9 items-center gap-2 rounded-xl border border-transparent px-2.5 outline-none transition-colors hover:border-line hover:bg-card/60 focus-visible:ring-2 focus-visible:ring-emerald-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {children}
    </Link>
  );
}

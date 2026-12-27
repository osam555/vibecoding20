"use client";

import { useEffect, useState } from "react";
import { HEARTBEAT_MS, type Stats } from "@/lib/presence";

/**
 * 헤더 방문객 카운터. 집계는 푸터(FooterStats)가 /api/presence 로 이미 하고 있어
 * 여기서는 읽기만 한다. 같은 방문을 두 번 세지 않기 위해서다.
 */
export function HeaderStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let stopped = false;
    const load = async () => {
      try {
        const response = await fetch("/api/presence", { cache: "no-store" });
        if (!stopped && response.ok) setStats((await response.json()) as Stats);
      } catch {
        // 측정 실패 시 숫자를 지어내지 않고 – 로 둡니다.
      }
    };
    // 푸터의 첫 신호(POST)가 먼저 기록되도록 잠깐 뒤에 읽어 본인 방문까지 포함한다.
    const first = setTimeout(() => void load(), 1500);
    const timer = setInterval(() => void load(), HEARTBEAT_MS);
    return () => {
      stopped = true;
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);

  const today = stats ? stats.today.toLocaleString("ko-KR") : "–";
  const total = stats ? stats.total.toLocaleString("ko-KR") : "–";

  return (
    <div
      data-header-visitor-counter
      aria-label={`오늘 방문 ${today}명, 전체 방문 ${total}명`}
      title="오늘 방문 / 전체 방문객 수"
      className="flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-card px-2.5 py-1 text-[11px] font-bold leading-none text-muted sm:gap-2 sm:px-3 sm:text-xs"
    >
      <span className="whitespace-nowrap">
        오늘 [<span className="font-black text-foreground">{today}</span>]명
      </span>
      <span aria-hidden="true" className="h-3 w-px bg-line" />
      <span className="whitespace-nowrap">
        전체 [<span className="font-black text-foreground">{total}</span>]명
      </span>
    </div>
  );
}

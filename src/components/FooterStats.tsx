"use client";

import { useEffect, useState } from "react";
import { HEARTBEAT_MS, type Stats } from "@/lib/presence";

const VISITOR_KEY = "vibecoding-visitor";

/** 브라우저마다 임의의 번호 하나. 탭을 여러 개 열거나 다시 와도 하루에 한 번만 세기 위해 쓴다. */
function visitorId(): string {
  try {
    const saved = localStorage.getItem(VISITOR_KEY);
    if (saved) return saved;
    const created = crypto.randomUUID();
    localStorage.setItem(VISITOR_KEY, created);
    return created;
  } catch {
    // 저장소를 막은 브라우저는 이 화면이 열려 있는 동안만 같은 번호를 쓴다.
    return crypto.randomUUID();
  }
}

export function FooterStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const id = visitorId();
    let stopped = false;
    let lastBeat = 0;
    // 보이지 않는 탭은 신호를 보내지 않는다.
    const beat = async () => {
      if (document.hidden) return;
      lastBeat = Date.now();
      try {
        const response = await fetch("/api/presence", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
          cache: "no-store",
        });
        if (!stopped && response.ok) setStats((await response.json()) as Stats);
      } catch {
        // 측정 실패 시 숫자를 지어내지 않고 측정 중으로 둡니다.
      }
    };
    const onVisible = () => {
      if (Date.now() - lastBeat >= HEARTBEAT_MS) void beat();
    };
    void beat();
    const timer = setInterval(() => void beat(), HEARTBEAT_MS);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const cells: Array<[string, number | null]> = [
    ["접속중", stats?.online ?? null],
    ["오늘", stats?.today ?? null],
    ["누적", stats?.total ?? null],
  ];

  return (
    <div className="mt-6 flex flex-col items-center gap-2">
      <div
        className="grid grid-cols-3 overflow-hidden rounded-xl border border-line bg-background text-center"
        aria-label="접속자 수"
      >
        {cells.map(([label, value], index) => (
          <div
            key={label}
            className={`min-w-24 px-5 py-3 ${index > 0 ? "border-l border-line" : ""}`}
          >
            <div
              className={`text-2xl font-black leading-none ${
                index === 0 ? "text-green-600 dark:text-green-400" : "text-foreground"
              }`}
            >
              {value === null ? "–" : value.toLocaleString("ko-KR")}
            </div>
            <div className="mt-1.5 text-xs text-muted">{label}</div>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted">
        {stats
          ? "누적은 2026년 9월 22일부터의 방문자 수입니다."
          : "접속자 수를 측정하는 중입니다."}
      </p>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

type Stats = { online: number; today: number; total: number };

export function FooterStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let id = sessionStorage.getItem("vibecoding-session");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("vibecoding-session", id);
    }
    let stopped = false;
    const beat = async () => {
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
    void beat();
    const timer = setInterval(() => void beat(), 30_000);
    return () => {
      stopped = true;
      clearInterval(timer);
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
          ? "접속자 수는 측정 시작 이후 집계됩니다."
          : "접속자 수를 측정하는 중입니다."}
      </p>
    </div>
  );
}

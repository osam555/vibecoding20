"use client";

import { useMemo, useState } from "react";
import { TOP100, TOP100_CATEGORIES } from "@/content/top100";

type SortKey = "stars-desc" | "stars-asc" | "name";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "stars-desc", label: "스타 많은 순" },
  { key: "stars-asc", label: "스타 적은 순" },
  { key: "name", label: "이름 순" },
];

export function Top100Explorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체");
  const [sort, setSort] = useState<SortKey>("stars-desc");

  const rankByName = useMemo(() => {
    const sorted = [...TOP100].sort((a, b) => b.stars - a.stars);
    return new Map(sorted.map((item, index) => [item.name, index + 1]));
  }, []);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of TOP100) map.set(item.category, (map.get(item.category) ?? 0) + 1);
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = TOP100.filter((item) => {
      if (category !== "전체" && item.category !== category) return false;
      if (!q) return true;
      return [item.name, item.category, item.what, item.usage].join(" ").toLowerCase().includes(q);
    });
    if (sort === "stars-desc") rows.sort((a, b) => b.stars - a.stars);
    if (sort === "stars-asc") rows.sort((a, b) => a.stars - b.stars);
    if (sort === "name") rows.sort((a, b) => a.name.localeCompare(b.name));
    return rows;
  }, [query, category, sort]);

  return (
    <div>
      <section aria-label="Top 100 색인" className="mb-8 rounded-2xl border border-line bg-card p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-black">분류·검색</h2>
          <p className="text-sm text-muted">
            전체 {TOP100.length}개 중 {filtered.length}개 표시
          </p>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <label className="flex-1">
            <span className="sr-only">Top 100 검색</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="이름·설명·사용법으로 검색 (예: 메모리, 브라우저, ollama)"
              className="w-full rounded-xl border border-line bg-background px-4 py-3 text-base outline-none transition placeholder:text-muted focus:border-accent"
            />
          </label>
          <label className="flex items-center gap-2 text-sm font-bold text-muted">
            정렬
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
              className="rounded-xl border border-line bg-background px-3 py-3 text-base font-bold text-foreground outline-none focus:border-accent"
            >
              {SORTS.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {["전체", ...TOP100_CATEGORIES].map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setCategory(value)}
              className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
                category === value ? "bg-accent text-white" : "bg-accent-soft text-accent hover:opacity-80"
              }`}
            >
              {value} <span className="opacity-70">{value === "전체" ? TOP100.length : counts.get(value) ?? 0}</span>
            </button>
          ))}
        </div>
        {(query || category !== "전체") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("전체");
            }}
            className="mt-4 text-sm font-bold text-accent hover:underline"
          >
            검색·분류 초기화
          </button>
        )}
      </section>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-line bg-card p-6 text-muted">
          검색 결과가 없습니다. 다른 단어로 찾아보세요.
        </p>
      ) : (
        <ol className="space-y-3">
          {filtered.map((item) => (
            <li key={item.name} className="rounded-xl border border-line bg-card p-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-sm font-black text-accent">{rankByName.get(item.name)}위</span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:text-accent"
                >
                  {item.name} <span className="text-muted">↗</span>
                </a>
                <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent">
                  {item.category}
                </span>
                <span className="ml-auto text-sm font-bold text-muted">
                  ★ {item.stars.toLocaleString("ko-KR")}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed">{item.what}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">사용법: {item.usage}</p>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

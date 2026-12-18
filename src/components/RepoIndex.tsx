"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type RepoIndexItem = {
  id: string;
  title: string;
  href: string;
  external?: boolean;
  category: string;
  summary: string;
  detail?: string;
  install?: string;
  lesson?: number;
  date?: string;
  tags?: string[];
  minutes?: number;
  searchText: string;
};

export function RepoIndex({ items, categories }: { items: RepoIndexItem[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "전체" && item.category !== category) return false;
      if (!q) return true;
      return item.searchText.toLowerCase().includes(q);
    });
  }, [items, query, category]);

  return (
    <div>
      <section aria-label="Repo 색인" className="mb-12 rounded-2xl border border-line bg-card p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-black">색인</h2>
          <p className="text-sm text-muted">
            전체 {items.length}개 중 {filtered.length}개 표시
          </p>
        </div>
        <label className="mt-4 block">
          <span className="sr-only">Repo 검색</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="제목·내용·태그로 검색 (예: 폴더봇, 에이전트, Supabase)"
            className="w-full rounded-xl border border-line bg-background px-4 py-3 text-base outline-none transition placeholder:text-muted focus:border-accent"
          />
        </label>
        <div className="mt-3 flex flex-wrap gap-2">
          {["전체", ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
                category === cat
                  ? "bg-accent text-white"
                  : "bg-accent-soft text-accent hover:opacity-80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-line bg-card p-6 text-muted">
          검색 결과가 없습니다. 다른 단어로 찾아보세요.
        </p>
      ) : (
        <div className="space-y-12">
          {categories.map((cat) => {
            const group = filtered.filter((item) => item.category === cat);
            if (!group.length) return null;
            return (
              <section key={cat}>
                <h2 className="mb-4 flex items-baseline gap-2 text-sm font-bold uppercase tracking-wide text-accent">
                  {cat}
                  <span className="text-xs font-normal normal-case text-muted">{group.length}개</span>
                </h2>
                <div className="grid gap-3 md:grid-cols-2">
                  {group.map((item) => (
                    <article key={item.id} className="flex flex-col rounded-xl border border-line bg-card p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          {item.external ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-bold hover:text-accent"
                            >
                              {item.title} <span className="text-muted">↗</span>
                            </a>
                          ) : (
                            <Link href={item.href} className="font-bold hover:text-accent">
                              {item.title}
                            </Link>
                          )}
                          <p className="mt-0.5 text-sm text-muted">{item.summary}</p>
                        </div>
                        {item.lesson && (
                          <Link
                            href={`/lectures/vibe-coding/lesson-${String(item.lesson).padStart(2, "0")}`}
                            className="shrink-0 rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-bold text-accent"
                          >
                            {item.lesson}강
                          </Link>
                        )}
                      </div>
                      {item.detail && <p className="mt-3 flex-1 text-sm leading-relaxed">{item.detail}</p>}
                      {item.install && (
                        <pre className="mt-3 overflow-x-auto rounded-lg bg-[#15171a] px-3 py-2 font-mono text-xs text-[#e6e6e6]">
                          {item.install}
                        </pre>
                      )}
                      {(item.date || item.tags?.length || item.minutes) && (
                        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted">
                          {item.date && (
                            <time dateTime={item.date} className="font-bold text-accent">
                              업로드 {item.date}
                            </time>
                          )}
                          {item.minutes && <span>약 {item.minutes}분</span>}
                          {item.tags?.map((tag) => (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => setQuery(tag)}
                              className="rounded-full bg-accent-soft px-2 py-0.5 font-bold text-accent"
                            >
                              #{tag}
                            </button>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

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
  thumbnail?: string;
  topic?: string;
  searchText: string;
};

export function RepoIndex({ items, categories }: { items: RepoIndexItem[]; categories: string[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체");
  const [tag, setTag] = useState("전체");
  const [topic, setTopic] = useState("전체");

  const tags = useMemo(
    () => [...new Set(items.flatMap((item) => item.tags ?? []))].sort((a, b) => a.localeCompare(b, "ko")),
    [items],
  );
  const topics = useMemo(
    () => [...new Set(items.map((item) => item.topic).filter(Boolean) as string[])],
    [items],
  );
  const countBy = (pick: (item: RepoIndexItem) => string[]) => {
    const counts = new Map<string, number>();
    for (const item of items) for (const key of pick(item)) counts.set(key, (counts.get(key) ?? 0) + 1);
    return counts;
  };
  const categoryCounts = countBy((item) => [item.category]);
  const tagCounts = countBy((item) => item.tags ?? []);
  const topicCounts = countBy((item) => (item.topic ? [item.topic] : []));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== "전체" && item.category !== category) return false;
      if (tag !== "전체" && !(item.tags ?? []).includes(tag)) return false;
      if (topic !== "전체" && item.topic !== topic) return false;
      if (!q) return true;
      return item.searchText.toLowerCase().includes(q);
    });
  }, [items, query, category, tag, topic]);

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
        <div className="mt-5 space-y-4">
          <ClassificationGroup
            label="카테고리별"
            values={categories}
            selected={category}
            counts={categoryCounts}
            total={items.length}
            onSelect={setCategory}
          />
          <ClassificationGroup
            label="주제별"
            values={topics}
            selected={topic}
            counts={topicCounts}
            total={items.length}
            onSelect={setTopic}
          />
          <ClassificationGroup
            label="태그별"
            values={tags}
            selected={tag}
            counts={tagCounts}
            total={items.length}
            onSelect={setTag}
            prefix="#"
          />
        </div>
        {(query || category !== "전체" || tag !== "전체" || topic !== "전체") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("전체");
              setTag("전체");
              setTopic("전체");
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
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {group.map((item) => (
                    <article key={item.id} className="flex flex-col rounded-xl border border-line bg-card p-5">
                      {item.thumbnail && (
                        <Link href={item.href} className="mb-4 block overflow-hidden rounded-lg border border-line">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={item.thumbnail} alt={`${item.title} 썸네일`} className="aspect-video w-full object-cover" loading="lazy" />
                        </Link>
                      )}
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
                              onClick={() => setTag(tag)}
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

function ClassificationGroup({
  label,
  values,
  selected,
  counts,
  total,
  onSelect,
  prefix = "",
}: {
  label: string;
  values: string[];
  selected: string;
  counts: Map<string, number>;
  total: number;
  onSelect: (value: string) => void;
  prefix?: string;
}) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-black uppercase tracking-wide text-muted">{label}</h3>
      <div className="flex flex-wrap gap-2">
        {["전체", ...values].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onSelect(value)}
            className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
              selected === value
                ? "bg-accent text-white"
                : "bg-accent-soft text-accent hover:opacity-80"
            }`}
          >
            {value === "전체" ? value : `${prefix}${value}`}{" "}
            <span className="opacity-70">{value === "전체" ? total : counts.get(value) ?? 0}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

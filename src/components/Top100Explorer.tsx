"use client";

import { useEffect, useMemo, useState } from "react";
import { TOP100, TOP100_CATEGORIES, type Top100Item } from "@/content/top100";
import { TOP100_BOOKMARK_KEY } from "@/lib/bookmarks";

type SortKey = "stars-desc" | "stars-asc" | "name";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "stars-desc", label: "스타 많은 순" },
  { key: "stars-asc", label: "스타 적은 순" },
  { key: "name", label: "이름 순" },
];

const BOOKMARK_KEY = TOP100_BOOKMARK_KEY;

function slugOf(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** 사용법 문자열 안의 `코드` 부분을 코드 스타일로 렌더링 */
function UsageText({ text }: { text: string }) {
  const parts = text.split(/`([^`]+)`/g);
  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <code
            key={index}
            className="rounded bg-background px-1.5 py-0.5 font-mono text-[13px] font-bold text-foreground"
          >
            {part}
          </code>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

async function shareLink(title: string, text: string, url: string): Promise<"shared" | "copied" | "failed"> {
  if (typeof navigator !== "undefined" && "share" in navigator) {
    try {
      await navigator.share({ title, text, url });
      return "shared";
    } catch {
      // 사용자가 공유를 취소했거나 지원이 불완전하면 복사로 폴백
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    return "failed";
  }
}

export function Top100Explorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("전체");
  const [sort, setSort] = useState<SortKey>("stars-desc");
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [bookmarkOnly, setBookmarkOnly] = useState(false);
  const [notice, setNotice] = useState("");
  // 1단계 상세는 기본 펼침, 접은 항목만 기록한다. 2단계 진짜 상세는 기본 접힘.
  const [collapsed, setCollapsed] = useState<string[]>([]);
  const [deepOpen, setDeepOpen] = useState<string[]>([]);
  const [defaultExpand, setDefaultExpand] = useState(true);

  const toggleDefaultExpand = () => {
    setDefaultExpand((prev) => {
      const next = !prev;
      setCollapsed(next ? [] : TOP100.map((item) => item.name));
      if (!next) setDeepOpen([]);
      return next;
    });
  };

  const toggleExpanded = (name: string) =>
    setCollapsed((prev) => (prev.includes(name) ? prev.filter((v) => v !== name) : [...prev, name]));
  const toggleDeep = (name: string) =>
    setDeepOpen((prev) => (prev.includes(name) ? prev.filter((v) => v !== name) : [...prev, name]));

  const deepNames = TOP100.filter((item) => item.deep).map((item) => item.name);
  const allDeepOpen = deepNames.length > 0 && deepNames.every((name) => deepOpen.includes(name));
  const toggleAllDeep = () => {
    if (allDeepOpen) {
      setDeepOpen([]);
      return;
    }
    // 2단계는 1단계 상세 안에 있으므로, 전체 열기 때는 1단계도 함께 펼친다.
    setDefaultExpand(true);
    setCollapsed([]);
    setDeepOpen(deepNames);
  };

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BOOKMARK_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setBookmarks(parsed.filter((v) => typeof v === "string"));
      }
    } catch {
      // 저장된 북마크를 읽지 못하면 빈 상태로 시작
    }
  }, []);

  const toggleBookmark = (name: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(name) ? prev.filter((v) => v !== name) : [...prev, name];
      try {
        window.localStorage.setItem(BOOKMARK_KEY, JSON.stringify(next));
      } catch {
        // 저장 실패 시에도 화면 상태는 유지
      }
      return next;
    });
  };

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2500);
  };

  const shareItem = async (item: Top100Item) => {
    const url = `${window.location.origin}/github/top100#${slugOf(item.name)}`;
    const result = await shareLink(
      `GitHub Top 100 · ${item.name}`,
      `${item.name} — ${item.what}\n설치: ${item.detail.install}\n사용법: ${item.detail.howto}`,
      url,
    );
    if (result === "copied") showNotice("항목 링크를 복사했습니다.");
    if (result === "failed") showNotice("링크 복사에 실패했습니다. 주소창의 주소를 복사해 주세요.");
  };

  const sharePage = async () => {
    const url = `${window.location.origin}/github/top100`;
    const result = await shareLink(
      "GitHub Top 100 · 바이브코딩 스쿨",
      "바이브코딩·AI 에이전트·개발 도구 저장소 100개, 분류·사용법·스타 수 정리",
      url,
    );
    if (result === "copied") showNotice("페이지 링크를 복사했습니다.");
    if (result === "failed") showNotice("링크 복사에 실패했습니다. 주소창의 주소를 복사해 주세요.");
  };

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
      if (bookmarkOnly && !bookmarks.includes(item.name)) return false;
      if (category !== "전체" && item.category !== category) return false;
      if (!q) return true;
      return [item.name, item.category, item.what, item.usage, item.detail.install, item.detail.features, item.detail.howto, item.detail.field, ...(item.deep?.highlights ?? []), item.deep?.requirements ?? "", ...(item.deep?.workflow ?? []), item.deep?.bestFor ?? "", item.deep?.cautions ?? "", item.deep?.license ?? ""].join(" ").toLowerCase().includes(q);
    });
    if (sort === "stars-desc") rows.sort((a, b) => b.stars - a.stars);
    if (sort === "stars-asc") rows.sort((a, b) => a.stars - b.stars);
    if (sort === "name") rows.sort((a, b) => a.name.localeCompare(b.name));
    return rows;
  }, [query, category, sort, bookmarkOnly, bookmarks]);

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
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <button
            type="button"
            onClick={() => setBookmarkOnly((v) => !v)}
            aria-pressed={bookmarkOnly}
            className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
              bookmarkOnly ? "bg-accent text-white" : "bg-accent-soft text-accent hover:opacity-80"
            }`}
          >
            ★ 북마크만 보기 <span className="opacity-70">{bookmarks.length}</span>
          </button>
          <button
            type="button"
            onClick={sharePage}
            className="rounded-full bg-accent-soft px-3 py-1.5 text-sm font-bold text-accent transition hover:opacity-80"
          >
            이 페이지 공유
          </button>
          <button
            type="button"
            onClick={toggleAllDeep}
            aria-pressed={allDeepOpen}
            className={`rounded-full px-3 py-1.5 text-sm font-bold transition hover:opacity-80 ${
              allDeepOpen ? "bg-accent text-white" : "bg-accent-soft text-accent"
            }`}
          >
            {allDeepOpen ? "2단계 상세 모두 닫기" : "2단계 상세 모두 열기"}
          </button>
          {(query || category !== "전체" || bookmarkOnly) && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCategory("전체");
                setBookmarkOnly(false);
              }}
              className="text-sm font-bold text-accent hover:underline"
            >
              검색·분류 초기화
            </button>
          )}
          {notice && (
            <span role="status" className="text-sm font-bold text-accent">
              {notice}
            </span>
          )}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          1단계 상세(설치 방법·주요 기능·사용법·분야별 특징)는 목록 위 「기본펼침」 토글로 한 번에 펼치고 접습니다. 2단계 상세는 위 「2단계 상세 모두 열기」로 한 번에 열거나, 각 항목 아래 「2단계 진짜 상세 열기」 버튼으로 하나씩 열 수 있습니다. 북마크는 이 브라우저에 저장되고, 오쌤 추천에 모여 보입니다.
        </p>
      </section>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-card px-5 py-3">
        <div>
          <p className="text-sm font-black">기본펼침</p>
          <p className="text-xs text-muted">켜면 1단계 상세를 모두 펼치고, 끄면 요약만 보여줍니다.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={defaultExpand}
          aria-label="기본펼침"
          onClick={toggleDefaultExpand}
          className={`relative h-8 w-16 shrink-0 rounded-full transition ${defaultExpand ? "bg-accent" : "bg-line"}`}
        >
          <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${defaultExpand ? "left-9" : "left-1"}`} />
          <span className={`absolute inset-y-0 flex items-center text-xs font-black ${defaultExpand ? "left-2 text-white" : "right-2 text-muted"}`}>
            {defaultExpand ? "ON" : "OFF"}
          </span>
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-line bg-card p-6 text-muted">
          {bookmarkOnly && bookmarks.length === 0
            ? "아직 북마크한 항목이 없습니다. 항목의 ★ 북마크 버튼을 눌러 모아 보세요."
            : "검색 결과가 없습니다. 다른 단어로 찾아보세요."}
        </p>
      ) : (
        <ol className="space-y-3">
          {filtered.map((item) => {
            const bookmarked = bookmarks.includes(item.name);
            return (
              <li
                key={item.name}
                id={slugOf(item.name)}
                className="scroll-mt-24 rounded-xl border border-line bg-card p-5"
              >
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
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => toggleExpanded(item.name)}
                    aria-expanded={!collapsed.includes(item.name)}
                    className="rounded-full bg-accent px-3 py-1.5 text-sm font-bold text-white transition hover:opacity-80"
                  >
                    {!collapsed.includes(item.name) ? "1단계 상세 접기" : "1단계 상세 펼치기 (설치·사용법)"}
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(item.name)}
                    aria-pressed={bookmarked}
                    className={`rounded-full px-3 py-1.5 text-sm font-bold transition ${
                      bookmarked ? "bg-accent text-white" : "bg-accent-soft text-accent hover:opacity-80"
                    }`}
                  >
                    {bookmarked ? "★ 북마크됨" : "☆ 북마크"}
                  </button>
                  <button
                    type="button"
                    onClick={() => shareItem(item)}
                    className="rounded-full bg-accent-soft px-3 py-1.5 text-sm font-bold text-accent transition hover:opacity-80"
                  >
                    공유
                  </button>
                </div>
                {!collapsed.includes(item.name) && (
                  <div className="mt-4 space-y-3 border-t border-line pt-4">
                    {(
                      [
                        ["설치 방법", item.detail.install],
                        ["주요 기능", item.detail.features],
                        ["사용법", item.detail.howto],
                        ["분야별 특징", item.detail.field],
                      ] as const
                    ).map(([label, text]) => (
                      <div key={label} className="flex items-start gap-2">
                        <span className="mt-0.5 w-24 shrink-0 rounded bg-accent px-1.5 py-0.5 text-center text-xs font-black text-white">
                          {label}
                        </span>
                        <p className="text-sm leading-relaxed">
                          <UsageText text={text} />
                        </p>
                      </div>
                    ))}
                    {item.deep && (
                      <div className="rounded-xl border border-line bg-background p-4">
                        <button
                          type="button"
                          onClick={() => toggleDeep(item.name)}
                          aria-expanded={deepOpen.includes(item.name)}
                          className="w-full rounded-xl bg-accent px-4 py-3 text-base font-black text-white transition hover:opacity-80 sm:w-auto sm:min-w-64"
                        >
                          {deepOpen.includes(item.name) ? "2단계 진짜 상세 접기 ▲" : "2단계 진짜 상세 열기 ▼"}
                        </button>
                        {deepOpen.includes(item.name) && (
                          <div className="mt-4 space-y-4">
                            <div>
                              <h3 className="text-sm font-black">핵심 기능</h3>
                              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
                                {item.deep.highlights.map((text) => (
                                  <li key={text}><UsageText text={text} /></li>
                                ))}
                              </ul>
                            </div>
                            {(
                              [
                                ["설치 요구 사항·예시", item.deep.requirements],
                                ["적합한 경우", item.deep.bestFor],
                                ["주의점", item.deep.cautions],
                                ["라이선스", item.deep.license],
                              ] as const
                            ).map(([label, text]) => (
                              <div key={label} className="flex items-start gap-2">
                                <span className="mt-0.5 w-28 shrink-0 rounded bg-accent px-1.5 py-0.5 text-center text-xs font-black text-white">{label}</span>
                                <p className="text-sm leading-relaxed"><UsageText text={text} /></p>
                              </div>
                            ))}
                            <div>
                              <h3 className="text-sm font-black">사용 흐름</h3>
                              <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed">
                                {item.deep.workflow.map((text) => (
                                  <li key={text}><UsageText text={text} /></li>
                                ))}
                              </ol>
                            </div>
                            <p className="text-xs text-muted">
                              확인 상태: {item.deep.confidence} · 출처:{" "}
                              <a href={item.deep.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-accent hover:underline">README·공식 문서</a>
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                    <p className="text-xs text-muted">
                      자세한 설정은{" "}
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-bold text-accent hover:underline">
                        저장소 README
                      </a>
                      를 확인하세요.
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

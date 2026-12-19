"use client";

import { useEffect, useMemo, useState } from "react";
import {
  TOP100_BOOKMARK_KEY,
  WEEKLY_BOOKMARK_KEY,
  fetchGithubRepoInfo,
  parseGithubRepo,
  readCustomRepos,
  readStringList,
  writeCustomRepos,
  writeStringList,
  type CustomRepo,
} from "@/lib/bookmarks";
import type { WeeklyRepoItem } from "@/components/WeeklyBookmarkList";

export type Top100BookmarkCandidate = {
  name: string;
  url: string;
  category: string;
  what: string;
  stars: number;
};

type BookmarkedEntry = {
  name: string;
  url: string;
  summary: string;
  sources: string[];
  stars?: number;
  category?: string;
};

export function OssaemRecommend({
  top100Items,
  weeklyItems,
}: {
  top100Items: Top100BookmarkCandidate[];
  weeklyItems: WeeklyRepoItem[];
}) {
  const [top100Bookmarks, setTop100Bookmarks] = useState<string[]>([]);
  const [weeklyBookmarks, setWeeklyBookmarks] = useState<string[]>([]);
  const [customRepos, setCustomRepos] = useState<CustomRepo[]>([]);
  const [urlInput, setUrlInput] = useState("");
  const [manualName, setManualName] = useState("");
  const [manualDescription, setManualDescription] = useState("");
  const [showManual, setShowManual] = useState(false);
  const [adding, setAdding] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setTop100Bookmarks(readStringList(TOP100_BOOKMARK_KEY));
    setWeeklyBookmarks(readStringList(WEEKLY_BOOKMARK_KEY));
    const saved = readCustomRepos();
    setCustomRepos(saved);
    // 저장된 항목의 기본정보(스타 등)를 최신으로 갱신
    saved.forEach((item) => {
      if (item.manual) return;
      const parsed = parseGithubRepo(item.url);
      if (!parsed) return;
      fetchGithubRepoInfo(parsed.owner, parsed.repo).then((fresh) => {
        if (!fresh) return;
        setCustomRepos((prev) => {
          const next = prev.map((r) => (r.name === item.name ? { ...fresh, addedAt: r.addedAt } : r));
          writeCustomRepos(next);
          return next;
        });
      });
    });
  }, []);

  const bookmarked = useMemo<BookmarkedEntry[]>(() => {
    const map = new Map<string, BookmarkedEntry>();
    for (const item of top100Items) {
      if (!top100Bookmarks.includes(item.name)) continue;
      map.set(item.name, {
        name: item.name,
        url: item.url,
        summary: item.what,
        sources: ["Top 100"],
        stars: item.stars,
        category: item.category,
      });
    }
    for (const item of weeklyItems) {
      if (!weeklyBookmarks.includes(item.name)) continue;
      const existing = map.get(item.name);
      if (existing) {
        existing.sources.push(`주간 Top 10 ${item.date}`);
      } else {
        map.set(item.name, {
          name: item.name,
          url: item.url,
          summary: item.summary,
          sources: [`주간 Top 10 ${item.date}`],
        });
      }
    }
    return [...map.values()];
  }, [top100Items, weeklyItems, top100Bookmarks, weeklyBookmarks]);

  const unbookmark = (name: string) => {
    const nextTop = top100Bookmarks.filter((n) => n !== name);
    const nextWeekly = weeklyBookmarks.filter((n) => n !== name);
    setTop100Bookmarks(nextTop);
    setWeeklyBookmarks(nextWeekly);
    writeStringList(TOP100_BOOKMARK_KEY, nextTop);
    writeStringList(WEEKLY_BOOKMARK_KEY, nextWeekly);
  };

  const addRepo = async () => {
    const parsed = parseGithubRepo(urlInput);
    if (!parsed) {
      setMessage("GitHub 주소 형식이 아닙니다. 예: https://github.com/owner/repo");
      setShowManual(true);
      return;
    }
    if (customRepos.some((r) => r.name.toLowerCase() === `${parsed.owner}/${parsed.repo}`.toLowerCase())) {
      setMessage("이미 목록에 있는 저장소입니다.");
      return;
    }
    setAdding(true);
    setMessage("저장소 기본정보를 가져오는 중입니다…");
    const info = await fetchGithubRepoInfo(parsed.owner, parsed.repo);
    setAdding(false);
    if (info) {
      const next = [info, ...customRepos];
      setCustomRepos(next);
      writeCustomRepos(next);
      setUrlInput("");
      setShowManual(false);
      setMessage(`${info.name} 기본정보를 가져와 추가했습니다.`);
    } else {
      setManualName(`${parsed.owner}/${parsed.repo}`);
      setShowManual(true);
      setMessage("기본정보를 가져오지 못했습니다. 이름·설명을 직접 입력해 추가하세요.");
    }
  };

  const addManual = () => {
    const parsed = parseGithubRepo(urlInput) ?? parseGithubRepo(manualName);
    const name = manualName.trim() || (parsed ? `${parsed.owner}/${parsed.repo}` : "");
    if (!name) {
      setMessage("저장소 이름을 입력하세요. 예: owner/repo");
      return;
    }
    if (customRepos.some((r) => r.name.toLowerCase() === name.toLowerCase())) {
      setMessage("이미 목록에 있는 저장소입니다.");
      return;
    }
    const item: CustomRepo = {
      name,
      url: parsed?.url ?? `https://github.com/${name}`,
      description: manualDescription.trim(),
      addedAt: new Date().toISOString().slice(0, 10),
      manual: true,
    };
    const next = [item, ...customRepos];
    setCustomRepos(next);
    writeCustomRepos(next);
    setUrlInput("");
    setManualName("");
    setManualDescription("");
    setShowManual(false);
    setMessage(`${name}을(를) 직접 입력으로 추가했습니다.`);
  };

  const removeCustom = (name: string) => {
    const next = customRepos.filter((r) => r.name !== name);
    setCustomRepos(next);
    writeCustomRepos(next);
  };

  return (
    <div className="mb-12 space-y-8">
      <section aria-label="GitHub 주소 추가" className="rounded-2xl border border-line bg-card p-5">
        <h3 className="text-lg font-black">GitHub 주소 추가</h3>
        <p className="mt-1 text-sm text-muted">
          저장소 주소를 넣으면 이름·설명·스타 수·언어·라이선스·최근 업데이트를 자동으로 가져와 오쌤 추천 목록에 추가합니다.
          추가한 항목과 북마크는 이 브라우저에 저장됩니다.
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            type="url"
            value={urlInput}
            onChange={(event) => setUrlInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") void addRepo();
            }}
            placeholder="https://github.com/owner/repo"
            className="w-full rounded-xl border border-line bg-background px-4 py-3 text-base outline-none transition placeholder:text-muted focus:border-accent"
          />
          <button
            type="button"
            onClick={() => void addRepo()}
            disabled={adding || !urlInput.trim()}
            className="shrink-0 rounded-xl bg-accent px-5 py-3 font-bold text-white transition hover:opacity-80 disabled:opacity-50"
          >
            {adding ? "가져오는 중…" : "목록에 추가"}
          </button>
        </div>
        {showManual && (
          <div className="mt-4 space-y-2 rounded-xl border border-line bg-background p-4">
            <p className="text-sm font-bold">수동 입력</p>
            <input
              type="text"
              value={manualName}
              onChange={(event) => setManualName(event.target.value)}
              placeholder="owner/repo"
              className="w-full rounded-xl border border-line bg-card px-4 py-2.5 text-base outline-none transition placeholder:text-muted focus:border-accent"
            />
            <input
              type="text"
              value={manualDescription}
              onChange={(event) => setManualDescription(event.target.value)}
              placeholder="한 줄 설명"
              className="w-full rounded-xl border border-line bg-card px-4 py-2.5 text-base outline-none transition placeholder:text-muted focus:border-accent"
            />
            <button
              type="button"
              onClick={addManual}
              className="rounded-xl bg-accent px-5 py-2.5 font-bold text-white transition hover:opacity-80"
            >
              직접 입력으로 추가
            </button>
          </div>
        )}
        {message && <p className="mt-3 text-sm font-bold text-accent">{message}</p>}
      </section>

      {customRepos.length > 0 && (
        <section aria-label="직접 추가한 저장소">
          <h3 className="mb-4 text-lg font-black">
            직접 추가한 저장소 <span className="text-sm font-normal text-muted">{customRepos.length}개</span>
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {customRepos.map((repo) => (
              <article key={repo.name} className="flex flex-col rounded-xl border border-line bg-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <a href={repo.url} target="_blank" rel="noopener noreferrer" className="break-all font-bold hover:text-accent">
                    {repo.name} <span className="text-muted">↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => removeCustom(repo.name)}
                    className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent hover:opacity-80"
                  >
                    삭제
                  </button>
                </div>
                {repo.description && <p className="mt-1 text-sm text-muted">{repo.description}</p>}
                <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                  {typeof repo.stars === "number" && <span>★ {repo.stars.toLocaleString("ko-KR")}</span>}
                  {typeof repo.forks === "number" && <span>포크 {repo.forks.toLocaleString("ko-KR")}</span>}
                  {repo.language && <span>{repo.language}</span>}
                  {repo.license && <span>{repo.license}</span>}
                  {repo.updatedAt && <span>최근 업데이트 {repo.updatedAt}</span>}
                  <span>추가 {repo.addedAt}</span>
                  {repo.manual && <span>수동 입력</span>}
                </dl>
                {repo.topics && repo.topics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {repo.topics.map((topic) => (
                      <span key={topic} className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent">
                        #{topic}
                      </span>
                    ))}
                  </div>
                )}
                {repo.homepage && (
                  <a href={repo.homepage} target="_blank" rel="noopener noreferrer" className="mt-3 break-all text-sm font-bold text-accent hover:underline">
                    홈페이지 ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      <section aria-label="북마크한 항목">
        <h3 className="mb-4 text-lg font-black">
          북마크한 항목 <span className="text-sm font-normal text-muted">{bookmarked.length}개 · 주간 Top 10과 Top 100에서 모음</span>
        </h3>
        {bookmarked.length === 0 ? (
          <p className="rounded-xl border border-line bg-card p-6 text-muted">
            아직 북마크한 항목이 없습니다. 주간 Top 10이나 Top 100에서 ☆ 북마크를 누르면 여기에 모입니다.
          </p>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {bookmarked.map((item) => (
              <article key={item.name} className="flex flex-col rounded-xl border border-line bg-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="break-all font-bold hover:text-accent">
                    {item.name} <span className="text-muted">↗</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => unbookmark(item.name)}
                    aria-pressed
                    className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-white hover:opacity-80"
                  >
                    ★ 북마크됨
                  </button>
                </div>
                {item.summary && <p className="mt-1 text-sm text-muted">{item.summary}</p>}
                <div className="mt-3 flex flex-wrap gap-1.5 text-xs">
                  {item.sources.map((source) => (
                    <span key={source} className="rounded-full bg-accent-soft px-2 py-0.5 font-bold text-accent">
                      {source}
                    </span>
                  ))}
                  {item.category && <span className="rounded-full bg-accent-soft px-2 py-0.5 font-bold text-accent">{item.category}</span>}
                  {typeof item.stars === "number" && (
                    <span className="px-1 py-0.5 font-bold text-muted">★ {item.stars.toLocaleString("ko-KR")}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

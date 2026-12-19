"use client";

import { WEEKLY_BOOKMARK_KEY, parseStringList } from "@/lib/bookmarks";
import { useStoredList } from "@/lib/useStoredList";

export type WeeklyRepoItem = { name: string; url: string; summary: string; date: string };

export function WeeklyBookmarkList({ items }: { items: WeeklyRepoItem[] }) {
  const [bookmarks, setBookmarks] = useStoredList(WEEKLY_BOOKMARK_KEY, parseStringList);

  const toggle = (name: string) => {
    setBookmarks(bookmarks.includes(name) ? bookmarks.filter((n) => n !== name) : [...bookmarks, name]);
  };

  if (!items.length) return null;

  return (
    <div className="mt-4">
      <p className="text-sm font-bold text-muted">이 주의 저장소 북마크 — 북마크한 항목은 오쌤 추천에 모입니다</p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {items.map((item) => {
          const bookmarked = bookmarks.includes(item.name);
          return (
            <li key={item.name} className="flex items-start justify-between gap-2 rounded-lg border border-line bg-background px-3 py-2">
              <div className="min-w-0">
                <a href={item.url} target="_blank" rel="noopener noreferrer" className="break-all text-sm font-bold hover:text-accent">
                  {item.name} <span className="text-muted">↗</span>
                </a>
                {item.summary && <p className="mt-0.5 line-clamp-2 text-xs text-muted">{item.summary}</p>}
              </div>
              <button
                type="button"
                onClick={() => toggle(item.name)}
                aria-pressed={bookmarked}
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                  bookmarked ? "bg-accent text-white" : "bg-accent-soft text-accent hover:opacity-80"
                }`}
              >
                {bookmarked ? "★ 북마크됨" : "☆ 북마크"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

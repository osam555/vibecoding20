import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { KeywordChips } from "@/components/KeywordChips";
import { RECOMMENDED_KEYWORDS, relatedKeywords, searchSite, type SearchResult } from "@/lib/search";

export const metadata: Metadata = {
  title: "사이트 검색",
  description: "대충영어 코딩스쿨 강좌·질의응답·구축사례·스킬·GitHub 항목을 키워드로 검색합니다.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

const KIND_ORDER: SearchResult["kind"][] = ["질의응답", "강좌", "개별 강의", "구축사례", "스킬", "GitHub"];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();
  const results = searchSite(query);
  const chips = query ? relatedKeywords(query) : [...RECOMMENDED_KEYWORDS];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-3xl font-black tracking-tight">사이트 검색</h1>
      <p className="mt-2 text-muted">강좌, 질의응답, 구축사례, 스킬, GitHub 항목을 한 번에 찾습니다.</p>
      <form action="/search" method="get" className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="site-search">사이트 검색</label>
        <input
          id="site-search"
          name="q"
          type="search"
          defaultValue={query}
          list="search-keywords"
          placeholder="검색어 — 예: 무손실, 소리영작, JBL, 카톡"
          className="min-h-[52px] flex-1 rounded-xl border border-line bg-card px-4 text-base outline-none focus:border-accent"
        />
        <datalist id="search-keywords">
          {chips.map((k) => (
            <option key={k} value={k} />
          ))}
        </datalist>
        <button type="submit" className="min-h-[52px] rounded-xl bg-accent px-6 text-base font-black text-white transition hover:opacity-90">
          찾기
        </button>
      </form>

      <KeywordChips keywords={chips} title={query ? "관련 키워드" : "인기·추천 키워드"} />

      {query && (
        <p className="mt-8 text-base font-bold" role="status">
          “{query}” 검색 결과 {results.length}개
        </p>
      )}

      {query && results.length === 0 && (
        <div className="mt-6 rounded-2xl border border-line bg-card p-8 text-center">
          <p className="text-base leading-relaxed text-muted">찾는 내용이 없습니다. 아래 추천 키워드로 다시 찾아보세요.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {RECOMMENDED_KEYWORDS.map((k) => (
              <Link key={k} href={`/search?q=${encodeURIComponent(k)}`} className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-background px-4 py-2 text-sm font-bold text-muted hover:border-accent hover:text-accent">
                {k}
              </Link>
            ))}
          </div>
        </div>
      )}

      {KIND_ORDER.map((kind) => {
        const items = results.filter((r) => r.kind === kind);
        if (!items.length) return null;
        return (
          <section key={kind} className="mt-10">
            <h2 className="text-xl font-black tracking-tight">{kind} {items.length}개</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {items.map((r) => (
                <Link key={r.href} href={r.href} className="group flex gap-4 rounded-2xl border border-line bg-card p-4 transition hover:border-accent">
                  {r.image && (
                    <span className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg border border-line">
                      <Image src={r.image} alt="" fill className="object-cover" sizes="128px" />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block font-black leading-snug group-hover:text-accent">{r.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{r.description}</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

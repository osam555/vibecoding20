import { COURSES } from "@/lib/courses";
import { getAllLessons } from "@/lib/lessons";
import { CASES } from "@/lib/cases";
import { loadCollection, type RepoDoc, type Skill } from "@/lib/content";

/** 실제 콘텐츠가 있는 추천 키워드만 (결과 0건 키워드 방지) */
export const RECOMMENDED_KEYWORDS = [
  "무손실",
  "소리영작",
  "청각나이",
  "카톡 자동화",
  "쇼츠",
  "홈페이지",
  "속청",
  "대충영어 5단계",
  "DAC 동글",
  "JBL Charge 6",
] as const;

const SYNONYMS: Record<string, string[]> = {
  무손실: ["무손실", "하이레졸루션", "hi-res", "hires", "wav"],
  하이레졸루션: ["하이레졸루션", "무손실", "hi-res", "hires"],
  "hi-res": ["hi-res", "하이레졸루션", "무손실"],
  카톡: ["카톡", "카카오톡"],
  카카오톡: ["카카오톡", "카톡"],
  속청: ["속청", "배속"],
};

export function normalizeQuery(q: string): string {
  return q.toLowerCase().replace(/\s+/g, "");
}

export function queryTerms(q: string): string[] {
  const raw = q.trim().toLowerCase();
  const terms = new Set<string>([normalizeQuery(raw)]);
  for (const [key, syns] of Object.entries(SYNONYMS)) {
    if (raw.includes(key)) syns.forEach((s) => terms.add(normalizeQuery(s)));
  }
  return [...terms].filter(Boolean);
}

export function matchesQuery(haystack: string, q: string): boolean {
  const hay = normalizeQuery(haystack);
  return queryTerms(q).some((term) => hay.includes(term));
}

export type SearchResult = {
  kind: "질의응답" | "강좌" | "개별 강의" | "구축사례" | "스킬" | "GitHub";
  title: string;
  description: string;
  href: string;
  image?: string;
};

export function searchSite(q: string): SearchResult[] {
  if (!q.trim()) return [];
  const results: SearchResult[] = [];
  for (const c of COURSES) {
    const hay = `${c.title} ${c.tagline} ${c.description} ${c.level} ${(c.keywords ?? []).join(" ")} ${(c.highlights ?? []).join(" ")}`;
    if (matchesQuery(hay, q)) {
      results.push({
        kind: c.track === "qa" ? "질의응답" : "강좌",
        title: c.title,
        description: c.tagline,
        href: `/lectures/${c.slug}`,
        image: c.ogImage,
      });
    }
    for (const l of getAllLessons(c.slug)) {
      const lessonHay = `${l.title} ${l.subtitle} ${l.goal} ${l.content.slice(0, 4000)}`;
      if (matchesQuery(lessonHay, q)) {
        results.push({
          kind: c.track === "qa" ? "질의응답" : "개별 강의",
          title: `${l.title}`,
          description: `${c.title} · ${l.subtitle}`,
          href: `/lectures/${c.slug}/${l.slug}`,
          image: c.ogImage,
        });
      }
    }
  }
  for (const c of CASES) {
    if (matchesQuery(`${c.title} ${JSON.stringify(c)}`, q)) {
      results.push({
        kind: "구축사례",
        title: c.title,
        description: "홈피 구축사례",
        href: `/homepage/${c.slug}`,
        image: c.cover,
      });
    }
  }
  for (const s of loadCollection<Skill>("skills")) {
    if (matchesQuery(`${s.title} ${s.summary} ${s.category} ${s.content.slice(0, 2000)}`, q)) {
      results.push({ kind: "스킬", title: s.title, description: s.summary, href: `/skills/${s.slug}` });
    }
  }
  for (const r of loadCollection<RepoDoc>("repos")) {
    const title = (r as { title?: string }).title ?? r.slug;
    if (matchesQuery(`${title} ${r.slug} ${r.content.slice(0, 2000)}`, q)) {
      results.push({ kind: "GitHub", title, description: "GitHub 추천 항목", href: `/github/${r.slug}` });
    }
  }
  // 같은 주소 중복 제거
  const seen = new Set<string>();
  return results.filter((r) => (seen.has(r.href) ? false : (seen.add(r.href), true)));
}

/** 입력 중 관련 키워드 자동완성 후보 */
export function relatedKeywords(q: string): string[] {
  const all = new Set<string>([...RECOMMENDED_KEYWORDS]);
  for (const c of COURSES) (c.keywords ?? []).forEach((k) => all.add(k));
  const raw = q.trim();
  if (!raw) return [...RECOMMENDED_KEYWORDS];
  const hit = [...all].filter((k) => matchesQuery(k, raw) || normalizeQuery(k).includes(normalizeQuery(raw)));
  const rest = [...all].filter((k) => !hit.includes(k));
  return [...hit, ...rest].slice(0, 10);
}

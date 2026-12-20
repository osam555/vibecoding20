import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type Doc<T> = { slug: string; content: string } & T;

const ROOT = path.join(process.cwd(), "src/content");

/** 영어 별칭 태그를 한글 태그로 접는다. 고유명사·약어(Claude Code, MCP 등)는 그대로 둔다. */
const TAG_ALIASES: Record<string, string> = {
  openbot: "오픈봇",
  "folder bot": "폴더봇",
  "github top 10": "주간",
  "ai agent": "AI 에이전트",
  agent: "에이전트",
  "agent management": "에이전트 관리",
  "coding agent": "코딩 에이전트",
  automation: "자동화",
  "web development": "웹 개발",
  testing: "테스트",
  learning: "학습 자료",
  memory: "메모리",
  "browser automation": "브라우저 자동화",
  "media generation": "미디어 생성",
  "local llm": "로컬 LLM",
  "open source": "오픈소스",
  "developer tools": "개발 도구",
  "vibe coding": "바이브코딩",
  weekly: "주간",
  skills: "스킬",
};

export function normalizeTags(tags: unknown, category?: unknown): string[] | undefined {
  if (!Array.isArray(tags)) return undefined;
  const out: string[] = [];
  for (const raw of tags) {
    if (typeof raw !== "string") continue;
    const tag = TAG_ALIASES[raw.trim().toLowerCase()] ?? raw.trim();
    if (!tag || tag === category || out.includes(tag)) continue;
    out.push(tag);
  }
  return out;
}


/** Reads every markdown file in src/content/<dir>, sorted by `order` then slug. */
export function loadCollection<T extends { order?: number }>(dir: string): Doc<T>[] {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(full, f), "utf8"));
      const tags = normalizeTags((data as { tags?: unknown }).tags, (data as { category?: unknown }).category);
      return { slug: f.replace(/\.md$/, ""), content, ...(data as T), ...(tags ? { tags } : {}) };
    })
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.slug.localeCompare(b.slug));
}

export function loadDoc<T extends { order?: number }>(dir: string, slug: string): Doc<T> | undefined {
  return loadCollection<T>(dir).find((d) => d.slug === slug);
}

export type RepoDoc = {
  title: string;
  summary: string;
  category: string;
  date: string;
  tags?: string[];
  repoUrl?: string;
  youtubeUrl?: string;
  ogImage?: string;
  order?: number;
  minutes?: number;
};
export type Skill = { title: string; summary: string; category: string; order?: number; minutes?: number };
export type Tip = { title: string; category: string; order?: number };
export type Idea = {
  title: string;
  summary: string;
  level: "입문" | "중급";
  days: number;
  stack: string[];
  order?: number;
};

export const SKILL_CATEGORIES = ["설치·설정", "워크플로", "메모리·규칙", "외부 연동"] as const;

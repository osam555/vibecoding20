import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { loadCollection, loadDoc, type RepoDoc } from "@/lib/content";
import { Markdown } from "@/components/Markdown";
import { WeeklyBookmarkList, type WeeklyRepoItem } from "@/components/WeeklyBookmarkList";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return loadCollection<RepoDoc>("repos")
    .filter((doc) => doc.category !== "GitHub Top 100")
    .map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = loadDoc<RepoDoc>("repos", slug);
  return doc ? { title: doc.title, description: doc.summary } : {};
}

export default async function GithubDocPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const doc = loadDoc<RepoDoc>("repos", slug);
  if (!doc || doc.category === "GitHub Top 100") notFound();
  const weeklyItems: WeeklyRepoItem[] =
    doc.category === "주간 Top 10"
      ? [...doc.content.matchAll(/\[([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\]\((https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\)\s*\|\s*([^|]+)\|/g)].map(
          (match) => ({ name: match[1], url: match[2], summary: match[3].trim(), date: doc.date }),
        )
      : [];
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <nav className="text-sm text-muted">
        <Link href="/github" className="hover:text-foreground">← GitHub</Link>
        <span className="mx-2">·</span>
        <span>{doc.category}</span>
      </nav>
      <header className="mt-6 border-b border-line pb-8">
        <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">{doc.title}</h1>
        <p className="mt-3 text-lg text-muted">{doc.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
          <time dateTime={doc.date} className="font-bold text-accent">
            업로드 {doc.date}
          </time>
          {doc.minutes && <span>· 약 {doc.minutes}분</span>}
          {doc.tags?.map((tag) => (
            <span key={tag} className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent">
              #{tag}
            </span>
          ))}
          {doc.repoUrl && (
            <a
              href={doc.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold hover:text-accent"
            >
              공식 저장소 ↗
            </a>
          )}
        </div>
      </header>
      {weeklyItems.length > 0 && (
        <div className="mt-8 rounded-2xl border border-line bg-card p-5">
          <WeeklyBookmarkList items={weeklyItems} />
        </div>
      )}
      <div className="mt-8">
        <Markdown>{doc.content}</Markdown>
      </div>
    </article>
  );
}

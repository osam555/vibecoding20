import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/scene/PageHeader";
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
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.summary,
    ...(doc.ogImage
      ? {
          openGraph: {
            title: doc.title,
            description: doc.summary,
            url: `https://vibecoding20.vercel.app/github/${doc.slug}`,
            siteName: "대충영어 코딩스쿨",
            images: [{ url: doc.ogImage, width: 1280, height: 720, alt: doc.title }],
            locale: "ko_KR",
            type: "article",
          },
          twitter: {
            card: "summary_large_image",
            title: doc.title,
            description: doc.summary,
            images: [doc.ogImage],
          },
        }
      : {}),
  };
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
  const youtubeId = doc.youtubeUrl?.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,})/)?.[1];
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <nav className="text-sm text-muted">
        <Link href="/github" className="hover:text-foreground">← GitHub</Link>
        <span className="mx-2">·</span>
        <span>{doc.category}</span>
      </nav>
      <PageHeader className="mt-6">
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
      </PageHeader>
      {youtubeId && (
        <section aria-label="원본 영상" className="mt-8">
          <p className="mb-3 rounded-xl border border-line bg-card px-4 py-3 text-sm leading-relaxed">
            이 글은 아래 유튜브 영상을 보고 만든 정리입니다. 설치·시연 장면은 원본 영상으로 확인하세요.
          </p>
          <div className="aspect-video overflow-hidden rounded-2xl border border-line bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
              title={doc.title}
              className="h-full w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p className="mt-2 text-sm text-muted">
            원본 영상:{" "}
            <a href={doc.youtubeUrl} target="_blank" rel="noopener noreferrer" className="font-bold hover:text-accent">
              유튜브에서 보기 ↗
            </a>
          </p>
        </section>
      )}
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

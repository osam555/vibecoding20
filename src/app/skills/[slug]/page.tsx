import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/scene/PageHeader";
import { ShareButtons } from "@/components/ShareButtons";
import { notFound } from "next/navigation";
import { loadCollection, loadDoc, type Skill } from "@/lib/content";
import { Markdown } from "@/components/Markdown";
import { PAGE_IMAGES, shareMetadata } from "@/lib/share";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return loadCollection<Skill>("skills").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const doc = loadDoc<Skill>("skills", slug);
  if (!doc) return {};
  return {
    title: doc.title,
    description: doc.summary,
    ...shareMetadata({ title: doc.title, description: doc.summary, path: `/skills/${slug}`, image: PAGE_IMAGES.skills }),
  };
}

export default async function SkillPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const doc = loadDoc<Skill>("skills", slug);
  if (!doc) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <nav className="text-sm text-muted">
        <Link href="/skills" className="hover:text-foreground">← 스킬</Link>
        <span className="mx-2">·</span>
        <span>{doc.category}</span>
      </nav>
      <PageHeader className="mt-6">
        <h1 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">{doc.title}</h1>
        <p className="mt-3 text-lg text-muted">{doc.summary}</p>
      <ShareButtons title={doc.title} description={doc.summary} path={`/skills/${slug}`} />
      </PageHeader>
      <div className="mt-8">
        <Markdown>{doc.content}</Markdown>
      </div>
    </article>
  );
}

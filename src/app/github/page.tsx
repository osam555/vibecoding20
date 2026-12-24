import type { Metadata } from "next";
import Link from "next/link";
import { REPOS, REPO_CATEGORIES } from "@/content/repos";
import { TOP100, TOP100_CATEGORIES, TOP100_UPDATED } from "@/content/top100";
import { loadCollection, type RepoDoc } from "@/lib/content";
import { RepoIndex, type RepoIndexItem } from "@/components/RepoIndex";
import { SectionHeader } from "@/components/SectionHeader";
import { OssaemRecommend } from "@/components/OssaemRecommend";
import { WeeklyBookmarkList, type WeeklyRepoItem } from "@/components/WeeklyBookmarkList";

export const metadata: Metadata = {
  title: "GitHub 추천 오픈소스",
  description: "오쌤 추천, 주간 GitHub Top 10 아카이브, GitHub Top 100 전용 페이지. 북마크 모아보기와 GitHub 주소 추가, 제목·내용·태그 검색과 카테고리·태그·주제별 분류 색인 포함",
  openGraph: {
    title: "GitHub 추천 오픈소스 · 대충영어 코딩스쿨",
    description: "오쌤 추천, 주간 GitHub Top 10 아카이브, GitHub Top 100 전용 페이지. 북마크 모아보기와 GitHub 주소 추가, 제목·내용·태그 검색과 카테고리·태그·주제별 분류 색인 포함",
    url: "https://vibecoding20.vercel.app/github",
    siteName: "대충영어 코딩스쿨",
    images: [{ url: "/hero-webapp.jpg", width: 1200, height: 630, alt: "대충영어 코딩스쿨 GitHub 추천 오픈소스" }],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GitHub 추천 오픈소스 · 대충영어 코딩스쿨",
    description: "오쌤 추천, 주간 GitHub Top 10 아카이브, GitHub Top 100 전용 페이지. 북마크 모아보기와 GitHub 주소 추가, 제목·내용·태그 검색과 카테고리·태그·주제별 분류 색인 포함",
    images: ["/hero-webapp.jpg"],
  },
};

export default function GithubPage() {
  const docs = loadCollection<RepoDoc>("repos").filter((doc) => doc.category !== "GitHub Top 100");
  const weeklyDocs = docs
    .filter((doc) => doc.category === "주간 Top 10")
    .sort((a, b) => b.date.localeCompare(a.date));
  const toolDocs = docs.filter((doc) => doc.category !== "주간 Top 10");
  const categories = [...REPO_CATEGORIES, ...toolDocs.map((d) => d.category)].filter(
    (cat, index, all) => all.indexOf(cat) === index,
  );

  const topicByCategory: Record<string, string> = {
    "기본 스택": "웹 개발",
    "화면·디자인": "디자인",
    "데이터·인증": "데이터·백엔드",
    "품질·자동화": "자동화·품질",
    "배우기": "학습 자료",
    "에이전트 도구": "에이전트 관리",
  };
  const items: RepoIndexItem[] = [
    ...toolDocs.map((doc) => ({
      id: `doc-${doc.slug}`,
      title: doc.title,
      href: `/github/${doc.slug}`,
      category: doc.category,
      summary: doc.summary,
      date: doc.date,
      tags: doc.tags,
      minutes: doc.minutes,
      thumbnail: doc.ogImage,
      topic: topicByCategory[doc.category] ?? doc.category,
      searchText: [doc.title, doc.summary, doc.category, doc.date, ...(doc.tags ?? []), doc.content].join(" "),
    })),
    ...REPOS.map((repo) => ({
      id: `repo-${repo.name}`,
      title: repo.name,
      href: repo.url,
      external: true,
      category: repo.category,
      summary: repo.what,
      detail: repo.why,
      install: repo.install,
      lesson: repo.lesson,
      topic: topicByCategory[repo.category] ?? repo.category,
      searchText: [repo.name, repo.what, repo.why, repo.category, repo.install ?? ""].join(" "),
    })),
  ];

  const weeklyItems: WeeklyRepoItem[] = weeklyDocs.flatMap((doc) =>
    [...doc.content.matchAll(/\[([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\]\((https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)\)\s*\|\s*([^|]+)\|/g)].map(
      (match) => ({ name: match[1], url: match[2], summary: match[3].trim(), date: doc.date }),
    ),
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <SectionHeader
        scene="github"
        eyebrow="GitHub"
        title="추천 오픈소스"
        description="강의에서 실제로 쓰는 도구와, 20강 이후 필요해질 도구를 골랐습니다. 오쌤 추천, 매주 쌓이는 주간 Top 10, 찾아보기 좋은 Top 100으로 나눠 정리했습니다. 주간 Top 10과 Top 100에서 북마크한 항목은 오쌤 추천에 모이고, GitHub 주소를 넣어 직접 추가할 수도 있습니다."
      />

      <nav aria-label="GitHub 섹션" className="mb-12 grid gap-3 sm:grid-cols-3">
        <a href="#tools" className="sc-card rounded-2xl border border-line bg-card p-5 hover:border-accent">
          <p className="font-black">오쌤 추천</p>
          <p className="mt-1 text-sm text-muted">북마크 모아보기·주소 추가와 강의에서 쓰는 오픈소스 {items.length}개</p>
        </a>
        <a href="#weekly" className="sc-card rounded-2xl border border-line bg-card p-5 hover:border-accent">
          <p className="font-black">주간 Top 10</p>
          <p className="mt-1 text-sm text-muted">매주 스타가 많이 늘어난 저장소 아카이브 {weeklyDocs.length}편</p>
        </a>
        <Link href="/github/top100" className="sc-card rounded-2xl border border-line bg-card p-5 hover:border-accent">
          <p className="font-black">GitHub Top 100</p>
          <p className="mt-1 text-sm text-muted">
            {TOP100_CATEGORIES.length}개 분류 {TOP100.length}개, 분류 탭·검색·스타 정렬 ({TOP100_UPDATED} 확인)
          </p>
        </Link>
      </nav>

      <section id="tools" aria-label="오쌤 추천" className="scroll-mt-24">
        <h2 className="mb-6 text-2xl font-black tracking-tight">오쌤 추천</h2>
        <OssaemRecommend
          top100Items={TOP100.map((item) => ({
            name: item.name,
            url: item.url,
            category: item.category,
            what: item.what,
            stars: item.stars,
          }))}
          weeklyItems={weeklyItems}
        />
        <RepoIndex items={items} categories={categories} />
      </section>

      <section id="weekly" aria-label="주간 Top 10" className="mt-16 scroll-mt-24">
        <h2 className="mb-2 text-2xl font-black tracking-tight">주간 Top 10</h2>
        <p className="mb-6 text-muted">매주 토요일, 그 주에 스타가 많이 늘어난 저장소 중 바이브코딩·AI 에이전트·개발 도구 관련 10개를 골라 올립니다.</p>
        {weeklyDocs.length === 0 ? (
          <p className="rounded-xl border border-line bg-card p-6 text-muted">아직 주간 자료가 없습니다.</p>
        ) : (
          <ol className="space-y-3">
            {weeklyDocs.map((doc) => (
              <li key={doc.slug} className="rounded-xl border border-line bg-card p-5">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <time dateTime={doc.date} className="text-sm font-bold text-accent">
                    {doc.date}
                  </time>
                  <Link href={`/github/${doc.slug}`} className="font-bold hover:text-accent">
                    {doc.title}
                  </Link>
                </div>
                <p className="mt-1 text-sm text-muted">{doc.summary}</p>
                <WeeklyBookmarkList items={weeklyItems.filter((item) => item.date === doc.date)} />
              </li>
            ))}
          </ol>
        )}
      </section>

      <section aria-label="GitHub Top 100" className="mt-16 rounded-2xl border border-line bg-card p-6">
        <h2 className="text-2xl font-black tracking-tight">GitHub Top 100</h2>
        <p className="mt-2 text-muted">
          바이브코딩·AI 에이전트·개발 도구 관련 저장소 {TOP100.length}개를 {TOP100_CATEGORIES.length}개 분류로 나눠,
          한 줄 설명과 사용법, 스타 수까지 정리했습니다. 분류 탭·검색·스타 정렬로 찾아볼 수 있습니다.
        </p>
        <Link
          href="/github/top100"
          className="mt-4 inline-block rounded-full bg-accent px-5 py-2.5 font-bold text-white transition hover:opacity-80"
        >
          Top 100 찾아보기
        </Link>
      </section>
    </div>
  );
}

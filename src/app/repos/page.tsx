import type { Metadata } from "next";
import { REPOS, REPO_CATEGORIES } from "@/content/repos";
import { loadCollection, type RepoDoc } from "@/lib/content";
import { RepoIndex, type RepoIndexItem } from "@/components/RepoIndex";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "추천 오픈소스",
  description: "이 과정에서 쓰는 오픈소스와 다음 단계에 필요한 도구 모음. 제목·내용·태그 검색과 카테고리·태그·주제별 분류 색인 포함",
};

export default function ReposPage() {
  const docs = loadCollection<RepoDoc>("repos");
  const categories = [...REPO_CATEGORIES, ...docs.map((d) => d.category)].filter(
    (cat, index, all) => all.indexOf(cat) === index,
  );

  const topicByDocCategory: Record<string, string> = {
    "에이전트 도구": "에이전트 관리",
    "주간 Top 10": "주간 Top 10",
    "GitHub Top 100": "GitHub Top 100",
  };
  const topicByDocSlug: Record<string, string> = {
    "github-top100-agents": "에이전트 관리",
    "github-top100-context": "컨텍스트·메모리",
    "github-top100-media": "미디어·자동화",
    "github-top100-web": "웹 개발",
  };
  const topicByCategory: Record<string, string> = {
    "기본 스택": "웹 개발",
    "화면·디자인": "디자인",
    "데이터·인증": "데이터·백엔드",
    "품질·자동화": "자동화·품질",
    "배우기": "학습 자료",
  };
  const items: RepoIndexItem[] = [
    ...docs.map((doc) => ({
      id: `doc-${doc.slug}`,
      title: doc.title,
      href: `/repos/${doc.slug}`,
      category: doc.category,
      summary: doc.summary,
      date: doc.date,
      tags: doc.tags,
      minutes: doc.minutes,
      topic: topicByDocSlug[doc.slug] ?? topicByDocCategory[doc.category] ?? doc.category,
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

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <SectionHeader
        eyebrow="Repo"
        title="추천 오픈소스"
        description="강의에서 실제로 쓰는 도구와, 20강 이후 필요해질 도구를 골랐습니다. '왜 이걸 쓰는지'를 알면 AI에게 요청할 때 정확한 이름을 댈 수 있습니다. 아래 색인에서 제목·내용·태그로 찾고, 카테고리·태그·주제별로 분류해 볼 수 있습니다."
      />
      <RepoIndex items={items} categories={categories} />
    </div>
  );
}

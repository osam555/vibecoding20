import type { Metadata } from "next";
import Link from "next/link";
import { loadCollection, SKILL_CATEGORIES, type Skill } from "@/lib/content";
import { MOTION_PACKS, MOTION_SKILL_COUNT } from "@/content/motion";
import MotionSkillThumb from "@/components/MotionSkillThumb";
import { MOTION_REPO_CATEGORIES, MOTION_REPO_COUNT } from "@/content/motionRepos";
import MotionRepoThumb from "@/components/MotionRepoThumb";
import { SectionHeader } from "@/components/SectionHeader";
import { ShareButtons } from "@/components/ShareButtons";
import PackShowcase from "@/components/PackShowcase";
import SkillThumb from "@/components/SkillThumb";
import { renderedThumbSrc } from "@/content/motionThumbs";
import { PAGE_IMAGES, shareMetadata } from "@/lib/share";

const title = "모션 그래픽 스킬";
const description =
  "모션 그래픽 스킬 85개(iArt 56개와 영상 에이전트 스킬 29종)와 AI 코딩 도구 실전 가이드";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata({ title, description, path: "/skills", image: PAGE_IMAGES.skills }),
};

const TABS = [
  { key: "motion", label: "모션 그래픽", href: "/skills" },
  { key: "other", label: "기타 스킬", href: "/skills?tab=other" },
] as const;


export default async function SkillsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const active = tab === "other" ? "other" : "motion";
  const skills = loadCollection<Skill>("skills");

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <SectionHeader
        scene="skills"
        eyebrow="Skills"
        title="스킬"
        description="모션 그래픽 스킬과 AI 코딩 도구 실전 가이드를 모았습니다."
      />
      {/* 메인 탭: 모션 그래픽 / 기타 스킬 */}
      <div className="mb-10 flex gap-2 border-b border-line" role="tablist" aria-label="스킬 주제">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={t.href}
            role="tab"
            aria-selected={active === t.key}
            className={`-mb-px border-b-2 px-4 py-3 text-base font-black transition ${
              active === t.key
                ? "border-accent text-accent"
                : "border-transparent text-muted hover:text-foreground"
            }`}
          >
            {t.label}
            {t.key === "motion" && (
              <span className="ml-2 text-xs font-bold text-muted">{MOTION_SKILL_COUNT + MOTION_REPO_COUNT}개</span>
            )}
            {t.key === "other" && (
              <span className="ml-2 text-xs font-bold text-muted">{skills.length}편</span>
            )}
          </Link>
        ))}
      </div>

      {active === "motion" ? (
        <div className="space-y-14">
          <section className="rounded-xl border border-line bg-card p-5">
            <h2 className="font-black">모션 그래픽 스킬 {MOTION_SKILL_COUNT + MOTION_REPO_COUNT}개 · iArt {MOTION_SKILL_COUNT}개 + 영상 에이전트 스킬 {MOTION_REPO_COUNT}종</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              AI 코딩 에이전트에게 모션 그래픽·애니메이션·영상 제작을 가르치는 오픈소스 스킬 모음입니다.
              필요한 팩만 골라 설치하면 됩니다. Claude Code, Cursor, Codex 등에서 쓸 수 있고 MIT 라이선스입니다.
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <p>
                핵심 10개 한 번에:{" "}
                <code className="rounded bg-background px-2 py-1 font-mono text-[13px]">
                  npx skills add iart-ai/motion-skills
                </code>
              </p>
              <p>
                팩별로:{" "}
                <code className="rounded bg-background px-2 py-1 font-mono text-[13px]">
                  npx skills add iart-ai/&lt;팩 이름&gt;
                </code>
              </p>
              <p className="text-muted">
                설치 뒤에는 만들고 싶은 영상을 말로 설명하면 에이전트가 해당 스킬을 사용합니다.
              </p>
            </div>
            <p className="mt-4 text-xs text-muted">
              출처:{" "}
              <a
                href="https://www.iart.ai/skills"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-accent underline"
              >
                iArt.ai/skills
              </a>{" "}
              ·{" "}
              <a
                href="https://github.com/iart-ai/motion-skills"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-accent underline"
              >
                github.com/iart-ai/motion-skills
              </a>{" "}
              (2026-12-19 확인, 설명은 한국어로 요약)
            </p>
          </section>


          <section>
            <h2 className="text-xl font-black">🎬 모션 그래픽 · 영상 에이전트 스킬 전체 모음 {MOTION_REPO_COUNT}종</h2>
            <p className="mt-2 text-sm text-muted">2026-12-19 기준 GitHub 공식/유명 저장소입니다. 분류별로 골라 GitHub에서 설치·사용법을 확인하세요.</p>
          </section>
          {MOTION_REPO_CATEGORIES.map((cat) => (
            <section key={cat.slug} id={`motion-${cat.slug}`}>
              <h2 className="mb-1 text-lg font-black">{cat.title} <span className="text-xs font-normal text-muted">{cat.items.length}종</span></h2>
              <p className="mb-4 text-sm text-muted">{cat.subtitle}</p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item) => (
                  <article key={item.repo} className="sc-card overflow-hidden rounded-xl border border-line bg-card">
                    <a href={`https://github.com/${item.repo}`} target="_blank" rel="noopener noreferrer" className="block aspect-[8/3] w-full overflow-hidden bg-slate-900 outline-offset-[-3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent" aria-label={`${item.name} GitHub 열기`}>
                      <MotionRepoThumb name={item.name} repo={item.repo} motif={item.motif} category={cat.title} />
                    </a>
                    <div className="p-5">
                      <h3 className="font-bold"><a href={`https://github.com/${item.repo}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{item.name}</a></h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.desc}</p>
                      <p className="mt-3 text-xs font-bold text-accent">{item.note}</p>
                      <p className="mt-2 font-mono text-xs text-muted">github.com/{item.repo}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
          <section>
            <h2 className="text-xl font-black">iArt 모션 그래픽 스킬 {MOTION_SKILL_COUNT}개 · {MOTION_PACKS.length}개 팩</h2>
          </section>
          {MOTION_PACKS.map((pack) => (
            <section key={pack.slug} id={pack.slug}>
              <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start">
                <a
                  href={`https://github.com/iart-ai/${pack.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-line bg-card sm:w-64"
                  aria-label={`${pack.title} 실제 화면, iArt 저장소 열기`}
                >
                  <PackShowcase slug={pack.slug} title={pack.title} />
                </a>
                <div>
                  <h2 className="mb-1 flex flex-wrap items-baseline gap-2 text-lg font-black">
                    {pack.title}
                    <span className="text-xs font-normal text-muted">
                      {pack.audience} · 스킬 {pack.skills.length}개
                    </span>
                  </h2>
                  <p className="text-sm text-muted">
                    설치:{" "}
                    <code className="rounded bg-card px-2 py-0.5 font-mono text-[13px]">
                      npx skills add iart-ai/{pack.slug}
                    </code>
                  </p>
                  <p className="mt-2 text-xs text-muted">팩 썸네일은 iArt 실제 쇼케이스 화면입니다. 스킬 썸네일은 실제로 렌더한 화면(일부)이거나, 아직 렌더하지 못한 스킬은 하는 일을 도식화한 그림입니다.</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {pack.skills.map((s) => (
                  <article
                    key={`${pack.slug}-${s.name}`}
                    className="sc-card overflow-hidden rounded-xl border border-line bg-card"
                  >
                    <div className="aspect-[8/3] w-full overflow-hidden bg-slate-900">
                      {(() => {
                        const svg = <MotionSkillThumb packSlug={pack.slug} packTitle={pack.title} name={s.name} />;
                        const rendered = renderedThumbSrc(pack.slug, s.name);
                        return rendered ? (
                          <SkillThumb src={rendered} alt={`${s.name} 실제 렌더 화면`}>
                            {svg}
                          </SkillThumb>
                        ) : (
                          svg
                        );
                      })()}
                    </div>
                    <div className="p-5">
                      <h3 className="font-mono text-[15px] font-bold">{s.name}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.desc}</p>
                      <p className="mt-3 text-xs font-bold text-accent">활용 · {s.use}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="space-y-12">
          <p className="text-sm leading-relaxed text-muted">
            모션 그래픽 외의 스킬입니다. 설치부터 워크플로, 규칙 파일, 외부 도구 연결까지 한 편에 하나씩.
          </p>
          {SKILL_CATEGORIES.map((cat) => {
            const items = skills.filter((s) => s.category === cat);
            if (!items.length) return null;
            return (
              <section key={cat}>
                <h2 className="mb-4 flex items-baseline gap-2 text-sm font-bold uppercase tracking-wide text-accent">
                  {cat}
                  <span className="text-xs font-normal text-muted">{items.length}편</span>
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {items.map((s) => (
                    <article
                      key={s.slug}
                      className="sc-card group rounded-xl border border-line bg-card p-5 hover:border-accent"
                    >
                      <Link href={`/skills/${s.slug}`} className="block">
                        <h3 className="font-bold group-hover:text-accent">{s.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.summary}</p>
                        {s.minutes && <p className="mt-3 text-xs text-muted">약 {s.minutes}분</p>}
                      </Link>
                      <ShareButtons compact title={s.title} description={s.summary} path={`/skills/${s.slug}`} />
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

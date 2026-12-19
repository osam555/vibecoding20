import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { loadCollection, SKILL_CATEGORIES, type Skill } from "@/lib/content";
import { MOTION_PACKS, MOTION_SKILL_COUNT } from "@/content/motion";

export const metadata: Metadata = {
  title: "모션 그래픽 스킬",
  description: "모션 그래픽 스킬 56개와 AI 코딩 도구 실전 가이드",
};

const TABS = [
  { key: "motion", label: "모션 그래픽", href: "/skills" },
  { key: "other", label: "기타 스킬", href: "/skills?tab=other" },
] as const;

// 스킬별 썸네일은 팩 실제 쇼케이스 화면을 스킬마다 다른 위치로 보여준다
const THUMB_POSITIONS = ["50% 50%", "50% 15%", "50% 85%", "15% 50%", "85% 50%", "20% 20%", "80% 80%", "80% 20%", "20% 80%"];

export default async function SkillsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  const active = tab === "other" ? "other" : "motion";
  const skills = loadCollection<Skill>("skills");

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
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
              <span className="ml-2 text-xs font-bold text-muted">{MOTION_SKILL_COUNT}개</span>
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
            <h2 className="font-black">모션 그래픽 스킬 {MOTION_SKILL_COUNT}개 · {MOTION_PACKS.length}개 팩</h2>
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
                  <Image
                    src={`https://raw.githubusercontent.com/iart-ai/${pack.slug}/main/showcase.gif`}
                    alt={`${pack.title} 실제 화면`}
                    fill
                    sizes="(min-width: 640px) 256px, 100vw"
                    className="object-cover"
                  />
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
                  <p className="mt-2 text-xs text-muted">썸네일은 iArt 실제 쇼케이스 화면입니다.</p>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {pack.skills.map((s, i) => (
                  <article
                    key={`${pack.slug}-${s.name}`}
                    className="overflow-hidden rounded-xl border border-line bg-card"
                  >
                    <div className="relative aspect-video w-full overflow-hidden">
                      <Image
                        src={`https://raw.githubusercontent.com/iart-ai/${pack.slug}/main/showcase.gif`}
                        alt={`${s.name} 실제 화면`}
                        fill
                        sizes="(min-width: 640px) 400px, 100vw"
                        className="scale-110 object-cover"
                        style={{ objectPosition: THUMB_POSITIONS[i % THUMB_POSITIONS.length] }}
                      />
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
                    <Link
                      key={s.slug}
                      href={`/skills/${s.slug}`}
                      className="group rounded-xl border border-line bg-card p-5 transition hover:border-accent hover:shadow-sm"
                    >
                      <h3 className="font-bold group-hover:text-accent">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.summary}</p>
                      {s.minutes && <p className="mt-3 text-xs text-muted">약 {s.minutes}분</p>}
                    </Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/scene/PageHeader";
import { ShareButtons } from "@/components/ShareButtons";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, breadcrumbJsonLd } from "@/lib/seo";
import { PAGE_IMAGES, shareMetadata } from "@/lib/share";
import {
  JAKSIM_AI_CONFIRMED_AT,
  JAKSIM_AI_CURRICULUM,
  JAKSIM_AI_PRINCIPLE,
  JAKSIM_AI_SCHEDULE,
  JAKSIM_DAILY_PLAN,
  JAKSIM_LINKS,
  JAKSIM_STATUS_STYLE,
  JAKSIM_VIDEO_TITLES,
  jaksimSeries,
  jaksimVideoId,
  type JaksimAiItem,
  type JaksimEpisode,
} from "@/lib/jaksim";

const title = "작심 3개월 시리즈 — 2027 대충영어 7일 배포표(12/28~1/3)";
const description =
  "2027 대충영어 작심 3개월 시리즈 코너. 00 강좌 자료부터 1화 전체 요약 영상, 2화 1강 청각회춘 글·배속 영상, 3화 2강 대충영어 글·MP3 vs WAV 비교 영상과 4화 3강 AI 자동화 1회차 영상 3편까지 공개됐고, 밤 9시 정식 오픈·1차 측정으로 이어집니다. 3개월 AI 자동화 9회·27개 확정 커리큘럼(매월 1·2·3주차 일요일 밤 9시)도 함께 공개합니다.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/jaksim" },
  ...shareMetadata({ title, description, path: "/jaksim", image: PAGE_IMAGES.jaksim }),
};

function EpisodeThumb({ ep }: { ep: JaksimEpisode }) {
  if (ep.image) {
    return (
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-xl border border-line bg-accent-soft sm:w-60 sm:shrink-0 ${
          ep.imageContain ? "p-1.5" : ""
        }`}
      >
        <Image
          src={ep.image}
          alt={ep.imageAlt ?? ep.title}
          fill
          sizes="(min-width: 640px) 240px, 100vw"
          className={
            ep.imageContain
              ? "object-contain"
              : "object-cover transition duration-300 group-hover:scale-[1.03]"
          }
        />
      </div>
    );
  }
  return (
    <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-amber-400/70 bg-[#0b1412] text-center sm:w-60 sm:shrink-0">
      <span className="px-3">
        <span className="block text-3xl text-amber-300" aria-hidden="true">
          ▶
        </span>
        <span className="mt-1 block text-xs font-black text-amber-200">
          16:9 롱폼 · {ep.badge}
        </span>
      </span>
    </div>
  );
}

function EpisodeCard({ ep }: { ep: JaksimEpisode }) {
  const inner = (
    <>
      <EpisodeThumb ep={ep} />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-2xl font-black leading-none text-accent">
            {ep.number}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-black ${JAKSIM_STATUS_STYLE[ep.status]}`}
          >
            {ep.badge}
          </span>
          <span className="text-xs font-bold text-muted">{ep.date}</span>
        </div>
        <h3 className="mt-2 text-xl font-black leading-snug tracking-tight group-hover:text-accent">
          {ep.title}
        </h3>
        {ep.topic && (
          <p className="mt-1 text-sm font-bold text-accent sm:text-base">{ep.topic}</p>
        )}
        {ep.schedule.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {ep.schedule.map((s) => (
              <span
                key={s}
                className="rounded-md border border-line bg-background px-2 py-0.5 text-xs font-bold text-muted"
              >
                {s}
              </span>
            ))}
          </div>
        )}
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          {ep.description}
        </p>
        <span className="mt-auto pt-3 text-base font-black text-accent">{ep.cta}</span>
      </div>
    </>
  );

  const cls =
    "sc-card group flex flex-col gap-4 rounded-2xl border border-line bg-card p-4 transition hover:border-accent sm:flex-row sm:items-stretch sm:p-5";

  return (
    <article id={`ep-${ep.number}`} className="scroll-mt-24">
      {ep.external ? (
        <a href={ep.href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
        </a>
      ) : ep.href.startsWith("#") ? (
        <a href={ep.href} className={cls}>
          {inner}
        </a>
      ) : (
        <Link href={ep.href} className={cls}>
          {inner}
        </Link>
      )}
    </article>
  );
}

function VideoSlot({ ep, featured = false }: { ep: JaksimEpisode; featured?: boolean }) {
  const key = ep.videoKey;
  if (!key) return null;
  const videoId = jaksimVideoId(key);

  return (
    <article
      id={`video-${ep.number}`}
      className="scroll-mt-24 rounded-2xl border-2 border-line bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xl font-black leading-none text-accent">{ep.number}</span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-black ${JAKSIM_STATUS_STYLE[ep.status]}`}
        >
          {ep.badge}
        </span>
        <span className="text-xs font-bold text-muted">{ep.date}</span>
      </div>
      <h3
        className={`mt-1.5 font-black leading-snug tracking-tight break-keep ${
          featured ? "text-xl sm:text-2xl" : "text-lg"
        }`}
      >
        {ep.label} · {ep.title}
      </h3>
      {featured && (
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          {ep.description}
        </p>
      )}

      {ep.videos && ep.videos.length > 0 ? (
        <div className="mt-3 grid gap-4">
          {ep.videos.map((v) => (
            <figure key={v.id}>
              <figcaption className="mb-1.5 text-sm font-black text-accent">{v.label}</figcaption>
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-line bg-black">
                <iframe
                  src={v.embedUrl ?? `https://www.youtube.com/embed/${v.id}`}
                  title={v.label}
                  className="h-full w-full"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <a
                href={v.watchUrl ?? `https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex min-h-[44px] items-center text-sm font-black text-accent hover:underline"
              >
                {v.watchLabel ?? "유튜브에서 영상 보기 ↗"}
              </a>
            </figure>
          ))}
          <Link
            href={ep.href}
            className="inline-flex min-h-[44px] items-center text-sm font-black text-accent hover:underline sm:text-base"
          >
            {ep.title} 글 전체 보기 →
          </Link>
        </div>
      ) : videoId ? (
        <>
          <div className="mt-3 aspect-video w-full overflow-hidden rounded-xl border border-line bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title={JAKSIM_VIDEO_TITLES[key]}
              className="h-full w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-[48px] items-center rounded-xl bg-accent px-5 py-2.5 font-black text-white transition hover:opacity-90"
          >
            유튜브에서 영상 보기 ↗
          </a>
        </>
      ) : ep.status === "producing" ? (
        <div className="mt-3 flex aspect-video w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-amber-400/70 bg-[#0b1412] p-6 text-center text-[#eef5ef]">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-300 text-3xl text-[#1f1700]"
            aria-hidden="true"
          >
            ▶
          </span>
          <p className="mt-4 text-lg font-black sm:text-xl">1화 전체 요약 롱폼 영상 — 제작 중</p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-emerald-50/85 sm:text-base">
            특강 전체 내용을 담은 가로 16:9 요약 영상이 12/28(월)에 공개되고, 12/29(화)에는
            영상과 함께 강좌 개요가 올라옵니다. 공개되면 이 자리에서 바로 재생됩니다.
          </p>
        </div>
      ) : (
        <div className="mt-4 flex aspect-video w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-line bg-background p-4 text-center">
          <span
            className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-xl text-accent"
            aria-hidden="true"
          >
            ▶
          </span>
          <p className="mt-3 text-sm font-black leading-relaxed sm:text-base">
            {ep.schedule.join(" → ")}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
            지금은 글로 먼저 볼 수 있습니다.
          </p>
          <Link
            href={ep.href}
            className="mt-3 inline-flex min-h-[44px] items-center text-sm font-black text-accent hover:underline sm:text-base"
          >
            {ep.title} 글로 먼저 보기 →
          </Link>
        </div>
      )}
    </article>
  );
}

/** 백틱으로 감싼 짧은 코드(`?ref=...`)는 코드 모양으로 보여 준다. */
function AiItemText({ text }: { text: string }) {
  const parts = text.split("`");
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <code
            key={i}
            className="rounded bg-background px-1 py-0.5 font-mono text-[0.9em] font-bold text-accent"
          >
            {part}
          </code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/** 항목 전체 문구 — 실전 사례 링크가 있으면 " + 라벨"까지 붙인다. */
function aiItemFullText(item: JaksimAiItem) {
  return item.link ? `${item.text} + ${item.link.label}` : item.text;
}

/** AI 자동화 9회 · 27개 확정 커리큘럼 (1개월차 · 2개월차 · 3개월차) */
function AiCurriculum() {
  const sessionCount = JAKSIM_AI_CURRICULUM.reduce((n, m) => n + m.sessions.length, 0);
  const itemCount = JAKSIM_AI_CURRICULUM.reduce(
    (n, m) => n + m.sessions.reduce((k, s) => k + s.items.length, 0),
    0,
  );
  return (
    <section id="ai-curriculum" className="mt-12 scroll-mt-24">
      <p className="text-sm font-black text-accent">2027 대충영어 작심 3개월 · AI 자동화</p>
      <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-2xl font-black tracking-tight break-keep sm:text-3xl">
          AI 자동화 9회 · 27개 커리큘럼
        </h2>
        <p className="text-sm font-bold text-muted" role="status">
          총 {sessionCount}회 · 총 {itemCount}개 (회차당 쉬움 2개 + 중요 1개)
        </p>
      </div>
      <p className="mt-2 max-w-3xl leading-relaxed text-muted">
        {JAKSIM_AI_SCHEDULE}. 회차마다 쉬운 실습 2개와 중요한 핵심 1개 = 3개 × 9회 = 총{" "}
        {itemCount}개를 하나씩 직접 완성합니다.
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="rounded-lg border border-accent/40 bg-accent-soft px-2.5 py-1 text-xs font-bold text-accent">
          {JAKSIM_AI_PRINCIPLE}
        </span>
        <span className="text-xs font-bold text-muted">{JAKSIM_AI_CONFIRMED_AT}</span>
      </div>
      <div className="mt-5 grid gap-4">
        {JAKSIM_AI_CURRICULUM.map((month) => (
          <div key={month.month} className="rounded-2xl border border-line bg-card p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-black text-white">
                {month.month}
              </span>
              <span className="font-mono text-xs font-black text-accent">{month.rounds}</span>
              <span className="text-xs font-bold text-muted">{month.dates}</span>
            </div>
            <h3 className="mt-1.5 text-lg font-black leading-snug tracking-tight break-keep sm:text-xl">
              {month.theme}
            </h3>
            <div className="mt-3 grid gap-3 lg:grid-cols-3">
              {month.sessions.map((session) => (
                <article
                  key={session.round}
                  id={`ai-${session.round}`}
                  className="flex scroll-mt-24 flex-col rounded-xl border border-line bg-background p-3.5 sm:p-4"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-mono text-2xl font-black leading-none text-accent">
                      {String(session.round).padStart(2, "0")}
                    </span>
                    <span className="text-xs font-bold text-muted">
                      {session.label} · {session.date}
                    </span>
                  </div>
                  <h4 className="mt-1 text-base font-black leading-snug tracking-tight break-keep">
                    {session.title}
                  </h4>
                  <ul className="mt-2.5 grid gap-2">
                    {session.items.map((item) => (
                      <li
                        key={item.label}
                        className="flex items-start gap-2 text-sm leading-relaxed"
                      >
                        <span
                          className={`mt-0.5 inline-flex shrink-0 items-center whitespace-nowrap rounded-md px-1.5 py-0.5 text-[11px] font-black ${
                            item.kind === "key"
                              ? "bg-accent text-white"
                              : "border border-accent/40 bg-accent-soft text-accent"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="min-w-0 flex-1">
                          <AiItemText text={item.text} />
                          {item.link && (
                            <>
                              {" + "}
                              <Link
                                href={item.link.href}
                                className="font-bold text-accent underline decoration-accent/50 underline-offset-2 transition hover:decoration-accent"
                              >
                                {item.link.label}
                              </Link>
                            </>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function JaksimPage() {
  const series = jaksimSeries();
  const openEpisode = series.find((e) => e.number === "05") ?? series[5];
  const videoEpisodes = series.filter((e) => e.videoKey);
  const featuredVideo = videoEpisodes.find((e) => e.number === "01");
  const restVideos = videoEpisodes.filter((e) => e.number !== "01");
  const count = (s: JaksimEpisode["status"]) => series.filter((e) => e.status === s).length;

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "홈", path: "/" },
      { name: "작심 3개월", path: "/jaksim" },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "2027 대충영어 작심 3개월 시리즈",
      itemListElement: series.map((ep, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${ep.number} · ${ep.date} · ${ep.title}`,
        url: ep.href.startsWith("http")
          ? ep.href
          : `${SITE_URL}${ep.href.startsWith("#") ? `/jaksim${ep.href}` : ep.href}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "2027 대충영어 작심 3개월 AI 자동화 9회 · 27개 커리큘럼",
      itemListElement: JAKSIM_AI_CURRICULUM.flatMap((m) => m.sessions).map((session, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${session.label} (${session.date}) · ${session.title} — ${session.items
          .map((item) => `[${item.label}] ${aiItemFullText(item).replace(/`/g, "")}`)
          .join(" / ")}`,
        url: `${SITE_URL}/jaksim#ai-${session.round}`,
      })),
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <JsonLd data={jsonLd} />
      <nav className="text-base text-muted">
        <Link href="/lectures" className="hover:text-foreground">
          ← 전체 강좌
        </Link>
        <span className="mx-2">·</span>
        <Link href={JAKSIM_LINKS.course} className="hover:text-foreground">
          특강 강좌 바로 가기
        </Link>
      </nav>

      <PageHeader scene="courses" className="mt-4">
        <div className="flex flex-wrap items-center gap-2 text-[13px]">
          <span className="rounded-full bg-accent px-2.5 py-1 font-black text-white">
            2027 대충영어 작심 3개월
          </span>
          <span className="rounded-full border border-line px-2.5 py-1 font-bold text-muted">
            시리즈 00 → 05
          </span>
          <span className="rounded-full border border-line px-2.5 py-1 font-bold text-muted">
            12/28(월) ~ 1/3(일) · 7일 배포표
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-black tracking-tight break-keep sm:text-4xl">
          작심 3개월 시리즈
        </h1>
        <p className="mt-2 text-lg text-muted">
          작심 3개월 과정이 1월 3일 개강합니다
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed">
          2026년 12월 27일(일) 밤 9시 사전 브리핑·맛보기 특강을 00 강좌 자료부터 05 정식
          오픈까지 시리즈로 모았습니다. 1화 전체 요약 영상, 2화 1강 청각회춘 글·배속 영상,
          3화 2강 대충영어 글·MP3 vs WAV 비교 영상과 4화 3강 AI 자동화 1회차 영상 3편이
          공개됐고, 1/3(일) 밤 9시 정식 오픈·1차 측정으로 이어집니다.
        </p>
        <div className="mt-5 rounded-xl border border-line bg-card p-4 text-sm leading-relaxed sm:text-base">
          <p className="font-bold">
            📅 12/27(일) 사전 브리핑·맛보기 → 🎬 12/28(월)~1/3(일) 7일 배포표 → 🗓 1/3(일)
            밤 9시 정식 오픈·1차 측정
          </p>
          <p className="mt-1 text-muted">
            매월 1·2·3주차 일요일 밤 9시 구글 미트 · 3개월 총 9회 · 측정 3회 · 정원 50명 · 기간 중 앱 무료
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={JAKSIM_LINKS.course}
            className="inline-flex min-h-[52px] items-center rounded-xl bg-accent px-6 py-3.5 text-base font-black text-white transition hover:opacity-90"
          >
            시리즈 00 강좌 자료부터 보기 →
          </Link>
          <a
            href="https://brain-hz.com/jaksim"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center rounded-xl border border-accent bg-card px-5 py-3.5 text-base font-black text-accent transition hover:bg-accent hover:text-white"
          >
            작심 신청하기 ↗
          </a>
          <a
            href={JAKSIM_LINKS.hearingAge}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center rounded-xl border border-line bg-card px-5 py-3.5 text-base font-black transition hover:border-accent"
          >
            청각나이 1분 테스트 ↗
          </a>
          <a
            href="#ai-curriculum"
            className="inline-flex min-h-[52px] items-center rounded-xl border border-line bg-card px-5 py-3.5 text-base font-black text-accent transition hover:border-accent"
          >
            AI 자동화 9회 · 27개 커리큘럼 ↓
          </a>
        </div>
        <ShareButtons
          title="2027 대충영어 작심 3개월 시리즈 — 7일 배포표(12/28~1/3)"
          description="1화 전체 요약 영상, 2화 1강 청각회춘 글·배속 영상, 3화 2강 대충영어 글·MP3 vs WAV 비교 영상 공개 — 1/3 밤 9시 정식 오픈까지"
          path="/jaksim"
        />
      </PageHeader>

      {/* 7일 배포표 (12/28 월 ~ 1/3 일) */}
      <section id="schedule" className="mt-12 scroll-mt-24">
        <p className="text-sm font-black text-accent">12/28(월) → 1/3(일) · 7일 배포표</p>
        <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
          하루씩 이렇게 공개됐습니다
        </h2>
        <ol className="mt-5 divide-y divide-line rounded-2xl border border-line bg-card">
          {JAKSIM_DAILY_PLAN.map((day) => (
            <li
              key={day.date}
              className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-3 sm:px-5 ${
                day.highlight ? "bg-accent-soft/70" : ""
              }`}
            >
              <span className="w-24 shrink-0 font-mono text-sm font-black text-accent">
                {day.date}
              </span>
              <span className="min-w-0 flex-1 text-sm font-bold leading-relaxed sm:text-base">
                {day.items.map((item) => (
                  <span key={item} className="block">
                    {item}
                  </span>
                ))}
              </span>
              <span className="flex shrink-0 flex-wrap gap-1.5">
                {day.episodes.map((num) => (
                  <a
                    key={num}
                    href={`#ep-${num}`}
                    className="rounded-full border border-line bg-background px-2.5 py-0.5 font-mono text-xs font-black text-accent transition hover:border-accent"
                  >
                    {num}
                  </a>
                ))}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* 시리즈 회차 카드 00 ~ 05 */}
      <section id="series" className="mt-12 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-black text-accent">시리즈 00 → 05</p>
            <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
              회차 한눈에 보기
            </h2>
          </div>
          <p className="text-sm font-bold text-muted" role="status">
            공개 {count("open")} · 글 공개 {count("article")} · 예정 {count("upcoming")}
          </p>
        </div>
        <div className="mt-5 grid gap-4">
          {series.map((ep) => (
            <EpisodeCard key={ep.number} ep={ep} />
          ))}
        </div>
      </section>

      {/* 영상 시리즈 (1화~4화) */}
      <section id="longform" className="mt-12 scroll-mt-24">
        <p className="text-sm font-black text-accent">1화~4화 영상 공개</p>
        <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
          영상 시리즈
        </h2>
        <p className="mt-2 max-w-2xl leading-relaxed text-muted">
          1화 전체 요약 롱폼, 2화 실제 2·3·4배속 영상, 3화 MP3 vs WAV 비교 영상 2편이
          공개돼 이 자리에서 바로 재생됩니다. 4화 3강 AI 자동화 1회차 영상 3편도 공개됐습니다.
        </p>
        <div className="mt-5 grid gap-4">
          {featuredVideo && <VideoSlot ep={featuredVideo} featured />}
          <div className="grid gap-4 lg:grid-cols-3">
            {restVideos.map((ep) => (
              <VideoSlot key={ep.number} ep={ep} />
            ))}
          </div>
        </div>
      </section>

      {/* 05 · 1/3(일) 밤 9시 정식 오픈 · 1차 측정 */}
      <section id="open" className="mt-12 scroll-mt-24">
        <div className="rounded-2xl border-2 border-accent bg-accent-soft/60 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-2xl font-black leading-none text-accent">05</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-black ${JAKSIM_STATUS_STYLE[openEpisode.status]}`}
            >
              {openEpisode.badge}
            </span>
            <span className="text-xs font-bold text-muted">{openEpisode.date}</span>
          </div>
          <h2 className="mt-2 text-2xl font-black tracking-tight break-keep sm:text-3xl">
            {openEpisode.title}
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted">
            {openEpisode.description}
          </p>
          <ul className="mt-4 grid gap-1.5 text-sm leading-relaxed sm:text-base">
            <li>📅 사전 브리핑·맛보기 12/27(일) 밤 9시 · 정식 오픈·1차 측정 1/3(일) 밤 9시</li>
            <li>🗓 월 3회 — 1·2·3주차 일요일 밤 9시, 4주차 휴강 · 3개월 총 9회 · 측정 3회</li>
            <li>
              💳 기존 수강 기간 남은 분 무료 / 지난 분 100,000원 / 신규 300,000원 / 소개받은 신규 270,000원
            </li>
            <li>👥 정원 50명 · 구글 미트 수업 · 기간 중 앱 무료</li>
            <li>🎁 수료 후 기본 과정 등록 시 300,000원 차감 · 소개비 실제 입금액 20%(10명 이상 소개 시 30% 소급)</li>
            <li>↩️ 환불: 정식 오픈 전 전액, 이후 총 기간 1/3 전 2/3, 1/2 전 1/2, 이후 없음</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={openEpisode.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-accent px-5 py-3 font-bold text-white transition hover:opacity-90"
            >
              작심 신청하기 →
            </a>
            <a
              href={JAKSIM_LINKS.kakaoRoom}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-accent bg-card px-5 py-3 font-bold text-accent transition hover:bg-accent hover:text-white"
            >
              대충영어2027 팀채팅 입장 →
            </a>
            <Link
              href="/lectures/jaksim-special/lesson-04"
              className="rounded-xl border border-line bg-card px-5 py-3 font-bold text-accent transition hover:border-accent"
            >
              4강 과정 안내·신청 강의 보기 →
            </Link>
          </div>
        </div>
      </section>

      {/* AI 자동화 9회 · 27개 확정 커리큘럼 (2027-01-02 확정) */}
      <AiCurriculum />

      {/* 하단 전환 — 신청 버튼 반복 (마감 시각 미정이라 넣지 않음) */}
      <section className="mt-12 rounded-2xl border-2 border-accent bg-accent-soft/60 p-6 text-center sm:p-8">
        <h2 className="text-2xl font-black tracking-tight break-keep">작심 3개월, 함께 시작하시겠어요?</h2>
        <p className="mx-auto mt-2 max-w-xl leading-relaxed text-muted">청각 측정부터 영어 듣기, AI 자동화까지 3개월 9회 함께 갑니다. 먼저 청각나이 맛보기부터 해보셔도 됩니다.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="https://brain-hz.com/jaksim" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center rounded-xl bg-accent px-7 py-4 text-lg font-black text-white transition hover:opacity-90">작심 신청하기 ↗</a>
          <a href={JAKSIM_LINKS.hearingAge} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] items-center rounded-xl border border-accent bg-card px-7 py-4 text-lg font-black text-accent transition hover:bg-accent hover:text-white">청각나이 맛보기 ↗</a>
        </div>
      </section>
    </div>
  );
}

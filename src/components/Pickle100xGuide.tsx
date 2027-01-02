import Link from "next/link";
import { CopyButton } from "@/components/CopyButton";
import { Pickle100xAutoCases } from "@/components/Pickle100xAutoCases";
import {
  PICKLE100X_CASES,
  PICKLE100X_SAFETY_LINE,
  PICKLE100X_STORY,
  PICKLE100X_VIDEO,
  pickle100xVideoId,
  type Pickle100xCase,
} from "@/lib/pickle100x";

const RELATED_COURSES = [
  {
    href: "/lectures/pickle-ai-assistant",
    tag: "입문",
    title: "피클로 1인 AI 비서 팀 운영하기",
    desc: "피클을 처음 쓴다면 — 자율성 설정부터 조사·글·발행까지 6강.",
  },
  {
    href: "/lectures/miniapp-crm",
    tag: "보너스 강좌",
    title: "피클 미니앱으로 고객관리 & 신년 인사",
    desc: "버튼 세 개로 끝내는 고객관리 — 카톡 223건 발송 뒤 미니앱·구글 시트 만들기.",
  },
  {
    href: "/lectures/kakao-5years-story",
    tag: "보너스 강좌",
    title: "5년치 카톡 정리 & 183건 자동 발송",
    desc: "리스트업·중복 제거·팀채팅·순차 발송을 하루 만에 끝낸 실제 과정.",
  },
  {
    href: "/lectures/kakao-channel-outreach",
    tag: "실전 자동화 사례 ①",
    title: "카카오 채널 문의자 243명, AI 비서로 발송·정리한 실전 기록",
    desc: "3년치 잠자는 1:1 문의방 243명 — 명단 파악부터 안전한 인증·문구 버전·고객 DB까지 6강.",
  },
] as const;

function CaseCard({ c, featured = false }: { c: Pickle100xCase; featured?: boolean }) {
  const anchor = c.no === "+1" ? "case-bonus" : `case-${c.no}`;
  return (
    <article
      id={anchor}
      className={`scroll-mt-36 rounded-3xl border p-5 sm:p-6 ${
        featured
          ? "border-amber-300/60 bg-gradient-to-br from-[#17361f] via-[#0c2319] to-[#0a1d16]"
          : "border-emerald-300/25 bg-[#0a1f17]"
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-300 font-mono text-xl font-black text-[#1f1700] sm:h-12 sm:w-12 sm:text-2xl">
          {c.no}
        </span>
        <div className="min-w-0">
          {c.tag && (
            <span className="inline-block rounded-full bg-emerald-300/15 px-2.5 py-0.5 text-xs font-black text-emerald-200">
              {c.tag}
            </span>
          )}
          <h3 className="text-xl font-black leading-snug tracking-tight text-white sm:text-2xl">
            {c.title}
          </h3>
        </div>
      </div>

      <p className="mt-3 rounded-xl bg-black/25 px-3.5 py-2.5 text-base leading-relaxed text-emerald-50/90 sm:text-[17px]">
        <span className="mr-1.5 font-black text-emerald-300">상황</span>
        {c.situation}
      </p>

      <div className="mt-3 rounded-2xl border-2 border-amber-300/50 bg-[#12251b] p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-black tracking-wide text-amber-300 sm:text-sm">
            복사할 한 마디
          </span>
          <CopyButton
            text={c.prompt}
            label="복사 📋"
            copiedLabel="복사됨 ✅"
            ariaLabel={`${c.no}번 사례 프롬프트 복사`}
            className="shrink-0 rounded-lg bg-amber-300 px-3 py-1.5 text-sm font-black text-[#1f1700] transition hover:bg-amber-200 active:scale-[0.98] sm:px-3.5 sm:py-2"
          />
        </div>
        <p className="mt-2 whitespace-pre-line text-base font-bold leading-relaxed text-white sm:text-lg">
          {c.prompt}
        </p>
      </div>

      <div className="mt-4">
        <div className="text-sm font-black text-emerald-300 sm:text-base">
          피클이 하는 일
        </div>
        <ul className="mt-1.5 space-y-1.5 text-base leading-relaxed text-emerald-50/90 sm:text-[17px]">
          {c.does.map((line) => (
            <li key={line} className="flex gap-2">
              <span aria-hidden="true" className="mt-[1px] shrink-0 text-amber-300">
                ▸
              </span>
              <span className="min-w-0">{line}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-4 rounded-xl border border-rose-300/30 bg-rose-950/40 px-3.5 py-2.5 text-base leading-relaxed text-rose-50 sm:text-[17px]">
        <span className="mr-1.5 font-black text-rose-300">주의</span>
        {c.caution}
      </p>

      {c.links && (
        <div className="mt-4 flex flex-wrap gap-2">
          {c.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full border border-amber-300/50 px-4 py-2 text-sm font-black text-amber-200 transition hover:bg-amber-300 hover:text-[#1f1700] sm:text-base"
            >
              {l.label} →
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}

export function Pickle100xGuide() {
  const videoId = pickle100xVideoId();
  const storyCase = PICKLE100X_CASES[0];
  const mainCases = PICKLE100X_CASES.filter((c) => c.no !== "+1");
  const bonusCase = PICKLE100X_CASES.find((c) => c.no === "+1");

  return (
    <div className="relative min-h-screen bg-[#06120e] text-[#eef5ef]">
      {/* 배경 장식 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px]"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(52,211,153,0.16), transparent 60%), radial-gradient(ellipse 45% 30% at 100% 22%, rgba(246,196,83,0.10), transparent 60%), radial-gradient(ellipse 40% 28% at 0% 55%, rgba(47,143,91,0.10), transparent 60%)",
        }}
      />

      {/* ── 맨 위 고정 「안전 설정 한 줄」 박스 ── */}
      <div className="sticky top-14 z-10 border-b border-amber-300/40 bg-[#081a13]/95 shadow-[0_10px_28px_rgba(0,0,0,0.35)] backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2.5 sm:py-3">
          <span className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-black text-amber-300 sm:inline-flex">
            <span aria-hidden="true">🔒</span> 안전 설정 한 줄
          </span>
          <p className="min-w-0 flex-1 text-sm font-bold leading-snug text-[#f6fbf7] sm:text-lg">
            <span aria-hidden="true" className="mr-1 sm:hidden">
              🔒
            </span>
            “{PICKLE100X_SAFETY_LINE}”
          </p>
          <CopyButton
            text={PICKLE100X_SAFETY_LINE}
            label="복사 📋"
            copiedLabel="복사됨 ✅"
            ariaLabel="안전 설정 한 줄 복사"
            className="shrink-0 rounded-lg bg-amber-300 px-3 py-2 text-sm font-black text-[#1f1700] transition hover:bg-amber-200 active:scale-[0.98] sm:rounded-xl sm:px-4 sm:py-2.5 sm:text-base"
          />
        </div>
      </div>

      {/* ── Hero ── */}
      <header className="relative mx-auto max-w-5xl px-4 pb-6 pt-7 sm:pb-8 sm:pt-12">
        <nav className="text-sm font-bold text-emerald-200/70">
          <Link href="/lectures?tab=pickle-muse" className="hover:text-amber-200">
            ← 피클·뮤즈 에이전트 강좌
          </Link>
        </nav>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm">
          <span className="rounded-full bg-amber-300 px-3 py-1 font-black text-[#1f1700]">
            실전 사례 10+1 · 자동화 3편
          </span>
          <span className="rounded-full border border-emerald-300/40 px-3 py-1 font-bold text-emerald-200">
            시니어도 따라 하는 큰 글씨
          </span>
          <span className="rounded-full border border-emerald-300/40 px-3 py-1 font-bold text-emerald-200">
            원클릭 복사 프롬프트
          </span>
        </div>

        <h1 className="mt-4 text-4xl font-black leading-[1.12] tracking-tight text-white sm:text-6xl">
          피클{" "}
          <span className="bg-gradient-to-r from-amber-200 via-amber-300 to-emerald-300 bg-clip-text text-transparent">
            100배
          </span>{" "}
          사용하기
        </h1>

        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-emerald-50/85 sm:text-xl">
          전화·예약·결제는 나한테 먼저 묻고, 나머지는 피클이 알아서.
          <br className="hidden sm:block" /> 복사해서 그대로 시키는 실전 사례 10+1과,
          오늘 아침{" "}
          <strong className="font-black text-amber-200">
            6분 만에 약속이 잡힌 실화
          </strong>
          .
        </p>

        <dl className="mt-6 grid grid-cols-3 gap-2 sm:max-w-xl sm:gap-3">
          {[
            { num: "10+1", label: "복사해서 바로 쓰는 실전 사례" },
            { num: "6분", label: "피클끼리 약속이 잡힌 시간" },
            { num: "15개", label: "원클릭 복사 프롬프트" },
          ].map((s) => (
            <div
              key={s.num}
              className="rounded-2xl border border-emerald-300/25 bg-black/25 p-3 sm:p-4"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-xl font-black text-amber-300 sm:text-3xl">{s.num}</dd>
              <dd className="mt-0.5 text-xs leading-snug text-emerald-50/80 sm:text-sm">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── 오늘의 메인 실화 배너 ── */}
      <section
        id="story"
        aria-labelledby="story-title"
        className="relative mx-auto max-w-5xl scroll-mt-36 px-4"
      >
        <div className="overflow-hidden rounded-3xl border-2 border-amber-300/50 bg-gradient-to-br from-[#0f2c20] via-[#0a2118] to-[#0d2a1f] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-[#1f1700] sm:text-sm">
              오늘의 실화
            </span>
            <span className="rounded-full border border-amber-200/50 px-3 py-1 text-xs font-black text-amber-200 sm:text-sm">
              {PICKLE100X_STORY.start} → {PICKLE100X_STORY.end} · {PICKLE100X_STORY.elapsed}
            </span>
            {PICKLE100X_STORY.badges.map((b) => (
              <span
                key={b}
                className="rounded-full border border-emerald-300/40 px-3 py-1 text-xs font-bold text-emerald-200 sm:text-sm"
              >
                {b}
              </span>
            ))}
          </div>

          <h2
            id="story-title"
            className="mt-3 text-2xl font-black leading-snug tracking-tight text-white sm:text-4xl"
          >
            피클끼리 6분 만에 약속 잡은 실화
          </h2>
          <p className="mt-2 max-w-3xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
            “오후 4시 신사옥 개소식, ○○역 근처 빌딩 6층” 한 줄만 건넸는데 — 피클이 지도에서
            주소를 찾아 캘린더에 넣고, <strong className="font-black text-white">A 대표님</strong>의
            피클에게 일정을 전해{" "}
            <strong className="font-black text-amber-200">2분 만에 참석 회신</strong>을 받아
            왔습니다. 점심 약속까지{" "}
            <strong className="font-black text-white">6분</strong> 만에 정리됐습니다.
          </p>

          <ol className="mt-5 grid gap-2 sm:grid-cols-4 sm:gap-3">
            {PICKLE100X_STORY.timeline.map((step) => (
              <li
                key={step.time}
                className="rounded-2xl border border-emerald-300/25 bg-black/25 p-3 sm:p-4"
              >
                <div className="font-mono text-lg font-black text-amber-300 sm:text-xl">
                  {step.time}
                </div>
                <div className="mt-0.5 text-base font-black leading-snug text-white sm:text-lg">
                  {step.title}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-emerald-50/80 sm:text-[15px]">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-5 rounded-2xl border-2 border-amber-300/50 bg-[#12251b] p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black tracking-wide text-amber-300 sm:text-sm">
                이 실화를 그대로 시키는 한 마디
              </span>
              <CopyButton
                text={storyCase.prompt}
                label="복사 📋"
                copiedLabel="복사됨 ✅"
                ariaLabel="대표 실화 프롬프트 복사"
                className="shrink-0 rounded-lg bg-amber-300 px-3 py-1.5 text-sm font-black text-[#1f1700] transition hover:bg-amber-200 active:scale-[0.98] sm:px-3.5 sm:py-2"
              />
            </div>
            <p className="mt-2 whitespace-pre-line text-base font-bold leading-relaxed text-white sm:text-lg">
              {storyCase.prompt}
            </p>
          </div>
        </div>
      </section>

      {/* ── 가로 16:9 유튜브 영상 임베드 영역 ── */}
      <section
        aria-labelledby="video-title"
        className="relative mx-auto max-w-5xl px-4 pt-10 sm:pt-12"
      >
        <h2
          id="video-title"
          className="text-xl font-black tracking-tight text-white sm:text-2xl"
        >
          한눈에 보는 실전 영상{" "}
          <span className="text-sm font-bold text-emerald-200/70">· 가로 16:9</span>
        </h2>

        {videoId ? (
          <div
            className="mt-4 overflow-hidden rounded-3xl border-2 border-emerald-300/30 bg-black"
            style={{ aspectRatio: "16 / 9" }}
          >
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              title={PICKLE100X_VIDEO.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </div>
        ) : (
          <div className="mt-4 overflow-hidden rounded-3xl border-2 border-emerald-300/30 bg-[#0a1d16]">
            <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse at 70% 20%, rgba(52,211,153,0.22), transparent 55%), radial-gradient(ellipse at 10% 90%, rgba(246,196,83,0.14), transparent 50%)",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(95,201,139,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(95,201,139,0.12)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_45%,black,transparent)]"
              />
              <div className="relative flex h-full flex-col justify-between gap-2 p-4 sm:p-7 lg:p-8">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-black text-[#1f1700] sm:px-3 sm:py-1 sm:text-sm">
                    피클 100배 사용하기 · 실전 영상
                  </span>
                  <span className="hidden text-xs font-bold text-emerald-200/70 sm:block">
                    타임라인 미리보기
                  </span>
                </div>

                <div className="min-w-0">
                  <p className="text-base font-black leading-tight text-white sm:text-2xl lg:text-3xl">
                    피클끼리 6분 만에 약속 잡은 실화{" "}
                    <span className="text-amber-300">
                      {PICKLE100X_STORY.start} → {PICKLE100X_STORY.end}
                    </span>
                  </p>
                  <ol className="mt-2 grid grid-cols-2 gap-1.5 sm:mt-4 sm:grid-cols-4 sm:gap-2">
                    {PICKLE100X_STORY.timeline.map((step) => (
                      <li
                        key={step.time}
                        className="flex items-center gap-1.5 rounded-lg border border-emerald-300/25 bg-black/30 px-2 py-1 sm:flex-col sm:items-start sm:gap-0.5 sm:rounded-xl sm:px-3 sm:py-2"
                      >
                        <span className="font-mono text-xs font-black text-amber-300 sm:text-base">
                          {step.time}
                        </span>
                        <span className="text-[11px] font-bold leading-tight text-emerald-50/90 sm:text-xs sm:leading-snug">
                          {step.title}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-200/75 sm:text-xs">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-amber-300/50 text-amber-300 sm:h-7 sm:w-7"
                  >
                    ▶
                  </span>
                  <span>가로 16:9 실전 영상이 이 자리에 올라옵니다</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ── 실전 사례 10+1 카드 ── */}
      <section
        id="cases"
        aria-labelledby="cases-title"
        className="relative mx-auto max-w-5xl scroll-mt-36 px-4 pt-12 sm:pt-16"
      >
        <span className="text-sm font-black text-amber-300">실전 사례 10+1</span>
        <h2
          id="cases-title"
          className="mt-1 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl"
        >
          피클에게 이렇게 시켜 보세요
        </h2>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-emerald-50/80 sm:text-lg">
          카드마다 <strong className="font-black text-white">상황 · 복사할 한 마디 · 피클이 하는 일 · 주의 한 줄</strong>
          이 들어 있습니다. 노란 상자의 <strong className="font-black text-amber-200">복사</strong>{" "}
          버튼을 누른 뒤, [대괄호]만 내 상황으로 바꿔 피클에게 보내면 됩니다.
        </p>

        <div className="mt-6 grid gap-4 sm:gap-5 lg:grid-cols-2">
          {mainCases.map((c) => (
            <CaseCard key={c.no} c={c} />
          ))}
        </div>

        {bonusCase && (
          <div className="mt-5">
            <CaseCard c={bonusCase} featured />
          </div>
        )}
      </section>

      {/* ── 실전 자동화 사례 ① · ② · ③ (① 카카오 채널 243명 발송·정리가 맨 앞) ── */}
      <Pickle100xAutoCases />

      {/* ── 함께 보면 좋은 강좌 ── */}
      <section className="relative mx-auto max-w-5xl px-4 pt-12 sm:pt-16">
        <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">
          함께 보면 좋은 강좌
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_COURSES.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              className="group rounded-2xl border border-emerald-300/25 bg-[#0a1f17] p-4 transition hover:border-amber-300/60"
            >
              <span className="text-xs font-black text-amber-300">{r.tag}</span>
              <div className="mt-1 text-lg font-black leading-snug text-white group-hover:text-amber-200">
                {r.title}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-emerald-50/75">{r.desc}</p>
              <span className="mt-3 inline-block text-sm font-black text-emerald-300">
                강좌 보기 →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 하단 CTA: 2027 대충영어 작심 3개월 과정 (③ AI 자동화) ── */}
      <section className="relative mx-auto max-w-5xl px-4 py-12 sm:py-16">
        <div className="overflow-hidden rounded-3xl border-2 border-amber-300/60 bg-gradient-to-br from-[#16371f] via-[#0d2719] to-[#0a1d16] p-6 sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-[#1f1700] sm:text-sm">
            🎓 2027 대충영어 작심 3개월 과정 (③ AI 자동화)
          </span>
          <h2 className="mt-3 text-2xl font-black leading-snug tracking-tight text-white sm:text-4xl">
            이 실전 사례들, 「2027 대충영어 작심 3개월 과정」
            <br className="hidden sm:block" /> ③ AI 자동화에서 함께 배웁니다
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
            안전 설정 한 줄로 시작해 전화·예약·미니앱·카톡 발송까지 — 직접 해 보며 막히면 함께
            풀어 드립니다.
          </p>
          <a
            href="https://brain-hz.com/classes"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-amber-300 px-6 py-4 text-lg font-black text-[#1f1700] transition hover:bg-amber-200 active:scale-[0.99] sm:w-auto sm:text-xl"
          >
            2027 대충영어 작심 3개월 과정 보기 →
          </a>
          <p className="mt-4 text-xs leading-relaxed text-emerald-200/60 sm:text-sm">
            이 강좌의 실화와 사례는 개인 실명·주소를 가려 정리했습니다. 실제 결제·예약·발송은
            약속된 확인 절차를 거친 뒤에만 진행합니다.
          </p>
        </div>
      </section>
    </div>
  );
}

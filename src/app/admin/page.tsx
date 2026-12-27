import type { Metadata } from "next";
import Link from "next/link";
import { adminPasswordConfigured, isAdmin } from "@/lib/admin-auth";
import { readAdminStats, type AdminStats } from "@/lib/admin-stats";
import { COURSES } from "@/lib/courses";

export const metadata: Metadata = {
  title: "관리자 대시보드",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

const VERCEL_PROJECT = "https://vercel.com/osams/vibecoding20";
const TRACK_LABELS: Record<string, string> = {
  "pickle-muse": "피클·뮤즈 에이전트",
  "shorts-programs": "쇼츠 자동화",
  kakao: "카톡 자동화",
  vibe: "바이브 코딩",
  video: "영상 제작",
};

function fmt(n: number): string {
  return n.toLocaleString("ko-KR");
}

function Card({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl border border-line bg-card p-4">
      <p className="text-sm font-bold text-muted">{label}</p>
      <p className="mt-1 text-3xl font-black tracking-tight">{value}</p>
      {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
    </div>
  );
}

function Bars({
  items,
  unit,
}: {
  items: { label: string; value: number; title: string }[];
  unit: string;
}) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="flex items-end gap-1" role="img" aria-label={items.map((i) => i.title).join(", ")}>
      {items.map((item) => (
        <div key={item.label} className="flex min-w-0 flex-1 flex-col items-center gap-1" title={item.title}>
          <span className="text-[11px] font-bold text-muted">{item.value > 0 ? fmt(item.value) : ""}</span>
          <div
            className="w-full rounded-t bg-accent"
            style={{ height: `${Math.max(3, Math.round((item.value / max) * 96))}px`, opacity: item.value ? 1 : 0.18 }}
          />
          <span className="w-full truncate text-center text-[11px] text-muted">
            {item.label}
            <span className="sr-only">{unit}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

function Login({ bad }: { bad: boolean }) {
  const configured = adminPasswordConfigured();
  return (
    <div className="mx-auto max-w-md px-4 py-20" data-admin-login>
      <h1 className="text-2xl font-black tracking-tight">관리자 대시보드</h1>
      {configured ? (
        <>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            방문자·강좌 조회수 통계는 관리자만 볼 수 있습니다. 관리자 비밀번호를 입력하세요.
          </p>
          <form method="post" action="/api/admin/login" className="mt-8 space-y-4">
            <input
              type="password"
              name="password"
              autoFocus
              autoComplete="current-password"
              placeholder="관리자 비밀번호"
              className="w-full rounded-lg border border-line bg-card px-4 py-3 text-base outline-none focus:border-accent"
            />
            {bad && <p className="text-sm text-red-600">비밀번호가 맞지 않습니다.</p>}
            <button type="submit" className="w-full rounded-lg bg-accent px-4 py-3 font-bold text-white hover:opacity-90">
              열기
            </button>
          </form>
        </>
      ) : (
        <div className="mt-6 space-y-3 rounded-2xl border border-line bg-card p-5 text-sm leading-relaxed" data-admin-setup>
          <p className="font-bold">아직 잠겨 있습니다 — 관리자 비밀번호 설정이 필요합니다.</p>
          <ol className="list-decimal space-y-2 pl-5 text-muted">
            <li>
              Vercel 프로젝트 <b>vibecoding20</b> → Settings → Environment Variables에서{" "}
              <code className="font-mono font-bold">ADMIN_PASSWORD</code>를 추가합니다(8자 이상, 운영
              Production 환경).
            </li>
            <li>Deployments에서 최신 배포를 Redeploy 합니다.</li>
            <li>이 페이지를 새로고침하면 비밀번호 입력창이 나옵니다.</li>
          </ol>
          <p className="text-muted">
            수강생 게이트 비밀번호와는 별개입니다. 설정 전에는 통계가 누구에게도 보이지 않습니다.
          </p>
          <a
            href={`${VERCEL_PROJECT}/settings/environment-variables`}
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-lg bg-accent px-4 py-2 font-bold text-white hover:opacity-90"
          >
            Vercel 환경변수 설정 열기 ↗
          </a>
        </div>
      )}
    </div>
  );
}

function Dashboard({ stats }: { stats: AdminStats | null }) {
  const titleOf = new Map(COURSES.map((c) => [c.slug, c.title]));
  const viewedSlugs = new Set((stats?.courses ?? []).filter((c) => c.total > 0).map((c) => c.slug));
  const zeroView = COURSES.filter((c) => !viewedSlugs.has(c.slug));
  const tracks = new Map<string, number>();
  for (const c of COURSES) tracks.set(c.track ?? "기타", (tracks.get(c.track ?? "기타") ?? 0) + 1);
  const recent = [...COURSES]
    .filter((c) => c.uploadedAt)
    .sort((a, b) => (b.uploadedAt ?? "").localeCompare(a.uploadedAt ?? ""))
    .slice(0, 5);
  const maxCourse = Math.max(1, ...(stats?.courses.map((c) => c.total) ?? [1]));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10" data-admin-dashboard>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-black tracking-tight">관리자 대시보드</h1>
          <p className="mt-1 text-sm text-muted">
            {stats ? `${stats.generatedAt} 기준 · 한국 시각 · ` : ""}
            새로고침하면 최신 숫자로 다시 읽습니다.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin" className="rounded-lg border border-line bg-card px-4 py-2 font-bold hover:border-accent">
            새로고침
          </Link>
          <form method="post" action="/api/admin/logout">
            <button type="submit" className="rounded-lg border border-line bg-card px-4 py-2 font-bold hover:border-accent">
              로그아웃
            </button>
          </form>
        </div>
      </div>

      {!stats && (
        <p className="mt-6 rounded-2xl border border-line bg-card p-5 text-sm leading-relaxed">
          통계 저장소(Upstash Redis)에 연결되지 않아 숫자를 보여 줄 수 없습니다. 운영 환경의{" "}
          <code className="font-mono font-bold">KV_REST_API_URL</code>·
          <code className="font-mono font-bold">KV_REST_API_TOKEN</code>을 확인하세요. 숫자는 지어내지
          않습니다.
        </p>
      )}

      {stats && (
        <>
          <section className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4" aria-label="핵심 지표">
            <Card label="지금 접속중" value={`${fmt(stats.presence.online)}명`} sub="최근 6분 안에 신호를 보낸 브라우저" />
            <Card label="오늘 방문자" value={`${fmt(stats.presence.today)}명`} sub={`최근 7일 ${fmt(stats.visitorsLast7)}명 · 14일 ${fmt(stats.visitorsLast14)}명`} />
            <Card
              label="전체 방문자"
              value={`${fmt(stats.presence.total)}명`}
              sub={`직접 센 누적 ${fmt(stats.countedVisitors)}명 + Vercel Analytics 시작값 ${fmt(stats.analyticsStartingTotal)}명(2026-09-22~12-24)`}
            />
            <Card
              label="강좌 조회수"
              value={`${fmt(stats.courseViewsTotal)}회`}
              sub={`오늘 ${fmt(stats.courseViewsToday)}회 · 최근 7일 ${fmt(stats.courseViewsLast7)}회 · 같은 브라우저는 강좌마다 하루 1회`}
            />
          </section>

          <section className="mt-10 rounded-2xl border border-line bg-card p-5" aria-label="일자별 통계">
            <h2 className="text-xl font-black">일자별 방문자 (최근 14일)</h2>
            <div className="mt-4">
              <Bars
                unit="일"
                items={stats.days.map((d) => ({
                  label: d.date.slice(5).replace("-", "/"),
                  value: d.visitors,
                  title: `${d.date} 방문자 ${fmt(d.visitors)}명`,
                }))}
              />
            </div>
            <h2 className="mt-8 text-xl font-black">일자별 강좌 조회수 (최근 14일)</h2>
            <div className="mt-4">
              <Bars
                unit="일"
                items={stats.days.map((d) => ({
                  label: d.date.slice(5).replace("-", "/"),
                  value: d.courseViews,
                  title: `${d.date} 강좌 조회수 ${fmt(d.courseViews)}회`,
                }))}
              />
            </div>
            <p className="mt-4 text-sm text-muted">
              일자별 기록은 이 대시보드를 연 날부터 쌓입니다. 그 전 날짜가 0으로 보이는 것은 기록이
              없어서이며, 실제 방문이 0이었다는 뜻이 아닙니다.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-muted">
                    <th className="py-2 pr-3">날짜</th>
                    <th className="py-2 pr-3">방문자</th>
                    <th className="py-2">강좌 조회수</th>
                  </tr>
                </thead>
                <tbody>
                  {[...stats.days].reverse().map((d) => (
                    <tr key={d.date} className="border-b border-line/60">
                      <td className="py-2 pr-3 font-bold">{d.date}</td>
                      <td className="py-2 pr-3">{fmt(d.visitors)}명</td>
                      <td className="py-2">{fmt(d.courseViews)}회</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-6 rounded-2xl border border-line bg-card p-5" aria-label="시간대별 통계">
            <h2 className="text-xl font-black">오늘 시간대별 첫 방문</h2>
            <div className="mt-4">
              <Bars
                unit="시"
                items={stats.hoursToday.map((h) => ({
                  label: h.hour % 3 === 0 ? String(h.hour) : "",
                  value: h.visitors,
                  title: `오늘 ${h.hour}시 첫 방문 ${fmt(h.visitors)}명`,
                }))}
              />
            </div>
            <p className="mt-3 text-sm text-muted">그날 처음 들어온 시각 기준입니다(한국 시각).</p>
          </section>

          <section className="mt-6 rounded-2xl border border-line bg-card p-5" aria-label="강좌별 통계">
            <h2 className="text-xl font-black">강좌별 조회수 순위</h2>
            {stats.courses.length === 0 ? (
              <p className="mt-3 text-sm text-muted">아직 기록된 강좌 조회수가 없습니다.</p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-line text-muted">
                      <th className="py-2 pr-3">순위</th>
                      <th className="py-2 pr-3">강좌</th>
                      <th className="py-2 pr-3">전체</th>
                      <th className="py-2 pr-3">오늘</th>
                      <th className="py-2 pr-3">어제</th>
                      <th className="py-2 pr-3">최근 7일</th>
                      <th className="py-2">비중</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.courses.map((c, i) => (
                      <tr key={c.slug} className="border-b border-line/60">
                        <td className="py-2 pr-3 font-black">{i + 1}</td>
                        <td className="py-2 pr-3">
                          <Link href={`/lectures/${c.slug}`} className="font-bold hover:text-accent">
                            {titleOf.get(c.slug) ?? c.slug}
                          </Link>
                        </td>
                        <td className="py-2 pr-3 font-bold">{fmt(c.total)}회</td>
                        <td className="py-2 pr-3">{fmt(c.today)}</td>
                        <td className="py-2 pr-3">{fmt(c.yesterday)}</td>
                        <td className="py-2 pr-3">{fmt(c.last7)}</td>
                        <td className="py-2">
                          <div className="h-2 w-28 rounded bg-accent-soft">
                            <div
                              className="h-2 rounded bg-accent"
                              style={{ width: `${Math.round((c.total / maxCourse) * 100)}%` }}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <p className="mt-4 text-sm text-muted">
              조회수가 아직 없는 강좌 {fmt(zeroView.length)}개
              {zeroView.length > 0 && `: ${zeroView.slice(0, 8).map((c) => c.title).join(" · ")}${zeroView.length > 8 ? " 외" : ""}`}
            </p>
          </section>
        </>
      )}

      <section className="mt-6 grid gap-3 lg:grid-cols-2" aria-label="콘텐츠와 버셀 통계">
        <div className="rounded-2xl border border-line bg-card p-5">
          <h2 className="text-xl font-black">콘텐츠 현황</h2>
          <p className="mt-2 text-sm text-muted">강좌 전체 {fmt(COURSES.length)}개</p>
          <ul className="mt-3 space-y-1 text-sm">
            {[...tracks.entries()]
              .sort((a, b) => b[1] - a[1])
              .map(([track, count]) => (
                <li key={track} className="flex justify-between border-b border-line/60 py-1">
                  <span>{TRACK_LABELS[track] ?? track}</span>
                  <b>{fmt(count)}개</b>
                </li>
              ))}
          </ul>
          <h3 className="mt-5 font-black">최근 등록 강좌</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {recent.map((c) => (
              <li key={c.slug} className="flex justify-between gap-3 border-b border-line/60 py-1">
                <Link href={`/lectures/${c.slug}`} className="font-bold hover:text-accent">
                  {c.title}
                </Link>
                <span className="shrink-0 text-muted">{c.uploadedAt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-card p-5">
          <h2 className="text-xl font-black">Vercel 통계</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            페이지뷰·방문자·유입 경로·기기·국가는 Vercel Web Analytics가 따로 셉니다. 수집
            스크립트는 사이트에 들어가 있고, 상세 숫자는 Vercel 대시보드에서 봅니다(로그인한
            관리자만 열립니다).
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              ["Web Analytics ↗", `${VERCEL_PROJECT}/analytics`],
              ["Speed Insights ↗", `${VERCEL_PROJECT}/speed-insights`],
              ["배포 기록 ↗", `${VERCEL_PROJECT}/deployments`],
              ["실행 로그 ↗", `${VERCEL_PROJECT}/logs`],
              ["환경변수 ↗", `${VERCEL_PROJECT}/settings/environment-variables`],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-line px-3 py-2 text-sm font-bold hover:border-accent"
              >
                {label}
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            위 방문자 카운터와 Vercel 숫자는 세는 방식이 달라 서로 다를 수 있습니다. 카운터는
            브라우저 하루 1회, Vercel은 페이지뷰와 방문자를 따로 셉니다.
          </p>
        </div>
      </section>
    </div>
  );
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ bad?: string }>;
}) {
  const { bad } = await searchParams;
  if (!(await isAdmin())) return <Login bad={Boolean(bad)} />;
  let stats: AdminStats | null = null;
  try {
    stats = await readAdminStats();
  } catch (error) {
    console.error("[admin] 통계 읽기 오류", error);
  }
  return <Dashboard stats={stats} />;
}

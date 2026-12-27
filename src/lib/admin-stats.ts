import { Redis } from "@upstash/redis";
import { ANALYTICS_STARTING_TOTAL, kstDate, readStats, type Stats } from "@/lib/presence";

export type DayStat = { date: string; visitors: number; courseViews: number };
export type CourseStat = {
  slug: string;
  total: number;
  today: number;
  yesterday: number;
  last7: number;
  last14: number;
};
export type AdminStats = {
  generatedAt: string;
  presence: Stats;
  countedVisitors: number;
  analyticsStartingTotal: number;
  days: DayStat[];
  hoursToday: { hour: number; visitors: number }[];
  courses: CourseStat[];
  courseViewsTotal: number;
  courseViewsToday: number;
  courseViewsLast7: number;
  visitorsLast7: number;
  visitorsLast14: number;
};

function connect(): Redis | null {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  return url && token ? new Redis({ url, token, retry: { retries: 1 } }) : null;
}

function num(value: unknown): number {
  const n = Number(value ?? 0);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** 오늘 포함 최근 14일(KST) 날짜 목록, 오래된 날부터. */
export function last14Dates(now = Date.now()): string[] {
  return Array.from({ length: 14 }, (_, i) => kstDate(now - (13 - i) * 86_400_000));
}

/**
 * 어드민 통계. 숫자는 방문자·강좌 조회수와 같은 Upstash Redis에서 읽는다.
 * 일자별 해시(visitors:daily, course-views:daily)는 이 대시보드와 함께 쌓이기
 * 시작하므로, 그 전 날짜는 0으로 보인다(지어내지 않는다). 어제·오늘 방문자는
 * 아직 남아 있는 날짜별 방문자 목록으로도 보정한다.
 */
export async function readAdminStats(now = Date.now()): Promise<AdminStats | null> {
  const redis = connect();
  if (!redis) return null;
  const dates = last14Dates(now);
  const today = dates[13];
  const yesterday = dates[12];

  const [presence, dailyVisitors, hourly, courseTotals, courseDaily, todaySet, yesterdaySet] =
    await Promise.all([
      readStats(redis, now),
      redis.hgetall<Record<string, number>>("visitors:daily"),
      redis.hgetall<Record<string, number>>("visitors:hourly"),
      redis.hgetall<Record<string, number>>("course-views"),
      redis.hgetall<Record<string, number>>("course-views:daily"),
      redis.scard(`visitors:day:${today}`),
      redis.scard(`visitors:day:${yesterday}`),
    ]);

  const visitorsOf = (date: string) => {
    const fromHash = num(dailyVisitors?.[date]);
    if (date === today) return Math.max(fromHash, todaySet, presence.today);
    if (date === yesterday) return Math.max(fromHash, yesterdaySet);
    return fromHash;
  };
  const courseViewsOf = (date: string) =>
    Object.entries(courseDaily ?? {})
      .filter(([field]) => field.startsWith(`${date}|`))
      .reduce((sum, [, v]) => sum + num(v), 0);

  const days: DayStat[] = dates.map((date) => ({
    date,
    visitors: visitorsOf(date),
    courseViews: courseViewsOf(date),
  }));

  const slugs = new Set<string>([
    ...Object.keys(courseTotals ?? {}),
    ...Object.keys(courseDaily ?? {}).map((field) => field.split("|")[1] ?? ""),
  ]);
  slugs.delete("");
  const courses: CourseStat[] = [...slugs]
    .map((slug) => {
      const on = (date: string) => num(courseDaily?.[`${date}|${slug}`]);
      return {
        slug,
        total: num(courseTotals?.[slug]),
        today: on(today),
        yesterday: on(yesterday),
        last7: dates.slice(7).reduce((sum, d) => sum + on(d), 0),
        last14: dates.reduce((sum, d) => sum + on(d), 0),
      };
    })
    .sort((a, b) => b.total - a.total || b.last7 - a.last7);

  return {
    generatedAt: new Intl.DateTimeFormat("ko-KR", {
      timeZone: "Asia/Seoul",
      dateStyle: "medium",
      timeStyle: "medium",
    }).format(now),
    presence,
    countedVisitors: Math.max(0, presence.total - ANALYTICS_STARTING_TOTAL),
    analyticsStartingTotal: ANALYTICS_STARTING_TOTAL,
    days,
    hoursToday: Array.from({ length: 24 }, (_, hour) => ({
      hour,
      visitors: num(hourly?.[`${today}T${String(hour).padStart(2, "0")}`]),
    })),
    courses,
    courseViewsTotal: courses.reduce((sum, c) => sum + c.total, 0),
    courseViewsToday: days[13].courseViews,
    courseViewsLast7: days.slice(7).reduce((sum, d) => sum + d.courseViews, 0),
    visitorsLast7: days.slice(7).reduce((sum, d) => sum + d.visitors, 0),
    visitorsLast14: days.reduce((sum, d) => sum + d.visitors, 0),
  };
}

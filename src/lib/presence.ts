import type { Redis } from "@upstash/redis";

export type Stats = { online: number; today: number; total: number };

/**
 * 누적의 시작값. Vercel Web Analytics 가 2026-09-22 부터 2026-12-24 까지 센 방문자 수(visitors)다.
 * 이 카운터가 직접 센 수가 아니므로 저장소에 넣지 않고, 저장소의 누적에 더해서 보여 준다.
 */
export const ANALYTICS_STARTING_TOTAL = 296;

/** 화면이 신호를 보내는 간격. 무료 한도(월 50만 명령) 때문에 길게 둔다. 신호 한 번은 최대 8명령이다. */
export const HEARTBEAT_MS = 5 * 60_000;

/** 마지막 신호가 이 시간 안이면 접속중으로 본다. 간격보다 조금 길어야 늦은 신호에 숫자가 흔들리지 않는다. */
export const ONLINE_WINDOW_MS = HEARTBEAT_MS + 60_000;

/** 날짜가 바뀐 뒤에는 그날의 방문자 목록이 필요 없다. */
const DAY_KEY_TTL_SECONDS = 2 * 24 * 60 * 60;

const DEFAULT_PREFIX = "visitors";

/**
 * 한 브라우저는 하루에 한 번만 오늘·누적에 센다.
 * 스크립트 하나로 묶어, 동시에 들어온 방문이 빠지거나 두 번 세지 않게 한다.
 */
const RECORD_VISIT = `
local isNew = redis.call("SADD", KEYS[1], ARGV[1])
local total
if isNew == 1 then
  redis.call("EXPIRE", KEYS[1], ARGV[4])
  total = redis.call("INCR", KEYS[2])
  redis.call("HINCRBY", KEYS[4], ARGV[5], 1)
  redis.call("HINCRBY", KEYS[5], ARGV[6], 1)
else
  total = redis.call("GET", KEYS[2])
end
redis.call("ZADD", KEYS[3], ARGV[2], ARGV[1])
redis.call("ZREMRANGEBYSCORE", KEYS[3], "-inf", "(" .. ARGV[3])
return { redis.call("ZCARD", KEYS[3]), redis.call("SCARD", KEYS[1]), tonumber(total or 0) }
`;

export function kstDate(now: number): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function keys(now: number, prefix: string) {
  return {
    day: `${prefix}:day:${kstDate(now)}`,
    total: `${prefix}:total`,
    online: `${prefix}:online`,
    daily: `${prefix}:daily`,
    hourly: `${prefix}:hourly`,
  };
}

function toStats(online: number, today: number, counted: number): Stats {
  return { online, today, total: ANALYTICS_STARTING_TOTAL + counted };
}

export async function recordVisit(
  redis: Pick<Redis, "eval">,
  id: string,
  now = Date.now(),
  prefix = DEFAULT_PREFIX,
): Promise<Stats> {
  const { day, total, online, daily, hourly } = keys(now, prefix);
  const date = kstDate(now);
  const hour = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    hourCycle: "h23",
  }).format(now);
  const counts = await redis.eval<(string | number)[], [number, number, number]>(
    RECORD_VISIT,
    [day, total, online, daily, hourly],
    [id, now, now - ONLINE_WINDOW_MS, DAY_KEY_TTL_SECONDS, date, `${date}T${hour}`],
  );
  return toStats(...counts);
}

export async function readStats(
  redis: Pick<Redis, "zcount" | "scard" | "get">,
  now = Date.now(),
  prefix = DEFAULT_PREFIX,
): Promise<Stats> {
  const { day, total, online } = keys(now, prefix);
  const [onlineCount, todayCount, counted] = await Promise.all([
    redis.zcount(online, now - ONLINE_WINDOW_MS, "+inf"),
    redis.scard(day),
    redis.get<number>(total),
  ]);
  return toStats(onlineCount, todayCount, counted ?? 0);
}

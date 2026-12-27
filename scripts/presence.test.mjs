/**
 * 방문자 카운터 시험.
 *   npm run test:presence                                          저장소 없이 도는 시험만
 *   vercel env run -e production -- npm run test:presence          실제 Redis 에서 스크립트까지 시험
 * 실제 Redis 시험은 임의의 접두어만 쓰고 끝나면 지운다. 운영 숫자는 건드리지 않는다.
 */
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { after, test } from "node:test";
import { Redis } from "@upstash/redis";
import {
  ANALYTICS_STARTING_TOTAL,
  HEARTBEAT_MS,
  ONLINE_WINDOW_MS,
  kstDate,
  readStats,
  recordVisit,
} from "../src/lib/presence.ts";

const NOON = Date.parse("2026-12-24T03:00:00Z"); // 한국 시각 12:00
const DAY = 24 * 60 * 60_000;

test("날짜는 한국 시각 자정에 바뀐다", () => {
  assert.equal(kstDate(Date.parse("2026-12-24T14:59:59Z")), "2026-12-24");
  assert.equal(kstDate(Date.parse("2026-12-24T15:00:00Z")), "2026-12-25");
});

test("접속중 판정 시간은 신호 간격보다 길다", () => {
  assert.ok(ONLINE_WINDOW_MS > HEARTBEAT_MS);
});

test("빈 저장소의 누적은 Analytics 시작값 296 이다", async () => {
  const empty = { zcount: async () => 0, scard: async () => 0, get: async () => null };
  assert.deepEqual(await readStats(empty, NOON), { online: 0, today: 0, total: 296 });
});

test("저장소 오류를 숨기지 않는다", async () => {
  const broken = { eval: async () => { throw new Error("quota"); } };
  await assert.rejects(recordVisit(broken, "visitor", NOON), /quota/);
});

const { KV_REST_API_URL: url, KV_REST_API_TOKEN: token } = process.env;

test("실제 Redis", { skip: !(url && token) && "KV_REST_API_* 없음" }, async (t) => {
  const redis = new Redis({ url, token });
  const prefix = `test:${randomUUID()}`;
  const visit = (id, now) => recordVisit(redis, id, now, prefix);
  const base = ANALYTICS_STARTING_TOTAL;
  after(() =>
    redis.del(...[NOON, NOON + DAY].map((d) => `${prefix}:day:${kstDate(d)}`), `${prefix}:total`, `${prefix}:online`, `${prefix}:daily`, `${prefix}:hourly`),
  );

  await t.test("첫 방문은 오늘과 누적을 1 올린다", async () => {
    assert.deepEqual(await visit("a", NOON), { online: 1, today: 1, total: base + 1 });
  });
  await t.test("같은 날 다시 와도 한 번만 센다", async () => {
    assert.deepEqual(await visit("a", NOON + 1000), { online: 1, today: 1, total: base + 1 });
  });
  await t.test("동시에 온 방문을 빠뜨리지 않는다", async () => {
    await Promise.all(Array.from({ length: 10 }, (_, i) => visit(`p${i}`, NOON + 2000)));
    assert.deepEqual(await readStats(redis, NOON + 2000, prefix), { online: 11, today: 11, total: base + 11 });
  });
  await t.test("신호가 끊기면 접속중에서 빠지고 누적은 남는다", async () => {
    const later = NOON + 2001 + ONLINE_WINDOW_MS;
    assert.deepEqual(await readStats(redis, later, prefix), { online: 0, today: 11, total: base + 11 });
    assert.deepEqual(await visit("a", later), { online: 1, today: 11, total: base + 11 });
  });
  await t.test("다음 날에는 오늘이 다시 시작하고 누적은 이어진다", async () => {
    assert.deepEqual(await visit("a", NOON + DAY), { online: 1, today: 1, total: base + 12 });
  });
  await t.test("일자별 기록이 남는다", async () => {
    assert.equal(Number(await redis.hget(`${prefix}:daily`, kstDate(NOON))), 11);
    assert.equal(Number(await redis.hget(`${prefix}:daily`, kstDate(NOON + DAY))), 1);
  });
  await t.test("날짜별 목록은 저절로 지워진다", async () => {
    assert.ok((await redis.ttl(`${prefix}:day:${kstDate(NOON)}`)) > 0);
  });
});

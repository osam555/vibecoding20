import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";
import { readStats, recordVisit, type Stats } from "@/lib/presence";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };

// 방문자 수는 Upstash Redis(Vercel Marketplace, 무료 요금제)에 저장합니다. 재배포·재시작에도 남습니다.
// 환경변수는 운영에만 있습니다. 미리보기·로컬 방문이 실제 숫자를 올리지 않게 하기 위해서입니다.
function connect(): Redis | null {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  return url && token ? new Redis({ url, token, retry: { retries: 1 } }) : null;
}

/** 저장소가 없거나 실패하면 숫자를 지어내지 않고 503 을 냅니다. */
async function respond(load: (redis: Redis) => Promise<Stats>) {
  const redis = connect();
  if (!redis) {
    return NextResponse.json({ error: "store not configured" }, { status: 503, headers: NO_STORE });
  }
  try {
    return NextResponse.json(await load(redis), { headers: NO_STORE });
  } catch (error) {
    console.error("[presence] 방문자 저장소 오류", error);
    return NextResponse.json({ error: "store unavailable" }, { status: 503, headers: NO_STORE });
  }
}

export async function GET() {
  return respond((redis) => readStats(redis));
}

export async function POST(request: Request) {
  let id = "";
  try {
    const body = (await request.json()) as { id?: unknown } | null;
    if (typeof body?.id === "string") id = body.id;
  } catch {
    // 잘못된 본문은 아래에서 거부합니다.
  }
  if (!/^[A-Za-z0-9-]{16,80}$/.test(id)) {
    return NextResponse.json({ error: "invalid visitor" }, { status: 400 });
  }
  return respond((redis) => recordVisit(redis, id));
}

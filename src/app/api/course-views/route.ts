import { Redis } from "@upstash/redis";
import { NextResponse } from "next/server";
import { TOP10_COURSE_SLUGS, type CourseViews } from "@/lib/course-views";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };
const KEY = "course-views";

// 강좌 조회수는 방문자 카운터와 같은 Upstash Redis에 저장한다.
// 환경변수는 운영에만 있어 미리보기·로컬 방문은 실제 숫자를 올리지 않는다.
function connect(): Redis | null {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  return url && token ? new Redis({ url, token, retry: { retries: 1 } }) : null;
}

function emptyViews(): CourseViews {
  return Object.fromEntries(TOP10_COURSE_SLUGS.map((slug) => [slug, 0]));
}

/** 저장소가 없거나 실패하면 숫자를 지어내지 않고 503 을 낸다. */
export async function GET() {
  const redis = connect();
  if (!redis) {
    return NextResponse.json({ error: "store not configured" }, { status: 503, headers: NO_STORE });
  }
  try {
    const raw = await redis.hgetall<Record<string, number>>(KEY);
    const views = emptyViews();
    for (const slug of TOP10_COURSE_SLUGS) {
      const value = Number(raw?.[slug] ?? 0);
      views[slug] = Number.isFinite(value) ? value : 0;
    }
    return NextResponse.json({ views }, { headers: NO_STORE });
  } catch (error) {
    console.error("[course-views] 조회수 저장소 오류", error);
    return NextResponse.json({ error: "store unavailable" }, { status: 503, headers: NO_STORE });
  }
}

export async function POST(request: Request) {
  let slug = "";
  try {
    const body = (await request.json()) as { slug?: unknown } | null;
    if (typeof body?.slug === "string") slug = body.slug;
  } catch {
    // 잘못된 본문은 아래에서 거부합니다.
  }
  if (!(TOP10_COURSE_SLUGS as readonly string[]).includes(slug)) {
    return NextResponse.json({ error: "invalid course" }, { status: 400 });
  }
  const redis = connect();
  if (!redis) {
    return NextResponse.json({ error: "store not configured" }, { status: 503, headers: NO_STORE });
  }
  try {
    const views = await redis.hincrby(KEY, slug, 1);
    return NextResponse.json({ slug, views }, { headers: NO_STORE });
  } catch (error) {
    console.error("[course-views] 조회수 저장소 오류", error);
    return NextResponse.json({ error: "store unavailable" }, { status: 503, headers: NO_STORE });
  }
}

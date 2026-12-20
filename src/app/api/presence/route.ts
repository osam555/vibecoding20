import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// 측정 시작 이후의 실제 접속 세션을 집계합니다.
// 서버 인스턴스 메모리에 보관되므로 재배포·재시작 시 누적은 다시 시작됩니다.
type PresenceStore = {
  startedAt: string;
  lastSeen: Map<string, number>;
  todayDate: string;
  todayIds: Set<string>;
  totalIds: Set<string>;
};

const globalStore = globalThis as typeof globalThis & {
  __vibecodingPresence?: PresenceStore;
};

function kstDate(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function store(): PresenceStore {
  if (!globalStore.__vibecodingPresence) {
    globalStore.__vibecodingPresence = {
      startedAt: new Date().toISOString(),
      lastSeen: new Map(),
      todayDate: kstDate(),
      todayIds: new Set(),
      totalIds: new Set(),
    };
  }
  const current = globalStore.__vibecodingPresence;
  const today = kstDate();
  if (current.todayDate !== today) {
    current.todayDate = today;
    current.todayIds = new Set();
  }
  return current;
}

function snapshot() {
  const current = store();
  const cutoff = Date.now() - 90_000;
  for (const [id, seen] of current.lastSeen) {
    if (seen < cutoff) current.lastSeen.delete(id);
  }
  return {
    online: current.lastSeen.size,
    today: current.todayIds.size,
    total: current.totalIds.size,
    startedAt: current.startedAt,
  };
}

export async function GET() {
  return NextResponse.json(snapshot(), {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  let id = "";
  try {
    const body = (await request.json()) as { id?: unknown };
    if (typeof body.id === "string") id = body.id;
  } catch {
    // 잘못된 본문은 아래에서 거부합니다.
  }
  if (!/^[A-Za-z0-9-]{16,80}$/.test(id)) {
    return NextResponse.json({ error: "invalid session" }, { status: 400 });
  }
  const current = store();
  if (current.totalIds.size < 100_000) current.totalIds.add(id);
  if (current.todayIds.size < 100_000) current.todayIds.add(id);
  current.lastSeen.set(id, Date.now());
  return NextResponse.json(snapshot(), {
    headers: { "Cache-Control": "no-store" },
  });
}

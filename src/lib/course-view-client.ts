/**
 * 강좌 조회수를 한 번 기록한다.
 * 같은 브라우저에서는 강좌마다 하루에 한 번만 세어 새로고침으로 숫자가
 * 부풀지 않게 한다. 기록에 성공한 뒤에만 "셌다"고 표시하므로, 전송이
 * 실패하거나 중간에 페이지를 떠나도 다음 방문 때 다시 셀 수 있다.
 * 성공하면 서버가 돌려준 최신 조회수를, 이미 셌거나 실패하면 null을 준다.
 */
const inFlight = new Set<string>();

export async function recordCourseView(slug: string): Promise<number | null> {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(new Date());
  const key = `course-view:${slug}:${today}`;
  try {
    if (window.localStorage.getItem(key)) return null;
  } catch {
    // 저장소를 못 쓰는 브라우저에서는 그대로 한 번 보낸다.
  }
  if (inFlight.has(key)) return null;
  inFlight.add(key);
  try {
    const res = await fetch("/api/course-views", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
      keepalive: true,
    });
    if (!res.ok) return null;
    try {
      window.localStorage.setItem(key, "1");
    } catch {
      // 표시를 못 남겨도 이번 기록 자체는 이미 서버에 반영됐다.
    }
    const data = (await res.json().catch(() => null)) as { views?: unknown } | null;
    return typeof data?.views === "number" ? data.views : null;
  } catch {
    return null;
  } finally {
    inFlight.delete(key);
  }
}

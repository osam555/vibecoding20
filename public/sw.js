// 대충영어 코딩스쿨 PWA 서비스 워커
// 원칙: 네트워크 우선(Network-First).
// 온라인일 때는 항상 서버의 최신 응답을 받아오고, 캐시는 오프라인일 때만 대체용으로 쓴다.
// (배포 후 옛 화면이 남는 캐시 문제를 막기 위해 HTML·RSC·정적 파일을 가리지 않고 네트워크가 먼저다.)
const CACHE_NAME = "daechung-coding-pwa-v1";

// 캐시하면 안 되는 경로(비밀번호 게이트·API·서비스 워커 자신)
function isCacheable(url) {
  if (url.origin !== self.location.origin) return false;
  if (url.pathname.startsWith("/api/")) return false;
  if (url.pathname === "/gate" || url.pathname.startsWith("/gate/")) return false;
  if (url.pathname.startsWith("/skills/installed-skills-2026-10")) return false;
  if (url.pathname === "/sw.js") return false;
  return true;
}

self.addEventListener("install", () => {
  // 새 서비스 워커를 기다리지 않고 바로 활성화한다.
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // 이전 버전 캐시는 모두 지운다.
      const names = await caches.keys();
      await Promise.all(
        names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))
      );
      await self.clients.claim();
    })()
  );
});

async function networkFirst(request, url) {
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type === "basic" && isCacheable(url)) {
      const copy = response.clone();
      caches
        .open(CACHE_NAME)
        .then((cache) => cache.put(request, copy))
        .catch(() => {});
    }
    return response;
  } catch {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;

    if (request.mode === "navigate") {
      const fallback = await cache.match("/");
      if (fallback) return fallback;
    }

    return new Response("오프라인 상태입니다. 인터넷 연결을 확인해 주세요.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Next.js 클라이언트 내비게이션용 RSC 요청은 캐시 대상에서 빼되, 네트워크는 그대로 이용한다.
  if (request.headers.get("RSC") === "1") return;

  event.respondWith(networkFirst(request, url));
});

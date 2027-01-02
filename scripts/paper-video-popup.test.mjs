/**
 * 논문영상 시리즈 팝업 설정·헬퍼 시험. npm run test:popup
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  DAY_MS,
  PAPER_VIDEO_POPUP,
  createDismissal,
  isDismissed,
  isDismissedNow,
  isExcludedPath,
  kstDateString,
  nextKstMidnight,
  serializeDismissal,
  shouldShowPaperPopup,
  youtubeEmbedUrl,
  youtubeThumbnailUrl,
} from "../src/lib/paper-video-popup.ts";

test("대표 영상 설정이 확정안과 같다", () => {
  assert.equal(PAPER_VIDEO_POPUP.enabled, true);
  assert.equal(PAPER_VIDEO_POPUP.videoId, "w1GwCW-lob4");
  assert.equal(
    PAPER_VIDEO_POPUP.title,
    "MP3를 들려주자 1초 만에 찡그린 태아 — 귀는 몰라도 뇌는 안다",
  );
  assert.equal(PAPER_VIDEO_POPUP.badge, "소리·뇌 연구 논문 시리즈");
  assert.equal(PAPER_VIDEO_POPUP.storageKey, "vc20-paper-popup-dismissed-until");
  assert.equal(PAPER_VIDEO_POPUP.disclaimer, "손실 압축음이 해롭다는 의학 증거는 아직 없습니다.");
  assert.equal(PAPER_VIDEO_POPUP.seriesHref, "/lectures/sound-brain-papers");
  assert.equal(PAPER_VIDEO_POPUP.seriesLabel, "논문 9선 전체 보기");
  assert.deepEqual(
    PAPER_VIDEO_POPUP.ctas.map((cta) => [cta.label, cta.href]),
    [
      ["1분 청각나이 맛보기", "https://brain-hz.com/hearing-age?ref=paper-popup-vc"],
      ["작심 3개월 신청", "https://brain-hz.com/jaksim?ref=paper-popup-vc"],
    ],
  );
});

test("유튜브 임베드·썸네일 주소는 videoId 로 만든다", () => {
  assert.equal(
    youtubeEmbedUrl(),
    "https://www.youtube.com/embed/w1GwCW-lob4?autoplay=1&rel=0",
  );
  assert.equal(
    youtubeThumbnailUrl(),
    "https://i.ytimg.com/vi/w1GwCW-lob4/hqdefault.jpg",
  );
  assert.equal(
    youtubeEmbedUrl("abc123XYZ_-"),
    "https://www.youtube.com/embed/abc123XYZ_-?autoplay=1&rel=0",
  );
});

test("10강(본문 임베드)과 /admin 에서는 미니 카드를 띄우지 않는다", () => {
  assert.equal(isExcludedPath("/lectures/sound-brain-papers/lesson-10"), true);
  assert.equal(isExcludedPath("/lectures/sound-brain-papers/lesson-10/"), true);
  assert.equal(isExcludedPath("/lectures/sound-brain-papers/lesson-10?x=1"), true);
  assert.equal(isExcludedPath("/lectures/sound-brain-papers/lesson-100"), false);
  assert.equal(isExcludedPath("/admin"), true);
  assert.equal(isExcludedPath("/admin/stats"), true);
  assert.equal(isExcludedPath("/administrator"), false);
  assert.equal(isExcludedPath("/"), false);
  assert.equal(isExcludedPath("/lectures/sound-brain-papers"), false);
  assert.equal(isExcludedPath("/lectures/sound-brain-papers/lesson-09"), false);
});

test("enabled=false 면 어느 경로에서도 띄우지 않는다", () => {
  assert.equal(shouldShowPaperPopup("/"), true);
  assert.equal(
    shouldShowPaperPopup("/", { enabled: false, excludedPaths: PAPER_VIDEO_POPUP.excludedPaths }),
    false,
  );
  assert.equal(shouldShowPaperPopup("/lectures/sound-brain-papers/lesson-10"), false);
});

test("오늘 하루 안 보기는 한국 시각 다음 날 자정에 만료된다", () => {
  // 2026-12-31 11:10 KST = 2026-12-31 02:10 UTC
  const morning = Date.parse("2026-12-31T02:10:00Z");
  const midnight = Date.parse("2026-12-31T15:00:00Z"); // 2027-01-01 00:00 KST
  assert.equal(kstDateString(morning), "2026-12-31");
  assert.equal(nextKstMidnight(morning), midnight);

  // 23:59:59 KST 도 같은 날 자정(3초 뒤)에 만료
  assert.equal(nextKstMidnight(midnight - 1000), midnight);
  // 자정을 넘긴 순간(00:00 KST)은 그 다음 날 자정이 된다
  assert.equal(nextKstMidnight(midnight), midnight + DAY_MS);
});

test("저장 값은 만료 시각 전까지 유효하고, 망가진 값은 무시한다", () => {
  const now = Date.parse("2026-12-31T02:10:00Z");
  const dismissal = createDismissal(now);
  assert.deepEqual(dismissal, {
    date: "2026-12-31",
    expiresAt: Date.parse("2026-12-31T15:00:00Z"),
  });
  const raw = serializeDismissal(dismissal);
  assert.equal(isDismissed(raw, now), true);
  assert.equal(isDismissed(raw, dismissal.expiresAt - 1), true);
  assert.equal(isDismissed(raw, dismissal.expiresAt), false);
  // 예전/다른 형식 호환
  assert.equal(isDismissed(String(dismissal.expiresAt + 1000), now), true);
  assert.equal(isDismissed(String(now - 1), now), false);
  // 망가진 값·빈 값은 "안 보지 않음"
  assert.equal(isDismissed(null, now), false);
  assert.equal(isDismissed("", now), false);
  assert.equal(isDismissed("{bad", now), false);
  assert.equal(isDismissed("not-a-number", now), false);
});

test("isDismissedNow 는 현재 시각 기준으로 판정한다", () => {
  assert.equal(isDismissedNow(String(Date.now() + 60_000)), true);
  assert.equal(isDismissedNow(String(Date.now() - 60_000)), false);
  assert.equal(isDismissedNow(null), false);
  assert.equal(isDismissedNow(undefined), false);
});

test("슬라이드는 대표 롱폼 + 논문 1~9편 전체를 담고 양끝에서 감싼다", async () => {
  const { wrapSlideIndex } = await import("../src/lib/paper-video-popup.ts");
  assert.equal(PAPER_VIDEO_POPUP.slides.length, 10);
  assert.equal(PAPER_VIDEO_POPUP.slides[0].videoId, PAPER_VIDEO_POPUP.videoId);
  assert.deepEqual(
    PAPER_VIDEO_POPUP.slides.slice(1).map((s) => s.label),
    ["논문 1편","논문 2편","논문 3편","논문 4편","논문 5편","논문 6편","논문 7편","논문 8편","논문 9편"],
  );
  assert.equal(new Set(PAPER_VIDEO_POPUP.slides.map((s) => s.videoId)).size, 10);
  assert.equal(wrapSlideIndex(10, 10), 0);
  assert.equal(wrapSlideIndex(-1, 10), 9);
  assert.equal(wrapSlideIndex(3, 10), 3);
});

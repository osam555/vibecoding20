/**
 * 첫 방문 1탭 관심 분야 온보딩 설문 설정·헬퍼 시험. npm run test:onboarding
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  ONBOARDING_SURVEY,
  ONBOARDING_SURVEY_EVENT,
  createSelectedState,
  createSkippedState,
  getInterestOption,
  isAutoOpenPath,
  isOnboardingDecided,
  kstDateString,
  normalizePath,
  parseOnboardingState,
  serializeOnboardingState,
  shouldAutoOpenSurvey,
  shouldHoldPaperCardForOnboarding,
} from "../src/lib/onboarding-survey.ts";
import { COURSES } from "../src/lib/courses.ts";

test("질문과 4개 선택지가 확정안과 같다", () => {
  assert.equal(ONBOARDING_SURVEY.enabled, true);
  assert.equal(ONBOARDING_SURVEY.question, "지금 가장 먼저 해 보고 싶은 건?");
  assert.equal(ONBOARDING_SURVEY.storageKey, "vc20-onboarding-survey-v1");
  assert.equal(ONBOARDING_SURVEY_EVENT, "vc20:onboarding-survey");
  assert.deepEqual(
    ONBOARDING_SURVEY.options.map((o) => [o.id, o.emoji, o.label, o.hint]),
    [
      ["assistant", "1️⃣", "나만의 AI 비서", "피클 시작 · 아침 브리핑 · 카톡 자동화"],
      ["homepage", "2️⃣", "내 홈페이지 만들기", "코딩 없이 1장 공개 · SEO · AI 검색"],
      ["video", "3️⃣", "영상·홍보·광고", "숏폼 제작 · 인스타 손자병법 · 광고 분석"],
      ["english", "4️⃣", "영어·청각회춘", "대충영어 · 무손실 논문 9선 · 6개 앱 추천기"],
    ],
  );
});

test("분야별 추천 강좌 3개 — 12개 slug 가 모두 실제 COURSES 강좌다", () => {
  const bySlug = new Map(COURSES.map((c) => [c.slug, c]));
  const all = ONBOARDING_SURVEY.options.flatMap((o) => [...o.courses]);
  assert.equal(all.length, 12);
  assert.equal(new Set(all).size, 12, "12개 강좌가 서로 겹치지 않는다");
  for (const option of ONBOARDING_SURVEY.options) {
    assert.equal(option.courses.length, 3);
    for (const slug of option.courses) {
      const course = bySlug.get(slug);
      assert.ok(course, `${option.id} 의 ${slug} 가 COURSES 에 있어야 한다`);
      assert.ok(course.title.length > 0);
      assert.ok(course.tagline.length > 0);
    }
  }
  assert.deepEqual(
    ONBOARDING_SURVEY.options.map((o) => [...o.courses]),
    [
      ["pickle-100x", "kakao-droidpod", "pickle-ai-assistant"],
      ["landing-page", "agent-homepage", "muse-homepage-vercel"],
      ["reels-factory", "instagram-sonja", "instagram-ad-concepts"],
      ["jaksim-special", "sound-brain-papers", "five-apps"],
    ],
  );
});

test("선택·건너뛰기 상태를 저장하고 그대로 읽는다", () => {
  // 2027-01-02 00:11 KST = 2027-01-01 15:11 UTC
  const now = Date.parse("2027-01-01T15:11:00Z");
  assert.equal(kstDateString(now), "2027-01-02");

  const selected = createSelectedState("english", now);
  assert.deepEqual(selected, {
    version: 1,
    status: "selected",
    interest: "english",
    decidedAt: now,
    date: "2027-01-02",
  });
  assert.deepEqual(parseOnboardingState(serializeOnboardingState(selected)), selected);
  assert.equal(isOnboardingDecided(serializeOnboardingState(selected)), true);

  const skipped = createSkippedState(now);
  assert.equal(skipped.status, "skipped");
  assert.equal(skipped.interest, null);
  assert.deepEqual(parseOnboardingState(serializeOnboardingState(skipped)), skipped);
  assert.equal(isOnboardingDecided(serializeOnboardingState(skipped)), true);
});

test("망가진 값·모르는 분야는 '아직 안 답함'으로 본다", () => {
  assert.equal(parseOnboardingState(null), null);
  assert.equal(parseOnboardingState(undefined), null);
  assert.equal(parseOnboardingState(""), null);
  assert.equal(parseOnboardingState("{bad"), null);
  assert.equal(parseOnboardingState("true"), null);
  assert.equal(parseOnboardingState(JSON.stringify({ version: 2, status: "skipped" })), null);
  assert.equal(
    parseOnboardingState(
      JSON.stringify({ version: 1, status: "selected", interest: "unknown", decidedAt: 1, date: "2027-01-02" }),
    ),
    null,
  );
  assert.equal(
    parseOnboardingState(
      JSON.stringify({ version: 1, status: "selected", interest: null, decidedAt: 1, date: "2027-01-02" }),
    ),
    null,
  );
  assert.equal(
    parseOnboardingState(
      JSON.stringify({ version: 1, status: "skipped", interest: null, decidedAt: "x", date: "2027-01-02" }),
    ),
    null,
  );
  assert.equal(
    parseOnboardingState(
      JSON.stringify({ version: 1, status: "skipped", interest: null, decidedAt: 1, date: "20270102" }),
    ),
    null,
  );
  assert.equal(isOnboardingDecided("not json"), false);
  // skipped 인데 예전 값 interest 가 남아 있어도 알려진 분야면 skipped 로 읽는다
  const lenient = parseOnboardingState(
    JSON.stringify({ version: 1, status: "skipped", interest: "video", decidedAt: 1, date: "2027-01-02" }),
  );
  assert.equal(lenient?.status, "skipped");
  assert.equal(lenient?.interest, null);
});

test("getInterestOption 은 id 로 선택지를 찾는다", () => {
  assert.equal(getInterestOption("assistant")?.label, "나만의 AI 비서");
  assert.equal(getInterestOption("english")?.courses[1], "sound-brain-papers");
  assert.equal(getInterestOption("nope"), undefined);
});

test("자동으로 여는 경로는 홈(/) 뿐이다", () => {
  assert.equal(normalizePath("/"), "/");
  assert.equal(normalizePath("/?utm=x"), "/");
  assert.equal(normalizePath("/lectures/"), "/lectures");
  assert.equal(isAutoOpenPath("/"), true);
  assert.equal(isAutoOpenPath("/?from=search"), true);
  assert.equal(isAutoOpenPath("/lectures"), false);
  assert.equal(isAutoOpenPath("/lectures/pickle-100x"), false);
  assert.equal(isAutoOpenPath("/admin"), false);
});

test("첫 방문(홈 + 미응답)에만 자동으로 열고, 답하면 다시 열지 않는다", () => {
  const now = Date.parse("2027-01-01T15:11:00Z");
  const skipped = serializeOnboardingState(createSkippedState(now));
  const selected = serializeOnboardingState(createSelectedState("video", now));

  assert.equal(shouldAutoOpenSurvey("/", null), true);
  assert.equal(shouldAutoOpenSurvey("/", "{bad"), true);
  assert.equal(shouldAutoOpenSurvey("/", skipped), false);
  assert.equal(shouldAutoOpenSurvey("/", selected), false);
  assert.equal(shouldAutoOpenSurvey("/lectures", null), false);
  assert.equal(
    shouldAutoOpenSurvey("/", null, { enabled: false, autoOpenPaths: ["/"], storageKey: "k" }),
    false,
  );
});

test("논문영상 미니 카드는 설문이 끝날 때까지 홈에서 미뤄진다", () => {
  const now = Date.parse("2027-01-01T15:11:00Z");
  const skipped = serializeOnboardingState(createSkippedState(now));

  assert.equal(shouldHoldPaperCardForOnboarding("/", null), true);
  assert.equal(shouldHoldPaperCardForOnboarding("/", "{bad"), true);
  assert.equal(shouldHoldPaperCardForOnboarding("/", skipped), false);
  assert.equal(shouldHoldPaperCardForOnboarding("/lectures/pickle-100x", null), false);
  assert.equal(
    shouldHoldPaperCardForOnboarding("/", null, { enabled: false, autoOpenPaths: ["/"], storageKey: "k" }),
    false,
  );
});

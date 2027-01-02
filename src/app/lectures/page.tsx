import type { Metadata } from "next";
import Link from "next/link";
import { COURSES, type Course } from "@/lib/courses";
import { getAllLessons } from "@/lib/lessons";
import { CourseCard } from "@/components/CourseCard";
import { SectionHeader } from "@/components/SectionHeader";
import { PAGE_IMAGES, shareMetadata } from "@/lib/share";
import { matchesQuery } from "@/lib/search";
import { CORNERS } from "@/lib/corners";
import {
  ALL_TOPIC_DESCRIPTION,
  LEVEL_FILTERS,
  TOPIC_DESCRIPTIONS,
  countByLevel,
  lecturesHref,
  levelLabelOf,
  resolveLevelKey,
  resolveTopic,
  topicCourses,
  topicLabel,
} from "@/lib/lecture-topics";

const title = "코딩스쿨 강좌";
const description =
  "대충영어 코딩스쿨(대충코딩)의 강좌 목록. 무손실 대충영어, 카카오톡, 인스타, 쇼츠·영상제작, 유튜브, 홈페이지, 자동화 7개 주제와 왕초보·초급·중급·고급 난이도로 찾아볼 수 있습니다.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/lectures" },
  ...shareMetadata({ title, description, path: "/lectures", image: PAGE_IMAGES.lectures }),
};

const KAKAO_COMPARE = [
  {
    slug: "kakao-channel-outreach",
    name: "카카오 채널 문의자 243명 발송·정리 (공식 채널)",
    definition: "내 카카오톡 채널(공식 채널) 파트너센터의 1:1 문의방에 피클이 브라우저로 들어가 안내 문구를 보내고, 대화 속 연락처를 고객 DB로 정리하기",
    needs: "카카오 채널 파트너센터 관리자 계정, 피클(AI 비서), 브라우저, 보낼 안내 문구 1개와 링크 — 드로이드팟 설치 없이 바로 가능",
    fit: "내 채널로 먼저 문의한 사람에게 새 소식·안내를 다시 보내고 싶을 때",
    caution: "내가 운영하는 채널에 문의한 사람에게만. 비밀번호·채팅창 입력은 맡기지 않고 관리자 추가 인증(OTP)만 사람이 직접. 문구·발송 시점은 사람 승인, 수신거부·차단은 자동 제외. 결과는 채널 환경에 따라 다를 수 있음",
  },
  {
    slug: "kakao-personal-automation",
    name: "개인 계정 자동화 5가지",
    definition: "비즈니스 채널(공식 API) 없이 개인 카톡을 자동화하는 다섯 갈래를 같은 틀로 비교해 하나를 고르는 개념 강좌",
    needs: "방식마다 다름 — PlayMCP 나와의 채팅방, PC 접근성, 매크로, 부계정·공기계 등. 먼저 자동화할 일 한 가지를 정하기",
    fit: "가볍게 시작하고 싶거나, 어떤 방식이 안전한지부터 알고 싶을 때",
    caution: "공식 기능이 아닌 방식은 모두 약관·계정 제한 위험이 있다고 보고 시작. 자동 답장 같은 바깥 쓰기는 사람 승인 뒤에만. 로컬 DB·LOCO는 권하지 않음",
  },
  {
    slug: "kakao-chatbot",
    name: "오픈채팅 챗봇 만들기",
    definition: "내가 운영하는 오픈채팅·단톡방에서 호출어로 부르면 내 자료로 답하고, 정해진 시각에 안내를 올리는 챗봇",
    needs: "안드로이드 공기계(상시 충전·와이파이) + 본계정이 아닌 부계정(다른 전화번호), 메신저봇R, Vercel 계정과 AI API 키, 내 자료와 내가 운영하는 방",
    fit: "오픈채팅·단톡방 운영에서 반복 질문과 정기 안내를 줄이고 싶을 때",
    caution: "오픈채팅용 공식 봇 API가 없어 알림을 읽고 답장하는 비공식 방식 — 약관·계정 제한 위험. 내가 운영하는 방에서만, 동의·광고 표시·개인정보 선 지키기",
  },
  {
    slug: "kakao-droidpod",
    name: "피클로 카톡 발송 자동화 (드로이드팟)",
    definition: "남는 안드로이드 폰을 피클 전용 폰으로 만들어, 에이전트가 실제 앱을 열고 화면·알림을 읽고 조작하게 하기. 카톡 전용이 아니라 다른 앱도 다룰 수 있고, 이 강좌에서는 카톡 답장·발송을 예로 듦",
    needs: "Android 9 이상 남는 폰(듀얼넘버로 한 개 폰으로 하는 방법도 강좌에 있음), Tailscale 계정, 피클 등 에이전트 계정, 상시 충전·와이파이",
    fit: "피클이 카톡을 비롯해 폰 앱을 실제로 열고 읽고 조작하는 일까지 맡아야 할 때",
    caution: "드로이드팟은 폰을 만지는 눈과 손, 테일스케일은 피클이 폰까지 오는 길 — 둘 다 필요하고 듀얼넘버여도 테일스케일은 필요. 메인 폰 말고 전용 폰에 필요한 앱·계정만, 민감 앱 보호는 직접 골라야 함. 대량 발송이 아닌 개인 비서 용도, 발송은 사람 승인 뒤",
  },
  {
    slug: "kakao-joyride",
    name: "ChatGPT로 카톡 화면 조작하기 (Joyride)",
    definition: "안드로이드 화면과 마이크를 공유해 ChatGPT가 앱을 직접 조작하는 실험 도구. 카톡 전용이 아니라 다른 앱 화면도 조작할 수 있고, 이 강좌에서는 카톡 읽기·요약·답장 초안을 예로 듦",
    needs: "ChatGPT Pro와 Skydive 지원 지역 조건, ARM64·Android 13 이상 폰, 접근성 기능(Joyride Controls) 허용",
    fit: "카톡을 비롯해 폰 앱 화면을 보며 조작하게 하고 싶고, 읽기·요약·답장 초안부터 맡겨 보고 싶을 때",
    caution: "OpenAI 공식 앱이 아닌 실험적 오픈소스 포트. 세션 동안 화면·마이크 오디오가 OpenAI와 공유되고 10분 뒤 자동 종료. 한국 계정·지역에서 되는지 먼저 확인(보장 없음). 은행·결제·인증·민감한 대화 화면은 띄우지 않기, 전송은 사람 확인 뒤",
  },
] as const;

function KakaoCompare() {
  return (
    <details className="mb-8 rounded-2xl border border-line bg-card p-5 sm:p-6">
      <summary className="cursor-pointer text-xl font-black tracking-tight">
        카톡 자동화, 뭐부터 할까?
        <span className="ml-2 text-sm font-bold text-muted">다섯 가지 방법 비교 (눌러서 접기/펴기)</span>
      </summary>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        드로이드팟 설치 없이 내 채널 문의자에게 바로 안내를 보내려면 카카오 채널 문의자 243명
        발송·정리부터. 목적별 선택: 가볍게 시작하려면 개인 계정 5가지 비교부터, 오픈채팅 운영이면
        오픈채팅 챗봇, 피클이 실제 발송까지 해야 하면 드로이드팟, 화면을 보며 조작하게 하려면
        Joyride를 보세요.
        드로이드팟과 Joyride는 카톡만 되는 도구가 아니라 폰의 다른 앱도 열고 조작할 수 있으며,
        여기서는 카톡 자동화를 예로 비교합니다.
      </p>
      <div className="mt-5 hidden gap-4 border-b border-line pb-2 text-xs font-black text-muted md:grid md:grid-cols-[1.1fr_1.4fr_1.4fr_1.2fr_1.6fr]">
        <span>방법</span>
        <span>한 줄 정의</span>
        <span>필요한 것</span>
        <span>잘 맞는 경우</span>
        <span>주의점</span>
      </div>
      {KAKAO_COMPARE.map((row) => (
        <div
          key={row.slug}
          className="grid grid-cols-1 gap-2 border-b border-line py-4 text-sm leading-relaxed last:border-b-0 md:grid-cols-[1.1fr_1.4fr_1.4fr_1.2fr_1.6fr] md:gap-4"
        >
          <p className="font-black">
            <Link href={`/lectures/${row.slug}`} className="text-accent hover:opacity-80">
              {row.name} →
            </Link>
          </p>
          <p><span className="font-black text-muted md:hidden">한 줄 정의 · </span>{row.definition}</p>
          <p><span className="font-black text-muted md:hidden">필요한 것 · </span>{row.needs}</p>
          <p><span className="font-black text-muted md:hidden">잘 맞는 경우 · </span>{row.fit}</p>
          <p><span className="font-black text-muted md:hidden">주의점 · </span>{row.caution}</p>
        </div>
      ))}
    </details>
  );
}

const haystack = (c: Course) =>
  `${c.title} ${c.tagline} ${c.description} ${c.level} ${c.labels.join(" ")} ${(c.keywords ?? []).join(" ")} ${(c.highlights ?? []).join(" ")}`;

export default async function LecturesPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; level?: string; q?: string; beginner?: string }>;
}) {
  const { tab, level, q, beginner } = await searchParams;
  const query = (q ?? "").trim();
  // 예전 ?tab=(pickle-muse·shorts-video·kakao·homepage-automation·qa…)와 ?beginner=1도 그대로 받는다.
  const activeCorner = resolveTopic(tab);
  const levelKey = resolveLevelKey(level, beginner);
  const activeLevel = levelKey ? levelLabelOf(levelKey) : null;

  // 1단 주제 탭: 전체 또는 CORNERS의 7개 주제
  const topicList = topicCourses(activeCorner);
  const levelCounts = countByLevel(topicList);
  // 2단 난이도 칩 + 검색(?q=)
  const searched = query ? topicList.filter((c) => matchesQuery(haystack(c), query)) : topicList;
  const courses = activeLevel ? searched.filter((c) => c.level === activeLevel) : searched;

  const activeDescription = activeCorner
    ? TOPIC_DESCRIPTIONS[activeCorner.slug] ?? activeCorner.description
    : ALL_TOPIC_DESCRIPTION;

  const pill = (isActive: boolean) =>
    isActive
      ? "inline-flex min-h-[44px] items-center rounded-full bg-accent px-3 py-2 text-[15px] font-black text-white"
      : "inline-flex min-h-[44px] items-center rounded-full border border-line bg-card px-3 py-2 text-[15px] font-black text-muted transition hover:border-accent hover:text-accent";

  const levelChip = (isActive: boolean) =>
    isActive
      ? "inline-flex min-h-[40px] items-center rounded-full bg-accent px-4 text-sm font-black text-white"
      : "inline-flex min-h-[40px] items-center rounded-full border border-line bg-card px-4 text-sm font-black text-muted transition hover:border-accent hover:text-accent";

  const summary = [
    activeCorner ? topicLabel(activeCorner) : "전체 주제",
    activeLevel ?? "전체 난이도",
    query ? `“${query}” 검색` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Link
        href="/lectures/pickle-100x"
        className="group mb-8 flex flex-col gap-2 rounded-2xl border-2 border-amber-300/70 bg-[#06120e] px-5 py-4 text-[#eef5ef] transition hover:border-amber-300 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
      >
        <span className="min-w-0">
          <span className="mr-2 inline-block rounded-full bg-amber-300 px-2.5 py-0.5 align-middle text-xs font-black text-[#1f1700]">
            NEW
          </span>
          <span className="align-middle text-lg font-black tracking-tight sm:text-xl">
            피클 100배 사용하기 — 실전 사례 10+1
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-emerald-50/80 sm:text-base">
            피클끼리 6분 만에 약속 잡은 실화부터 — 복사해서 바로 시키는 활용법
          </span>
        </span>
        <span className="shrink-0 text-sm font-black text-amber-300 group-hover:underline sm:text-base">
          보러 가기 →
        </span>
      </Link>
      <SectionHeader scene="courses" eyebrow="Courses" title="강좌" description={activeDescription} />

      <form action="/lectures" method="get" className="mb-4 flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="course-search">강좌 검색</label>
        <input
          id="course-search"
          name="q"
          type="search"
          defaultValue={q ?? ""}
          placeholder="강좌 검색 — 예: 카톡, 쇼츠, 홈페이지"
          className="min-h-[52px] flex-1 rounded-xl border border-line bg-card px-4 text-base outline-none focus:border-accent"
        />
        {activeCorner && <input type="hidden" name="tab" value={activeCorner.slug} />}
        {levelKey && <input type="hidden" name="level" value={levelKey} />}
        <button
          type="submit"
          className="min-h-[52px] rounded-xl bg-accent px-6 text-base font-black text-white transition hover:opacity-90"
        >
          찾기
        </button>
        {(query || levelKey) && (
          <Link
            href={lecturesHref({ topic: activeCorner?.slug })}
            className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-line bg-card px-5 text-base font-black text-muted transition hover:border-accent hover:text-accent"
          >
            조건 초기화
          </Link>
        )}
      </form>

      {/* 1단: 주제 탭(전체 + 7개 주제) */}
      <nav aria-label="주제별 강좌" className="mb-3 flex flex-wrap gap-1.5">
        <Link
          href={lecturesHref({ level: levelKey })}
          aria-current={!activeCorner ? "page" : undefined}
          className={pill(!activeCorner)}
        >
          전체 <span className="ml-1 opacity-80">{COURSES.length}개</span>
        </Link>
        {CORNERS.map((corner) => {
          const isActive = activeCorner?.slug === corner.slug;
          return (
            <Link
              key={corner.slug}
              href={lecturesHref({ topic: corner.slug, level: levelKey })}
              aria-current={isActive ? "page" : undefined}
              className={pill(isActive)}
            >
              {topicLabel(corner)} <span className="ml-1 opacity-80">{topicCourses(corner).length}개</span>
            </Link>
          );
        })}
      </nav>

      {/* 2단: 난이도 칩(전체 · 왕초보 · 초급 · 중급 · 고급) */}
      <nav aria-label="난이도별 강좌" className="mb-6 flex flex-wrap items-center gap-2">
        <span className="mr-1 text-sm font-black text-muted">난이도</span>
        <Link
          href={lecturesHref({ topic: activeCorner?.slug })}
          aria-current={!levelKey ? "page" : undefined}
          className={levelChip(!levelKey)}
        >
          전체 <span className="ml-1 opacity-80">{topicList.length}개</span>
        </Link>
        {LEVEL_FILTERS.map((f) => {
          const isActive = levelKey === f.key;
          return (
            <Link
              key={f.key}
              href={lecturesHref({ topic: activeCorner?.slug, level: f.key })}
              aria-current={isActive ? "page" : undefined}
              className={levelChip(isActive)}
            >
              {f.label} <span className="ml-1 opacity-80">{levelCounts[f.label]}개</span>
            </Link>
          );
        })}
      </nav>

      {(activeCorner || levelKey || query) && (
        <p className="mb-5 text-base font-bold" role="status">
          {summary} — 강좌 {courses.length}개
          <Link href="/lectures" className="ml-3 text-accent underline underline-offset-4">
            전체 다시 보기
          </Link>
        </p>
      )}
      {activeCorner?.slug === "kakao" && <KakaoCompare />}
      {courses.length === 0 ? (
        <p className="rounded-2xl border border-line bg-card p-8 text-center text-base leading-relaxed text-muted">
          찾는 강좌가 없습니다. 다른 말로 검색하거나{" "}
          <Link href="/lectures" className="font-bold text-accent underline underline-offset-4">
            전체 강좌
          </Link>
          를 보세요.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <CourseCard key={c.slug} course={c} lessonCount={getAllLessons(c.slug).length} />
          ))}
        </div>
      )}
    </div>
  );
}

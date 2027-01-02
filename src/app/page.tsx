import Link from "next/link";
import Image from "next/image";
import { COURSES } from "@/lib/courses";
import { getAllLessons } from "@/lib/lessons";
import { CourseCard } from "@/components/CourseCard";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { PickleCaseSlider } from "@/components/PickleCaseSlider";
import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { jaksimSeries, JAKSIM_STATUS_STYLE } from "@/lib/jaksim";
import { CASES } from "@/lib/cases";

const MORE = [
  { href: "/skills", tag: "Skills", title: "스킬", desc: "말로 시키는 AI(Claude Code)의 승인 모드, 계획 모드, 규칙 파일까지 실전 가이드 6편." },
  { href: "/prompts", tag: "Prompts", title: "프롬프트 골라 쓰기", desc: "복사해서 붙여넣고 [대괄호]만 바꾸면 되는 요청문 20여 개. 상황별 분류와 검색." },
  { href: "/tips", tag: "Tips", title: "짧은 팁", desc: "명령어를 못 찾는 오류부터 화면 오류까지, 막히는 지점 15개의 1분 해결책." },
  { href: "/github", tag: "GitHub", title: "추천 오픈소스", desc: "오쌤 추천, 주간 Top 10, GitHub Top 100까지. 왜 쓰는지, 몇 강에서 나오는지 함께." },
  { href: "/ideas", tag: "Ideas", title: "프로젝트 아이디어", desc: "20일 크기로 기획해둔 프로젝트 6개. PLAN.md에 바로 옮길 수 있는 형식." },
  { href: "/homepage", tag: "Cases", title: "홈피 구축사례", desc: "이 과정의 도구로 실제 사업자에게 만들어 드린 것. 홈페이지 + 24시간 챗봇 + 카드뉴스, 무엇을 어떻게 만들었는지." },
];

const FAQ = [
  {
    q: "대충코딩·바이브코딩이 뭔가요?",
    a: "대충코딩은 대충영어 코딩스쿨의 줄임 이름입니다. 바이브코딩(바이브 코딩)은 코드를 직접 외워 쓰는 대신 AI에게 말로 지시하고 결과를 확인하며 홈페이지·앱을 만드는 방식입니다. 이 사이트의 강좌가 그 과정을 왕초보 눈높이로 안내합니다.",
  },
  {
    q: "정말 코딩을 하나도 몰라도 되나요?",
    a: "네. 문법을 외우는 대신 말로 시키는 AI(Claude Code)에게 무엇을 원하는지 정확히 말하는 법을 익힙니다. 코드는 읽을 줄만 알면 되고, 그것도 강의 중에 자연스럽게 익숙해집니다.",
  },
  {
    q: "어느 과정부터 시작하나요?",
    a: "터미널을 열어본 적이 없다면 '에이전트로 홈피 구축'부터. 말로 시켜 내 홈페이지 주소를 먼저 만들고, 그다음 '20강'으로 가면 준비 단계를 빠르게 넘길 수 있습니다.",
  },
  {
    q: "Windows에서도 되나요?",
    a: "네. 홈페이지 강좌는 Windows와 macOS 모두에서 따라 할 수 있게 안내합니다.",
  },
  {
    q: "무엇이 필요한가요?",
    a: "노트북 한 대와 Claude 계정(구독 또는 프로그램 연결 열쇠인 API 키), 그리고 만들고 싶은 것 하나. 도구 설치는 각 과정의 준비 단계에서 전부 합니다.",
  },
];

const FEATURED_SLUGS = [
  "agent-homepage",
  "pickle-100x",
  "kakao-channel-outreach",
  "kakao-droidpod",
  "kakao-5years-story",
  "pickle-ai-assistant",
  "instagram-sonja",
  "muse-instagram",
  "five-apps",
  "sound-brain-papers",
  "sound-life-documentary",
] as const;

const EVIDENCE_CARDS = [
  { badge: "홈페이지", label: "대충영어 brain-hz.com", desc: "영어듣기 대충영어 공식 홈페이지", src: "/images/evidence/site-brainhz.svg", href: "https://brain-hz.com/" },
  { badge: "홈페이지", label: "알리랑 allirang.com", desc: "매일 쓰는 말의 속을 알아내는 앱 — 한자 한 글자로 낱말 열 개가 열리고 속청으로 듣습니다", src: "/images/evidence/site-allirang.svg", href: "https://allirang.com/" },
  { badge: "앱", label: "영어듣기 대충영어", desc: "BrainHz 속청 — 한글속청과 4배속 쉐도잉", src: "/images/evidence/app-daechung.svg", href: "https://brain-hz.com/apps/daechung" },
  { badge: "앱", label: "청각회춘", desc: "청각나이 측정과 고주파 훈련", src: "/images/evidence/app-hearing.svg", href: "https://brain-hz.com/apps/hearing" },
  { badge: "앱", label: "속청성경", desc: "한·영·중 성경 듣기 훈련", src: "/images/evidence/app-bible.svg", href: "https://brain-hz.com/apps/bible" },
  { badge: "앱", label: "마마토크", desc: "무손실 원음 태교음악과 영어동화", src: "/images/evidence/app-mamatalk.svg", href: "https://brain-hz.com/apps/mamatalk" },
  { badge: "앱", label: "Speed Korean", desc: "외국인을 위한 한국어 속청 앱", src: "/images/evidence/app-korean.svg", href: "https://brain-hz.com/apps/korean" },
  { badge: "앱", label: "Speed TOPIK", desc: "외국인을 위한 TOPIK I 듣기·읽기·모의고사 앱", src: "/images/evidence/app-topik.svg", href: "https://play.google.com/store/apps/details?id=com.eduo.koreanexam" },
  { badge: "책", label: "《대충영어》", desc: "오승종(오쌤)의 책", src: "/images/evidence/book-daechung.svg", href: "https://product.kyobobook.co.kr/detail/S000218549943" },
  { badge: "책", label: "《영어듣기 대충영어》", desc: "오승종(오쌤)의 책", src: "/images/evidence/book-english-listening.svg", href: "https://product.kyobobook.co.kr/detail/S000221034988" },
  { badge: "책", label: "《웨이브 속청 30일의 기적》", desc: "오승종(오쌤)의 책", src: "/images/evidence/book-wave.svg", href: "https://product.kyobobook.co.kr/detail/S000220736240" },
  { badge: "책", label: "《초급 영어회화 K-뷰티 900문장 ①》", desc: "오승종(오쌤)의 책", src: "/images/evidence/book-kbeauty-1.svg", href: "https://product.kyobobook.co.kr/detail/S000221265539" },
  { badge: "책", label: "《중급 영어회화 K-뷰티 900문장 ②》", desc: "오승종(오쌤)의 책", src: "/images/evidence/book-kbeauty-2.svg", href: "https://product.kyobobook.co.kr/detail/S000221265538" },
] as const;

export default function Home() {
  // 첫화면 「이런 걸 만듭니다」는 샘플 이미지가 아니라 실제 구축사례 썸네일을
  // 가로(16:9) 카드로 만들어 옆으로 자동 슬라이딩한다. 구축사례 7건에 실제 운영
  // 사이트 3건(오감웰니스·대충영어·작심 특강 강좌)을 더해 10개가 돌아간다.
  const SHOWCASE_LABELS: Record<string, string> = {
    youngliving: "영리빙",
    "uforia-plus": "유포리아 플러스",
    punolchi: "푸놀치",
    "pmi-korea-leader-club": "PMI Korea",
    "24hrs": "24아워즈",
    makeupforl: "메이크업포엘",
    "k-feat": "K-FEAT",
  };
  const SHOWCASE_CASES = [
    ...CASES.flatMap((c) =>
      c.cover
        ? [{ src: c.cover, label: SHOWCASE_LABELS[c.slug] ?? c.title, title: c.title, href: `/homepage/${c.slug}`, external: false }]
        : [],
    ),
    {
      src: "/images/slider/showcase-ogamwellness.svg",
      label: "오감웰니스",
      title: "오감웰니스 교육협동조합 — 웰니스 체험·교육 홈페이지",
      href: "https://ogamwellness.vercel.app/",
      external: true,
    },
    {
      src: "/images/evidence/site-brainhz.svg",
      label: "대충영어 BrainHz",
      title: "영어듣기 대충영어 — 한글속청 30일 영어 귀뚫기 홈페이지",
      href: "https://brain-hz.com/",
      external: true,
    },
    {
      src: "/images/jaksim-special/roadmap.svg",
      label: "작심 특강 강좌",
      title: "작심 3개월 과정 특강 — 청각회춘·대충영어·AI 자동화",
      href: "/lectures/jaksim-special",
      external: false,
    },
  ];

  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />
      {/* ── Premium Hero ── */}
      <section className="hero-section sc-dark relative overflow-hidden">
        {/* Background layers */}
        <div className="hero-bg-gradient" />
        <div className="hero-bg-grid" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 pt-6 pb-0 sm:pt-8">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left: Text */}
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-soft px-4 py-1.5 text-xs font-bold text-accent">
                <span className="hero-dot" />
                무료 공개 · 왕초보~고급 · 주제별 7개 분류
              </p>
              <h1 className="text-3xl font-black leading-[1.2] tracking-tight break-keep sm:text-4xl lg:text-[3.2rem]">
                영어 듣기부터{" "}
                <span className="hero-text-gradient inline-block whitespace-nowrap">내 홈페이지·내 앱</span>까지,
                <br />
                <span className="hero-text-gradient">말로 시켜서</span> 만듭니다.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                대충영어 코딩스쿨, 줄여서 대충코딩. 서울대·전 외교관 오쌤이 직접 운영합니다. 대충영어·청각회춘·속청성경·대충한국어·Speed TOPIK 등 실제 앱과 brain-hz.com을 운영하며 쌓은 방법을 그대로 나눕니다.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/lectures/agent-homepage"
                  className="hero-cta-primary inline-flex min-h-[56px] items-center rounded-xl bg-accent px-7 py-4 text-lg font-black text-white transition"
                >
                  왕초보 시작 강좌 →
                </Link>
                <a
                  href="https://brain-hz.com/jaksim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[56px] items-center rounded-xl border-2 border-accent bg-card/80 px-7 py-4 text-lg font-black text-accent backdrop-blur-sm transition hover:bg-accent hover:text-white"
                >
                  작심 신청하기 ↗
                </a>
              </div>
            </div>

            {/* Right: 만들 수 있는 것들 이미지 자동 전환 */}
            <div className="relative mx-auto w-full min-w-0 max-w-lg lg:max-w-none">
              <HeroSlideshow />
            </div>
          </div>

          {/* 실제 구축사례 썸네일 10개 — 가로 카드 자동 슬라이딩 (끊김 없이 돌도록 2벌) */}
          <div className="hero-showcase mt-10 pb-4" data-showcase-real-cases data-showcase-slider="landscape-10">
            <p className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-muted">이런 걸 만듭니다 · 실제 구축사례 {SHOWCASE_CASES.length}개</p>
            <div className="hero-showcase-viewport">
              <div className="hero-showcase-track">
                {[0, 1].map((copy) => (
                  <div key={copy} className="hero-showcase-set" aria-hidden={copy === 1 || undefined}>
                    {SHOWCASE_CASES.map(({ src, label, title, href, external }) => {
                      const card = (
                        <>
                          <span className="hero-showcase-thumb">
                            <Image src={src} alt={copy === 0 ? `${label} 실제 구축사례 썸네일` : ""} width={640} height={360} className="hero-showcase-img" />
                          </span>
                          <span className="hero-showcase-label">
                            {label}
                            <span aria-hidden="true"> ↗</span>
                          </span>
                          <span className="sr-only">{title}</span>
                        </>
                      );
                      return external ? (
                        <a
                          key={`${copy}-${href}`}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hero-showcase-card group"
                          tabIndex={copy === 1 ? -1 : undefined}
                        >
                          {card}
                        </a>
                      ) : (
                        <Link
                          key={`${copy}-${href}`}
                          href={href}
                          className="hero-showcase-card group"
                          tabIndex={copy === 1 ? -1 : undefined}
                        >
                          {card}
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="hero-stats mt-6 grid grid-cols-2 gap-3 pb-12 sm:grid-cols-4 sm:gap-4">
            {[
              {
                num: `${COURSES.length}개 강좌`,
                label: `대표 ${FEATURED_SLUGS.length}개 · 홈페이지·카톡·인스타·무손실`,
                href: "#courses",
                badge: "강좌 목록 ↓",
              },
              {
                num: "15+ 사례",
                label: "복사해서 바로 쓰는 프롬프트 템플릿",
                href: "/prompts",
                badge: "실제 사례 보기 ↗",
                highlight: true,
              },
              {
                num: "0줄 암기",
                label: "외워야 하는 코드 문법 없이 완성",
                href: "/skills",
                badge: "스킬 가이드 ↗",
              },
              {
                num: "Win · Mac",
                label: "Windows & macOS 두 운영체제 지원",
                href: "/lectures/agent-homepage",
                badge: "시작 가이드 ↗",
              },
            ].map((stat) => (
              <Link
                key={stat.num}
                href={stat.href}
                className={`group hero-stat-card flex flex-col justify-between rounded-xl border p-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                  stat.highlight
                    ? "border-accent/40 bg-accent-soft/30 hover:border-accent hover:bg-accent-soft/50 ring-1 ring-accent/20"
                    : "border-line/50 bg-card/60 hover:border-accent"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <div className="text-xl font-black text-accent sm:text-2xl">{stat.num}</div>
                    <span className="text-[11px] font-bold text-accent opacity-80 transition-opacity group-hover:opacity-100 group-hover:underline">
                      {stat.badge}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">{stat.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 「이런 걸 만듭니다」 바로 아래 — 피클 실전 사례 10선 가로 슬라이드 (쉬움 → 보통 → 심화 순) */}

      {/* 입구 분리 — 영어 듣기·청각 / AI 자동화·홈페이지 */}
      <section id="entrance" className="mx-auto max-w-5xl px-4 pt-12">
        <h2 className="text-center text-2xl font-black tracking-tight sm:text-3xl">어느 쪽부터 보실래요?</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-3xl border-2 border-line bg-card p-6 sm:p-7">
            <p className="text-sm font-black text-accent">영어 듣기 · 청각</p>
            <h3 className="mt-1 text-xl font-black tracking-tight">영어 소리가 안 들려 답답한 분</h3>
            <p className="mt-2 leading-relaxed text-muted">청각나이 맛보기부터 해보고, 무손실 원음과 논문·다큐 실험으로 왜 안 들리는지 확인하세요.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="https://brain-hz.com/hearing-age" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center rounded-xl bg-accent px-5 py-3 font-black text-white transition hover:opacity-90">청각나이 맛보기 ↗</a>
              <Link href="/lectures/sound-brain-papers" className="inline-flex min-h-[52px] items-center rounded-xl border border-accent px-5 py-3 font-black text-accent transition hover:bg-accent hover:text-white">소리·뇌 연구 논문 9선 →</Link>
            </div>
          </div>
          <div className="rounded-3xl border-2 border-accent bg-accent-soft/50 p-6 sm:p-7">
            <p className="text-sm font-black text-accent">AI 자동화 · 홈페이지</p>
            <h3 className="mt-1 text-xl font-black tracking-tight">내 홈페이지·카톡 자동화를 만들고 싶은 분</h3>
            <p className="mt-2 leading-relaxed text-muted">왕초보 시작 강좌부터 따라 하면 코딩 없이 내 홈페이지 주소를 먼저 만듭니다.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/lectures/agent-homepage" className="inline-flex min-h-[52px] items-center rounded-xl bg-accent px-5 py-3 font-black text-white transition hover:opacity-90">왕초보 시작 강좌 →</Link>
              <Link href="/corners/automation" className="inline-flex min-h-[52px] items-center rounded-xl border border-accent bg-card px-5 py-3 font-black text-accent transition hover:bg-accent hover:text-white">자동화 코너 보기 →</Link>
            </div>
          </div>
        </div>
      </section>

      <PickleCaseSlider />

      {/* 증거 섹션 — 대표 본인의 홈페이지·앱·책 */}
      <section id="evidence" className="mx-auto max-w-6xl px-4 pt-12">
        <h2 className="text-center text-2xl font-black tracking-tight sm:text-3xl">제가 직접 만든 홈페이지·앱·책입니다</h2>
        <p className="mt-2 text-center text-muted">코딩을 몰라도 내 홈페이지와 내 앱을 만든다는 말의 증거입니다. 카드를 누르면 해당 페이지로 이동합니다.</p>
        <div className="hero-showcase mt-8 pb-4" data-evidence-slider="landscape">
          <div className="hero-showcase-viewport">
            <div className="hero-showcase-track">
              {[0, 1].map((copy) => (
                <div key={copy} className="hero-showcase-set" aria-hidden={copy === 1 || undefined}>
                  {EVIDENCE_CARDS.map(({ badge, label, desc, src, href }) => (
                    <a
                      key={`${copy}-${href}-${label}`}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="hero-showcase-card group"
                      tabIndex={copy === 1 ? -1 : undefined}
                    >
                      <span className="hero-showcase-thumb">
                        <Image src={src} alt={copy === 0 ? `${label} 썸네일` : ""} width={640} height={360} className="hero-showcase-img" />
                      </span>
                      <span className="hero-showcase-label">
                        <span className="mr-2 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-black text-accent">{badge}</span>
                        {label}
                        <span aria-hidden="true"> ↗</span>
                        <span className="mt-1 block text-sm font-normal text-muted">{desc}</span>
                      </span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2027 대충영어 작심 3개월 — 시리즈 코너 */}
      <section id="jaksim-2027" className="mx-auto max-w-5xl px-4 pt-10">
        <div className="rounded-3xl border-2 border-accent bg-accent-soft/60 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-black text-white">
              <span>✨</span> 2027 새해 특별 모집 · 정원 50명
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-card px-3 py-1 text-xs font-black text-accent">
              작심 3개월 과정이 1월 3일 개강합니다
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
            2027 대충영어 작심 3개월 <span className="text-accent">시리즈 코너</span>
          </h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-muted">
            청각 측정부터 영어 듣기, 1월 AI 과정까지 함께 갑니다. 1월 AI 자동화는 1/3 나만의 AI 비서 시작, 1/10 코딩 없이 내 홈페이지 공개, 1/17 카톡·메신저 관리 자동화 순서이고, 3개월 9회·27개 확정 커리큘럼을 시리즈 코너에서 볼 수 있습니다. 1/3(일) 밤 9시 구글 미트로 정식 오픈·1차 측정을 합니다.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {jaksimSeries().map((ep) => {
              const card =
                "flex items-start gap-2.5 rounded-xl border border-line bg-card px-3 py-2.5 transition hover:border-accent hover:bg-background";
              const href = ep.href.startsWith("#") ? `/jaksim${ep.href}` : ep.href;
              const content = (
                <>
                  <span className="font-mono text-lg font-black leading-none text-accent">
                    {ep.number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold leading-tight text-muted">
                      {ep.date}
                    </span>
                    <span className="mt-0.5 block text-sm font-black leading-snug">
                      {ep.short}
                    </span>
                  </span>
                  <span
                    className={`shrink-0 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[10px] font-black ${JAKSIM_STATUS_STYLE[ep.status]}`}
                  >
                    {ep.badge}
                  </span>
                </>
              );
              return ep.external ? (
                <a
                  key={ep.number}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={card}
                >
                  {content}
                </a>
              ) : (
                <Link key={ep.number} href={href} className={card}>
                  {content}
                </Link>
              );
            })}
          </div>
          <p className="mt-4 text-base font-bold leading-relaxed">
            📅 12/27(일) 사전 시작 · 🎬 1화 전체 요약·2화 배속 영상·3화 MP3 vs WAV 비교 영상 공개 · 🗓 1/3(일) 밤 9시 정식 오픈
            <span className="mt-1 block">💳 기존 남은 분 무료 · 지난 분 100,000원 · 신규 300,000원 · 소개받은 신규 270,000원 · 기간 중 앱 무료</span>
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/jaksim"
              className="rounded-xl bg-accent px-5 py-3 font-bold text-white transition hover:opacity-90"
            >
              작심 3개월 시리즈 보기 →
            </Link>
            <a
              href="https://brain-hz.com/jaksim"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-accent bg-card px-5 py-3 font-bold text-accent transition hover:bg-accent hover:text-white"
            >
              작심 신청하기 →
            </a>
            <a
              href="https://invite.kakao.com/tc/DmvByIH9Hq"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-line bg-card px-5 py-3 font-bold text-accent transition hover:border-accent"
            >
              대충영어2027 팀채팅 입장 →
            </a>
          </div>
        </div>
      </section>

      {/* 피클 100배 사용하기 — 실전 사례 10+1 */}
      <section id="pickle-100x" className="mx-auto max-w-5xl px-4 pt-10">
        <Link
          href="/lectures/pickle-100x"
          className="group relative block overflow-hidden rounded-3xl border-2 border-amber-300/70 bg-[#06120e] p-6 text-[#eef5ef] transition hover:border-amber-300 sm:p-8"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(ellipse at top right, rgba(52,211,153,0.20), transparent 55%), radial-gradient(ellipse at bottom left, rgba(246,196,83,0.10), transparent 55%)",
            }}
          />
          <span className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2 text-xs font-black">
                <span className="rounded-full bg-amber-300 px-3 py-1 text-[#1f1700]">
                  NEW · 실전 자동화 3편
                </span>
                <span className="rounded-full border border-amber-300/60 px-3 py-1 text-amber-200">
                  실전 사례 10+1
                </span>
              </span>
              <span className="mt-3 block text-2xl font-black tracking-tight text-white sm:text-3xl">
                피클 100배 사용하기
              </span>
              <span className="mt-2 block max-w-xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
                피클끼리 6분 만에 약속 잡은 실화부터 — 전화·예약·결제는 나한테 먼저 묻게 해 두고,
                피클에게 일을 맡기는 실전 사례 10+1과 실제로 돌아간 자동화 3편.
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center justify-center rounded-xl bg-amber-300 px-5 py-3.5 text-base font-black text-[#1f1700] transition group-hover:bg-amber-200 sm:text-lg">
              강좌 보기 →
            </span>
          </span>
        </Link>
      </section>

      <section id="start" className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-2xl font-black tracking-tight sm:text-3xl">어디서 시작할까요?</h2>
        <p className="mt-2 text-muted">지금 상황에 맞는 갈래부터 고르세요. 순서대로 따라가면 됩니다.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            {
              step: "1",
              title: "처음이에요",
              desc: "에이전트로 홈피 구축부터. 코딩 없이 내 홈페이지 주소를 먼저 만듭니다.",
              href: "/lectures/agent-homepage",
              cta: "에이전트로 홈피 구축 →",
            },
            {
              step: "2",
              title: "홈피 만들고 싶어요",
              desc: "뮤즈로 홈페이지 만들고 배포하기부터. 말로 지시해 만들고 내 주소로 공개합니다.",
              href: "/lectures/muse-homepage-vercel",
              cta: "뮤즈로 홈페이지 만들기 →",
            },
            {
              step: "3",
              title: "카톡·쇼츠 자동화",
              desc: "카톡 자동화 비교표에서 내 상황에 맞는 방법부터 고르고, 쇼츠 자동화로 이어집니다.",
              href: "/lectures?tab=kakao",
              cta: "카톡 자동화 비교표 →",
            },
          ].map((path) => (
            <Link
              key={path.step}
              href={path.href}
              className="sc-card group flex min-h-[180px] flex-col rounded-2xl border border-line bg-card p-7 hover:border-accent"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-base font-black text-white">
                {path.step}
              </span>
              <h3 className="mt-4 text-xl font-black tracking-tight group-hover:text-accent">{path.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{path.desc}</p>
              <span className="mt-5 text-base font-black text-accent">{path.cta}</span>
            </Link>
          ))}
        </div>
      </section>

<section id="basics" className="border-t border-line bg-card">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <Link href="/basics" className="sc-card group block rounded-xl border border-line bg-background p-6 hover:border-accent">
            <div className="text-[11px] font-bold uppercase tracking-wide text-accent">Basics</div>
            <h2 className="mt-1 text-xl font-black group-hover:text-accent">바이브 코딩 기초지식</h2>
            <p className="mt-2 leading-relaxed text-muted">
              클로드, 깃·깃허브, 버셀 배포, 도메인까지. 바이브 코딩에 필요한 기초를 한 페이지씩 간단하게.
            </p>
            <span className="mt-3 inline-block text-sm font-bold text-accent">읽어보기 →</span>
          </Link>
        </div>
      </section>

      <section id="courses" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-2xl font-black tracking-tight sm:text-3xl">대표 강좌 {FEATURED_SLUGS.length}개</h2>
        <p className="mt-2 text-base text-muted">처음이라면 에이전트로 홈피 구축부터. 전체 강좌는 목록에서 검색해 보세요.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_SLUGS.map((slug) => COURSES.find((c) => c.slug === slug))
            .filter((c) => c !== undefined)
            .map((c) => (
              <CourseCard key={c.slug} course={c} lessonCount={getAllLessons(c.slug).length} compact />
            ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/lectures"
            className="inline-flex min-h-[52px] items-center rounded-xl bg-accent px-7 py-3.5 text-base font-black text-white transition hover:opacity-90"
          >
            전체 강좌 {COURSES.length}개 보기 →
          </Link>
        </div>
      </section>

<section id="faq" className="border-t border-line">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">자주 묻는 질문</h2>
          <dl className="mt-8 grid gap-8 sm:grid-cols-2">
            {FAQ.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-bold">{q}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

            <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-5xl px-4 py-16">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">강의 밖에서도</h2>
          <p className="mt-2 text-muted">막혔을 때, 다음 단계가 궁금할 때, 무엇을 만들지 모를 때.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MORE.map(({ href, title, desc, tag }) => (
              <Link key={href} href={href} className="sc-card group rounded-xl border border-line bg-background p-5 hover:border-accent">
                <div className="text-[11px] font-bold uppercase tracking-wide text-accent">{tag}</div>
                <h3 className="mt-1 font-bold group-hover:text-accent">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

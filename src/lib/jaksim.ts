/**
 * 「2027 대충영어 작심 3개월」 시리즈 코너(/jaksim)에서 쓰는 설정과 회차 데이터.
 * 최종 확정 7일 배포표(12/28 월 ~ 1/3 일):
 *   - 1화 전체 요약: 12/28(월) 영상 → 12/29(화) 영상+강좌 개요
 *   - 2화 1강 청각회춘: 12/30(수)~12/31(목) 글·배속 영상 공개
 *   - 3화 2강 대충영어: 1/1(금)~1/2(토) 글·MP3 vs WAV 비교 영상 공개
 *   - 4화 3강 AI 자동화: 1/3(일) 오전 영상+3강
 *   - 정식 오픈 · 1차 측정: 1/3(일) 밤 9시
 * 기존 특강 강좌(/lectures/jaksim-special)와 각 강의 URL은 그대로 연결만 합니다.
 */

export type JaksimVideoKey = "01" | "02" | "03" | "04";

/**
 * ── 🎬 하루 1편 롱폼 영상(1화~4화) — 교체 포인트 ────────────────────────────
 * 전용 롱폼 영상 ID입니다. 1화 전체 요약만 전용 롱폼이 공개됐고, 2화·3화는
 * 각 강의 글 안에 이미 공개된 배속 영상·MP3 vs WAV 비교 영상을 회차 videos 로 연결합니다.
 * 4화 전용 영상이 공개되면 아래 "04" 에 유튜브 ID(11자리) 또는 유튜브 주소를 넣어 주세요.
 *   예) "01": "xxxxxxxxxxx",                  // 1화 (12/28 월) 전체 요약
 *       "02": "https://youtu.be/yyyyyyyyyyy", // 2화 (12/30 수) 1강 청각회춘
 */
export const JAKSIM_VIDEO_IDS: Record<JaksimVideoKey, string | null> = {
  "01": "T2uH4gBRM78", // 1화 (12/28 월 영상 · 12/29 화 영상+강좌 개요) — 전체 요약
  "02": null, // 2화 전용 롱폼 없음 — 강의 글의 배속 영상을 videos 로 연결
  "03": null, // 3화 전용 롱폼 없음 — 강의 글의 MP3 vs WAV 비교 영상을 videos 로 연결
  "04": null, // 4화 (1/3 일 오전 영상+3강) — 3강 AI 자동화
};

/** 회차별 롱폼 영상 제목 — 유튜브에 올린 제목에 맞춰 바꿔 주세요. */
export const JAKSIM_VIDEO_TITLES: Record<JaksimVideoKey, string> = {
  "01": "MP3 들으세요? 소리 품질의 비밀 | 2027 대충영어 작심 3개월 특강 전체 요약",
  "02": "실제 2·3·4배속 들어보기 — 1강 청각회춘",
  "03": "MP3 vs WAV 직접 들어보기 — 같은 한글 속청 비교",
  "04": "4화 3강 AI 자동화 — 나만의 AI 비서 (가로 16:9 롱폼 영상)",
};

/** 자리표시 영상 값 정리: 11자리 ID 또는 유튜브 주소를 받아 임베드용 ID만 돌려준다. 비었으면 빈 문자열. */
export function jaksimEmbedId(raw: string | null | undefined): string {
  const v = (raw ?? "").trim();
  if (!v) return "";
  if (/^[\w-]{11}$/.test(v)) return v;
  const m = v.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/))([\w-]{6,})/,
  );
  return m ? m[1] : "";
}

/** 회차 롱폼 영상 유튜브 ID. 아직 공개 전이면 빈 문자열. */
export function jaksimVideoId(key: JaksimVideoKey): string {
  return jaksimEmbedId(JAKSIM_VIDEO_IDS[key]);
}

/** 자주 쓰는 바깥 주소 */
export const JAKSIM_LINKS = {
  course: "/lectures/jaksim-special",
  classes: "https://brain-hz.com/classes",
  hearingAge: "https://brain-hz.com/hearing-age",
  kakaoRoom: "https://invite.kakao.com/tc/DmvByIH9Hq",
} as const;

export type JaksimStatus = "open" | "producing" | "article" | "upcoming";

export type JaksimEpisode = {
  /** 회차 번호 — 카드에 크게 보여 줄 두 자리 숫자 (00 ~ 05) */
  number: string;
  /** 날짜·편수 표시 — 예: "강좌 자료", "1화 · 12/28(월)~12/29(화)" */
  date: string;
  /** 앞에 붙는 짧은 이름 — 예: "강좌 자료", "1화", "정식 오픈" */
  label: string;
  /** 홈 화면 회차 칩에 쓰는 아주 짧은 제목 */
  short: string;
  /** 회차 제목 */
  title: string;
  /** 괄호 안 주제 요약 (없으면 빈 문자열) */
  topic: string;
  /** 카드 설명 한두 줄 */
  description: string;
  /** 7일 배포표의 날짜별 일정 — 예: ["12/28(월) 영상", "12/29(화) 영상+강좌 개요"] */
  schedule: string[];
  /** 이동할 주소 — 내부(/lectures/...), 페이지 안(#longform), 바깥(https://...) */
  href: string;
  external?: boolean;
  status: JaksimStatus;
  /** 상태 배지 문구 */
  badge: string;
  /** 카드 안 버튼 문구 */
  cta: string;
  /** 카드 썸네일 그림 (없으면 자리표시) */
  image?: string;
  imageAlt?: string;
  /** 썸네일을 여백과 함께 통째로 보여 줄 때 (도표·일정 이미지) */
  imageContain?: boolean;
  /** 1화~4화 롱폼 영상 회차 키. 없으면 영상 없는 카드 */
  videoKey?: JaksimVideoKey;
  /** 강의 글 안에 이미 공개된 실제 영상 (전용 롱폼과 구분해 표시) */
  videos?: { id: string; label: string; embedUrl?: string; watchUrl?: string; watchLabel?: string }[];
};

/** 회차별 카드. 1화~4화는 JAKSIM_VIDEO_IDS 에 유튜브 링크가 채워지면 자동으로 「공개」로 바뀐다. */
export function jaksimSeries(): JaksimEpisode[] {
  const v1 = jaksimVideoId("01");
  const v4 = jaksimVideoId("04");

  return [
    {
      number: "00",
      date: "강좌 자료",
      label: "강좌 자료",
      short: "오쌤 프로필 & 핵심 요약",
      title: "오쌤 프로필 & 핵심 요약",
      topic: "특강 강좌 전체 · 최종 슬라이드 8장",
      description:
        "오승종(오쌤) 강사 소개 — 서울대·외교관·특허, 앱 6개·저서 5권. 「들리는 귀 · 영어 · AI 비서」 3대 축 전체 요약과 발표 슬라이드 8장, 특강에서 바로 여는 링크를 한곳에 모았습니다.",
      schedule: ["강좌 자료 · 지금 공개"],
      href: "/lectures/jaksim-special",
      status: "open",
      badge: "공개",
      cta: "특강 강좌 전체 보기 →",
      image: "/images/jaksim-special/jaksim-3pillars-poster-simple-16x9.png",
      imageAlt: "2027 대충영어 작심 3개월 전체 요약 — 들리는 귀 · 영어 · AI 비서",
    },
    {
      number: "01",
      date: "12/28(월) ~ 12/29(화)",
      label: "1화",
      short: "1화 전체 요약",
      title: "전체 요약",
      topic: "가로 16:9 롱폼 · 영상 + 강좌 개요",
      description:
        "오쌤 프로필, 소리오염, MP3 vs WAV 가격표, 대충영어 원리와 사례, AI 자동화, 1/3 정식 오픈 안내까지 특강 전체를 한 편으로 정리한 가로 16:9 롱폼 영상입니다. 영상과 강좌 개요가 함께 공개돼 있습니다.",
      schedule: ["12/28(월) 영상", "12/29(화) 영상+강좌 개요"],
      href: v1 ? `https://www.youtube.com/watch?v=${v1}` : "#longform",
      external: Boolean(v1),
      status: v1 ? "open" : "producing",
      badge: v1 ? "공개" : "제작 중",
      cta: v1 ? "유튜브에서 영상 보기 ↗" : "영상 자리 보기 →",
      videoKey: "01",
    },
    {
      number: "02",
      date: "12/30(수) ~ 12/31(목)",
      label: "2화",
      short: "2화 1강 청각회춘",
      title: "1강 청각회춘",
      topic: "소리오염 · 8~13kHz 테스트",
      description:
        "산업화가 남긴 세 가지 오염(소리오염)과 8,000~13,000Hz 청각나이 맛보기 테스트. 글과 함께 실제 2·3·4배속 영상이 공개돼 있고, 측정 3회로 청각나이 변화와 영어 듣기 변화를 비교합니다.",
      schedule: ["글·배속 영상 공개"],
      href: "/lectures/jaksim-special/lesson-01",
      status: "open",
      badge: "글·배속 영상 공개",
      videos: [{ id: "VpXI-tApdHQ", label: "실제 2·3·4배속 들어보기" }],
      cta: "1강 청각회춘 보기 →",
      image: "/images/jaksim-special/jaksim-sound-pollution-16x9.png",
      imageAlt: "01 청각회춘 1/2 — 산업화가 남긴 세 가지 오염(소리오염)",
      videoKey: "02",
    },
    {
      number: "03",
      date: "1/1(금) ~ 1/2(토)",
      label: "3화",
      short: "3화 2강 대충영어",
      title: "2강 대충영어",
      topic: "음질·가격표 · MP3/WAV · 원리·사례",
      description:
        "소리 품질의 비밀 MP3 vs WAV와 음원별 1곡 판매 가격표(MP3·AAC·FLAC 16/24bit·ALAC·WAV)를 맨 앞에서 다루고, 같은 한글 속청을 WAV 무손실 원음과 MP3 손실 압축으로 비교하는 영상 2편이 글과 함께 공개돼 있습니다. 같은 문장 전/후 체험과 50% 룰, 기록으로 남은 세 사람의 변화 사례도 봅니다.",
      schedule: ["글·MP3 vs WAV 비교 영상 공개"],
      href: "/lectures/jaksim-special/lesson-02",
      status: "open",
      badge: "글·비교 영상 공개",
      videos: [
        { id: "6xhwSSWzceQ", label: "WAV 무손실 원음 — 직접 들어보기" },
        { id: "4JU_nKGYVH4", label: "MP3 손실 압축 — 직접 들어보기" },
      ],
      cta: "2강 대충영어 보기 →",
      image: "/images/jaksim-special/jaksim-audio-formats-16x9.png",
      imageAlt: "소리 품질의 비밀 — MP3 vs WAV, 음원별 1곡 판매 가격표 비교",
      videoKey: "03",
    },
    {
      number: "04",
      date: "1/3(일) 오전",
      label: "4화",
      short: "4화 3강 AI 자동화",
      title: "3강 AI 자동화",
      topic: "나만의 AI 비서",
      description:
        "1월 AI 자동화는 1/3 1회 나만의 AI 비서 시작, 1/10 2회 코딩 없이 내 홈페이지 공개, 1/17 3회 카톡·메신저 관리 자동화 순서로 진행하고, 2~3월까지 이어지는 9회·27개 확정 커리큘럼은 아래 「AI 자동화 9회 · 27개 커리큘럼」에서 볼 수 있습니다. 카톡 발송 상세 강의안은 /lectures/kakao-send-lecture 에서 볼 수 있습니다.",
      schedule: ["1회차 영상 3편 공개"],
      href: "/lectures/jaksim-special/lesson-03",
      status: "open",
      badge: "글 · 영상 공개",
      videos: [
        { id: "10HZYkKL7dpg4RZvFVIGhW7hfaGxvHBOB", label: "작심 AI 자동화 1회-1 시키기 전에 이 한 줄 — 피클 가입·말투·자율성 설정", embedUrl: "https://drive.google.com/file/d/10HZYkKL7dpg4RZvFVIGhW7hfaGxvHBOB/preview", watchUrl: "https://drive.google.com/file/d/10HZYkKL7dpg4RZvFVIGhW7hfaGxvHBOB/view", watchLabel: "영상 크게 보기 ↗" },
        { id: "1LKuJ2HdRhe3VhGVfeOl3j1-XHeARtrSL", label: "작심 AI 자동화 1회-2 메일 요약부터 받으세요 — Gmail·캘린더 연결 첫 요약", embedUrl: "https://drive.google.com/file/d/1LKuJ2HdRhe3VhGVfeOl3j1-XHeARtrSL/preview", watchUrl: "https://drive.google.com/file/d/1LKuJ2HdRhe3VhGVfeOl3j1-XHeARtrSL/view", watchLabel: "영상 크게 보기 ↗" },
        { id: "1N5Zk-KbGBHtonqhuFx0Darrwt_Ze-DSw", label: "작심 AI 자동화 1회-3 아침 브리핑 자동 예약 — 매일 아침 정리받기", embedUrl: "https://drive.google.com/file/d/1N5Zk-KbGBHtonqhuFx0Darrwt_Ze-DSw/preview", watchUrl: "https://drive.google.com/file/d/1N5Zk-KbGBHtonqhuFx0Darrwt_Ze-DSw/view", watchLabel: "영상 크게 보기 ↗" }
      ],
      cta: "3강 AI 자동화 보기 →",
      image: "/images/jaksim-special/jaksim-pillar-03-ai-16x9.png",
      imageAlt: "03 AI 자동화 — 내 일정·홍보·고객관리를 AI 비서에게 맡깁니다",
      videoKey: "04",
    },
    {
      number: "05",
      date: "1/3(일) 밤 9시",
      label: "정식 오픈",
      short: "정식 오픈 · 1차 측정",
      title: "정식 오픈 · 1차 측정",
      topic: "1/3(일) 밤 9시 · 구글 미트",
      description:
        "작심 3개월 과정이 1월 3일 개강합니다. 구글 미트 수업이며, 기간 중 앱 무료, 수료 후 기본 과정 등록 시 300,000원 차감됩니다.",
      schedule: ["1/3(일) 밤 9시 정식 오픈 · 1차 측정"],
      href: "https://brain-hz.com/jaksim",
      external: true,
      status: "upcoming",
      badge: "예정",
      cta: "작심 신청하기 ↗",
      image: "/images/jaksim-special/schedule.svg",
      imageAlt: "작심 3개월 일정 — 12월 27일 사전 브리핑, 1월 3일 정식 오픈, 월 3회 총 9회",
      imageContain: true,
    },
  ];
}

/** 7일 배포표(12/28 월 ~ 1/3 일) — 하루에 무엇이 올라오는지 */
export type JaksimDay = {
  date: string;
  items: string[];
  /** 그날 올라오는 회차 번호 — 카드(#ep-00)로 바로 가는 링크 */
  episodes: string[];
  /** 정식 오픈 날 강조 */
  highlight?: boolean;
};

export const JAKSIM_DAILY_PLAN: JaksimDay[] = [
  { date: "12/28(월)", items: ["1화 영상 · 전체 요약"], episodes: ["01"] },
  { date: "12/29(화)", items: ["1화 영상+강좌 개요"], episodes: ["01"] },
  { date: "12/30(수)", items: ["2화 1강 청각회춘 — 글·배속 영상 공개"], episodes: ["02"] },
  { date: "12/31(목)", items: ["2화 글+1강 공개"], episodes: ["02"] },
  { date: "1/1(금)", items: ["3화 2강 대충영어 — 글·MP3 vs WAV 비교 영상 공개"], episodes: ["03"] },
  { date: "1/2(토)", items: ["3화 글+2강 공개 (D-1)"], episodes: ["03"] },
  {
    date: "1/3(일)",
    items: ["1월 AI 자동화 1회 — 나만의 AI 비서 시작", "밤 9시 · 정식 오픈 · 1차 측정"],
    episodes: ["04", "05"],
    highlight: true,
  },
];

/** 상태 배지 색 — 공개는 초록, 제작 중은 노랑, 글 공개는 초록 테두리, 예정은 파랑 */
export const JAKSIM_STATUS_STYLE: Record<JaksimStatus, string> = {
  open: "bg-accent text-white",
  producing: "bg-amber-300 text-[#1f1700]",
  article: "border border-accent/50 bg-accent-soft text-accent",
  upcoming: "bg-sky-600 text-white",
};

/**
 * ── 🤖 AI 자동화 9회 · 27개 확정 커리큘럼 (2027-01-02 확정) ──────────────────
 * 매월 1·2·3주차 일요일 밤 9시(4주차 휴강) 총 9회.
 * 회차마다 쉬움 2개 + 중요 1개 = 3개 × 9회 = 27개.
 * 청각 측정은 청각회춘 파트로 분리하고, 이 커리큘럼은 AI 자동화 전용이다.
 * 원문: drafts/jaksim-ai-9days-27items.md
 */
export const JAKSIM_AI_SCHEDULE = "매월 1·2·3주차 일요일 밤 9시 (4주차 휴강) · 총 9회";
export const JAKSIM_AI_PRINCIPLE = "청각 측정은 청각회춘 파트로 분리 (본 커리큘럼은 AI 자동화 전용)";
export const JAKSIM_AI_CONFIRMED_AT = "2027-01-02 확정";

/** 쉬움 = 바로 따라 하는 실습, 중요 = 3개월 내내 써먹는 핵심 */
export type JaksimAiItemKind = "easy" | "key";

export type JaksimAiItem = {
  /** 배지 문구 — 쉬움① · 쉬움② · 중요★ */
  label: string;
  kind: JaksimAiItemKind;
  /** 실습·핵심 내용. 백틱으로 감싼 부분(`?ref=...`)은 코드 모양으로 보여 준다. */
  text: string;
  /** 항목 끝에 " + 실전 사례: …" 형태로 붙는 내부 강좌 링크 (선택) */
  link?: { href: string; label: string };
};

export type JaksimAiSession = {
  /** 1 ~ 9 */
  round: number;
  /** "1회" */
  label: string;
  /** "1/3(일)" */
  date: string;
  /** 구조화 데이터용 날짜 */
  isoDate: string;
  /** 회차 제목 */
  title: string;
  items: JaksimAiItem[];
};

export type JaksimAiMonth = {
  /** "1개월차" */
  month: string;
  /** "1~3회" */
  rounds: string;
  /** 월별 주제 */
  theme: string;
  /** "1/3 · 1/10 · 1/17" */
  dates: string;
  sessions: JaksimAiSession[];
};

export const JAKSIM_AI_CURRICULUM: JaksimAiMonth[] = [
  {
    month: "1개월차",
    rounds: "1~3회",
    theme: "내 AI 비서 고용 & 첫 자산 만들기",
    dates: "1/3 · 1/10 · 1/17",
    sessions: [
      {
        round: 1,
        label: "1회",
        date: "1/3(일)",
        isoDate: "2027-01-03",
        title: "나만의 AI 비서 시작",
        items: [
          { label: "쉬움①", kind: "easy", text: "피클 가입·내 이름·말투·자율성(어디까지 맡길지) 설정" },
          {
            label: "쉬움②",
            kind: "easy",
            text: 'Gmail·캘린더 연결해서 "내일 일정+중요 메일" 첫 요약 받기',
            link: {
              href: "/lectures/kakao-channel-outreach",
              label: "실전 사례: 카카오 채널 문의자 243명 AI 비서 발송·정리",
            },
          },
          {
            label: "중요★",
            kind: "key",
            text: "매일 아침 브리핑 자동 예약 걸기 (내 머릿속 일 10개 넘기기)",
          },
        ],
      },
      {
        round: 2,
        label: "2회",
        date: "1/10(일)",
        isoDate: "2027-01-10",
        title: "코딩 없이 내 홈페이지 공개",
        items: [
          {
            label: "쉬움①",
            kind: "easy",
            text: "내 소개·상품 3줄 적고 AI한테 첫 화면 문구·구성 초안 받기",
          },
          {
            label: "쉬움②",
            kind: "easy",
            text: "버튼·링크·문의 폼 넣어서 모바일 화면 미리보기 확인하기",
          },
          {
            label: "중요★",
            kind: "key",
            text: "실제 주소(Vercel 등)로 내 홈페이지 1장 정식 공개하기",
          },
        ],
      },
      {
        round: 3,
        label: "3회",
        date: "1/17(일)",
        isoDate: "2027-01-17",
        title: "카톡·메신저 관리 자동화",
        items: [
          {
            label: "쉬움①",
            kind: "easy",
            text: "자주 쓰는 인사·안내 문구 3종과 링크 미리보기 점검하기",
          },
          {
            label: "쉬움②",
            kind: "easy",
            text: "보낼 대상 명단·중복 제외 기준 정리(먼저 리스트업 습관)",
          },
          {
            label: "중요★",
            kind: "key",
            text: "피클로 카톡 예약·안내 발송 흐름 세팅 & 결과 검증하기",
          },
        ],
      },
    ],
  },
  {
    month: "2개월차",
    rounds: "4~6회",
    theme: "콘텐츠·홍보 공장 만들기",
    dates: "2/7 · 2/14 · 2/21",
    sessions: [
      {
        round: 4,
        label: "4회",
        date: "2/7(일)",
        isoDate: "2027-02-07",
        title: "AI로 이미지·카드뉴스 만들기",
        items: [
          {
            label: "쉬움①",
            kind: "easy",
            text: "한 줄 문장으로 행사·홍보 이미지 2안 만들어 비교하기",
          },
          {
            label: "쉬움②",
            kind: "easy",
            text: '"이전 이미지 유지하고 문구만 수정" 누적 수정법 익히기',
          },
          {
            label: "중요★",
            kind: "key",
            text: "SNS용 카드뉴스·썸네일 A/B 2종 세트 템플릿 완성하기",
          },
        ],
      },
      {
        round: 5,
        label: "5회",
        date: "2/14(일)",
        isoDate: "2027-02-14",
        title: "AI 음성·숏폼 영상 제작",
        items: [
          {
            label: "쉬움①",
            kind: "easy",
            text: "내 글 30초 대본으로 줄이고 자연스러운 AI 음성 입히기",
          },
          {
            label: "쉬움②",
            kind: "easy",
            text: "핵심 장면 부분 줌인·자막 크기 조절해서 가독성 올리기",
          },
          {
            label: "중요★",
            kind: "key",
            text: "유튜브·인스타 겸용 숏폼 1편 끝까지 제작 & 실제 공개하기",
          },
        ],
      },
      {
        round: 6,
        label: "6회",
        date: "2/21(일)",
        isoDate: "2027-02-21",
        title: "고객 DB·미니앱으로 관리하기",
        items: [
          {
            label: "쉬움①",
            kind: "easy",
            text: "문의자·신청자 연락처(전화·이메일) 한 표로 깔끔히 모으기",
          },
          {
            label: "쉬움②",
            kind: "easy",
            text: "5인/지인 공유용 개인 시트·링크 보기 권한 안전하게 나누기",
          },
          {
            label: "중요★",
            kind: "key",
            text: "체크리스트·출석·현황판 같은 나만의 미니앱 1개 만들기",
          },
        ],
      },
    ],
  },
  {
    month: "3개월차",
    rounds: "7~9회",
    theme: "수익화·팀 운영·완전 자동화",
    dates: "3/7 · 3/14 · 3/21",
    sessions: [
      {
        round: 7,
        label: "7회",
        date: "3/7(일)",
        isoDate: "2027-03-07",
        title: "검색·AI 노출(SEO·GEO) 챙기기",
        items: [
          {
            label: "쉬움①",
            kind: "easy",
            text: "내 홈페이지 제목·썸네일·미리보기 문구(OG) 점검하기",
          },
          {
            label: "쉬움②",
            kind: "easy",
            text: "구글·네이버에서 내 서비스가 잘 잡히는지 직접 검색 확인",
          },
          {
            label: "중요★",
            kind: "key",
            text: "AI 검색과 404/중복 주소를 정리해 고객이 길 안 잃게 만들기",
          },
        ],
      },
      {
        round: 8,
        label: "8회",
        date: "3/14(일)",
        isoDate: "2027-03-14",
        title: "광고·전환 숫자 읽고 고치기",
        items: [
          {
            label: "쉬움①",
            kind: "easy",
            text: "내 링크에 추적 꼬리표(`?ref=...`) 달아 어디서 왔는지 보기",
          },
          {
            label: "쉬움②",
            kind: "easy",
            text: '소액 테스트 전에 "승인→예산→게재" 안전 체크리스트 돌리기',
          },
          {
            label: "중요★",
            kind: "key",
            text: "반응 좋은 소재만 남기는 1주 회고 루틴(A/B 비교) 세우기",
          },
        ],
      },
      {
        round: 9,
        label: "9회",
        date: "3/21(일)",
        isoDate: "2027-03-21",
        title: "1인 AI 비서 팀 완주 & 운영",
        items: [
          {
            label: "쉬움①",
            kind: "easy",
            text: "역할 나누기: 피클(실행·관리) vs 뮤즈(기획·대본·SNS) 등 분업",
          },
          {
            label: "쉬움②",
            kind: "easy",
            text: "비밀값(비밀번호·카드) 안전 보관 원칙 & 백업 루틴 점검",
          },
          {
            label: "중요★",
            kind: "key",
            text: "다음 3개월 동안 혼자 돌아가는 나만의 자동화 지도 완성하기",
          },
        ],
      },
    ],
  },
];

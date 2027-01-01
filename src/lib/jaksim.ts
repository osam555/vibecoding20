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
  videos?: { id: string; label: string }[];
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
        "1월 AI 과정 필살기 1은 카톡 발송·현황 정리, 필살기 2는 말로 시켜 홈페이지 만들기입니다. 1/3 1강 카톡, 1/10 2강 홈페이지, 1/17 3강 카톡 발송·현황 정리 순서로 진행합니다. 카톡 발송 상세 강의안은 /lectures/kakao-send-lecture 에서 볼 수 있습니다.",
      schedule: ["1/3(일) 오전 영상+3강"],
      href: "/lectures/jaksim-special/lesson-03",
      status: v4 ? "open" : "article",
      badge: v4 ? "글 · 영상 공개" : "글 공개",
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
    items: ["1월 AI 1강 카톡 발송·현황 정리", "밤 9시 · 정식 오픈 · 1차 측정"],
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

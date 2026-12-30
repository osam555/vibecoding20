import { COURSES, type Course } from "@/lib/courses";

export type Corner = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** 강좌 labels[0](채널·주제) 중 이 코너에 모을 값 */
  channels: readonly string[];
  /** labels로 안 잡히지만 이 코너에도 함께 보여 줄 강좌 slug */
  extraSlugs?: readonly string[];
};

/**
 * 채널별 코너. 기존 강좌를 복제하지 않고 labels[0] 기준으로 모아 보여준다.
 * 강좌에 키워드 레이블 3개를 붙이면 자동으로 해당 코너에 들어간다.
 */
export const CORNERS: Corner[] = [
  {
    slug: "kakao",
    title: "카카오톡 코너",
    tagline: "카톡 자동화, 내 길부터 고르기",
    description:
      "개인 계정 자동화, 오픈채팅 챗봇, 피클로 카톡 발송, 고객관리까지 카카오톡 강좌를 한곳에 모았습니다. 공식 채널·개인 계정·오픈채팅을 구분해 내 상황에 맞는 방법부터 고르세요.",
    channels: ["카카오톡"],
  },
  {
    slug: "instagram",
    title: "인스타 코너",
    tagline: "조회보다 손님이 오는 인스타",
    description:
      "인스타 손자병법, 광고 인기 영상 분석, 뮤즈로 인스타 자동화, SNS 배포까지 인스타그램 강좌를 한곳에 모았습니다.",
    channels: ["인스타", "SNS"],
    extraSlugs: ["reels-factory"],
  },
  {
    slug: "shorts",
    title: "쇼츠 코너",
    tagline: "소재 찾기부터 자동 업로드까지",
    description:
      "릴스 공장, 쇼츠 헌터·대본 작성·릴팩형 제작·자동 업로드, 해외 쇼츠 재가공, 모션그래픽 쇼츠까지 세로 영상 강좌를 한곳에 모았습니다.",
    channels: ["쇼츠", "영상"],
  },
  {
    slug: "youtube",
    title: "유튜브 코너",
    tagline: "강의 녹화본을 유튜브 자산으로",
    description:
      "라이브 강의 재활용, 자동 업로드, 홈페이지 기초 유튜브 따라하기까지 유튜브 강좌를 한곳에 모았습니다.",
    channels: ["유튜브"],
    extraSlugs: ["homepage-youtube", "auto-upload"],
  },
  {
    slug: "homepage",
    title: "홈페이지 코너",
    tagline: "말로 시켜서 내 홈페이지 만들기",
    description:
      "뮤즈로 홈페이지 만들고 배포하기, 에이전트로 홈피 구축, 랜딩페이지, 웹 서비스 만들기까지 홈페이지 강좌를 한곳에 모았습니다.",
    channels: ["홈페이지"],
  },
  {
    slug: "automation",
    title: "자동화 코너",
    tagline: "피클·뮤즈·클로드로 일 맡기기",
    description:
      "피클 100배 사용하기, 1인 AI 비서 팀, 클로드 스킬, 블로그 자동화, 개인 위키까지 자동화 강좌를 한곳에 모았습니다.",
    channels: ["자동화", "블로그", "자료관리", "바이브코딩"],
  },
  {
    slug: "english-lossless",
    title: "영어·무손실 코너",
    tagline: "속청과 무손실 음원, 왜 웨이브인가",
    description:
      "작심 3개월 특강, 대충영어 5단계, 청각나이 측정, 무손실 음원 코너와 장비까지 영어 듣기·무손실 강좌를 한곳에 모았습니다.",
    channels: ["영어듣기", "청각회춘", "무손실"],
  },
];

export function coursesForCorner(corner: Corner): Course[] {
  const extra = new Set(corner.extraSlugs ?? []);
  return COURSES.filter(
    (c) => corner.channels.includes(c.labels[0]) || extra.has(c.slug),
  );
}

export function getCorner(slug: string): Corner | undefined {
  return CORNERS.find((c) => c.slug === slug);
}

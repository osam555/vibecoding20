export type CaseItem = {
  slug: string;
  title: string;
  client: string;
  summary: string;
  cover?: string;
  stack: string[];
  /** 실제 구축일자 (업로드 일자 아님). 확인 못 하면 비워 둔다. */
  date?: string;
  /** 구축일자 근거 또는 미확인 표시 */
  dateNote?: string;
  category?: string;
  tags?: string[];
  url?: string;
};

export const CASES: CaseItem[] = [
  {
    slug: "youngliving",
    title: "영리빙 오일 사업자 홈페이지 + 24시간 챗봇 + SNS 카드뉴스",
    client: "시니어 오일 사업자 · youngliving.page",
    summary:
      "오일 백과 95종, 사용 사례, 100문100답에 24시간 챗봇과 카드뉴스 자동 생성까지. 60대 사업자와 시니어 고객을 위해 큰 글씨·읽어주기·전화 우선으로 설계했습니다.",
    cover: "/cases/youngliving/og.png",
    date: "2026-10-13",
    dateNote: "Vercel 프로젝트 생성일 기준",
    category: "사업자 홈페이지 + 챗봇",
    stack: ["Next.js", "Vercel", "Claude Code", "Aside", "HyperFrames", "Typecast"],
  },
  {
    slug: "uforia-plus",
    title: "유포리아 플러스 — 고급 화장품 명품 분위기 3개 언어 홈페이지",
    client: "뷰티·웰니스 기업 · uforia-plus-renewal.vercel.app",
    summary:
      "일본 도쿄의 뷰티·웰니스 기업 홈페이지를 명품 화장품 분위기로 새로 만들었습니다. 일본어 기본, 한국어·영어 서브도메인으로 나누고 언어별 메타 제목·썸네일까지 맞췄습니다.",
    cover: "https://uforia-plus-renewal.vercel.app/og-light-v2.jpg",
    stack: ["홈페이지", "다국어", "Vercel"],
    date: "2026-12-19",
    dateNote: "구축·배포일 기준",
    category: "기업 홈페이지",
    tags: ["홈페이지", "다국어", "브랜드"],
    url: "https://uforia-plus-renewal.vercel.app/",
  },
  {
    slug: "punolchi",
    title: "푸놀치 마음밥상 홈페이지 — 하루 5분, 밥상 위의 심리학",
    client: "푸드표현예술치료 · punolchi.com",
    summary:
      "김지유 박사의 푸놀치(PuNolChi) 소개 사이트. 마음밥상 안내, 아카데미 코칭 과정, 책 소개와 갤러리로 밥상 위 심리학을 전합니다.",
    cover: "https://www.punolchi.com/gallery/gamsa-sarang-namu.jpg",
    stack: ["홈페이지", "콘텐츠"],
    dateNote: "구축일 확인 중",
    category: "브랜드 홈페이지",
    tags: ["홈페이지", "콘텐츠", "코칭"],
    url: "https://www.punolchi.com/",
  },
  {
    slug: "pmi-korea-leader-club",
    title: "PMI Korea Leader Club — FitLine 영양 루틴 안내",
    client: "FitLine 제품 안내 · pmi-korea-leader-club.vercel.app",
    summary:
      "아침·저녁 루틴에 맞는 FitLine 제품을 쉬운 말로 안내하는 사이트. 제품 보기, 물어보기, 자주 묻는 질문과 전화 상담으로 연결됩니다.",
    cover: "https://pmi-korea-leader-club.vercel.app/products/power-cocktail/opengraph-image",
    stack: ["Next.js", "Vercel"],
    date: "2026-12-10",
    dateNote: "Vercel 프로젝트 생성일 기준",
    category: "제품 안내 홈페이지",
    tags: ["홈페이지", "제품 소개", "상담"],
    url: "https://pmi-korea-leader-club.vercel.app/",
  },
  {
    slug: "24hrs",
    title: "24아워즈 기능성신발 홈페이지 — 발 측정·무료 착화 체험 예약",
    client: "기능성 워킹화 브랜드 · 24hrs-site.vercel.app",
    summary:
      "서서 일하는 사람을 위한 기능성 워킹화 사이트. 1분 발 상담, 브랜드 이야기, 40분 무료 체험(측정·상담·착화) 예약, 제품 소개와 고객 이야기로 구성했습니다.",
    cover: "https://24hrs-site.vercel.app/images/hero-3581.jpg",
    stack: ["Next.js", "Vercel"],
    date: "2026-11-02",
    dateNote: "Vercel 프로젝트 생성일 기준",
    category: "사업자 홈페이지",
    tags: ["홈페이지", "예약", "제품 소개"],
    url: "https://24hrs-site.vercel.app/",
  },
  {
    slug: "makeupforl",
    title: "메이크업포엘 — 강남 논현동 혼주 전문 메이크업샵",
    client: "혼주 전문 메이크업샵 · makeupforl.co.kr",
    summary:
      "메이크업 25년, 1만 명의 얼굴을 내세우는 혼주 전문 메이크업샵 홈페이지. 1:1 사전 컨설팅, 100문100답, 고객후기와 전화 상담으로 구성했습니다.",
    cover: "https://firebasestorage.googleapis.com/v0/b/makeupforl.firebasestorage.app/o/site%2Fmain-vis.jpg?alt=media&token=2b94a52a-ca14-424f-b7b3-ad06b3cfadb2",
    stack: ["Next.js", "홈페이지"],
    date: "2025-12-05",
    dateNote: "Vercel 프로젝트 생성일 기준",
    category: "사업자 홈페이지",
    tags: ["홈페이지", "예약", "상담"],
    url: "https://makeupforl.co.kr/",
  },
  {
    slug: "k-feat",
    title: "K-FEAT 한국푸드표현예술치료협회 — 회원 화면 시안",
    client: "한국푸드표현예술치료협회 · k-feat.kr",
    summary:
      "한국푸드표현예술치료협회(K-FEAT)의 회원 화면 시안 사이트. 협회 회원용 화면 구성을 먼저 보여 주는 단계입니다.",
    cover: "/cases/k-feat/og.svg",
    stack: ["홈페이지", "시안"],
    dateNote: "구축일 확인 중 · 시안 단계",
    category: "협회 홈페이지",
    tags: ["홈페이지", "회원", "시안"],
    url: "https://k-feat.kr/",
  },
];

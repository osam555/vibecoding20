// iArt 모션 그래픽 스킬 정리 (출처: https://www.iart.ai/skills , 2026-12-19 확인)
// 원문 설명을 그대로 옮기지 않고 한국어로 요약했다. 전체 19개 팩, 스킬 56개(lower-thirds는 두 팩에 중복).
export type MotionSkill = { name: string; desc: string; use: string };
export type MotionPack = {
  slug: string;
  title: string;
  audience: string;
  skills: MotionSkill[];
};

export const MOTION_PACKS: MotionPack[] = [
  {
    slug: "tiktok-video-skills",
    title: "숏폼 영상",
    audience: "틱톡·릴스·쇼츠 제작자",
    skills: [
      { name: "short-form-video", desc: "세로 9:16 영상의 훅→유지→루프 구조, 패턴 인터럽트와 반복 템플릿", use: "쇼츠 기획과 첫 3초 훅 설계" },
      { name: "caption-animation", desc: "대본·음성에 맞춘 단어 단위 자막, 현재 단어 강조와 안전 영역 배치", use: "말하는 영상에 카라오케식 자막 붙이기" },
      { name: "countdown-video", desc: "프레임 단위로 정확한 카운트다운, 숫자 플립·롤 모션", use: "마감·이벤트 타이머 영상" },
      { name: "lower-thirds", desc: "이름·직함 자막을 단계 등장·퇴장으로, 명단 전체에 템플릿 적용", use: "강의·인터뷰 하단 이름표" },
    ],
  },
  {
    slug: "text-message-video-skills",
    title: "문자 대화 영상",
    audience: "메시지 스토리 제작자",
    skills: [
      { name: "text-message-animation", desc: "채팅 말풍선이 하나씩 뜨고 타이핑 표시·자동 스크롤까지, 대본이나 CSV로 대량 제작", use: "카톡 대화 형식 스토리 쇼츠" },
    ],
  },
  {
    slug: "youtube-video-skills",
    title: "유튜브·팟캐스트",
    audience: "팟캐스터·유튜버",
    skills: [
      { name: "audiogram", desc: "팟캐스트 클립·음성·인용구를 자막과 파형이 있는 영상으로 변환", use: "오디오 콘텐츠를 릴스·쇼츠로 재활용" },
      { name: "youtube-intro-outro", desc: "3~5초 브랜드 인트로와 클릭 요소 영역을 피한 20초 엔드스크린 아웃트로", use: "채널 인트로·아웃트로 제작" },
    ],
  },
  {
    slug: "ecommerce-video-skills",
    title: "쇼핑·제품 영상",
    audience: "쇼핑몰 판매자",
    skills: [
      { name: "product-demo-video", desc: "제품·앱 스크린샷을 기기 프레임, 가짜 커서·클릭, 영역 확대와 기능 자막으로 데모 영상화", use: "앱 소개·제품 시연 영상" },
      { name: "promo-video", desc: "6~15초 세일 영상, 할인 공개·가격 취소선·쿠폰·카운트다운·CTA를 제품별로 대량 제작", use: "프로모션 광고 소재" },
      { name: "photo-slideshow", desc: "사진 폴더를 켄 번즈 모션, 비트 동기 전환, 자막이 있는 완성 영상으로", use: "제품·여행 사진 슬라이드쇼" },
    ],
  },
  {
    slug: "ad-video-skills",
    title: "광고 영상",
    audience: "브랜드 광고·마케터",
    skills: [
      { name: "ad-creative-video", desc: "광고 템플릿 하나에 CSV를 넣어 메시지별 변형을 만들고 지면 비율별로 내보내기", use: "A/B 테스트용 광고 소재 대량 제작" },
      { name: "launch-video", desc: "훅→티저→공개→기능 몽타주→엔드카드 CTA, 비트에 맞춘 런칭 영상", use: "제품·서비스 출시 영상" },
      { name: "testimonial-video", desc: "후기 인용구를 단계 공개, 핵심 문구 강조, 별점과 작성자 블록으로", use: "고객 후기·리뷰 영상" },
    ],
  },
  {
    slug: "data-animation-skills",
    title: "데이터·차트",
    audience: "분석가·기획자",
    skills: [
      { name: "chart-animation", desc: "데이터를 움직이는 차트로, 막대 경주·선 그래프 공개·숫자 카운트업과 CSV 대량 렌더", use: "통계·성과 보고 영상" },
      { name: "animated-infographic", desc: "아이콘·핵심 숫자·연결선을 설계하고 단계적으로 공개하는 인포그래픽", use: "숫자 카드·인포그래픽 시퀀스" },
      { name: "presentation-video", desc: "슬라이드를 내레이션에 맞춰 자동 진행되는 영상으로 재구성", use: "발표 자료를 영상으로 변환" },
    ],
  },
  {
    slug: "explainer-video-skills",
    title: "설명 영상",
    audience: "교육자·콘텐츠 제작자",
    skills: [
      { name: "explainer-video", desc: "메시지 하나를 30~90초 내레이션 영상으로, 대본→스토리보드→장면→자막 동기→편집", use: "개념 설명 쇼츠·강의 영상" },
      { name: "repo-launch-video", desc: "저장소 README와 코드에서 15~30초 런칭 영상, 화면의 사실을 파일로 추적", use: "오픈소스·프로젝트 소개 영상" },
      { name: "wrapped-video", desc: "연말 결산 스타일, 템플릿 하나에 데이터 표를 넣어 개인화 세로 영상 대량 제작", use: "사용자별 결산·리캡 영상" },
      { name: "diagram-animation", desc: "다이어그램을 시간순으로 공개, 노드·연결선·막대·카운트업", use: "구조도·흐름도 설명" },
      { name: "whiteboard-animation", desc: "손이 그림과 글씨를 획순으로 그리는 화이트보드 설명 영상", use: "강의·튜토리얼 영상" },
      { name: "isometric-animation", desc: "아이소메트릭 2.5D 장면, 층 쌓기·분해 다이어그램·카메라 이동", use: "제품 구조·시스템 설명" },
    ],
  },
  {
    slug: "map-animation-skills",
    title: "지도 애니메이션",
    audience: "지도 기반 스토리텔링",
    skills: [
      { name: "map-animation", desc: "지도 줌·회전·이동, 핀, 경로 그리기, 지역 강조와 라벨을 좌표 배열로 구동", use: "여행 경로·지역 설명 영상" },
    ],
  },
  {
    slug: "web-animation-skills",
    title: "웹 애니메이션",
    audience: "프론트엔드 개발자",
    skills: [
      { name: "gsap-web", desc: "GSAP 타임라인, ScrollTrigger, SplitText, Flip과 부드러운 스크롤 동기", use: "홈페이지 스크롤 연출" },
      { name: "60fps-animation", desc: "transform·opacity만 움직여 레이아웃 부하 없이 60/120fps 유지", use: "버벅이는 웹 애니메이션 최적화" },
      { name: "page-transition-animation", desc: "Next.js App Router 페이지 전환과 퇴장 애니메이션 처리", use: "페이지 이동 연출" },
      { name: "accessible-animation", desc: "움직임 줄이기 설정을 단계별로 반영해 모션을 우아하게 축소", use: "접근성 있는 애니메이션" },
      { name: "micro-interaction", desc: "호버·누름 피드백, 토글, 토스트, 서랍과 목록 모션", use: "버튼·UI 반응 연출" },
      { name: "glassmorphism", desc: "반투명 유리 패널, 가장자리 하이라이트와 빛 반사, 투명도 축소 대안", use: "유리 질감 UI" },
      { name: "svg-animation", desc: "선 그리기, 경로 변형, 경로 따라 이동, 움직이는 아이콘·그라데이션", use: "로고·아이콘 애니메이션" },
      { name: "lottie-animation", desc: "Lottie 애니메이션 통합·제어·테마·내보내기, 웹과 앱 공통", use: "가벼운 벡터 애니메이션 삽입" },
      { name: "ascii-animation", desc: "아스키 문자 필드와 이미지·영상·3D의 아스키 변환", use: "터미널·캔버스 아트 연출" },
    ],
  },
  {
    slug: "motion-design-skills",
    title: "모션 디자인 기본",
    audience: "모션 디자이너",
    skills: [
      { name: "animation-principles", desc: "도구와 무관한 타이밍·이징과 애니메이션 12원칙", use: "자연스러운 움직임 검수" },
      { name: "color-motion", desc: "팔레트·그라데이션, 지각 기반 색 보간, 색보정과 렌더 색 관리", use: "영상 색감 설계" },
      { name: "shot-composition", desc: "그리드·안전 영역·시선 위계와 비율별 카메라 구도", use: "장면 구도 잡기" },
      { name: "motion-art-direction", desc: "모션 언어·톤·속도·위계와 절제를 다루는 크리에이티브 디렉션", use: "영상 전체 톤 통일" },
      { name: "after-effects", desc: "AE 표현식·리깅·내보내기, 성능 문제 해결과 프로젝트 정리", use: "애프터이펙트 작업 보조" },
      { name: "beat-sync-editing", desc: "비트에 맞춘 컷, 전환, 리타이밍과 속도 램프", use: "음악 동기 편집" },
      { name: "remotion-video", desc: "React로 데이터 기반 영상을 프로그래밍해 MP4/GIF로 렌더", use: "코드 기반 영상 자동 제작" },
      { name: "logo-animation", desc: "로고 공개, 스팅어, 스플래시 화면과 로더", use: "브랜드 로고 연출" },
      { name: "motion-background", desc: "메시 그라데이션, 셰이더 오로라, 입자 별자리 같은 반복 배경", use: "히어로·섹션 배경 연출" },
    ],
  },
  {
    slug: "kinetic-typography-skills",
    title: "키네틱 타이포그래피",
    audience: "글자 애니메이션",
    skills: [
      { name: "kinetic-typography", desc: "글자·단어·줄 단위 등장, 분할 텍스트 공개, 가변 폰트 굵기 전환과 가사·제목 카드", use: "제목·가사·문구 애니메이션" },
    ],
  },
  {
    slug: "freelance-motion-skills",
    title: "프리랜서 실무",
    audience: "프리랜서·스튜디오",
    skills: [
      { name: "creative-brief", desc: "막연한 의뢰를 승인 가능한 모션 브리프와 확인 질문으로 정리", use: "의뢰 접수·기획 정리" },
      { name: "motion-pricing", desc: "가격 모델 선택, 일당 계산, 비용 요인과 항목별 견적서", use: "영상 제작 견적 산정" },
      { name: "client-revisions", desc: "수정 횟수 제한, 작업 범위 문구, 모호한 피드백 번역과 추가 작업 분리", use: "수정 요청 관리" },
      { name: "video-delivery-specs", desc: "플랫폼별 규격표, 비율 변환표, 자막·접근성 메모와 납품 전 검수 목록", use: "납품 규격 점검" },
      { name: "brand-motion-guidelines", desc: "이징·타이밍 토큰, 모션 라이브러리, 로고 규칙과 접근성 기준", use: "브랜드 모션 시스템 문서화" },
    ],
  },
  {
    slug: "webgl-animation-skills",
    title: "3D·WebGL",
    audience: "3D·기술 연출",
    skills: [
      { name: "shader-glsl", desc: "GLSL 프래그먼트 셰이더, 그라데이션·노이즈·SDF·이미지 전환과 Three.js 연결", use: "셰이더 배경·전환 효과" },
      { name: "threejs-animation", desc: "웹 3D 장면, 카메라 이동, 모델 애니메이션, 스크롤 연동 3D와 GPU 자원 정리", use: "홈페이지 3D 연출" },
      { name: "particle-system", desc: "컨페티·눈·연기·불꽃, 흐름장과 점 네트워크, GPU 입자 셰이더", use: "입자 효과 연출" },
    ],
  },
  {
    slug: "manim-skills",
    title: "수학 애니메이션",
    audience: "수학·교육 애니메이터",
    skills: [
      { name: "manim", desc: "Python Manim으로 수학·물리·CS 애니메이션, 수식 변형·그래프·3D 카메라와 MP4/GIF 렌더", use: "수학 개념 설명 영상" },
    ],
  },
  {
    slug: "generative-illustration-skills",
    title: "생성 일러스트",
    audience: "생성 아트·크리에이티브 코딩",
    skills: [
      { name: "generative-illustration", desc: "AI로 일러스트 자산을 만들고 배경을 제거해 스프라이트로 합성, 프레임 단위 애니메이션", use: "일러스트 기반 모션 제작" },
    ],
  },
  {
    slug: "javascript-animation-skills",
    title: "코드 드로잉 영상",
    audience: "캔버스 필름 제작자",
    skills: [
      { name: "javascript-animation", desc: "HTML 캔버스에 코드로 그리는 단편·설명·루프·그림책 영상과 MP4 렌더", use: "자산 없이 코드만으로 영상 제작" },
      { name: "soundtrack", desc: "Web Audio로 코드 작곡, 장면 컷을 박자에 맞추고 WAV로 렌더", use: "영상 배경음악 제작·동기" },
    ],
  },
  {
    slug: "lower-thirds-skills",
    title: "투명 자막 바",
    audience: "스트리머·편집자",
    skills: [
      { name: "lower-thirds", desc: "투명 배경 하단 자막을 캔버스로 그려 OBS용 WebM 알파, 편집용 ProRes 4444로 렌더", use: "방송·편집용 이름표 오버레이" },
    ],
  },
  {
    slug: "b-roll-skills",
    title: "토킹헤드 B-roll",
    audience: "유튜버·강의 제작자",
    skills: [
      { name: "talking-head-b-roll", desc: "말하는 영상을 전사해 줄마다 화자·그래픽 전환을 정하고 그래픽을 그려 MP4 완성", use: "강의 영상에 그래픽 B-roll 삽입" },
    ],
  },
  {
    slug: "talking-head-skills",
    title: "AI 토킹헤드",
    audience: "AI 발표자 영상 제작자",
    skills: [
      { name: "talking-head", desc: "사진과 목소리로 새 대본의 AI 토킹헤드 장면을 만들고 내레이션·모션 그래픽 편집", use: "AI 발표자 영상 제작" },
    ],
  },
];

export const MOTION_SKILL_COUNT = 56;

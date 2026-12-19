// 모션 그래픽·영상 에이전트 스킬 전체 모음 29종 (2026-12-19 기준, GitHub 공식/유명 저장소)
// 사용자가 정리해 준 목록을 중복 없이 한 번씩만 넣었다.
export type MotionRepo = {
  name: string;
  repo: string;
  desc: string;
  note: string;
  motif: string;
};
export type MotionRepoCategory = {
  slug: string;
  title: string;
  subtitle: string;
  items: MotionRepo[];
};

export const MOTION_REPO_CATEGORIES: MotionRepoCategory[] = [
  {
    slug: "official",
    title: "⭐ 공식 1티어",
    subtitle: "Remotion · HyperFrames · GSAP · LottieFiles",
    items: [
      { name: "Remotion 공식 Agent Skills", repo: "remotion-dev/skills", desc: "React 기반 마케팅·자막·지도·배치 영상 제작 스킬", note: "설치: npx skills add remotion-dev/skills · Remotion License 확인", motif: "react" },
      { name: "Remotion Claude Code Plugin", repo: "remotion-dev/claude-code-plugin", desc: "Claude Code 전용 Remotion 공식 플러그인", note: "Remotion License 확인", motif: "plugin" },
      { name: "HyperFrames (HeyGen)", repo: "heygen-com/hyperframes", desc: "HTML/CSS/GSAP를 MP4와 투명 오버레이로 렌더링", note: "Apache-2.0 · 키네틱 타이포·차트·로고 영상", motif: "html" },
      { name: "GSAP 공식 AI Skills", repo: "greensock/gsap-skills", desc: "Core·Timeline·ScrollTrigger·SplitText·Flip·React 등 8개 스킬", note: "GSAP Standard 무료", motif: "timeline" },
      { name: "LottieFiles Motion Design Skill", repo: "LottieFiles/motion-design-skill", desc: "디즈니 12원칙·이징·감정 매핑과 Creator MCP 연동", note: "설치: npx skills add LottieFiles/motion-design-skill", motif: "heart" },
    ],
  },
  {
    slug: "studio",
    title: "🧩 통합 스튜디오 패키지",
    subtitle: "올인원 엔진 묶음",
    items: [
      { name: "agents-video-editing-skills", repo: "iamaanahmad/agents-video-editing-skills", desc: "FFmpeg·HyperFrames·Remotion·Manim·Motion Canvas·Three.js·Blender 통합", note: "motion-design-craft 포함", motif: "studio" },
      { name: "animation-skills (Hmzbo)", repo: "hmzbo/animation-skills", desc: "Manim·Motion Canvas·Three.js·WGPU·Remotion·GSAP와 FFmpeg 백엔드", note: "엔진별 라이선스 확인", motif: "engine" },
      { name: "Motion-studios", repo: "mobin1384at/Motion-studios", desc: "릴스/쇼츠·광고·설명·가사·단편·지도 9개 워크플로우", note: "HyperFrames 코어 · MIT", motif: "workflow" },
      { name: "claude-video-skills", repo: "phido0410/claude-video-skills", desc: "Remotion·Motion Canvas 보이스오버 싱크 플레이북", note: "음성 타이밍 중심", motif: "voice" },
    ],
  },
  {
    slug: "specialized",
    title: "🎯 특화 · 큐레이션",
    subtitle: "벡터 · 홍보 · 목록",
    items: [
      { name: "motion-canvas-skill", repo: "mainkunalhu/motion-canvas-skill", desc: "TypeScript makeScene2D 벡터·코드·수학 설명 영상", note: "실행 레시피와 트러블슈팅 포함", motif: "vector" },
      { name: "agent-skills-motion-video", repo: "restuhaqza/agent-skills-motion-video", desc: "HyperFrames 위 홍보 모션: 로고·타이틀·스탯·트랜지션", note: "홍보 영상 특화", motif: "promo" },
      { name: "awesome-agent-video", repo: "vawe-hq/awesome-agent-video", desc: "에이전트 영상 프레임워크 총정리 목록", note: "Editly·Manim·Motion Canvas·Remotion·Revideo", motif: "catalog" },
    ],
  },
  {
    slug: "web-ui",
    title: "🎨 웹 UI · Rive · 한국어 대본→영상",
    subtitle: "실전 UI · 타이포 · 인터랙티브",
    items: [
      { name: "astudio-motion", repo: "whoamnesia/astudio-motion", desc: "12개 스킬: GSAP 안무·SVG 로고·Lottie/Rive·Three.js·Blender·AE/C4D·모바일", note: "웹부터 영상까지 통합", motif: "ui" },
      { name: "Motion (lucsdevgg)", repo: "lucsdevgg/motion", desc: "CSS/GSAP/Framer/SVG/Three.js/Lottie/Rive UI 레시피 17종과 앰비언트 13종", note: "의사결정 트리 포함", motif: "recipes" },
      { name: "MotionLoom", repo: "lenhonbp/MotionLoom", desc: "Lottie/dotLottie·Rive·GSAP·Framer 제작과 런타임 검증", note: "프로젝트 인식형", motif: "loom" },
      { name: "awesome-motion-design-agent-skills", repo: "frankxai/awesome-motion-design-agent-skills", desc: "5개 워크플로우와 GSAP/Motion/Remotion/Rive/Lottie/3D 카탈로그", note: "워크플로우 + 목록", motif: "catalog2" },
      { name: "script-to-motion", repo: "kstost/script-to-motion", desc: "한국어 대본·원고를 HTML/GSAP/TTS 키네틱 타이포·쇼츠로 변환", note: "한국어 대본 특화", motif: "korean" },
    ],
  },
  {
    slug: "manim",
    title: "📐 Manim · Revideo",
    subtitle: "3Blue1Brown 스타일 · MIT 쇼츠 고속 렌더",
    items: [
      { name: "manim-skill", repo: "yusuke710/manim-skill", desc: "Manim CE 수학·알고리즘 설명 영상, TTS·자막 싱크와 lint", note: "3Blue1Brown 스타일", motif: "math" },
      { name: "manim-mcp", repo: "stone2000ca/manim-mcp", desc: "3Blue1Brown 3,140개 씬 RAG와 MCP 서버, 병렬 음성 싱크", note: "씬 검색 기반 제작", motif: "rag" },
      { name: "animate-anything", repo: "wjlgatech/animate-anything", desc: "3Blue1Brown 스타일 Manim CE 로컬 렌더링", note: "로컬 실행", motif: "chalk" },
      { name: "video-skills (Revideo + Remotion)", repo: "anujkapoor-arch/video-skills", desc: "MIT Revideo 0.11 세로 쇼츠 고속 렌더와 ElevenLabs 싱크", note: "1080×1920 쇼츠", motif: "revideo" },
      { name: "agent-video-toolkit", repo: "digitalsamba/agent-video-toolkit", desc: "Manim 다이어그램·투명 클립·아이덴트 연동", note: "다이어그램 특화", motif: "diagram" },
    ],
  },
  {
    slug: "3d-mcp",
    title: "🧊 3D · Blender · AE · 분석 MCP",
    subtitle: "전문 3D · 편집 · 레퍼런스 분석",
    items: [
      { name: "motion-studio (Blender+Remotion+Manim)", repo: "aminghaseminia/blender-animation-skill", desc: "3D/2D/수학/FFmpeg 오케스트레이터", note: "MIT", motif: "cube" },
      { name: "motion-tools-and-skills", repo: "VisualxIntelligence/motion-tools-and-skills", desc: "Blender 5.x bpy 28개 스킬과 제품 3D 필름", note: "제품 3D 특화", motif: "blender" },
      { name: "motion-studio (EffectCraft/AE/Premiere)", repo: "hellocloudwebdev/motion-studio", desc: "HyperFrames+Blender+Three.js+AE/Premiere MCP 통합", note: "편집 도구 연동", motif: "ae" },
      { name: "ReelSyntax", repo: "Remirdy/ReelSyntax", desc: "Blender·After Effects MCP 통합 게이트웨이, 616개 스킬 라우터", note: "스킬 라우팅", motif: "gateway" },
      { name: "video-3d-skill", repo: "rwspatin/video-3d-skill", desc: "Three.js·Blender/Cycles·AI 영상 하이브리드 제작 가이드", note: "하이브리드 워크플로우", motif: "hybrid" },
      { name: "Frame Lens", repo: "Makkov-design/framelens", desc: "영상/웹사이트/Lottie/Rive 프레임·타이밍·색상·사운드 측정과 재구현 MCP", note: "레퍼런스 분석", motif: "lens" },
      { name: "KinoCut", repo: "KyaniteLabs/kinocut", desc: "210개 MCP 도구와 179개 CLI 영상 편집·모션 처리", note: "편집 자동화", motif: "edit" },
    ],
  },
];

export const MOTION_REPO_COUNT = MOTION_REPO_CATEGORIES.reduce(
  (sum, c) => sum + c.items.length,
  0,
);

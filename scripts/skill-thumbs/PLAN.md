# 스킬 썸네일 실제 렌더 계획

원칙: 스킬이 쓰는 기술로 작은 가상 입력을 실제로 렌더하고, 대표 프레임 한 장을 8:3 WebP(1200x450)로 `public/skill-thumbs/<팩>/<스킬>.webp` 에 둔다. 키(유료 API)는 쓰지 않는다. 카드는 이미지가 없거나 로드에 실패하면 기존 SVG 도식으로 되돌아간다(`src/content/motionThumbs.ts`, `SkillThumb.tsx`).

로컬 환경(이 PC): Node 26, ffmpeg, cwebp, Python 3.14 + Pillow, Google Chrome. 없음: manim, LaTeX, Blender, After Effects.
측정한 값(프레임 1장, 페이지 로드 포함): gsap-web 2.4s, threejs-animation 0.8s, lower-thirds 1.5s. Chrome 기동은 한 번에 약 1s.
Remotion(4.0.550, 시스템 Chrome 사용): 설치 10s, 번들 1.1~1.4s(실행당 1회), 장당 1.3~2.0s, 25개 전체 약 40s. 100MB 다운로드는 필요 없었다. Manim·Blender 시간은 측정하지 않은 추정치다.

## A. 지금 바로 렌더 가능 (Chrome + npm gsap/three/lottie-web, 키 없음, 장당 약 1~3s) — 스킬 20개, 20개 모두 렌더 완료
| 스킬 | 기술 | 상태 |
|---|---|---|
| gsap-web | GSAP 타임라인·SplitText | 렌더 완료 |
| threejs-animation | Three.js WebGL | 렌더 완료 |
| lower-thirds | 캔버스(스킬 자체 템플릿) | 렌더 완료 (iArt `lower-thirds` 두 팩에 같은 이름: tiktok 팩 항목은 동일 이미지 재사용 가능) |
| 60fps-animation, page-transition-animation, accessible-animation, micro-interaction, glassmorphism, svg-animation, ascii-animation | CSS/GSAP/SVG/캔버스 | 렌더 완료 |
| lottie-animation | lottie-web + 가상 Lottie JSON | 렌더 완료 |
| shader-glsl, particle-system | WebGL/캔버스 | 렌더 완료 |
| javascript-animation, motion-background, logo-animation, color-motion, shot-composition, animation-principles | 캔버스/CSS/SVG | 렌더 완료 |
| soundtrack | Web Audio OfflineAudioContext로 합성한 멜로디·베이스의 실제 파형 | 렌더 완료 |

## B. 준비 후 렌더 가능 (키 없음) — 스킬 26개 (Remotion 25개·manim 1개 렌더 완료)
- Remotion(`scripts/skill-thumbs/remotion` 에 별도 package.json, `cd scripts/skill-thumbs/remotion && npm i && node render.mjs [스킬 ...]`, 설치된 Chrome 으로 still 1장, 실측 장당 1.3~2.0s): short-form-video, caption-animation, countdown-video, text-message-animation, audiogram, youtube-intro-outro, product-demo-video, promo-video, photo-slideshow, ad-creative-video, launch-video, testimonial-video, chart-animation, animated-infographic, presentation-video, diagram-animation, explainer-video, isometric-animation, repo-launch-video, whiteboard-animation, wrapped-video, map-animation, remotion-video, beat-sync-editing, kinetic-typography (25개). 음성·전사(TTS/Whisper) 부분은 건너뛰고 화면만 렌더한다.
- Manim(`python3 -m venv /tmp/manim-venv && /tmp/manim-venv/bin/pip install manim`, brew·LaTeX 없이 설치됨, `scripts/skill-thumbs/manim/render.sh`, 실측 1.3s): manim (1개). LaTeX 가 없어 MathTex 대신 Text 와 숫자 없는 축을 쓴다. 한글은 시스템 폰트 Apple SD Gothic Neo.

## C. 렌더 불가 → SVG 유지 — 스킬 10개
after-effects(AE 필요), motion-art-direction, creative-brief, motion-pricing, client-revisions, video-delivery-specs, brand-motion-guidelines(영상이 아닌 문서형 스킬), generative-illustration(OpenRouter/Replicate/Gemini 키), talking-head(ElevenLabs 키 + 인물 사진), talking-head-b-roll(ElevenLabs/Whisper 키).
대안: 문서형 5개는 HTML로 문서 목업을 그려 스크린샷을 찍을 수 있으나 "스킬 결과물"은 아니다. talking-head 계열은 업스트림(MIT) `examples/**/poster.jpg`, `sheet.jpg` 재사용을 검토.

## 저장소 29종
| 구분 | 저장소 |
|---|---|
| 지금 렌더 가능(4) | gsap-skills, lucsdevgg/motion, video-3d-skill(Three.js 부분), astudio-motion(웹 부분) |
| 준비 후 렌더(18) | remotion-dev/skills, claude-code-plugin, hyperframes, motion-design-skill(Lottie), agents-video-editing-skills, animation-skills, Motion-studios, claude-video-skills, motion-canvas-skill, agent-skills-motion-video, MotionLoom, script-to-motion, manim-skill, animate-anything, video-skills(Revideo), agent-video-toolkit, blender-animation-skill, motion-tools-and-skills (Blender 두 개는 Blender 설치 필요, 가장 무거움) |
| 렌더 불가(7) | awesome-agent-video, awesome-motion-design-agent-skills(목록), manim-mcp(서버+RAG), motion-studio EffectCraft/AE/Premiere, ReelSyntax, Frame Lens, KinoCut(MCP/편집기 연동) → SVG 유지 또는 GitHub 소셜 미리보기 카드 |

## 권장 순서
1. A 20개 렌더 완료(이 PR). 새 스킬은 `scripts/skill-thumbs/src/`에 HTML, `render.mjs` 의 `JOBS` 에 한 줄, `motionThumbs.ts` 에 키 추가.
2. B 의 Remotion 25개 렌더 완료(이 PR). 새 스킬은 `remotion/src/scenes/` 에 컴포지션, `scenes/index.ts` 에 한 줄, `motionThumbs.ts` 에 키 추가. 웹폰트는 `<link>` onload 후 `document.fonts.load` 로 기다린다(그렇지 않으면 텍스트가 비어 렌더된다).
3. manim 1개와 Blender 저장소 2개는 설치 비용이 커서 마지막 또는 SVG 유지.
4. C 는 SVG 유지.

참고: `logo-animation` 은 GSAP `timeline.time()` 이 이 환경에서 멈춰 CSS 키프레임(SVG stroke 그리기)으로 만들었다. `soundtrack` 은 실제로 합성한 오디오 샘플로 파형을 그린다.

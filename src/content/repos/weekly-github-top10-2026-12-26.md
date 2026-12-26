---
title: 주간 GitHub Top 10 — 2026-12-26
summary: 이번 주 스타가 많이 늘어난 저장소 중 바이브코딩·AI 에이전트·개발 도구 관련 10개를 골랐다. 에이전트 감독·모바일 제어와 스킬·디자인 지침이 핵심 흐름이다.
category: 주간 Top 10
order: 18
date: "2026-12-26"
tags: ["주간","AI 에이전트","바이브코딩","개발 도구"]
minutes: 6
---

- 확인일: 2026-12-26 (KST)
- 기준: GitHub 주간 트렌딩을 확인하고, 수치 비교에는 MeetNewAI가 GitHub GraphQL API 일일 스냅샷 차이로 계산한 2026-12-18~25일 순증 스타 수를 사용했다.
- 선정: 바이브코딩·AI 에이전트·개발 도구 관련성을 우선했고, 성인 콘텐츠·단순 목록형·무료 모델 프록시·홍보성 저장소·같은 범주 중복은 제외했다. 아래 순위는 전체 GitHub 순위가 아니라 이 기준으로 선정한 10개 안에서의 증가량 순이다.
- 스타 증가는 관심의 신호일 뿐 코드 품질·보안·실제 성과를 보장하지 않는다.

## Top 10

| 순위 | 저장소 | 한 줄 설명 | 왜 주목할 만한가 | 수치(12월 25일 기준) |
|---:|---|---|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | Claude Code·Codex 등 여러 코딩 에이전트를 병렬 Git 워크트리에서 실행·관리하는 도구 | 지난주에 이어 이번 주도 증가량 1위다. 에이전트 한 개를 쓰는 단계에서 여러 에이전트를 감독하는 방식으로 관심이 이동하고 있음을 보여준다. 기존 구독을 그대로 쓰는 구조이며 MIT 라이선스다. | 7일 +19,112 / 총 212,285 |
| 2 | [ccch1mneyyy/dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | DeepSeek Harness와 다른 코딩 에이전트를 휴대전화에서 로컬 실행하거나 원격으로 제어하는 커뮤니티 클라이언트 | 코딩 에이전트 사용 환경이 데스크톱을 넘어 모바일로 확장되는 사례다. 공식 DeepSeek 제품은 아니며 핵심 코드는 AGPL-3.0이다. | 7일 +13,793 / 총 76,176 |
| 3 | [morluto/rea](https://github.com/morluto/rea) | 에이전트가 바이너리·앱·실행 동작을 역분석할 수 있게 하는 MCP 서버와 스킬 팩 | 코드 작성을 넘어 기존 프로그램 분석까지 에이전트 도구로 연결하려는 시도다. MIT 라이선스이며, 분석 대상 프로그램의 이용 약관과 권한을 먼저 확인해야 한다. | 7일 +6,955 / 총 510,295 |
| 4 | [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) | 증거와 연결된 결과를 남기는 셀프호스팅 다중 에이전트 침투 테스트 플랫폼 | 보안 점검에도 에이전트 자동화가 빠르게 들어오고 있다. 설명 기준 AGPL-3.0이며, 본인 소유이거나 서면 허가를 받은 시스템에서만 사용해야 한다. | 7일 +6,460 / 총 51,984 |
| 5 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | AI 에이전트가 CLI·MCP로 사용할 수 있는 Rust 기반 헤드리스 3D 모델링 엔진 | 코드 생성을 넘어 CAD·3D 같은 전문 작업을 에이전트 도구로 연결하려는 시도다. 2026-12-02 생성된 신생 프로젝트라 성능 주장은 독립 검증이 필요하고, 라이선스는 GPL-3.0이다. | 7일 +6,167 / 총 37,882 |
| 6 | [mattpocock/skills](https://github.com/mattpocock/skills) | 실제 소프트웨어 개발 워크플로에 쓰는 작은 에이전트 스킬 모음 | 프롬프트 한 줄보다 재사용 가능한 작업 절차인 스킬이 중요해지는 흐름을 보여준다. 개인이 공개한 MIT 라이선스 모음이며 공식 표준은 아니다. | 7일 +5,867 / 총 357,178 |
| 7 | [debpalash/VoiceStudio](https://github.com/debpalash/VoiceStudio) | 음성 복제·더빙·전사·오디오북 제작을 로컬에서 하는 오픈소스 앱 | 음성 제작을 클라우드 서비스 없이 내 컴퓨터에서 하려는 수요를 보여준다. AGPL-3.0이며, 타인 음성 복제는 동의와 권리 확인이 먼저다. | 7일 +5,804 / 총 135,411 |
| 8 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 여러 플랫폼용 디자인 시스템과 UI/UX 지침을 생성하는 에이전트 스킬 | 바이브코딩 결과물의 디자인 품질을 스킬로 끌어올리려는 흐름이다. MIT 라이선스이며, 생성된 지침은 실제 화면 검수를 대신하지 않는다. | 7일 +5,726 / 총 170,869 |
| 9 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | Claude Code 등에 스킬·메모리·보안·리뷰 워크플로를 더하는 에이전트 성능 레이어 | 에이전트 자체보다 하네스(작업 환경) 최적화가 경쟁 지점이 되고 있음을 보여준다. MIT 라이선스이며, 설치 전 권한 범위와 훅 동작을 확인해야 한다. | 7일 +3,913 / 총 328,396 |
| 10 | [ACE-Music/ACE-Music-V1-Flash](https://github.com/ACE-Music/ACE-Music-V1-Flash) | 내 컴퓨터에서 텍스트로 곡 전체를 생성하는 로컬 음악 모델 | 영상·쇼츠 제작에 쓸 음악을 로컬에서 만들려는 수요와 맞닿아 있다. Apache-2.0이며, 2026-12-11 생성된 신생 저장소라 하드웨어 요구와 출력 품질은 직접 측정해야 한다. | 7일 +3,700 / 총 8,049 |

## 이번 주 흐름

1. **에이전트 감독·모바일 제어**: Orca와 dsh-Go가 1·2위를 차지하며, 여러 에이전트를 돌리고 휴대전화로 감독하는 방식이 계속 강하다.
2. **스킬·하네스**: mattpocock/skills, ui-ux-pro-max-skill, ECC처럼 작업 절차와 디자인 지침을 재사용하는 도구가 상위권에 몰렸다.
3. **전문 작업·로컬 제작**: 역분석(rea), 보안 점검(ARTEX), 3D(sculta)에 이어 음성(VoiceStudio)과 음악(ACE Music)까지 로컬 제작 도구로 관심이 넓어지고 있다.

## 조사 한계

- 증가량과 총 스타 수는 MeetNewAI의 2026-12-18~25일 스냅샷 기준이다. 12월 26일 현재 총 스타 수는 이미 달라졌을 수 있다.
- GitHub 트렌딩의 "이번 주 스타" 표시와 스냅샷 순증 수치는 집계 기간과 방식이 달라 서로 다를 수 있다.
- 증가량이 더 컸던 pingdotgg/t3code(+7,155)는 에이전트 감독 범주가 Orca와 겹쳐, BitterSecurity/Decepticon(+4,192)은 보안 범주가 ARTEX와 겹쳐 제외했다. DietrichGebert/ponytail(+3,814), VoltAgent/awesome-design-md(+3,800), heygen-com/hyperframes(+3,776)도 스킬·디자인 범주 중복으로 제외했다.
- 도입 전에는 라이선스, 최근 릴리스, 이슈 대응, 권한 범위와 데이터 전송 방식을 저장소 원본에서 확인해야 한다.

## 출처

- GitHub 주간 트렌딩: https://github.com/trending?since=weekly
- MeetNewAI AI 저장소 주간 순위: https://meetnewai.com/github-ai

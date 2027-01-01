---
title: "주간 GitHub Top 10 — 2027-01-02"
summary: 이번 주 스타가 많이 늘어난 저장소 중 바이브코딩·AI 에이전트·개발 도구 관련 10개를 골랐다. 에이전트 감독·모바일 제어에 게임 에셋·웹 탐색 스킬이 새로 올라왔다.
category: "주간 Top 10"
date: "2027-01-02"
tags: ["주간","AI 에이전트","바이브코딩","개발 도구"]
minutes: 6
order: 17
---

- 확인일: 2027-01-02 (KST)
- 기준: GitHub 주간 트렌딩을 확인하고, 수치 비교에는 MeetNewAI가 GitHub API 일일 스냅샷 차이로 계산한 2026-12-25~2027-01-01 순증 스타 수를 사용했다.
- 선정: 바이브코딩·AI 에이전트·개발 도구 관련성을 우선했고, 성인 콘텐츠·단순 목록형·무료 모델 프록시·홍보성 저장소·같은 범주 중복은 제외했다. 아래 순위는 전체 GitHub 순위가 아니라 이 기준으로 선정한 10개 안에서의 증가량 순이다.
- 스타 증가는 관심의 신호일 뿐 코드 품질·보안·실제 성과를 보장하지 않는다.

## Top 10

| 순위 | 저장소 | 한 줄 설명 | 왜 주목할 만한가 | 수치(1월 1일 기준) |
|---:|---|---|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | Claude Code·Codex 등 여러 코딩 에이전트를 병렬 Git 워크트리에서 실행·관리하는 도구 | 지난주에 이어 증가량 1위다. 에이전트 한 개를 쓰는 단계에서 여러 에이전트를 감독하는 방식으로 관심이 이동하고 있음을 보여준다. 기존 구독을 그대로 쓰는 구조이며 MIT 라이선스다. | 7일 +16,644 / 총 228,929 |
| 2 | [ccch1mneyyy/dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | DeepSeek Harness와 다른 코딩 에이전트를 휴대전화에서 로컬 실행하거나 원격으로 제어하는 커뮤니티 클라이언트 | 코딩 에이전트 사용 환경이 데스크톱을 넘어 모바일로 확장되는 사례다. 공식 DeepSeek 제품은 아니며 핵심 코드는 AGPL-3.0이다. | 7일 +11,798 / 총 87,974 |
| 3 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | LangGraph 기반 자율 레드팀 침투 테스트 에이전트 | 보안 점검에도 에이전트 자동화가 빠르게 들어오고 있다. Apache-2.0이며, 본인 소유이거나 서면 허가를 받은 시스템에서만 사용해야 한다. | 7일 +9,742 / 총 33,464 |
| 4 | [0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge) | 2D 게임용 픽셀 캐릭터·스프라이트시트·애니메이션을 만드는 에이전트 스킬 | 코드 생성을 넘어 게임 에셋 제작까지 스킬로 연결하려는 시도다. MIT 라이선스이며, 생성 에셋의 상업 이용 조건은 사용 모델 약관을 따로 확인해야 한다. | 7일 +9,182 / 총 16,325 |
| 5 | [morluto/rea](https://github.com/morluto/rea) | 에이전트가 바이너리·앱·실행 동작을 역분석할 수 있게 하는 MCP 서버와 스킬 팩 | 코드 작성을 넘어 기존 프로그램 분석까지 에이전트 도구로 연결하려는 시도다. MIT 라이선스이며, 분석 대상 프로그램의 이용 약관과 권한을 먼저 확인해야 한다. | 7일 +8,431 / 총 518,726 |
| 6 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 에이전트가 X·Reddit·YouTube·GitHub 등을 읽고 검색하게 하는 CLI 도구 | 에이전트에게 웹 탐색 능력을 붙이는 수요를 보여준다. MIT 라이선스이며, 각 플랫폼 약관과 계정 사용 범위를 확인해야 한다. | 7일 +8,409 / 총 131,932 |
| 7 | [Thysrael/Horizon](https://github.com/Thysrael/Horizon) | RSS 등 출처에서 영어·중국어 일일 브리핑을 만드는 AI 뉴스 수집 도구 | 개인용 정보 수집·요약 자동화 수요를 보여준다. MIT 라이선스이며, 출처 신뢰도와 요약 정확도는 직접 검수해야 한다. | 7일 +7,723 / 총 25,095 |
| 8 | [mattpocock/skills](https://github.com/mattpocock/skills) | 실제 소프트웨어 개발 워크플로에 쓰는 작은 에이전트 스킬 모음 | 프롬프트 한 줄보다 재사용 가능한 작업 절차인 스킬이 중요해지는 흐름을 보여준다. 개인이 공개한 MIT 라이선스 모음이며 공식 표준은 아니다. | 7일 +6,806 / 총 363,984 |
| 9 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 여러 플랫폼용 디자인 시스템과 UI/UX 지침을 생성하는 에이전트 스킬 | 바이브코딩 결과물의 디자인 품질을 스킬로 끌어올리려는 흐름이다. MIT 라이선스이며, 생성된 지침은 실제 화면 검수를 대신하지 않는다. | 7일 +6,729 / 총 177,598 |
| 10 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | AI 에이전트가 CLI·MCP로 사용할 수 있는 Rust 기반 헤드리스 3D 모델링 엔진 | 코드 생성을 넘어 CAD·3D 같은 전문 작업을 에이전트 도구로 연결하려는 시도다. 2026-12 생성된 신생 프로젝트라 성능 주장은 독립 검증이 필요하고, 저장소 LICENSE 파일 기준 MIT 라이선스다. | 7일 +5,430 / 총 43,312 |

## 이번 주 흐름

1. **에이전트 감독·모바일 제어**: Orca와 dsh-Go가 1·2위를 지키며, 여러 에이전트를 돌리고 휴대전화로 감독하는 방식이 계속 강하다.
2. **스킬의 확장**: 게임 에셋(agent-sprite-forge), 개발 워크플로(mattpocock/skills), 디자인(ui-ux-pro-max-skill)처럼 스킬이 코드 밖 제작 영역으로 넓어지고 있다.
3. **탐색·분석·보안**: 웹 탐색(Agent-Reach), 역분석(rea), 침투 테스트(Decepticon)처럼 에이전트가 외부 정보를 읽고 검증하는 도구가 상위권에 몰렸다.

## 조사 한계

- 증가량과 총 스타 수는 MeetNewAI의 2026-12-25~2027-01-01 스냅샷 기준이다. 1월 2일 현재 총 스타 수는 이미 달라졌을 수 있다.
- GitHub 트렌딩의 "이번 주 스타" 표시와 스냅샷 순증 수치는 집계 기간과 방식이 달라 서로 다를 수 있다.
- 증가량이 더 컸던 BaaRai/ARTEX(+9,302)는 보안 범주가 Decepticon과 겹쳐, pingdotgg/t3code(+8,399)는 에이전트 감독 범주가 Orca와 겹쳐 제외했다.
- 도입 전에는 라이선스, 최근 릴리스, 이슈 대응, 권한 범위와 데이터 전송 방식을 저장소 원본에서 확인해야 한다.

## 출처

- GitHub 주간 트렌딩: https://github.com/trending?since=weekly
- MeetNewAI AI 저장소 주간 순위: https://meetnewai.com/github-ai

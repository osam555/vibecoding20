---
title: 주간 GitHub Top 10 — 2026-12-19
summary: 이번 주 스타가 많이 늘어난 저장소 중 바이브코딩·AI 에이전트·개발 도구 관련 10개를 골랐다. 에이전트 감독 도구와 컨텍스트·메모리 관리가 핵심 흐름이다.
category: 주간 Top 10
order: 19
date: "2026-12-19"
tags: ["GitHub Top 10","주간","AI 에이전트","바이브코딩","개발 도구"]
minutes: 6
---

- 확인일: 2026-12-19 (KST)
- 기준: GitHub 주간 트렌딩을 확인하고, 수치 비교에는 MeetNewAI가 GitHub GraphQL API 일일 스냅샷 차이로 계산한 2026-12-11~18일 순증 스타 수를 사용했다.
- 선정: 바이브코딩·AI 에이전트·개발 도구 관련성을 우선했고, 성인 콘텐츠·단순 목록형·무료 모델 프록시·같은 범주 중복은 제외했다. 아래 순위는 전체 GitHub 순위가 아니라 이 기준으로 선정한 10개 안에서의 증가량 순이다.
- 스타 증가는 관심의 신호일 뿐 코드 품질·보안·실제 성과를 보장하지 않는다.

## Top 10

| 순위 | 저장소 | 한 줄 설명 | 왜 주목할 만한가 | 수치(12월 18일 기준) |
|---:|---|---|---|---|
| 1 | [stablyai/orca](https://github.com/stablyai/orca) | Claude Code·Codex 등 여러 코딩 에이전트를 병렬 Git 워크트리에서 실행·관리하는 도구 | 에이전트 한 개를 쓰는 단계에서 여러 에이전트를 감독하는 방식으로 관심이 이동하고 있음을 보여준다. 기존 구독을 그대로 쓰는 구조이며 MIT 라이선스다. | 7일 +17,689 / 총 193,173 |
| 2 | [ccch1mneyyy/dsh-Go](https://github.com/ccch1mneyyy/dsh-Go) | DeepSeek Harness와 다른 코딩 에이전트를 휴대전화·PC에서 로컬 실행하거나 원격으로 제어하는 커뮤니티 클라이언트 | 코딩 에이전트 사용 환경이 데스크톱을 넘어 모바일로 확장되는 사례다. 공식 DeepSeek 제품은 아니며 핵심 코드는 AGPL-3.0이다. | 7일 +15,764 / 총 62,383 |
| 3 | [wrong-nebula/sculta](https://github.com/wrong-nebula/sculta) | AI 에이전트가 CLI·MCP로 사용할 수 있는 Rust 기반 헤드리스 3D 모델링 엔진 | 코드 생성을 넘어 CAD·3D 같은 전문 작업을 에이전트 도구로 연결하려는 시도다. 2026-12-02 생성된 신생 프로젝트라 성능 주장은 독립 검증이 필요하고, 라이선스는 GPL-3.0이다. | 7일 +13,407 / 총 31,715 |
| 4 | [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | HTML·CSS·애니메이션을 MP4 영상으로 렌더링하는 오픈소스 프레임워크 | 코딩 에이전트로 영상 제작 파이프라인을 만드는 흐름을 보여준다. HeyGen의 기업 저장소이지만 프레임워크는 Apache-2.0이며, 유료 Studio 서비스와는 구분해야 한다. | 7일 +11,123 / 총 109,811 |
| 5 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 침투 테스트 워크플로를 실행하는 자율 레드팀 에이전트 | 보안 점검에도 에이전트 자동화가 빠르게 들어오고 있다. Apache-2.0이지만, 본인 소유이거나 서면 허가를 받은 시스템에서만 사용해야 한다. | 7일 +8,565 / 총 19,530 |
| 6 | [pingdotgg/t3code](https://github.com/pingdotgg/t3code) | Claude Code·Codex 등 코딩 에이전트를 컴퓨터와 휴대전화에서 관리하는 오픈소스 제어 화면 | Orca와 함께 "여러 에이전트를 어떻게 감독할 것인가"가 이번 주 핵심 주제임을 보여준다. 소스 코드는 MIT 라이선스다. | 7일 +7,477 / 총 104,306 |
| 7 | [mattpocock/skills](https://github.com/mattpocock/skills) | 실제 소프트웨어 개발 워크플로에 쓰는 작은 에이전트 스킬 모음 | 프롬프트 한 줄보다 재사용 가능한 작업 절차인 스킬이 중요해지는 흐름을 보여준다. 개인이 공개한 MIT 라이선스 모음이며 공식 표준은 아니다. | 7일 +6,353 / 총 351,311 |
| 8 | [mksglu/context-mode](https://github.com/mksglu/context-mode) | 긴 도구 출력을 로컬 샌드박스와 SQLite 색인에 보관해 코딩 에이전트의 컨텍스트 부담을 줄이는 플러그인 | 바이브코딩의 실제 병목인 컨텍스트 관리 문제를 직접 다룬다. 다만 Elastic License 2.0의 소스 공개형 라이선스라 MIT 같은 오픈소스 라이선스와는 다르며, 별도 유료 호스팅 상품이 있다. | 7일 +5,812 / 총 42,289 |
| 9 | [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | 모델을 GPU·RAM·SSD에 나눠 올려 일반 Mac과 PC에서 실행하는 추론 엔진 | 큰 모델을 로컬에서 돌리려는 수요가 계속 강하다. Apache-2.0이지만, SSD 오프로딩은 속도가 느려질 수 있어 실제 하드웨어에서 측정해야 한다. | 7일 +4,545 / 총 21,961 |
| 10 | [hindsightai/hindsight](https://github.com/hindsightai/hindsight) | 에이전트가 세션을 넘어 경험을 저장하고 활용하도록 돕는 메모리 시스템 | 에이전트 경쟁이 모델 자체에서 메모리·컨텍스트·감독 도구로 넓어지고 있음을 보여준다. MIT 라이선스이며, 사용자 데이터를 저장하는 구조인 만큼 보관·삭제 정책을 먼저 정해야 한다. | 7일 +3,965 / 총 74,657 |

## 이번 주 흐름

1. **에이전트 감독 도구**: Orca와 t3code처럼 여러 코딩 에이전트를 병렬로 돌리고 감독하는 도구가 상위권이다.
2. **컨텍스트·메모리**: context-mode와 hindsight처럼 긴 작업의 병목을 줄이는 도구가 주목받았다.
3. **전문 작업 연결**: 3D 모델링(sculta), 영상 렌더링(hyperframes), 보안 점검(Decepticon)까지 에이전트 적용 범위가 넓어지고 있다.

## 조사 한계

- 증가량과 총 스타 수는 MeetNewAI의 2026-12-11~18일 스냅샷 기준이다. 12월 19일 현재 총 스타 수는 이미 달라졌을 수 있다.
- GitHub 트렌딩의 "이번 주 스타" 표시와 스냅샷 순증 수치는 집계 기간과 방식이 달라 서로 다를 수 있다.
- 증가량이 더 컸던 BaaRai/ARTEX(+7,676), morluto/rea(+6,812), DietrichGebert/ponytail(+6,503)은 범주가 선정작과 겹쳐 제외했다.
- 도입 전에는 라이선스, 최근 릴리스, 이슈 대응, 권한 범위와 데이터 전송 방식을 저장소 원본에서 확인해야 한다.

## 출처

- GitHub 주간 트렌딩: https://github.com/trending?since=weekly
- MeetNewAI AI 저장소 주간 순위: https://meetnewai.com/github-ai

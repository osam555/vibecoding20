---
title: GitHub Top 100 (2) 컨텍스트·브라우저·MCP
summary: 컨텍스트·메모리·RAG 8개, 브라우저·컴퓨터 사용·웹 자동화 9개, MCP·도구 연결 8개. 한 줄 설명과 사용법, 스타 수를 정리했다.
category: GitHub Top 100
order: 22
date: "2026-12-19"
tags: ["GitHub Top 100","메모리","RAG","브라우저 자동화","MCP"]
minutes: 10
---

[Top 100 전체 보기](/repos/github-top100) · 확인일 2026-12-19 (KST), 스타 수는 조회값이다.

## 컨텍스트·메모리·RAG

| 저장소 | 한 줄 설명 | 사용법 요약 | 스타 |
|---|---|---|---:|
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | 세션 활동을 압축해 다음 세션에 관련 컨텍스트를 주입하는 지속 메모리 도구 | README의 플러그인 설치 안내를 따라 에이전트에 등록 | 123,351 |
| [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | RAG 엔진에서 확장된 에이전트용 컨텍스트 인프라 | README의 Docker 실행 안내를 따라 셀프호스팅 | 95,677 |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | AI 에이전트와 앱에 지속 메모리를 붙이는 메모리 계층 | `pip install mem0ai` 후 코드에서 메모리 클라이언트 연결 | 70,690 |
| [run-llama/llama_index](https://github.com/run-llama/llama_index) | AI용 문서 처리·인덱싱 플랫폼 | `pip install llama-index` 후 문서 인덱스 생성 | 53,294 |
| [volcengine/OpenViking](https://github.com/volcengine/OpenViking) | 에이전트 메모리·지식 RAG·스킬을 통합한 컨텍스트 데이터베이스 | README의 설치·실행 안내 참고 | 43,845 |
| [qdrant/qdrant](https://github.com/qdrant/qdrant) | 벡터 데이터베이스 및 벡터 검색 엔진 | `docker run -p 6333:6333 qdrant/qdrant`로 실행 | 36,087 |
| [topoteretes/cognee](https://github.com/topoteretes/cognee) | 에이전트에 장기 메모리를 제공하는 오픈소스 SDK | `pip install cognee` 후 데이터 적재·검색 API 사용 | 34,075 |
| [supermemoryai/supermemory](https://github.com/supermemoryai/supermemory) | 로컬 실행도 가능한 메모리·컨텍스트 엔진과 앱 | README의 셀프호스팅 안내를 따라 실행 | 32,238 |

## 브라우저·컴퓨터 사용·웹 자동화

| 저장소 | 한 줄 설명 | 사용법 요약 | 스타 |
|---|---|---|---:|
| [browser-use/browser-use](https://github.com/browser-use/browser-use) | AI 에이전트용 브라우저 인프라 | `pip install browser-use` 후 에이전트에 브라우저 작업 지시 | 123,853 |
| [microsoft/playwright](https://github.com/microsoft/playwright) | Chromium·Firefox·WebKit을 단일 API로 다루는 웹 테스트·자동화 프레임워크 | `npm init playwright@latest`로 프로젝트 생성 | 102,851 |
| [puppeteer/puppeteer](https://github.com/puppeteer/puppeteer) | Chrome·Firefox 제어용 JavaScript API | `npm install puppeteer` 후 스크립트에서 브라우저 실행 | 95,966 |
| [unclecode/crawl4ai](https://github.com/unclecode/crawl4ai) | AI 에이전트용 웹 스크래핑·추출·검색 도구 | `pip install crawl4ai` 후 크롤러 실행 | 89,158 |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Playwright 기반 브라우저 자동화를 제공하는 MCP 서버 | MCP 설정에 `npx @playwright/mcp@latest` 서버 추가 | 41,220 |
| [SeleniumHQ/selenium](https://github.com/SeleniumHQ/selenium) | 브라우저 자동화 프레임워크와 생태계 | 언어별 패키지 설치(예: `pip install selenium`) 후 드라이버 연결 | 34,662 |
| [browserbase/stagehand](https://github.com/browserbase/stagehand) | 웹사이트 데이터 추출과 상호작용을 위한 SDK | `npm install @browserbasehq/stagehand` 후 코드에서 사용 | 26,368 |
| [Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern) | AI로 브라우저 기반 워크플로를 자동화하는 도구 | README의 Docker 실행 안내를 따라 셀프호스팅 | 23,715 |
| [steel-dev/steel-browser](https://github.com/steel-dev/steel-browser) | AI 에이전트·앱용 오픈소스 브라우저 API와 샌드박스 | README의 Docker 실행 안내를 따라 셀프호스팅 | 8,123 |

## MCP·도구 연결

| 저장소 | 한 줄 설명 | 사용법 요약 | 스타 |
|---|---|---|---:|
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | Model Context Protocol 레퍼런스 서버 모음 | 필요한 서버를 골라 MCP 설정에 실행 명령 추가(예: `npx -y @modelcontextprotocol/server-filesystem`) | 92,999 |
| [headroomlabs-ai/headroom](https://github.com/headroomlabs-ai/headroom) | 도구 출력·로그·파일·RAG 청크를 LLM 전달 전에 압축하는 라이브러리·프록시·MCP 서버 | README의 설치 안내를 따라 라이브러리 또는 MCP 서버로 연결 | 82,284 |
| [upstash/context7](https://github.com/upstash/context7) | AI 에이전트에 최신 문서를 제공하는 플랫폼 | MCP 설정에 Context7 서버를 추가해 문서 조회 연결 | 66,629 |
| [github/github-mcp-server](https://github.com/github/github-mcp-server) | GitHub 공식 MCP 서버 | Docker 이미지 또는 바이너리로 실행하고 GitHub 토큰 설정 | 35,373 |
| [xerj-org/xerj](https://github.com/xerj-org/xerj) | 코드·문서 등을 인덱싱하는 AI 검색 엔진이자 MCP 서버 | README의 설치 안내를 따라 실행 후 MCP로 연결 | 27,778 |
| [modelcontextprotocol/python-sdk](https://github.com/modelcontextprotocol/python-sdk) | MCP 서버·클라이언트용 공식 Python SDK | `pip install mcp` 후 서버 코드 작성 | 25,198 |
| [modelcontextprotocol/typescript-sdk](https://github.com/modelcontextprotocol/typescript-sdk) | MCP 서버·클라이언트용 공식 TypeScript SDK | `npm install @modelcontextprotocol/sdk` 후 서버 코드 작성 | 13,941 |
| [exa-labs/exa-mcp-server](https://github.com/exa-labs/exa-mcp-server) | 웹 검색·크롤링을 제공하는 Exa MCP 서버 | MCP 설정에 `npx -y exa-mcp-server` 추가하고 API 키 설정 | 5,349 |

주의: 메모리·브라우저 도구는 사용자 데이터와 로그인 세션을 다룬다. 보관·삭제 정책과 데이터 전송 범위를 먼저 정한다.

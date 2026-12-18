---
title: GitHub Top 100 (3) 로컬 LLM·미디어·자동화
summary: 로컬 LLM·추론 8개, 영상·음성·이미지 생성 9개, 데이터·자동화·워크플로 8개. 한 줄 설명과 사용법, 스타 수를 정리했다.
category: GitHub Top 100
order: 23
date: "2026-12-19"
tags: ["GitHub Top 100","로컬 LLM","미디어 생성","자동화"]
minutes: 10
---

[Top 100 전체 보기](/repos/github-top100) · 확인일 2026-12-19 (KST), 스타 수는 조회값이다.

## 로컬 LLM·추론·모델 실행

| 저장소 | 한 줄 설명 | 사용법 요약 | 스타 |
|---|---|---|---:|
| `ollama/ollama` | 오픈 모델을 로컬 또는 클라우드에서 실행하는 도구 | 공식 설치 스크립트 실행 후 `ollama run`으로 모델 실행 | 190,653 |
| [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) | C/C++로 구현한 LLM 추론 엔진 | 공식 설치 스크립트 또는 릴리스 바이너리 다운로드 | 139,759 |
| [vllm-project/vllm](https://github.com/vllm-project/vllm) | LLM 추론·서빙 엔진 | `uv pip install vllm` | 99,117 |
| [nomic-ai/gpt4all](https://github.com/nomic-ai/gpt4all) | 개인 기기에서 로컬 LLM을 실행하는 데스크톱 앱·Python 패키지 | 데스크톱 설치 파일 다운로드 또는 `pip install gpt4all` | 77,330 |
| [mudler/LocalAI](https://github.com/mudler/LocalAI) | LLM·비전·음성·이미지·비디오 모델을 실행하는 오픈소스 AI 엔진 | 공식 설치 스크립트 또는 Docker Compose 실행 | 50,954 |
| [oobabooga/textgen](https://github.com/oobabooga/textgen) | 텍스트·비전·도구 호출과 호환 API를 제공하는 로컬 LLM 데스크톱 앱 | 저장소 클론 후 README의 시작 스크립트 실행 | 47,771 |
| [mozilla-ai/llamafile](https://github.com/mozilla-ai/llamafile) | LLM을 단일 실행 파일로 배포·실행하는 도구 | `.llamafile` 다운로드 후 실행 파일로 바로 실행 | 26,933 |
| [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude) | 모델을 GPU·RAM·SSD에 나눠 올려 일반 Mac·PC에서 실행하는 추론 엔진 | OS별 설치 파일 다운로드 또는 공식 설치 스크립트 실행 | 22,325 |

## 영상·음성·이미지 미디어 생성

| 저장소 | 한 줄 설명 | 사용법 요약 | 스타 |
|---|---|---|---:|
| [AUTOMATIC1111/stable-diffusion-webui](https://github.com/AUTOMATIC1111/stable-diffusion-webui) | Stable Diffusion 이미지 생성 웹 UI | 저장소 클론 후 README의 GPU별 설치 안내 따름 | 165,429 |
| [Comfy-Org/ComfyUI](https://github.com/Comfy-Org/ComfyUI) | 노드 그래프 인터페이스의 모듈형 디퓨전 모델 GUI·API·백엔드 | 저장소 클론, `pip install -r requirements.txt`, `python main.py` | 151,935 |
| [openai/whisper](https://github.com/openai/whisper) | 음성을 텍스트로 변환하는 음성 인식 모델·도구 | `pip install -U openai-whisper` 후 `whisper 파일명` 실행 | 115,083 |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | HTML로 영상을 만들고 MP4로 렌더링하는 오픈소스 AI 비디오 에디터 | `npx hyperframes init my-video`, `npx hyperframes preview`, `npx hyperframes render` | 110,137 |
| [lllyasviel/Fooocus](https://github.com/lllyasviel/Fooocus) | 프롬프트 입력에 집중한 이미지 생성 도구 | README에서 패키지 다운로드·압축 해제 후 `run.bat` 실행 | 54,123 |
| [coqui-ai/TTS](https://github.com/coqui-ai/TTS) | 딥러닝 기반 텍스트 음성 변환(TTS) 툴킷 | `pip install TTS` | 46,346 |
| [suno-ai/bark](https://github.com/suno-ai/bark) | 텍스트 프롬프트로 오디오를 생성하는 모델 | 저장소에서 pip로 설치(README 명령 참고) | 39,414 |
| [SYSTRAN/faster-whisper](https://github.com/SYSTRAN/faster-whisper) | CTranslate2 기반 Whisper 음성 전사 구현 | `pip install faster-whisper` 후 `WhisperModel` 사용 | 27,607 |
| [Wan-Video/Wan2.2](https://github.com/Wan-Video/Wan2.2) | 대규모 비디오 생성 모델 | 저장소 클론, `pip install -r requirements.txt` 후 모델 다운로드 | 20,245 |

## 데이터·자동화·워크플로

| 저장소 | 한 줄 설명 | 사용법 요약 | 스타 |
|---|---|---|---:|
| [n8n-io/n8n](https://github.com/n8n-io/n8n) | 시각적 빌딩과 코드 작성을 결합한 워크플로 자동화 플랫폼 | 공식 설치 스크립트 또는 Docker로 5678 포트 실행 | 214,603 |
| [FlowiseAI/Flowise](https://github.com/FlowiseAI/Flowise) | AI 에이전트를 시각적으로 구축하는 도구 | `npm install -g flowise` 후 `npx flowise start` | 55,622 |
| [apache/airflow](https://github.com/apache/airflow) | 워크플로를 코드로 작성·예약·모니터링하는 플랫폼 | `pip install apache-airflow`(README의 constraints 안내 확인) | 47,984 |
| [activepieces/activepieces](https://github.com/activepieces/activepieces) | AI 에이전트·MCP·워크플로 자동화 플랫폼 | README의 설치 문서 링크를 따라 셀프호스팅 | 26,180 |
| [PrefectHQ/prefect](https://github.com/PrefectHQ/prefect) | Python 데이터 파이프라인용 워크플로 오케스트레이션 프레임워크 | `pip install -U prefect`, 서버는 `prefect server start` | 24,351 |
| [node-red/node-red](https://github.com/node-red/node-red) | 이벤트 기반 애플리케이션용 로우코드 프로그래밍 도구 | `sudo npm install -g node-red` 후 `node-red` | 23,986 |
| [windmill-labs/windmill](https://github.com/windmill-labs/windmill) | 워크플로·앱·AI 에이전트용 코드 중심 셀프호스팅 플랫폼 | README의 `docker-compose.yml` 다운로드 후 `docker compose up -d` | 19,154 |
| [dagster-io/dagster](https://github.com/dagster-io/dagster) | 데이터 자산 개발·운영·관찰을 위한 오케스트레이션 플랫폼 | `uv add dagster dagster-webserver dagster-dg-cli` | 16,562 |

주의: 설치 스크립트는 실행 전에 내용을 확인하는 편이 안전하다. 미디어 모델은 라이선스와 상업 사용 조건이 모델마다 다르다.

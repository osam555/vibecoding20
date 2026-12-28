---
title: ChatGPT로 카톡 화면 조작하기 — Joyride 과정 요약
updated: '2026-12-20'
---

## 영상 2개 — 모바일용 · PC용

### 📱 모바일용 — Joyride (안드로이드)

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px">
<iframe src="https://www.youtube-nocookie.com/embed/ucrqeu9T0aI" title="모바일용 — ChatGPT로 카톡 화면 조작하기 — Joyride" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>
</div>

출처: 모바일용 원본 영상 · [유튜브에서 보기](https://youtu.be/ucrqeu9T0aI)

### 💻 PC용 — ChatGPT 스카이다이브 무료로 쓰는 방법 (Windows·Mac)

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px">
<iframe src="https://www.youtube-nocookie.com/embed/QtCtnls3JHw" title="PC용 — 미국에서 난리 난 챗GPT 스카이다이브 무료로 쓰는 방법" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>
</div>

출처: PC용 영상 「미국에서 난리 난 챗GPT 스카이다이브 무료로 쓰는 방법 ㄷㄷ」 · [유튜브에서 보기](https://youtu.be/QtCtnls3JHw)

PC용 영상은 ChatGPT Pro 없이 스카이다이브를 흉내 낸 무료 앱(Windows용 OpenSky, Mac용 Freefall)을 설치하고 Ollama·Gemini·ChatGPT와 연결해 음성으로 명령하는 과정을 다룹니다. 아래 강좌 본문은 모바일용 Joyride 기준입니다.

출처: [GitHub fundotinc/joyride](https://github.com/fundotinc/joyride)

이 강좌는 모바일용 유튜브 영상과 2026-12-20 GitHub README를 기준으로 정리했습니다. 실제 기기에 설치해 시험한 것은 아닙니다.

## Joyride가 하는 일

Joyride는 OpenAI의 Skydive를 안드로이드로 옮긴 **실험적 오픈소스 프로젝트**입니다. OpenAI 공식 앱이 아니며, OpenAI와 제휴한 제품도 아닙니다.

폰에서 세션을 시작하면 **화면과 마이크 오디오가 OpenAI와 공유**되고, ChatGPT가 화면을 보며 앱 조작을 돕습니다. 카카오톡에 적용하면 대화 화면을 읽고, 내용을 요약하고, 답장 초안을 만드는 식으로 쓸 수 있습니다. 다만 카카오 공식 연동이 아니므로, 전송 같은 바깥 쓰기는 사람이 확인한 뒤에만 합니다.

> **주의** — **카카오가 공식으로 제공하는 방식이 아닙니다.** 자동 조작은 카카오 약관·운영정책에 어긋날 수 있고, **계정 이용이 제한될 수 있습니다.** 제재 기준이 공개돼 있지 않아 "안전하다"고 말할 근거는 없습니다. 읽기와 초안까지만 쓰고, 전송은 직접 하고, 여러 방에 반복해서 보내지 마세요. 위험은 내가 판단해서 감수합니다.

## 먼저 확인할 자격 조건

- OpenAI Skydive 접근 권한이 필요합니다. README 기준 현재 **ChatGPT Pro** 사용자와 **지원 지역** 조건이 있으며, EU·스위스·영국은 제외됩니다.
- 한국 계정·지역에서 되는지 설치 전에 먼저 확인하세요. 이 강좌는 한국에서 된다고 보장하지 않습니다.
- **ARM64** 폰, **Android 13 이상**이 필요합니다.

## 전체 흐름

**1부 · 자격과 준비**
1. **1강 자격과 기기 확인**: Skydive 접근, ChatGPT Pro, 지역, ARM64·Android 13 확인과 개인정보 범위 정하기. (10분)

**2부 · 설치와 세션**
2. **2강 설치와 접근성 허용**: 패키지 풀기, ChatGPT 로그인, Enable app access, Joyride Controls 켜기. (15분)
3. **3강 세션 시작·중지와 빠른 실행**: Start·Stop, 10분 자동 종료, 빠른 설정 타일, 홈 위젯. (10분)

**3부 · 카톡 활용과 안전**
4. **4강 카톡 읽기·초안과 운영 규칙**: 읽기부터 시험하기, 답장 초안, 전송 승인, 민감 화면 피하기, 드로이드팟과 차이. (15분)

## 끝나면 할 수 있는 것

- 내 계정과 폰이 Joyride 조건에 맞는지 판단합니다.
- 설치와 접근성 허용 순서를 설명하고, 세션을 시작·중지합니다.
- 카톡에서는 읽기·요약·초안까지만 맡기고, 전송은 사람이 확인하는 규칙을 세웁니다.

::: practice
- [ ] ChatGPT Pro와 Skydive 지원 지역 조건을 확인했다
- [ ] 폰이 ARM64이고 Android 13 이상인지 확인했다
- [ ] 세션에 띄우지 않을 민감한 앱·대화를 적었다
:::

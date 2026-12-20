---
title: 피클로 카톡 발송 자동화 과정 요약
updated: '2026-12-20'
---

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px">
<iframe src="https://www.youtube-nocookie.com/embed/57wGPSrlNj0" title="피클로 카톡 발송 자동화 — 드로이드팟" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>
</div>

출처: 원본 영상 · [유튜브에서 보기](https://youtu.be/57wGPSrlNj0)

이 강좌는 위 유튜브 영상을 보고 만든 정리입니다. 내용은 2026-12-20 드로이드팟(DroidPod) 공식 소개 페이지를 기준으로 했고, 실제 기기에 설치해 시험한 것은 아닙니다.

## 이 과정에서 다루는 것

남는 안드로이드 폰에 APK 하나를 설치해, 피클 같은 AI 에이전트가 **실제 앱을 열고, 화면을 읽고, 알림을 확인하고, 카카오톡 메시지에 답하게** 만드는 사용법을 순서대로 정리합니다. PC, 별도 서버, 루팅은 필요 없다고 소개합니다.

핵심은 에이전트에게 **내 메인 폰이 아니라, 따로 비워 둔 폰 하나를 맡긴다**는 점입니다.

- 무료·오픈소스(MIT), Android 9 이상 ARM 폰 지원
- 화면·입력·앱·알림을 다루는 MCP 도구 17개 제공
- Muse, Dots, Grok Bot, Claude, ChatGPT 등과 연결 가능

## 전체 흐름

**1부 · 준비와 설치**
1. **1강 준비물과 전용 폰 세팅**: 남는 폰, Tailscale, 에이전트 계정, 넣을 앱·계정 범위 정하기. (15분)
2. **2강 설치와 연결**: APK 설치, 제한된 설정 허용, 점검 5단계, URL 등록과 6자리 코드. (20분)

**2부 · 연결과 보안**
3. **3강 연결 방식과 보안 설정**: Public Funnel vs Tailnet Only, 민감 앱 보호, 일시정지, 전부 해제. (20분)

**3부 · 카톡 발송 실습과 운영**
4. **4강 읽기부터 발송까지**: 폰 상태·알림 읽기 시험, 답장 초안, 사람 승인 뒤 발송, 결과 확인과 운영 규칙. (25분)

## 끝나면 할 수 있는 것

- 전용 폰에 드로이드팟을 설치하고 에이전트와 연결하는 순서를 설명합니다.
- 내 에이전트에 맞는 연결 방식을 고르고, 보안 설정을 먼저 겁니다.
- 읽기 시험을 통과한 뒤에만 카톡 발송을 시험하고, 결과를 확인합니다.

::: practice
- [ ] 원본 영상을 보고, 전용 폰으로 쓸 남는 안드로이드 폰이 있는지 확인했다
- [ ] 전용 폰에 넣을 앱·계정과 넣지 않을 앱(은행·결제·인증)을 적었다
- [ ] 발송은 사람 승인 뒤에만 한다는 규칙을 메모했다
:::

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

## 사례 보기 — 공식 데모 3가지

공식 GitHub에 올라온 사례 GIF를 그대로 가져왔습니다. 폰 화면이 실제로 움직이는 모습을 보면서 **무엇을 시킬 수 있는지** 감을 잡으세요. 실제 기기 시험 결과가 아니라 공식 데모 예시입니다.

### 1. 알림을 보고 답장하기

가족이 저녁 시간을 묻고, 배달 알림까지 함께 확인한 뒤 19시를 제안합니다. 사용자가 승인하면 잠긴 폰에서 가족방에 답장이 전송됩니다.

<img src="/lectures/kakao-droidpod/case-1-alert-reply.svg" alt="사례 1 알림을 보고 답장하기" style="width:100%;height:auto;border-radius:12px" loading="lazy" />

### 2. 예약을 찾아 공유하기

어제 한 예약을 찾아 오늘 19:00, 4명, 주소와 지도를 가족방에 보냅니다. 아래가 공식 GitHub 사례 GIF입니다. 에이전트가 예약 앱을 열고, 정보를 찾고, 채팅방에 공유하는 흐름이 폰 화면으로 그대로 움직입니다.

<img src="https://hyunseob.github.io/droidpod/assets/booking-demo.gif" alt="드로이드팟 공식 사례 GIF — 예약을 찾아 가족방에 공유하기" style="width:100%;max-width:640px;height:auto;display:block;margin:0 auto;border-radius:12px" loading="lazy" />

*공식 사례 GIF 출처: [HyunSeob/droidpod](https://github.com/HyunSeob/droidpod) (MIT)*

### 3. 쿠폰을 비교해 주문 준비하기

평소 피자를 다시 주문하되 쿠폰을 비교해 예산 안에 맞추고, 결제 전에는 반드시 승인을 기다립니다. 돈이 나가는 일은 자동 실행하지 않는 것이 이 강좌의 규칙입니다.

<img src="/lectures/kakao-droidpod/case-3-coupon-order.svg" alt="사례 3 쿠폰을 비교해 주문 준비하기" style="width:100%;height:auto;border-radius:12px" loading="lazy" />

원본 데모: [드로이드팟 공식 소개 페이지에서 사례 보기](https://hyunseob.github.io/droidpod/)

## 드로이드팟과 테일스케일, 역할이 다릅니다

한 줄로 말하면 **드로이드팟은 폰을 실제로 만지는 눈과 손**이고, **테일스케일(Tailscale)은 피클이 그 폰까지 찾아오는 길**입니다. 둘 중 하나만으로는 안 됩니다.

| 구분 | 드로이드팟(DroidPod) | 테일스케일(Tailscale) |
|---|---|---|
| 비유 | 폰 안에 있는 눈과 손 | 폰까지 이어지는 전용 도로 |
| 하는 일 | 화면 읽기, 알림 확인, 앱 열기, 글자 입력, 카톡 답장 보내기 | 피클과 폰을 안전하게 연결하고, 폰이 어디 있는지 찾을 수 있는 주소 만들기 |
| 없으면 | 길은 있어도 폰을 조작할 수 없음 | 조작할 앱은 있어도 피클이 폰에 닿을 수 없음 |
| 설치 위치 | 폰에 APK 하나로 설치 | 드로이드팟 안에서 로그인해 사용 |

흐름은 이렇습니다.

**피클(판단) → 테일스케일(길) → 드로이드팟(눈과 손) → 카카오톡 앱**

피클이 「이 채팅방에 답장해」라고 정하면, 그 지시가 테일스케일 길을 타고 폰에 닿고, 드로이드팟이 실제 카카오톡을 열어 읽고 입력합니다. 결과도 같은 길로 피클에게 돌아옵니다.

듀얼넘버로 한 개 폰으로 해도 테일스케일은 필요합니다. 듀얼넘버는 **카카오톡 계정을 개인 계정과 나누는 일**이고, 테일스케일은 **피클과 폰을 잇는 일**이라 서로 다른 역할입니다.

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

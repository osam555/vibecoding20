---
number: 1
title: 다섯 갈래 한눈에 보기
subtitle: 비교표 하나와 공통 원칙 세 가지
goal: 개인 계정 카톡 자동화 다섯 방식을 같은 틀로 비교하고, 어느 방식에도 적용되는 공통 원칙을 정합니다.
minutes: 25
part: 1부 · 큰 그림
---

## 왜 "개인 계정" 자동화인가

카카오톡의 공식 자동화 경로는 비즈니스 채널(카카오톡 채널)과 그 API예요. 하지만 실제 업무 대화는 대부분 **개인 계정**의 1:1 방·단톡방에서 일어나요. 그래서 개인 계정으로 할 수 있는 방식을 찾게 되는데, 방식마다 공식 지원 여부와 위험이 크게 달라요.

## 비교표

| 방식 | 대상 | PC 켜 둬야 하나 | 공식 지원 | 위험 | 주로 쓰는 곳 |
|---|---|---|---|---|---|
| 1. Claude + PlayMCP | 나와의 채팅방(나에게 보내기) | 실행 위치에 따라 다름 (확인 필요) | 카카오가 PlayMCP 에 공개한 도구 | 상대적으로 낮음 | 아침 브리핑, 일정 알림을 나에게 |
| 2. OS 접근성 API + AI | PC 카톡의 1:1·단톡 화면 | 필요 | 아님 | 있음 — 화면 조작도 자동화, 읽음 처리 | 업무 대화 정리, 일정·할 일 추출 |
| 3. Computer Use · 매크로 | PC 카톡 친구·방 | 필요 | 아님 | 있음 — 대량·고속 발송 시 차단 가능 | 소량 안내 발송 보조 |
| 4. 안드로이드 알림 봇 | 폰 카톡 알림이 오는 방 | 폰(공기계) 필요 | 아님 | 있음 — 부계정·공기계 권장 | 내가 운영하는 방의 봇 |
| 5. 로컬 DB · LOCO | 전체 대화 | 경우에 따라 | 아님 | 큼 — 약관 위반·보안 위험 | 권하지 않음 |

표의 "위험" 칸은 **근거로 확인된 등급이 아니라 상대 비교**예요. 카카오가 각 방식의 제재 기준을 공개하지 않았으니, "위험 없음"이나 "반드시 영구 정지"처럼 단정하지 않아요.

## 다섯 방식을 보는 같은 틀

2강부터 6강까지 모든 방식을 아래 다섯 질문으로 봐요.

1. **대상**: 무엇을 읽거나 보낼 수 있나?
2. **원리**: 어떤 통로로 카톡에 닿나?
3. **할 수 있는 것**: 실제로 맡길 만한 일은?
4. **위험**: 계정·약관·개인정보·오작동 위험은?
5. **언제 쓰나**: 어떤 상황에 맞고, 어떤 상황에 안 맞나?

## 공통 원칙 세 가지

1. **공식이 아니면 위험이 있다고 본다.** 공식 기능이 아닌 방식은 안전을 장담할 수 없어요. 빈도를 낮게, 범위를 좁게 시작해요.
2. **바깥으로 나가는 일은 사람이 승인한 뒤에.** 자동 답장, 세금계산서 발행, ERP 입력, 코드 수정 반영처럼 되돌리기 어렵거나 상대에게 닿는 일은 AI 가 **초안까지만** 만들고, 사람이 보고 누른 뒤 실행해요.
3. **대화 원문은 남기지 않는다.** 로그·보고·강의 자료에는 건수·시각만 남기고, 방 이름과 대화 내용은 빼요. 외부 AI 로 보내는 범위도 미리 정해요.

::: practice
- [ ] 비교표에서 내 목적에 가까운 방식 두 개에 표시했다
- [ ] 공통 원칙 세 가지를 내 메모에 옮겨 적었다
- [ ] 자동화하고 싶은 일 중 "바깥으로 나가는 일"이 있는지 구분했다
:::

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

초보자는 아래 순서대로 하나씩 쓰면 됩니다. 파란 상자의 **📋 복사 버튼**을 누르고 `[대괄호]` 부분만 내 내용으로 바꿔 보내세요. 한 단계가 끝나면 결과를 확인하고 다음으로 넘어가세요.

### STEP 1. 자동화할 일 정하기

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 자동화할 일 정하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 이 강좌 실습을 돕는 도우미야.
[입력] 아래 지시에 필요한 내 자료: [자료 붙여넣기, 없으면 비워 둬]
[단계] 1) 카톡에서 자동화하고 싶은 일은 [한 가지]야. 다섯 가지 방식 중 내 상황에 맞는 것을 골라 이유와 위험을 알려줘. 2) 단계마다 결과를 먼저 보여줘.
[출력] 표나 목록으로 보여줘. 칸 이름은 항목, 내용, 확인할 것으로 해줘.
[검수] 끝나면 틀린 곳과 확인 못 한 곳을 따로 적어줘. 바깥으로 나가는 일은 내 승인 뒤에만 해줘.

</div>
</div>

### STEP 2. 안전 규칙 정하기

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 안전 규칙 정하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 이 강좌 실습을 돕는 도우미야.
[입력] 아래 지시에 필요한 내 자료: [자료 붙여넣기, 없으면 비워 둬]
[단계] 1) 자동 답장처럼 바깥으로 나가는 일은 내 승인 뒤에만 하게 규칙표를 만들어줘. 계정 제한 위험도 적어줘. 2) 단계마다 결과를 먼저 보여줘.
[출력] 표나 목록으로 보여줘. 칸 이름은 항목, 내용, 확인할 것으로 해줘.
[검수] 끝나면 틀린 곳과 확인 못 한 곳을 따로 적어줘. 바깥으로 나가는 일은 내 승인 뒤에만 해줘.

</div>
</div>

### STEP 3. 나에게만 보내기 시험

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 나에게만 보내기 시험</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 이 강좌 실습을 돕는 도우미야.
[입력] 아래 지시에 필요한 내 자료: [자료 붙여넣기, 없으면 비워 둬]
[단계] 1) 공식 기능으로 나와의 채팅방에 오늘 할 일을 보내는 시험을 해줘. 다른 사람에게는 보내지 마. 2) 단계마다 결과를 먼저 보여줘.
[출력] 표나 목록으로 보여줘. 칸 이름은 항목, 내용, 확인할 것으로 해줘.
[검수] 끝나면 틀린 곳과 확인 못 한 곳을 따로 적어줘. 바깥으로 나가는 일은 내 승인 뒤에만 해줘.

</div>
</div>

### STEP 4. 실습 과정 고르기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 실습 과정 고르기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 이 강좌 실습을 돕는 도우미야.
[입력] 아래 지시에 필요한 내 자료: [자료 붙여넣기, 없으면 비워 둬]
[단계] 1) 내 목적에 맞는 실습 과정을 골라줘. 통합 비서 과정과 오픈채팅 챗봇 과정 중 어느 쪽인지 이유를 알려줘. 2) 단계마다 결과를 먼저 보여줘.
[출력] 표나 목록으로 보여줘. 칸 이름은 항목, 내용, 확인할 것으로 해줘.
[검수] 끝나면 틀린 곳과 확인 못 한 곳을 따로 적어줘. 바깥으로 나가는 일은 내 승인 뒤에만 해줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

## 복사 프롬프트 — 다섯 방식 비교표 만들기

아래 프롬프트를 복사해 AI에게 보내세요. 대괄호 안만 내 내용으로 바꾸세요.

```text
[역할] 너는 자동화 비교 도우미야.
[입력] 자동화하고 싶은 일 한 가지 [예: 나에게 할 일 보내기]
[단계] 1) 다섯 방식을 같은 틀로 비교해줘. 2) 내 상황에 맞는 것을 골라줘. 3) 공통 원칙을 적어줘.
[출력] 비교표: 방식, 되는 일, 위험, 추천 여부
[검수] 계정 제한 위험이 방식마다 적혔는지 확인해줘.
```

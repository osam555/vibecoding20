---
number: 1
title: 자격과 기기 확인
subtitle: 설치 전에 ChatGPT Pro·지원 지역·폰 조건부터 가리기
goal: Joyride를 쓸 수 있는 계정과 폰인지 확인하고, 공유할 화면 범위를 정합니다.
minutes: 10
part: 1부 · 자격과 준비
---

## Joyride는 무엇인가

Joyride는 OpenAI Skydive를 안드로이드로 옮긴 실험적 포트입니다. 세션을 시작하면 폰 화면과 마이크 오디오가 OpenAI와 공유되고, ChatGPT가 화면을 보며 앱을 조작합니다.

카카오톡 공식 API나 카카오 제휴 기능이 아닙니다. 카톡 화면을 사람이 보여 주는 방식으로 읽고 조작하는 도구로 이해하세요.

> **주의** — **카카오가 공식으로 제공하는 방식이 아닙니다.** 자동 조작은 카카오 약관·운영정책에 어긋날 수 있고, **계정 이용이 제한될 수 있습니다.** 제재 기준이 공개돼 있지 않아 "안전하다"고 말할 근거는 없습니다. 읽기와 초안까지만 쓰고, 전송은 직접 하고, 여러 방에 반복해서 보내지 마세요. 위험은 내가 판단해서 감수합니다.

## 자격 체크리스트

- [ ] OpenAI Skydive 접근 권한이 있다
- [ ] ChatGPT Pro 계정이다
- [ ] 지원 지역에 해당한다 (README 기준 EU·스위스·영국 제외)
- [ ] ARM64 폰이다
- [ ] Android 13 이상이다

한국 계정에서 Skydive가 열리는지는 이 강좌에서 확인하지 않았습니다. 설치부터 하지 말고, 계정에서 접근이 되는지 먼저 보세요. 자격이 안 되면 이 강좌의 나머지 단계는 진행할 수 없습니다.

## 공유 범위 정하기

세션 중에는 화면 전체와 마이크 소리가 공유됩니다. 시작 전에 범위를 정하세요.

- 은행·결제·인증 앱은 세션 중 열지 않습니다.
- 민감한 카톡 대화방은 띄우지 않습니다.
- 주변 사람 목소리가 들어가도 되는지 확인합니다.
- 알림 배너에 민감한 내용이 뜨지 않게, 필요하면 방해 금지 모드를 켭니다.

::: practice
- [ ] 자격 체크리스트 다섯 항목을 확인했다
- [ ] 세션에 띄울 앱과 띄우지 않을 앱을 적었다
- [ ] 카카오톡 계정이 제한될 수 있다는 점을 이해했다
:::

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

초보자는 아래 순서대로 하나씩 쓰면 됩니다. 파란 상자의 **📋 복사 버튼**을 누르고 `[대괄호]` 부분만 내 내용으로 바꿔 보내세요. 한 단계가 끝나면 결과를 확인하고 다음으로 넘어가세요.

### STEP 1. 자격 확인 돕기

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 자격 확인 돕기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 Joyride 시작 전 점검 도우미야.
[입력] 내 계정 종류·지역·폰 모델·안드로이드 버전 [예: Pro / 한국 / 갤럭시 / 14]
[단계] 1) 계정·지역·폰 사양·개인정보 범위로 나눠 체크리스트를 만들어줘. 2) 항목마다 확인 방법과 안 되면 어떻게 되는지 적어줘. 3) 모르는 조건은 지어내지 말고 [확인 필요]로 표시해줘.
[출력] 확인 항목·방법·결과 칸이 있는 표
[검수] 다섯 자격 항목이 빠짐없이 들어갔는지, 안전하다고 단정한 표현이 없는지 확인해줘.

</div>
</div>

### STEP 2. 화면 읽기 시험

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 화면 읽기 시험</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 카톡 화면 읽기 도우미야. 답장은 절대 보내지 마.
[입력] 지금 화면에 보이는 대화방 [예: 가족방]
[단계] 1) 보이는 대화만 읽어줘. 2) 누가 무엇을 말했는지 순서대로 요약해줘. 3) 내가 답해야 할 것만 따로 뽑아줘.
[출력] 요약 3줄과 답할 일 목록
[검수] 화면에 없는 내용을 지어내지 않았는지, 전송 버튼을 누르지 않았는지 확인해줘.

</div>
</div>

### STEP 3. 답장 초안

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 답장 초안</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 답장 초안 작성 도우미야. 전송은 내가 직접 해.
[입력] 상대와의 관계·전하고 싶은 말 [예: 수강생 / 일정 안내]
[단계] 1) 대화 맥락을 한 줄로 정리해줘. 2) 정중한 답장 초안 3개를 길이가 다르게 만들어줘. 3) 각 초안의 느낌을 한 단어로 표시해줘.
[출력] 초안 3개와 느낌 표시
[검수] 약속·가격·날짜를 임의로 만들지 않았는지 확인해줘.

</div>
</div>

### STEP 4. 민감 화면 피하기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 민감 화면 피하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 개인정보 보호 규칙 설계 도우미야.
[입력] 내가 자주 쓰는 앱과 대화방 종류 [예: 은행 앱, 가족방]
[단계] 1) 세션에 띄워도 되는 것과 안 되는 것을 나눠줘. 2) 알림·마이크·주변 목소리 주의점을 적어줘. 3) 시작 전 1분 점검 순서를 만들어줘.
[출력] 허용·금지 규칙표와 시작 전 점검 목록
[검수] 은행·결제·인증 앱이 금지 쪽에 들어갔는지 확인해줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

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

Joyride를 쓰기 전에 확인할 조건을 체크리스트로 만들어줘. 계정, 지역, 폰 사양, 개인정보 범위를 넣어줘.

</div>
</div>

### STEP 2. 화면 읽기 시험

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 화면 읽기 시험</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

지금 카톡 화면을 읽고 대화 내용을 요약해줘. 답장은 보내지 마.

</div>
</div>

### STEP 3. 답장 초안

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 답장 초안</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

이 대화에 맞는 답장 초안을 3개 만들어줘. 전송은 내가 직접 할게.

</div>
</div>

### STEP 4. 민감 화면 피하기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 민감 화면 피하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

세션에 띄우지 않을 민감한 앱과 대화를 정하는 규칙표를 만들어줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

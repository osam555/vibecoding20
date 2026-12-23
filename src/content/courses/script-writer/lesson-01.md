---
number: 1
title: 소재 입력과 생성
subtitle: 제목·댓글을 넣고 대본·제목·일본어판 한 번에 만들기
goal: 참고 소재로 쇼츠 대본과 부속 문구를 생성합니다.
minutes: 20
part: 1부 · 소재 입력과 생성
---

**[✍️ 대본 작성 v1 열기](/tools/script-writer-v1.html)**

### STEP 1 · API 키 입력 (선택)
- 제공자(OpenAI·Claude·Gemini)를 고르고 키를 저장하면 바로 생성됩니다.
- 키는 이 브라우저에만 저장됩니다. 공용 컴퓨터에서는 저장하지 마세요.
- 키가 없으면 **프롬프트 복사**로 ChatGPT·Claude에 붙여넣어 쓸 수 있습니다.

### STEP 2 · 소재 입력
- 참고 영상 제목과 댓글 전체를 붙여넣습니다.
- 댓글에서 제품 정보, 칭찬·비판, 화제 포인트를 얻는 것이 요점입니다.

### STEP 3 · 생성
- **전체 생성**: 구간별 대본(자막 한 줄씩), 제목 5개, 고정 댓글 3개, 편집 아이디어, 일본어판, 캐러셀 문구, 사실 확인 목록.
- 대본만·일본어만·캐러셀만 따로 생성할 수도 있습니다.

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

초보자는 아래 순서대로 하나씩 쓰면 됩니다. 파란 상자의 **📋 복사 버튼**을 누르고 `[대괄호]` 부분만 내 내용으로 바꿔 보내세요. 한 단계가 끝나면 결과를 확인하고 다음으로 넘어가세요.

### STEP 1. 소재 넣고 대본 만들기

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 소재 넣고 대본 만들기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

아래 참고 영상 제목과 댓글을 보고 쇼츠 대본을 만들어줘.
제목: [영상 제목]
댓글: [댓글 붙여넣기]
- 첫 3초 훅 한 문장
- 30~45초 분량 대본(자막 한 줄씩)
- 제목 후보 3개와 고정 댓글 1개
댓글 속 정보는 사실인지 표시해줘.

</div>
</div>

### STEP 2. 쉽게 다듬기

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 쉽게 다듬기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

방금 대본을 초보자도 이해하게 쉬운 말로 바꿔줘. 어려운 단어는 풀어 쓰고, 한 문장은 짧게 해줘.

</div>
</div>

### STEP 3. 일본어판·캐러셀

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 일본어판·캐러셀</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

이 대본으로 일본어판 대본과 인스타 캐러셀 5장 문구를 만들어줘. 장마다 큰 글자 한 줄과 설명 한 줄로 해줘.

</div>
</div>

### STEP 4. 사실 확인 목록

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 사실 확인 목록</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

이 대본에서 사실 확인이 필요한 부분을 목록으로 뽑고, 확인 방법을 한 줄씩 알려줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

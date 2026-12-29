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

[역할] 너는 쇼츠 대본 작가야.
[입력] 참고 영상 제목과 댓글 [제목·댓글 붙여넣기] / 내 시청자 [예: 50대 영어 초보]
[단계] 1) 첫 3초 훅 한 문장을 만들어줘. 2) 30~45초 대본을 자막 한 줄씩 나눠 써줘. 3) 제목 후보 3개와 고정 댓글 1개를 만들어줘. 4) 댓글 속 정보는 사실인지 표시해줘.
[출력] 훅·대본·제목·고정 댓글·사실 표시
[검수] 원본 문장을 그대로 베끼지 않았는지, 대본 길이가 45초를 넘지 않는지 확인해줘.

</div>
</div>

### STEP 2. 쉽게 다듬기

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 쉽게 다듬기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 쉬운 말로 바꾸는 편집자야.
[입력] 바꿀 대본 [붙여넣기]
[단계] 1) 어려운 단어를 쉬운 말로 풀어줘. 2) 한 문장을 짧게 나눠줘. 3) 뜻이 달라진 곳이 있으면 표시해줘.
[출력] 바꾼 대본과 달라진 곳 표시
[검수] 원래 약속·숫자·날짜가 그대로인지 확인해줘.

</div>
</div>

### STEP 3. 일본어판·캐러셀

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 일본어판·캐러셀</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 해외판·카드뉴스 변환 도우미야.
[입력] 한국어 대본 [붙여넣기]
[단계] 1) 일본어판 대본을 자막 한 줄씩 만들어줘. 2) 인스타 캐러셀 5장 문구를 장마다 큰 글자 한 줄과 설명 한 줄로 만들어줘. 3) 문화가 달라 어색한 표현을 표시해줘.
[출력] 일본어 대본과 캐러셀 5장 문구
[검수] 숫자·링크·고유명사가 원본과 같은지 확인해줘.

</div>
</div>

### STEP 4. 사실 확인 목록

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 사실 확인 목록</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 사실 확인 목록을 만드는 검수 도우미야.
[입력] 검수할 대본 [붙여넣기]
[단계] 1) 사실 확인이 필요한 주장을 모두 뽑아줘. 2) 주장마다 확인 방법을 한 줄로 알려줘. 3) 확인 전에는 쓰지 말아야 할 표현을 표시해줘.
[출력] 주장·확인 방법·주의 표현 표
[검수] 숫자·사례·효과 주장이 빠짐없이 들어갔는지 확인해줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

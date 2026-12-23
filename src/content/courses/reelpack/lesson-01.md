---
number: 1
title: 제작안 자동 생성
subtitle: 소재·대본으로 장면·자막·제목·일본어판 한 번에 구성
goal: 제작안을 만들어 검수 가능한 상태로 정리합니다.
minutes: 20
part: 1부 · 제작안 자동 생성
---

**[🎬 릴팩형 자동 제작 v1 열기](/tools/reelpack-v1.html)**

### STEP 1 · API 키 입력 (선택)
- 제공자(OpenAI·Claude·Gemini)를 고르고 키를 저장하면 제작안이 바로 생성됩니다.
- 키는 이 브라우저에만 저장됩니다. 공용 컴퓨터에서는 저장하지 마세요.
- 키가 없으면 **프롬프트 복사**나 예시 제작안·직접 입력으로 쓸 수 있습니다.

### STEP 2 · 소재 입력
- 장르·길이·톤을 고르고, 2번 대본 작성 결과나 소재 설명을 붙여넣습니다.
- 원본 영상 파일이 있으면 함께 올립니다. 링크는 기록용입니다.

### STEP 3 · 제작안 생성과 검수
- **제작안 자동 생성**: 장면별 초·한국어 자막·일본어 자막, 위아래 제목, 캐러셀 카드, 사실 확인 목록.
- 장면 목록은 직접 고칠 수 있습니다. 게시 전 사실 확인 항목을 먼저 봅니다.

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

초보자는 아래 순서대로 하나씩 쓰면 됩니다. 파란 상자의 **📋 복사 버튼**을 누르고 `[대괄호]` 부분만 내 내용으로 바꿔 보내세요. 한 단계가 끝나면 결과를 확인하고 다음으로 넘어가세요.

### STEP 1. 제작안 만들기

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 제작안 만들기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

아래 대본으로 쇼츠 제작안을 만들어줘.
제목: [제목]
대본: [대본 붙여넣기]
장면 순서, 장면별 자막, 제목, 고정 댓글까지 표로 정리해줘.

</div>
</div>

### STEP 2. 한국판·일본판

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 한국판·일본판</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

같은 제작안으로 한국 쇼츠판과 일본 쇼츠판을 만들어줘. 일본판은 장면 순서를 조금 바꿔줘.

</div>
</div>

### STEP 3. 캐러셀 문구

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 캐러셀 문구</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

이 내용을 인스타 캐러셀 5~6장으로 만들어줘. 첫 장은 궁금하게, 마지막 장은 저장·공유를 부르는 문구로 해줘.

</div>
</div>

### STEP 4. 검수하기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 검수하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

만든 제작안을 검수해줘. 자막이 너무 긴 곳, 사실 확인이 필요한 곳, 저작권 주의할 곳을 표시해줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

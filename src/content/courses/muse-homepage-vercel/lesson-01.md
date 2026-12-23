---
number: 1
title: 말로 지시하면 홈페이지 완성
subtitle: 뮤즈로 만들고 버쎌로 배포하기
goal: 뮤즈에게 말로 지시해 홈페이지를 만들고 버쎌로 배포해 주소를 받습니다.
minutes: 15
part: 홈페이지 제작·배포
---

## 영상 먼저 보기

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;margin:1rem 0"><iframe src="https://www.youtube.com/embed/l9X4z-XSa80" title="초보자도 말로 지시하면 홈페이지 완성 | 뮤즈로 만들고 버쎌로 배포하기" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>

## 핵심 흐름

코딩은 한 줄도 직접 쓰지 않아요. **뮤즈**는 말로 시키면 일을 해 주는 AI 비서이고, **버쎌(Vercel)**은 만든 홈페이지를 인터넷 주소로 열어 주는 곳이에요. 원하는 스타일 사이트 링크를 주면 그 스타일을 쉽게 구현할 수 있고, 수정도 말로 지시하면 다시 배포됩니다.

<div class="tip-box"><div class="tip-box-title">✅ 이 강에서 해야 할 일</div><ol style="margin:0;padding-left:1.2rem;line-height:1.9"><li><strong>STEP 1.</strong> 만들고 싶은 홈페이지를 말로 설명하기 — 아래 프롬프트 1-1을 복사해 [대괄호]만 내 것으로 바꿉니다.</li><li><strong>STEP 2.</strong> 스타일 링크 주기 — 마음에 드는 사이트 링크를 주고 프롬프트 1-2로 지시합니다.</li><li><strong>STEP 3.</strong> 버쎌로 배포하기 — 프롬프트 1-3으로 배포하면 바로 접속 주소가 생깁니다.</li><li><strong>STEP 4.</strong> 수정은 말로 지시하기 — 프롬프트 1-4~1-6으로 글자·색·사진을 바꿉니다.</li><li><strong>STEP 5.</strong> 내 도메인 연결하기 — 가진 도메인이 있으면 프롬프트 1-7로 연결합니다.</li></ol></div>

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

아래 파란 상자의 **📋 복사 버튼**을 누르고, `[대괄호]` 부분만 내 내용으로 바꿔 뮤즈에게 보내면 돼요. 순서대로 하나씩 쓰면 홈페이지가 완성됩니다.

### STEP 1. 홈페이지 설명하기

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 홈페이지 만들기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[가게/모임/내 이름] 홈페이지를 만들어줘.
- 하는 일: [예: 동네 카페, 영어 공부 모임, 내 소개]
- 메뉴: [예: 소개, 메뉴, 오시는 길, 문의]
- 첫 화면 문구: [예: "맛있는 커피, 편안한 공간"]
- 연락처: [전화번호/카카오톡 링크]
- 분위기: [예: 밝고 따뜻하게, 사진 크게]
휴대폰에서도 잘 보이게 만들어줘.

</div>
</div>

### STEP 2. 스타일 링크 주기

마음에 드는 사이트 주소를 복사해 아래 프롬프트에 붙여넣으세요. 내용까지 베끼는 게 아니라 **분위기만** 따라 하게 하는 거예요.

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 스타일 따라 하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

이 사이트 스타일로 만들어줘: [마음에 드는 사이트 주소]
색감과 배치 분위기만 참고하고, 글자와 사진은 내 내용으로 넣어줘.

</div>
</div>

### STEP 3. 버쎌로 배포하기

**배포**는 내 컴퓨터에만 있던 홈페이지를 누구나 볼 수 있게 인터넷에 올리는 거예요. 끝나면 `https://이름.vercel.app` 같은 주소가 생깁니다.

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 배포하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

버쎌로 배포해줘. 배포가 끝나면 접속 주소를 알려주고, 주소가 열리는지 확인까지 해줘.

</div>
</div>

### STEP 4. 수정은 말로 지시하기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 글자 바꾸기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

첫 화면 제목을 "[새 제목]"으로 바꾸고, 버튼 글자는 "[새 버튼 글자]"로 바꿔줘. 바꾼 뒤 다시 배포해줘.

</div>
</div>

<div class="prompt-box not-prose" data-prompt="1-5" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-5 · 색·사진 바꾸기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

전체 색을 [예: 따뜻한 베이지]로 바꾸고, 첫 화면 사진을 첨부한 사진으로 교체해줘. 바꾼 뒤 다시 배포해줘.

</div>
</div>

<div class="prompt-box not-prose" data-prompt="1-6" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-6 · 메뉴 추가하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"[새 메뉴 이름]" 메뉴를 추가해줘. 내용은 이거야: [넣을 내용]. 추가한 뒤 다시 배포해줘.

</div>
</div>

### STEP 5. 내 도메인 연결하기

**도메인**은 `내이름.com` 같은 내 주소예요. 이미 가진 도메인이 있을 때만 하면 됩니다.

<div class="prompt-box not-prose" data-prompt="1-7" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-7 · 도메인 연결</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

내 도메인 [내이름.com]을 이 홈페이지에 연결해줘. 내가 직접 해야 할 설정이 있으면 순서대로 알려줘.

</div>
</div>

### 막힐 때

<div class="prompt-box not-prose" data-prompt="1-8" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-8 · 막힐 때</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

지금 화면이 이상해. [어떻게 이상한지] 상태야. 원인을 찾아 고치고, 다시 배포한 뒤 확인해줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트 1-1로 홈페이지를 만들었다
- [ ] 참고할 스타일 사이트 링크를 골랐다
- [ ] 배포된 주소를 휴대폰으로 열어 확인했다
- [ ] 수정 프롬프트로 한 군데 바꿔 봤다

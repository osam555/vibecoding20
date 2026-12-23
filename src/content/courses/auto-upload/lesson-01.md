---
number: 1
title: 채널 연결과 게시 준비
subtitle: OAuth 클라이언트 ID 발급부터 한 줄 지시까지
goal: 본인 채널을 연결하고 게시 정보를 채웁니다.
minutes: 20
part: 1부 · 채널 연결과 게시 준비
---

**[🚀 자동 업로드 v1 열기](/tools/auto-upload-v1.html)**

### STEP 1 · OAuth 클라이언트 ID 발급
- **console.cloud.google.com**에서 프로젝트를 만들고 YouTube Data API v3를 사용 설정합니다.
- OAuth 동의 화면을 설정한 뒤, 사용자 인증 정보에서 **웹 애플리케이션** 클라이언트 ID를 발급합니다.
- 승인된 자바스크립트 원본에 이 페이지 주소(예: https://vibecoding20.vercel.app)를 추가합니다.

### STEP 2 · API 입력과 로그인
- 클라이언트 ID를 넣고 저장하면 이 브라우저에만 남습니다.
- **구글 로그인 (내 채널)**을 눌러 본인 채널 계정으로 로그인합니다. 로그인 토큰은 저장되지 않습니다.
- **내 채널 확인**으로 채널 이름·구독자·영상 수가 맞는지 봅니다.

### STEP 3 · 한 줄 지시와 게시 정보
- 예: **제목: 60대도 들리는 영어 / 내일 저녁 9시 예약 / 비공개로 올려줘** 라고 적으면 폼이 채워집니다.
- 3번 릴팩에서 내려받은 영상 파일을 고르고, 미리보기로 길이와 세로 여부를 확인합니다.
- 제목·설명·태그·공개 상태·카테고리·언어를 맞춥니다. 처음에는 비공개로 올리는 쪽이 안전합니다.

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

초보자는 아래 순서대로 하나씩 쓰면 됩니다. 파란 상자의 **📋 복사 버튼**을 누르고 `[대괄호]` 부분만 내 내용으로 바꿔 보내세요. 한 단계가 끝나면 결과를 확인하고 다음으로 넘어가세요.

### STEP 1. 게시 정보 채우기

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 게시 정보 채우기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

아래 영상의 제목, 설명, 고정 댓글을 만들어줘.
주제: [주제]
링크: [측정/신청 링크]
AI 음성 고지도 넣어줘.

</div>
</div>

### STEP 2. 검수 체크리스트

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 검수 체크리스트</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

업로드 전 검수 체크리스트를 만들어줘. 제목, 자막, 저작권, 사실 확인, 공개 상태, 예약 시간을 넣어줘.

</div>
</div>

### STEP 3. 예약 시간 정하기

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 예약 시간 정하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

내 시청자가 많이 보는 시간 기준으로 예약 게시 시간을 제안해줘. 채널 주제: [주제]

</div>
</div>

### STEP 4. 게시 기록 정리

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 게시 기록 정리</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

게시한 영상 목록을 표로 정리해줘. 날짜, 제목, 링크, 조회수를 적는 칸을 넣어줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

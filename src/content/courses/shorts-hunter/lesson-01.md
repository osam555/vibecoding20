---
number: 1
title: 소재 찾기
subtitle: API 자동 수집 또는 언어별 검색으로 해외 쇼츠 후보 찾기
goal: 구독자는 적지만 조회수가 높은 해외 쇼츠 후보를 찾습니다.
minutes: 20
part: 1부 · 소재 찾기
---

**[🎯 쇼츠 헌터 v1.1 열기](/tools/shorts-hunter-v1.html)**

### STEP 1 · API 키 입력 (선택)
- YouTube Data API v3 키를 넣으면 검색·조회수·구독자 수집이 자동이 됩니다.
- 키는 이 브라우저에만 저장됩니다. 공용 컴퓨터에서는 저장하지 마세요.
- 키 발급: Google Cloud Console → 프로젝트 만들기 → YouTube Data API v3 사용 설정 → 사용자 인증 정보 → API 키 만들기.

### STEP 2 · 검색어 넣기
- 동물·테크·쇼핑·요리·건강·여행·유머 카테고리 버튼을 누르면 검색어가 채워집니다.
- 직접 검색어를 넣어도 됩니다.

### STEP 3 · 검색하기
- 키가 있으면 **API 자동 수집**으로 조회수·구독자·점수까지 한 번에 가져옵니다.
- 키가 없으면 한국어·영어권·일본어권 버튼으로 유튜브 검색이 새 탭으로 열립니다.

### STEP 4 · 후보 고르기
- 구독자는 적은데 조회수가 수백만인 영상을 우선합니다.
- 유명인·방송사 채널의 성과는 재현하기 어려우니 피합니다.

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

초보자는 아래 순서대로 하나씩 쓰면 됩니다. 파란 상자의 **📋 복사 버튼**을 누르고 `[대괄호]` 부분만 내 내용으로 바꿔 보내세요. 한 단계가 끝나면 결과를 확인하고 다음으로 넘어가세요.

### STEP 1. 검색어 만들기

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 검색어 만들기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 해외 쇼츠 소재 탐색 도우미야.
[입력] 내 주제와 시청자 [예: 영어 듣기 / 50대]
[단계] 1) 영어 검색어 10개를 만들어줘. 2) 검색어마다 어떤 영상이 걸리는지 한 줄로 적어줘. 3) 구독자 적고 조회수 높은 영상을 가리는 기준을 알려줘.
[출력] 검색어·기대 결과·선별 기준 표
[검수] 내 주제와 무관한 검색어가 섞이지 않았는지 확인해줘.

</div>
</div>

### STEP 2. 점수 매기기

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 점수 매기기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 쇼츠 후보 점수 계산 도우미야.
[입력] 후보 목록 [제목, 조회수, 구독자 붙여넣기]
[단계] 1) 조회수÷구독자 점수를 계산해줘. 2) 점수 높은 순으로 줄 세워줘. 3) 10배 이상은 강한 소재, 3배 이상은 검토로 표시해줘.
[출력] 제목·조회수·구독자·점수·판정 표
[검수] 계산이 맞는지 두 개를 골라 다시 계산해 보여줘.

</div>
</div>

### STEP 3. 상위 5개 고르기

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 상위 5개 고르기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 쇼츠 소재 선별 도우미야.
[입력] 점수가 매겨진 후보 표 [붙여넣기]
[단계] 1) 대본으로 만들 상위 5개를 골라줘. 2) 고른 이유를 한 줄씩 적어줘. 3) 저작권·사실 확인이 필요한 후보를 표시해줘.
[출력] 상위 5개와 이유·주의 표시
[검수] 점수만 보고 고르지 않고 내 시청자에게 맞는지도 봤는지 확인해줘.

</div>
</div>

### STEP 4. 다음 단계로 넘기기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 다음 단계로 넘기기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 소재 인계 정리 도우미야.
[입력] 고른 소재의 제목·링크·점수·댓글 [붙여넣기]
[단계] 1) 대본 작성 프로그램에 넣을 형태로 정리해줘. 2) 댓글에서 시청자가 궁금해한 점을 뽑아줘. 3) 원본을 그대로 베끼면 안 되는 부분을 표시해줘.
[출력] 제목·링크·점수·궁금한 점·주의 칸이 있는 인계표
[검수] 링크와 점수가 입력과 같은지 확인해줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

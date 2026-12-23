---
number: 1
title: 쇼츠 헌터 기획
subtitle: 소재 찾기·AI 성우·자막 편집을 한곳에서
goal: 구독자는 적지만 조회수가 높은 해외 쇼츠를 찾아 소재 후보를 만들고, AI 성우와 자동 자막 편집까지 잇는 프로그램의 범위를 정합니다.
minutes: 30
part: 1부 · 쇼츠 헌터
---

### 목적
구독자는 적지만 조회수가 높은 해외 쇼츠를 찾아 소재 후보를 만든다. AI 성우와 자동 자막 편집까지 한곳에서 한다.

### 기능
- 키워드·카테고리(동물·테크·쇼핑 등) 인기 쇼츠 검색
- 한국어 검색어 → 일본어 번역 검색 전환
- 구독자 범위 필터(예: 1만~10만), 조회수·게시일 표시
- 소재 후보 저장, 원본 링크·출처 표기 기록
- AI 성우: 목소리·톤 선택, 한국어·일본어 등 다국어
- 편집기: 음성 타이밍 자동 자막, 폰트·애니메이션, 장면 자르기, 원본 소리 끄기, 화면 확대, 자막 줄 나누기

### 입력 · 출력
- 입력: 검색어·카테고리·언어·구독자 범위, 대본 텍스트, 원본 영상 파일
- 출력: 소재 후보 목록, AI 음성 파일, 자막 들어간 편집본

### 기술 구성
- 웹 화면 + 서버 API
- YouTube Data API 등 공개 API로 검색·조회수·구독자 수집 (할당량 관리 필요)
- 번역 API, TTS API(다국어 음성)
- 영상 처리: FFmpeg 기반 자막 합성·자르기·비율 변환
- 저장: 프로젝트 단위 파일·메타데이터 DB

### 개발 단계
1. 소재 검색·필터·후보 저장
2. AI 성우 붙이기
3. 자동 자막·기본 편집
4. 일본어판 변환 보조(장면 순서 바꾸기 등)

### 비용
- 개발: 자체 개발 시 인건비 외 초기 비용 낮음
- 운영: YouTube API 할당량, 번역·TTS 사용료(건당), 서버·스토리지
- TTS는 사용량이 늘면 비용이 가장 먼저 커진다.

### 한계·리스크
- 검색 데이터 출처·갱신 주기, 플랫폼별 지원 범위가 제한된다.
- 잘된 소재를 찾아도 조회수는 보장되지 않는다.
- 원본 영상 사용의 저작권·재사용 콘텐츠 정책 판단은 사람이 해야 한다.

---

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

초보자는 아래 순서대로 하나씩 쓰면 됩니다. 파란 상자의 **📋 복사 버튼**을 누르고 `[대괄호]` 부분만 내 내용으로 바꿔 보내세요. 한 단계가 끝나면 결과를 확인하고 다음으로 넘어가세요.

### STEP 1. 순서 정하기

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 순서 정하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

쇼츠 자동화를 1번 소재 찾기부터 순서대로 만들 계획표를 짜줘. 각 단계가 쓸 만한지 판단 기준도 넣어줘.

</div>
</div>

### STEP 2. 시험 기록표

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 시험 기록표</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

실제 소재 5~10개로 시험할 기록표를 만들어줘. 품질, 원가, 시간을 적는 칸을 넣어줘.

</div>
</div>

### STEP 3. 리스크 점검

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 리스크 점검</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

저작권, 플랫폼 정책, 사실 확인, 비용, 보안 리스크를 체크리스트로 만들어줘.

</div>
</div>

### STEP 4. 다음 결정 돕기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 다음 결정 돕기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

대상 플랫폼과 건당 원가 상한을 정할 수 있게 선택지를 비교해줘. 내 상황: [상황]

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

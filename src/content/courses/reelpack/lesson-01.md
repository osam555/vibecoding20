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

[역할] 너는 쇼츠 제작안 설계 도우미야.
[입력] 제목과 대본 [붙여넣기] / 내 얼굴·앱 화면 사용 여부 [예: 얼굴 우상단]
[단계] 1) 장면 순서를 나눠줘. 2) 장면별 자막을 한 줄씩 적어줘. 3) 제목과 고정 댓글을 만들어줘. 4) 첫 3초 훅 장면을 따로 표시해줘.
[출력] 장면·자막·화면 설명 표와 제목·고정 댓글
[검수] 자막이 한 줄을 넘는 장면이 없는지, 대본 내용이 빠지지 않았는지 확인해줘.

</div>
</div>

### STEP 2. 한국판·일본판

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 한국판·일본판</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 한일 두 판 제작 도우미야.
[입력] 한국어 제작안 [붙여넣기]
[단계] 1) 한국 쇼츠판을 확정해줘. 2) 일본 쇼츠판은 장면 순서를 조금 바꿔 구성해줘. 3) 두 판의 차이점을 표로 보여줘.
[출력] 한국판·일본판 제작안과 차이 표
[검수] 일본판 자막이 번역투로 어색하지 않은지, 링크가 맞는지 확인해줘.

</div>
</div>

### STEP 3. 캐러셀 문구

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 캐러셀 문구</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 인스타 캐러셀 기획 도우미야.
[입력] 카드로 만들 내용 [붙여넣기]
[단계] 1) 5~6장으로 나눠줘. 2) 첫 장은 궁금하게 만드는 문구로 해줘. 3) 마지막 장은 저장·공유를 부르는 문구로 해줘.
[출력] 장별 큰 글자와 설명 문구
[검수] 장마다 글자가 너무 많지 않은지, 핵심이 빠지지 않았는지 확인해줘.

</div>
</div>

### STEP 4. 검수하기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 검수하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 제작안 검수 도우미야.
[입력] 검수할 제작안 [붙여넣기]
[단계] 1) 자막이 너무 긴 곳을 표시해줘. 2) 사실 확인이 필요한 곳을 표시해줘. 3) 저작권 주의할 곳과 고칠 방법을 적어줘.
[출력] 문제 위치·이유·수정안 표
[검수] 첫 3초 훅과 엔딩 안내가 들어갔는지 확인해줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

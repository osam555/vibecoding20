---
number: 11
title: YouTube Studio 자동화 — 업로드·최적화·관리
subtitle: Computer Use로 유튜브 스튜디오를 조작해 제목·설명·태그·썸네일을 자동으로
goal: Aside Browser와 Computer Use로 YouTube Studio 업로드, 제목·설명·태그 자동 최적화, 예약 발행을 처리합니다. MCP 웹 검색으로 유튜브 SEO 키워드를 찾아 반영합니다.
minutes: 60
part: 5부 · 영상 자동화
---

## 유튜브 자동화의 범위

| 작업 | 방법 |
|---|---|
| 키워드 조사 | MCP 웹검색 |
| 제목·설명·태그 작성 | Claude Code |
| 썸네일 생성 | Claude Code (이미지 합성) |
| 업로드·예약 | Computer Use (YouTube Studio) |
| 댓글 관리·분석 | Aside Browser |

직접 영상을 편집하지는 않습니다. **영상 파일이 준비된 뒤**부터 Aside가 담당합니다.

---

## 1. 유튜브 SEO 키워드 조사

> **용어 풀이** SEO = 검색에서 잘 찾히게 다듬는 일, 태그 = 영상 주제를 알리는 꼬리표, 챕터 = 영상 구간별 제목(타임스탬프), 쇼츠 = 세로 짧은 영상(유튜브 공식 기준 최대 3분, 세로 1080p)입니다. 영상 파일이 아직 없으면 1~3번(글·썸네일 준비)까지만 해도 좋은 연습입니다.

업로드 전에 제목에 쓸 키워드를 찾습니다.

<div class="prompt-box not-prose" data-prompt="11-1" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-1</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Brave Search MCP로 "[영상 주제]" 유튜브 검색에서 상위 노출된 영상 제목 10개를 찾아줘.
공통으로 쓰인 키워드 패턴과 후크 형식을 분석해줘.

[검수] 끝나면 답한 내용이 실제 화면·자료에 근거한 것인지, 없는 내용을 지어내지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

<div class="prompt-box not-prose" data-prompt="11-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-2</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

같은 주제로 조회수 10만 이상 영상들의 제목 구조를 분석해줘.
어떤 패턴이 클릭을 유도하는지 알려줘.

[검수] 끝나면 실행 전후 화면이 어떻게 달라졌는지, 전송·결제·삭제 같은 되돌리기 어려운 동작을 임의로 하지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 2. 제목·설명·태그 자동 작성

메타데이터는 한 번에 다 시키면 길어서 확인하기 어렵습니다. **1단계 — 제목 3안만 먼저** 받아 고릅니다.

<div class="prompt-box not-prose" data-prompt="11-2a" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-2a</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

영상 주제는 "[주제]"야. 제목 3가지 후보를 50자 이내로, 클릭하고 싶어지게 써줘. 각 제목이 왜 좋은지 한 줄씩 붙여줘.

[검수] 끝나면 실행 전후 화면이 어떻게 달라졌는지, 전송·결제·삭제 같은 되돌리기 어려운 동작을 임의로 하지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

제목을 하나 고르고, **2단계 — 설명·태그까지 아래 프롬프트로 완성**합니다 (선택한 제목을 프롬프트의 "영상 주제" 근처에 적어 주세요).

<div class="prompt-box not-prose" data-prompt="11-3" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-3</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

아래 영상에 맞는 유튜브 메타데이터를 작성해줘:

영상 주제: [주제]
핵심 내용: [3가지]
타깃 시청자: [누구]
키워드: [MCP로 찾은 키워드]

작성해줄 것:
- 제목 3가지 후보 (50자 이내, 클릭 유도 후크 포함)
- 설명 (첫 2줄에 핵심 키워드, 전체 300자 이상, 챕터 타임스탬프 포함)
- 해시태그 15개
- 태그 30개 (유튜브 태그, 쉼표 구분)
- 카드·자막 추천 위치

[검수] 끝나면 실행 전후 화면이 어떻게 달라졌는지, 전송·결제·삭제 같은 되돌리기 어려운 동작을 임의로 하지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 3. 썸네일 자동 생성

<div class="prompt-box not-prose" data-prompt="11-4" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-4</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

이 영상의 유튜브 썸네일을 만들어줘.
- 크기: 1280×720
- 배경: [영상 스틸컷 또는 색상]
- 큰 텍스트: "[제목 핵심 한 줄]" (빨간 강조)
- 오른쪽 하단: 채널 로고 또는 얼굴 사진 자리
- A/B 테스트용 2가지 버전

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 4. YouTube Studio — Computer Use로 업로드

> [!IMPORTANT]
> **연습할 때는 공개 범위를 "비공개"로 업로드**하세요. 업로드가 끝나면 YouTube Studio 화면에서 제목·설명·썸네일을 눈으로 확인하고, **공개·예약 확정은 사람이** 합니다. 프롬프트가 길면 "파일 업로드와 제목 입력까지만 하고 멈춰서 화면을 보여줘"로 나눠 시켜도 됩니다.

1. Aside 브라우저: `https://studio.youtube.com`
2. 구글 계정 로그인 (직접)
3. 대화창:

<div class="prompt-box not-prose" data-prompt="11-5" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-5</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Computer Use로 YouTube Studio에서 새 동영상을 업로드해줘.
파일: ~/Desktop/videos/[파일명].mp4
제목: [선택한 제목]
설명: [작성된 설명]
태그: [태그 목록]
썸네일: ~/Desktop/thumbnails/thumb-01.jpg
공개 예약: [날짜] 오전 10시
카테고리: [해당 카테고리]

업로드 완료 후 URL을 알려줘.

[검수] 끝나면 실제 게시 링크를 열어 제목·내용·공개 범위가 맞는지, 같은 글이 중복으로 올라가지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 주간 유튜브 루틴 (업로드 기준)

```
업로드 전날:
  ├─  5분: MCP로 키워드 조사
  ├─  5분: 제목·설명·태그 생성
  ├─  5분: 썸네일 2가지 생성
  └─ 10분: YouTube Studio 업로드 + 예약 (Computer Use)

업로드 후 2일:
  └─  5분: 댓글 답글 초안 생성 → 검토 후 게시

매주 월요일:
  └─ 10분: 분석 리포트 → 다음 주 주제 결정
```

---

::: practice
**실습 미션 — 제목 3안·썸네일 만들고 비공개로 올려 보기**

- [ ] 프롬프트 11-1로 상위 영상 제목 10개와 패턴을 받았다
- [ ] 제목 3안 중 하나를 골랐고, 설명·태그를 받았다 (설명 첫 2줄에 핵심 키워드가 있는지 확인)
- [ ] 썸네일 2가지가 만들어졌고, **파일을 열어 글씨가 크게 읽히는지** 확인했다
- [ ] (영상 파일이 있다면) YouTube Studio에 **비공개**로 업로드해 제목·설명·썸네일이 화면에 맞게 들어간 것을 확인했다
- [ ] 공개·예약 확정은 내 손으로 눌렀다
:::

---

## 더 해보기(선택) — 자막 만들기·고치기

유튜브 자동 자막을 개선합니다.

### 방법 A — YouTube 자동 자막 수정

<div class="prompt-box not-prose" data-prompt="11-6" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-6</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Computer Use로 YouTube Studio → 동영상 → [해당 영상] → 자막 탭으로 이동해줘.
자동 생성 자막을 다운로드하고 내용을 알려줘.
어색한 부분을 수정해서 srt 파일로 저장해줘.

[검수] 끝나면 답한 내용이 실제 화면·자료에 근거한 것인지, 없는 내용을 지어내지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

### 방법 B — 외부 도구 연동

<div class="prompt-box not-prose" data-prompt="11-7" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-7</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

MCP 웹검색으로 무료 자막 생성 서비스를 찾아줘.
[영상 파일] 또는 [유튜브 URL]에서 자막을 만드는 방법을 안내해줘.

[검수] 끝나면 답한 내용이 실제 화면·자료에 근거한 것인지, 없는 내용을 지어내지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 더 해보기(선택) — 채널 운영 관리 (댓글·분석)

### 댓글 관리

<div class="prompt-box not-prose" data-prompt="11-8" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-8</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Computer Use로 YouTube Studio → 댓글 탭에서 최근 7일 댓글을 보여줘.
답글이 없는 댓글을 찾아서 각각 자연스러운 답글을 작성해줘.
내가 검토 후 직접 올릴게.

[검수] 끝나면 답한 내용이 실제 화면·자료에 근거한 것인지, 없는 내용을 지어내지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

### 분석 리포트

<div class="prompt-box not-prose" data-prompt="11-9" data-level="intermediate">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-9</span><span class="prompt-level prompt-level-intermediate">🟡 중급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Aside에서 YouTube Studio 분석 탭을 열어줘.
지난 28일 데이터:
- 조회수·시청 시간·구독자 변화
- 조회수 상위 5개 영상
- 트래픽 소스 (검색, 추천, 외부)
- 평균 시청 지속시간이 가장 높은 영상
요약하고 다음 영상 주제 제안도 해줘.

[검수] 끝나면 답한 내용이 실제 화면·자료에 근거한 것인지, 없는 내용을 지어내지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

### 카드·자막·최종 화면 자동 추가

<div class="prompt-box not-prose" data-prompt="11-10" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 11-10</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Computer Use로 [영상 URL] YouTube Studio에서:
1. 최종 화면 추가: 마지막 20초에 구독 버튼 + 추천 영상 카드
2. 정보 카드: 영상 중간에 채널 링크 카드 추가

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 오늘의 체크리스트

- [ ] MCP로 영상 주제 유튜브 SEO 키워드를 조사했다
- [ ] 제목 3가지·설명·태그를 자동 작성했다
- [ ] 썸네일 2가지 버전을 생성했다
- [ ] Computer Use로 YouTube Studio 업로드·예약을 완료했다
- [ ] (선택) 자막을 생성·수정했다
- [ ] (선택) 분석 리포트를 확인했다

---

출처: [YouTube Shorts 제작 시작하기 - YouTube 고객센터(Google 도움말)](https://support.google.com/youtube/answer/10059070)

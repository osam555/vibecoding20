---
number: 12
title: 영상 제작 파이프라인 — 대본부터 쇼츠까지 자동화
subtitle: MCP 리서치 → 대본 → 쇼츠 생성 → 유튜브·인스타·틱톡 동시 배포
goal: 주제 입력 하나로 MCP 리서치, 대본 작성, 쇼츠 영상 제작 지시, 썸네일 생성, 유튜브·인스타 릴스·틱톡 동시 배포까지 이어지는 영상 파이프라인을 완성합니다.
minutes: 65
part: 5부 · 영상 자동화
---

## 영상 파이프라인 전체 흐름

> 영상 파일을 만드는 단계는 도구가 많아 어렵습니다. **영상 파일이 없어도 1~3번(리서치·대본·썸네일)까지는 이 강의만으로 해볼 수 있습니다.** 쇼츠(유튜브 공식 기준 최대 3분의 세로 영상; 이 강의는 연습용으로 60초 안쪽 대본을 씁니다) 하나를 만든다고 생각하고 따라가세요. 업로드·예약 확정은 사람이 화면을 확인한 뒤 합니다.

```
주제 입력
    │
    ├─ MCP 웹검색 ─── 리서치·트렌드·경쟁 분석
    │
    ├─ Claude Code ── 대본 작성 (유튜브 롱폼 / 쇼츠 분리)
    │                 비주얼 프롬프트 생성
    │
    ├─ 영상 도구 ──── Google Flow, Runway, CapCut AI 등
    │                 (이 단계만 외부 도구 사용)
    │
    └─ Aside 자동화
        ├─ YouTube Studio 업로드·예약
        ├─ 인스타 릴스 예약 (크리에이터 스튜디오)
        ├─ 틱톡 업로드 (Computer Use)
        └─ SNS 자막 카드 + 텍스트 배포
```

---

## 1. 트렌드 리서치 — MCP로

<div class="prompt-box not-prose" data-prompt="12-1" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-1</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Brave Search MCP로 "[주제]" 관련 유튜브와 쇼츠에서 이번 달 잘 된 영상을 찾아줘.
조회수가 높은 영상의 제목·길이·포맷(토크/자막/B롤)을 분석해줘.
우리가 차별화할 수 있는 각도 3가지를 제안해줘.

[검수] 끝나면 답한 내용이 실제 화면·자료에 근거한 것인지, 없는 내용을 지어내지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 2. 대본 작성 — 롱폼 + 쇼츠 동시에

하나의 주제로 두 가지 대본을 씁니다.

처음에는 **쇼츠 대본 하나만** 받아 보세요. 짧아서 확인하기 쉽습니다.

<div class="prompt-box not-prose" data-prompt="12-2a" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-2a</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

주제 "[주제]"로 60초 이내 쇼츠 대본을 써줘. 첫 3초는 강한 후크, 핵심은 1가지만, 끝에 "전체 영상은 링크에서"를 넣어줘. 자막으로 넣을 문장 5개(20자 이내)도 따로 뽑아줘.

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

**결과 확인**: 대본을 소리 내어 읽어 60초 안에 끝나는지 재 봅니다. 마음에 들면 **2단계 — 아래 프롬프트로 롱폼 대본까지** 이어서 만듭니다.

<div class="prompt-box not-prose" data-prompt="12-2" data-level="intermediate">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-2</span><span class="prompt-level prompt-level-intermediate">🟡 중급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

아래 주제로 두 가지 대본을 작성해줘:

주제: "[주제]"
리서치 결과: [위에서 나온 내용]
차별화 각도: [선택한 각도]

**대본 1 — 유튜브 롱폼 (5~10분)**
- 후크 (첫 15초): 호기심·문제·숫자로 시작
- 본론 3~4 섹션: 각 섹션 타이틀 + 내용
- 마무리: 구독 유도 + 다음 영상 예고
- 타임스탬프 표시

**대본 2 — 쇼츠 (60초 이내)**
- 첫 3초: 강한 후크
- 핵심 1가지만: 롱폼의 가장 임팩트 있는 부분
- 끝: "전체 영상은 링크에서" CTA

각 대본마다 비주얼 지시사항 [자막/B롤/그래픽 위치]도 포함해줘.

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 3. 비주얼 프롬프트 + 썸네일

<div class="prompt-box not-prose" data-prompt="12-3" data-level="intermediate">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-3</span><span class="prompt-level prompt-level-intermediate">🟡 중급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

대본을 기반으로 영상에 필요한 것들을 준비해줘:

1. B롤 검색어: 각 섹션에 어울리는 Pexels·Pixabay 검색어 (영어)
2. 자막 텍스트: 쇼츠에 넣을 핵심 문장 5개 (20자 이내)
3. 썸네일 2가지:
   - 롱폼용: 1280×720, 강렬한 색 배경, 큰 숫자 또는 키워드
   - 쇼츠용: 9:16, 상단 1/3에 텍스트

[검수] 끝나면 요청한 결과가 실제로 나왔는지, 빠진 항목은 없는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 4. AI 영상 도구 연동

영상 실제 제작 단계입니다. 도구에 따라 방식이 다릅니다.

### Google Vids / Flow (구글 계정)

<div class="prompt-box not-prose" data-prompt="12-4" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-4</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Computer Use로 Google Vids(vids.google.com)에 접속해서 새 영상을 만들어줘.
대본 [쇼츠 대본]을 넣고 자동 생성을 시작해줘.

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 5. 전 채널 동시 배포

영상 파일이 준비되면 Aside로 한 번에 배포합니다.

### YouTube (롱폼 + 쇼츠)

<div class="prompt-box not-prose" data-prompt="12-7" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-7</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Computer Use로 YouTube Studio에 두 개를 업로드해줘:
롱폼: ~/Desktop/videos/main.mp4
  - 제목: [제목], 설명: [설명], 태그: [태그]
  - 예약: [날짜] 오전 10시
쇼츠: ~/Desktop/videos/shorts.mp4
  - 제목: [쇼츠 제목 #Shorts], 설명: [쇼츠 설명]
  - 예약: [날짜] 오전 9시 (쇼츠를 먼저)

[검수] 끝나면 실제 게시 링크를 열어 제목·내용·공개 범위가 맞는지, 같은 글이 중복으로 올라가지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

### 인스타그램 릴스

<div class="prompt-box not-prose" data-prompt="12-8" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-8</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Computer Use로 크리에이터 스튜디오에서 릴스를 예약해줘.
파일: ~/Desktop/videos/shorts.mp4 (9:16 버전)
캡션: [인스타용 캡션 — 7강에서 생성한 것]
예약: [날짜] 오전 11시

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

### 더 해보기(선택) — 틱톡

<div class="prompt-box not-prose" data-prompt="12-9" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-9</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Computer Use로 TikTok Studio(studio.tiktok.com)에서 영상을 업로드해줘.
파일: ~/Desktop/videos/shorts.mp4
설명: [틱톡용 캡션]
해시태그: [틱톡 해시태그]
예약: [날짜] 오후 7시

[검수] 끝나면 실제 게시 링크를 열어 제목·내용·공개 범위가 맞는지, 같은 글이 중복으로 올라가지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 영상 운영 주간 루틴

```
월요일: 주제 결정 + MCP 리서치 + 대본 작성 (20분)
화~목: 촬영·편집 (사람의 영역)
금요일: 썸네일 생성 + 전 채널 예약 배포 (15분)
토요일: 쇼츠 추가 배포 자동 실행
일요일: 분석 리포트 + 다음 주 주제
```

---

::: practice
**실습 미션 — 쇼츠 대본·썸네일 만들기 (+ 영상이 있다면 비공개 업로드)**

- [ ] 프롬프트 12-1로 트렌드와 차별화 각도 3가지를 받았고, 각도 1개를 골랐다
- [ ] 쇼츠 대본(12-2a)과 자막 문장 5개를 받아 **소리 내어 읽어 60초 이내**인지 확인했다
- [ ] 썸네일(롱폼용·쇼츠용)이 만들어졌고, 열어서 글씨가 읽히는지 확인했다
- [ ] (영상 파일이 있다면) YouTube에 **비공개** 업로드 후 화면에서 제목·설명을 확인했다. 공개·예약 확정은 내가 눌렀다
- [ ] (선택) 인스타 릴스·틱톡 예약, `video-pipeline.md` 마스터 파일
:::

---

## 더 해보기(선택) — CapCut AI·Runway로 영상 만들기

### CapCut AI (쇼츠·릴스)

1. Aside 브라우저: `https://www.capcut.com`
2. 대화창:

<div class="prompt-box not-prose" data-prompt="12-5" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-5</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Computer Use로 CapCut에서 스크립트 투 비디오 기능으로 쇼츠를 만들어줘.
스크립트: [쇼츠 대본]
비율: 9:16
AI 아바타: [선택 또는 텍스트 자막만]

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

### Runway (고품질 B롤)

<div class="prompt-box not-prose" data-prompt="12-6" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-6</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

MCP 웹검색으로 Runway Gen-3에서 아래 장면용 B롤을 생성하는 방법 알려줘.
장면: [비주얼 지시사항]

[검수] 끝나면 답한 내용이 실제 화면·자료에 근거한 것인지, 없는 내용을 지어내지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 더 해보기(선택) — 영상 파이프라인 마스터 파일

<div class="prompt-box not-prose" data-prompt="12-10" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-10</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

video-pipeline.md 파일을 만들어줘. 아래 단계를 순서대로 적어줘.
이 파일을 Claude Code에 보여주면 전체 파이프라인을 실행해줘.

입력: 주제 한 줄
출력: 유튜브·인스타·틱톡 예약 완료

1단계: MCP 트렌드 리서치
2단계: 롱폼·쇼츠 대본 작성
3단계: 썸네일 2가지 생성
4단계: 비주얼 프롬프트 목록 생성
5단계: [사람] 영상 촬영·편집 (또는 AI 도구 사용)
6단계: YouTube 롱폼·쇼츠 예약 (Computer Use)
7단계: 인스타 릴스 예약 (Computer Use)
8단계: 틱톡 예약 (Computer Use)
9단계: 블로그·SNS 텍스트 버전 배포 (9~10강 파이프라인 연동)

[검수] 끝나면 실행 전후 화면이 어떻게 달라졌는지, 전송·결제·삭제 같은 되돌리기 어려운 동작을 임의로 하지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 오늘의 체크리스트

- [ ] MCP로 트렌드를 분석하고 차별화 각도를 찾았다
- [ ] 롱폼·쇼츠 대본을 동시에 작성했다
- [ ] 썸네일 2가지를 생성했다
- [ ] YouTube에 롱폼과 쇼츠를 각각 예약했다
- [ ] (선택) 인스타 릴스와 틱톡에도 예약했다
- [ ] (선택) video-pipeline.md 마스터 파일을 만들었다

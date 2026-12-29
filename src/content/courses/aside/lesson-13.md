---
number: 13
title: 스킬 만들기 — SNS·유튜브 자동화를 원클릭으로
subtitle: 반복 파이프라인을 SKILL.md에 저장하고 한 줄 호출로 실행하기
goal: Claude Code 스킬 시스템을 이해하고, SNS 배포·유튜브 업로드·블로그 포스팅 파이프라인을 각각 스킬 파일로 만들어 "이 스킬 써줘" 한 줄로 실행합니다.
minutes: 50
part: 5부 · 영상 자동화
---

## 스킬이란

**스킬(Skill)**은 Claude Code에게 "이런 상황에서는 이렇게 해줘"를 파일로 정의해두는 방법입니다.

- 복잡한 파이프라인을 매번 긴 프롬프트로 설명하지 않아도 됩니다
- 파일 하나에 저장해두면 **"SNS 배포 스킬 써줘"** 한 마디로 전체 실행
- 팀원과 공유하거나 나중에 수정하기도 쉽습니다

```
.agents/
  skills/
    sns-deploy/
      SKILL.md        ← SNS 배포 파이프라인 정의
    youtube-upload/
      SKILL.md        ← 유튜브 업로드 파이프라인 정의
    blog-post/
      SKILL.md        ← 블로그 포스팅 파이프라인 정의
```

---

## 스킬 파일 구조

SKILL.md는 두 부분으로 구성됩니다.

```markdown
---
name: SNS 배포
description: 원본 콘텐츠를 5개 채널 형식으로 변환하고 예약 배포합니다.
---

# SNS 배포 스킬

[이 아래에 Claude가 따라야 할 지시사항을 상세히 작성]
```

- `name`: 스킬 이름 (호출할 때 사용)
- `description`: 언제 이 스킬을 쓸지 설명

---

## 먼저 아주 작은 스킬 하나

긴 스킬을 만들기 전에, 한 줄짜리 스킬로 "만들기 → 호출 → 결과 확인" 흐름을 익힙니다.

<div class="prompt-box not-prose" data-prompt="13-0" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 13-0</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

내 프로젝트 루트에 .claude/skills/hello/SKILL.md 파일을 만들어줘. name은 "인사", description은 "인사 스킬을 써줘라고 하면 오늘 날짜와 한 줄 인사를 출력한다"로 하고, 본문에는 "오늘 날짜(YYYY-MM-DD)와 응원 한 줄을 출력한다"라고만 적어줘.

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

만들어진 뒤 "인사 스킬을 써줘"라고 말해 보세요. **결과 확인**: 파일 목록에 `hello/SKILL.md`가 보이고, 호출했을 때 오늘 날짜와 응원 한 줄이 나오면 성공입니다.

---

## 스킬 1 — SNS 배포

<div class="prompt-box not-prose" data-prompt="13-1" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 13-1</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

내 프로젝트 루트에 .claude/skills/sns-deploy/SKILL.md 파일을 만들어줘.
아래 파이프라인을 스킬로 정의해줘:

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

Claude Code에게 다음 내용으로 파일을 만들게 합니다:

```markdown
---
name: SNS 배포
description: 원본 콘텐츠(글·이벤트·신메뉴 등)를 받아 5개 채널에 자동 배포합니다.
---

# SNS 배포 스킬

## 입력값
사용자가 제공하는 것:
- 원본 내용 (텍스트)
- 이미지 경로 (없으면 생략)
- 예약 날짜와 시간 (없으면 내일 오전 10시)

## 실행 단계

### 1. 채널별 텍스트 변환
sns-rules.md를 읽어서 채널별 규칙을 파악한다.
원본을 아래 형식으로 변환한다:
- 인스타그램: 이모지 풍부, 해시태그 15개, 150자 이내 캡션
- X (트위터): 280자 이내, 해시태그 2개
- 스레드: 500자, 대화체
- 카카오채널: 구어체 500자, CTA 포함
- 카카오 알림: 30자 이내

### 2. 이미지 카드 생성 (이미지가 있는 경우)
인스타그램용 1:1 이미지 카드를 생성한다.
파일명: images/sns-[날짜].jpg

### 3. 인스타그램 예약 (Computer Use)
Aside 브라우저로 크리에이터 스튜디오에 접속해서
인스타그램 게시물을 예약한다.

### 4. 카카오채널 예약 (Computer Use)
Aside 브라우저로 카카오 비즈니스에 접속해서
채널 메시지를 예약한다.

### 5. X·스레드 텍스트
클립보드에 복사하고 사용자에게 알린다.

## 완료 보고
각 채널 처리 결과를 표로 정리해서 보고한다.
```

스킬 안에 "예약 확정 전에 멈추고 화면을 보여준다"는 규칙을 한 줄 넣어, **최종 확인은 사람이** 하게 합니다.

<div class="prompt-box not-prose" data-prompt="13-1a" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 13-1a</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

sns-deploy SKILL.md의 3단계(인스타 예약)와 4단계(카카오채널 예약) 끝에 "예약 확정 버튼을 누르기 전에 멈추고 화면을 보여준다. 사용자가 확인하면 그때 누른다"를 추가해줘.

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

### 스킬 호출 방법

```
SNS 배포 스킬을 써줘.
원본: 이번 주 토요일 오전에 플리마켓 참가합니다. 핸드메이드 소품 20% 할인.
이미지: images/market.jpg
예약: 금요일 오후 6시
```

---

## 스킬 관리 팁

### 스킬 업데이트

성과 데이터가 쌓이면 규칙을 업데이트합니다.

<div class="prompt-box not-prose" data-prompt="13-5" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 13-5</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

sns-deploy SKILL.md를 업데이트해줘.
분석 결과 인스타는 오후 7시, 카카오는 오전 10시가 반응이 좋았어.
예약 기본 시간을 그렇게 바꿔줘.

[검수] 끝나면 답한 내용이 실제 화면·자료에 근거한 것인지, 없는 내용을 지어내지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

### 스킬 목록 확인

<div class="prompt-box not-prose" data-prompt="13-6" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 13-6</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

.claude/skills 폴더의 스킬 목록을 보여줘.
각 스킬의 이름과 설명을 표로 정리해줘.

[검수] 끝나면 요청한 결과가 실제로 나왔는지, 빠진 항목은 없는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

::: practice
**실습 미션 — 작은 스킬 → SNS 배포 스킬 한 번 호출**

- [ ] `hello/SKILL.md`를 만들었고, "인사 스킬을 써줘"로 호출해 날짜와 응원 문구가 나오는 것을 확인했다
- [ ] `.claude/skills/sns-deploy/SKILL.md`가 파일 목록에 **보인다**
- [ ] SKILL.md를 열어 `name`·`description`과 실행 단계 5개를 눈으로 읽었다
- [ ] "SNS 배포 스킬을 써줘"로 호출해 채널별 글이 나오는 것을 확인했다
- [ ] 예약 확정 전에 멈추고 화면을 보여주는 규칙(13-1a)이 들어갔다
:::

---

## 더 해보기(선택) — 스킬 2: 유튜브 업로드

<div class="prompt-box not-prose" data-prompt="13-2" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 13-2</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

.claude/skills/youtube-upload/SKILL.md 파일을 만들어줘.

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

```markdown
---
name: 유튜브 업로드
description: 영상 파일과 주제를 받아 유튜브와 쇼츠를 최적화해서 예약 업로드합니다.
---

# 유튜브 업로드 스킬

## 입력값
- 주제 또는 영상 설명 (텍스트)
- 롱폼 영상 파일 경로
- 쇼츠 영상 파일 경로 (없으면 생략)
- 예약 날짜 (없으면 내일)

## 실행 단계

### 1. 유튜브 SEO 키워드 조사
Brave Search MCP로 주제 관련 유튜브 상위 영상 제목을 분석한다.
자주 쓰이는 키워드 패턴을 파악한다.

### 2. 메타데이터 생성
- 제목 3가지 후보 (50자 이내)
- 설명 (첫 2줄 키워드 포함, 300자 이상, 챕터 타임스탬프)
- 태그 30개
- 해시태그 15개
사용자에게 제목을 선택하게 한다.

### 3. 썸네일 생성
1280×720 썸네일 2가지를 생성한다.
파일명: thumbnails/thumb-A.jpg, thumb-B.jpg

### 4. YouTube Studio 업로드 (Computer Use)
Aside 브라우저로 YouTube Studio에 접속해서:
- 롱폼 영상 업로드, 선택한 제목·설명·태그·썸네일 적용, 예약
- 쇼츠 영상이 있으면 별도 업로드, 제목에 #Shorts 포함

### 5. 인스타 릴스 예약 (쇼츠가 있는 경우, Computer Use)
크리에이터 스튜디오에서 릴스 예약.

## 완료 보고
유튜브 영상 URL, 쇼츠 URL, 썸네일 파일 경로를 보고한다.
```

### 스킬 호출 방법

```
유튜브 업로드 스킬을 써줘.
주제: 강남 숨은 카페 5곳 추천
롱폼: ~/Desktop/videos/cafe-tour.mp4
쇼츠: ~/Desktop/videos/cafe-shorts.mp4
예약: 이번 주 금요일
```

---

## 더 해보기(선택) — 스킬 3: 블로그 포스팅

<div class="prompt-box not-prose" data-prompt="13-3" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 13-3</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

.claude/skills/blog-post/SKILL.md 파일을 만들어줘.

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

```markdown
---
name: 블로그 포스팅
description: 키워드를 받아 리서치·초안·에디터 입력까지 완료합니다. 발행은 사람이 합니다.
---

# 블로그 포스팅 스킬

## 입력값
- 키워드 또는 주제
- 블로그 플랫폼 (네이버 / 티스토리 / 둘 다)

## 실행 단계

### 1. 키워드 분석
Brave Search MCP로 해당 키워드의 네이버 블로그 상위 글 구조를 분석한다.
차별화 포인트를 찾는다.

### 2. 초안 작성
SEO 최적화 초안을 작성한다.
- 제목: 키워드 포함, 클릭 유도
- 본문: 1500자 이상, 소제목 4개
- 이미지 자리표시자 3곳
- 태그 10개
blog-drafts/ 폴더에 저장한다.

### 3. 네이버 스마트에디터 입력 (Computer Use)
Playwright MCP 또는 Aside Browser Computer Use로
초안을 스마트에디터에 입력하고 임시저장한다.

### 4. 티스토리 초안 입력 (요청 시)
Computer Use로 글쓰기 화면에 초안을 넣고 임시저장한다.

## 완료 보고
임시저장 완료, 사용자에게 검토 후 발행하라고 안내한다.
```

### 스킬 호출 방법

```
블로그 포스팅 스킬을 써줘.
키워드: 강남 카페 추천
플랫폼: 네이버, 티스토리
```

---

## 더 해보기(선택) — 스킬 4: 전체 콘텐츠 배포 (마스터 스킬)

세 스킬을 하나로 묶는 마스터 스킬입니다.

<div class="prompt-box not-prose" data-prompt="13-4" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 13-4</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

.claude/skills/content-deploy/SKILL.md 파일을 만들어줘.

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

```markdown
---
name: 전체 콘텐츠 배포
description: 원본 하나로 블로그·SNS·유튜브를 한 번에 배포합니다.
---

# 전체 콘텐츠 배포 스킬

## 입력값
- 원본 콘텐츠 또는 주제
- 영상 파일 경로 (있는 경우)
- 배포 범위: 블로그 / SNS / 유튜브 / 전체

## 실행 단계
1. 블로그 포스팅 스킬 실행
2. SNS 배포 스킬 실행 (블로그 글 요약 사용)
3. 유튜브 업로드 스킬 실행 (영상이 있는 경우)

각 스킬을 순서대로 실행하고 결과를 통합 보고한다.
```

### 마스터 스킬 호출

```
전체 콘텐츠 배포 스킬을 써줘.
주제: 겨울 신메뉴 출시 — 뱅쇼 라떼
이미지: images/vin-chaud.jpg
영상: ~/Desktop/videos/new-menu.mp4
배포 범위: 전체
```

---

## 오늘의 체크리스트

- [ ] .claude/skills 폴더 구조를 만들었다
- [ ] SNS 배포 스킬을 만들고 한 번 호출해봤다
- [ ] (선택) 유튜브 업로드 스킬을 만들었다
- [ ] (선택) 블로그 포스팅 스킬을 만들었다
- [ ] (선택) 마스터 스킬로 전체 배포를 한 번에 실행했다

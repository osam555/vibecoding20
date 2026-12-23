---
number: 1
title: 앤티그래비티가 뭐고 클로드 데스크탑과 어떻게 다른가
subtitle: 구글이 만든 에이전트형 개발 도구, 이 강좌의 두 번째 도구예요
goal: 앤티그래비티가 무엇이고 어떤 종류(2.0·CLI·IDE)가 있는지 알고, 클로드 데스크탑과 무엇이 같고 다른지 내 말로 설명할 수 있습니다.
minutes: 20
part: 1부 · 알아보기
---

> **화면 표시가 다를 수 있어요.** 앤티그래비티는 업데이트가 잦아서 메뉴 이름과 위치가 바뀔 수 있어요. 이 강의는 **공식 문서에서 확인한 내용**만 적었어요(확인일 2026-10-06). 출처는 맨 아래에 있어요.

## 한 줄로 말하면

공식 사이트는 앤티그래비티(Google Antigravity)를 "에이전트형 개발 플랫폼(agentic development platform)"이라고 소개해요. 용어 풀이부터 할게요.

- **에이전트(agent)**: 시키는 말 한 줄에 답만 하는 게 아니라, 파일을 읽고 만들고 명령을 실행하면서 여러 단계를 스스로 해 나가는 AI예요.
- **플랫폼(platform)**: 그런 에이전트를 시작하고, 지켜보고, 결과를 검토하는 도구 모음이에요.

이 강좌의 기본 도구는 **클로드 데스크탑 앱**이에요. 앤티그래비티는 **같은 일을 다른 도구로 해 보는 두 번째 도구**로 배워요. 하나만 알아도 만들 수 있지만, 둘 다 써 보면 막혔을 때 선택지가 늘어요.

## 앤티그래비티는 네 가지 모습이 있어요

공식 문서 첫 화면에 나온 구분이에요.

| 이름 | 공식 설명 요약 | 이 강좌에서 |
|---|---|---|
| **Antigravity 2.0** | 에이전트를 한곳에서 시작·관리하는 독립 데스크탑 앱(command center) | **주로 쓰는 것** |
| **Antigravity CLI** | 터미널(검은 명령 창)에서 쓰는 가벼운 버전 | 이름만 알아 두기 |
| **Antigravity IDE** | 코드 편집기(에디터) 안에 에이전트가 들어 있는 개발 환경 | 이름만 알아 두기 |
| **Antigravity SDK** | 파이썬으로 나만의 에이전트를 만드는 개발자용 도구 | 다루지 않아요 |

공식 문서에 따르면 2.0은 이전의 **에이전트 매니저(Agent Manager)** 와 달리 **IDE 없이 혼자 돌아가는** 앱이에요. 그래서 이 강좌는 코딩 지식이 없는 사람도 따라 하기 쉬운 **2.0 데스크탑 앱** 기준으로 써요.

> 헷갈리면 이렇게 기억하세요. **2.0 = 에이전트를 부리는 앱**, **IDE = 코드 편집기 + 에이전트**.

## 클로드 데스크탑과 비교

| | 클로드 데스크탑(Code 탭) | 앤티그래비티 2.0 |
|---|---|---|
| 만든 곳 | Anthropic | Google |
| 하는 일 | 폴더를 열고 말로 시키면 파일을 만들고 고쳐요 | 프로젝트에 폴더를 연결하고 말로 시키면 에이전트가 해 나가요 |
| 일하는 방식 | 권한 요청을 읽고 허용하며 진행 | 계획·산출물(artifact)을 검토하고 진행 (3·5강) |
| 기본 모델 | 클로드 | 제미나이(Gemini) 계열이 기본. 요금제에 따라 다른 모델도 고를 수 있어요 |
| 이 강좌에서 | **기본 도구** | 두 번째 도구 |

"뭐가 더 좋아요?"가 아니라 **"지금 어떤 일에 뭐가 편하냐"** 예요. 언제 무엇을 쓰는지는 7강과 [기초지식: 앤티그래비티와 클로드](/basics/antigravity-basics)에서 정리해요.

## 비용은요

공식 요금 페이지에는 개인용 **월 $0 플랜**이 있고, 더 많은 사용량이 필요하면 Google AI Pro·Ultra 같은 유료 플랜이 있다고 나와 있어요. 사용 한도 수치는 자주 바뀌니 **공식 안내(antigravity.google/pricing)에서 직접 확인**하세요. 여기서는 숫자를 적지 않아요.

::: practice
- [ ] 앤티그래비티의 네 가지 모습(2.0·CLI·IDE·SDK) 중 이 강좌에서 주로 쓸 것이 2.0이라는 걸 말할 수 있다
- [ ] 클로드 데스크탑과 앤티그래비티의 다른 점 두 가지를 내 말로 적어 봤다
- [ ] antigravity.google/pricing 을 열어 내 상황에 맞는 플랜 이름을 확인했다
:::

---

<small>출처(확인일 2026-10-06): [antigravity.google](https://antigravity.google/) · [Docs 홈](https://antigravity.google/docs/home) · [2.0 개요](https://antigravity.google/docs/overview) · [요금](https://antigravity.google/pricing). 공식 문서가 영어라서 번역해 적었어요.</small>

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

초보자는 아래 순서대로 하나씩 쓰면 됩니다. 파란 상자의 **📋 복사 버튼**을 누르고 `[대괄호]` 부분만 내 내용으로 바꿔 보내세요. 한 단계가 끝나면 결과를 확인하고 다음으로 넘어가세요.

### STEP 1. 첫 지시 하기

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 첫 지시 하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

한 페이지 소개 사이트를 만들어줘. 주제: [내 소개/가게]. 메뉴는 소개, 내용, 문의로 하고 휴대폰에서도 잘 보이게 해줘. 먼저 계획을 보여주고 내 확인 뒤에 진행해줘.

</div>
</div>

### STEP 2. 계획 읽고 수정

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 계획 읽고 수정</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

방금 계획을 초보자 눈높이로 설명해줘. [바꾸고 싶은 부분]은 이렇게 바꿔줘: [내용].

</div>
</div>

### STEP 3. 결과 확인하기

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 결과 확인하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

만든 사이트를 브라우저로 열어 확인해줘. 글자 잘림, 버튼, 휴대폰 화면을 점검하고 캡처로 보여줘.

</div>
</div>

### STEP 4. 되돌리기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 되돌리기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

방금 변경이 마음에 안 들어. 이전 상태로 되돌리고 무엇이 바뀌었는지 알려줘.

</div>
</div>

### STEP 5. 깃에 저장하기

<div class="prompt-box not-prose" data-prompt="1-5" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-5 · 깃에 저장하기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

지금 결과를 깃에 저장(커밋)해줘. 저장 메시지는 한 줄로 쉽게 써줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

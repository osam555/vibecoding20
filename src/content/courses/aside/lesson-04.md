---
number: 4
title: Chrome Extension — 브라우저 사이드 패널
subtitle: 어떤 웹 페이지에서든 Claude와 대화하는 법
goal: Claude Chrome Extension을 설치하고, 낯선 설정 화면(DNS·Vercel·구글 콘솔)에서 사이드 패널을 열어 화면을 공유하며 단계별 안내를 받습니다.
minutes: 30
part: 1부 · Aside 도구 기초
---

## Chrome Extension이란

Claude Code 앱과 별개로, **Chrome 브라우저 자체**에 Claude 사이드 패널을 달아주는 확장입니다.

> **용어 풀이** 확장(Extension) = 브라우저에 기능을 덧붙이는 작은 프로그램, 사이드 패널 = 브라우저 오른쪽에 붙는 보조 창입니다.

| | Chrome Extension | Aside Browser (앱) |
|---|---|---|
| **위치** | Chrome 브라우저 오른쪽 사이드 | Claude Code 앱 오른쪽 패널 |
| **로그인** | 사용자가 이미 로그인된 Chrome 세션 사용 | Aside에서 별도 로그인 |
| **적합한 때** | 평소 쓰는 Chrome에서 바로 질문 | Claude Code 앱 안에서 자동화 |

---

## 설치

1. Chrome 열기 → `chrome://extensions/`
2. 우측 상단 **Chrome 웹 스토어** 링크 클릭
3. 검색: `Claude` → Anthropic PBC 게시자 공식 확장 → **Chrome에 추가**
4. 주소창 오른쪽에 Claude 아이콘이 생깁니다

---

## 사용법

### 기본 사이드 패널 열기

1. 어떤 웹 페이지든 → 주소창 오른쪽 **Claude 아이콘** 클릭
2. 오른쪽에 사이드 패널이 열립니다
3. 평소 Claude 대화처럼 질문합니다

### 화면 공유해서 질문하기

사이드 패널 하단 **📷 화면 공유** 버튼 → **현재 탭 공유**

<div class="prompt-box not-prose" data-prompt="4-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 4-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"이 화면에서 A 레코드를 어디에 추가하면 되는지 알려줘."

[검수] 끝나면 답한 내용이 실제 화면·자료에 근거한 것인지, 없는 내용을 지어내지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

Claude가 지금 내 화면을 보고 정확한 위치를 가리켜 줍니다.

스크린샷을 직접 붙여넣는 것도 됩니다:
- Mac: `Cmd + Shift + 4` → 드래그 → 사이드 패널에 붙여넣기
- Windows: `Win + Shift + S` → 드래그 → 사이드 패널에 붙여넣기

---

## 실전 예시

### DNS 설정 화면

가비아 DNS 관리 화면을 열고 사이드 패널에서:

<div class="prompt-box not-prose" data-prompt="4-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 4-2</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[화면 공유 후] "Vercel이 A 레코드에 76.76.21.21을 넣으라고 했는데, 이 화면에서 어디를 눌러야 해?"

[검수] 끝나면 요청한 결과가 실제로 나왔는지, 빠진 항목은 없는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

### 구글 서치 콘솔 처음 설정

<div class="prompt-box not-prose" data-prompt="4-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 4-3</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[화면 공유 후] "도메인 속성을 추가하고 싶어. 이 화면에서 다음 단계는 뭐야?"

[검수] 끝나면 배포된 주소를 직접 열어 새 내용이 실제로 보이는지, 옛 화면이 남아 있지 않은지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

### Vercel 프로젝트 설정

> "Analytics 탭을 찾고 싶은데 현재 화면에서 어디에 있어? [화면 공유]"

### 네이버 서치 어드바이저

> "사이트맵 제출 메뉴를 찾고 있어. [화면 공유]"

---

## Extension vs Aside Browser 선택 기준

```
평소 Chrome으로 작업 중 + 빠르게 한 가지 질문
    → Chrome Extension 사이드 패널

Claude Code 앱에서 작업 중 + 자동화 작업 연속 실행
    → Aside Browser + Computer Use
```

---

::: practice
**실습 미션 — 낯선 화면에서 "여기서 뭐 눌러?" 물어보기**

- [ ] Chrome에 Claude 확장을 설치했고, 주소창 오른쪽에 Claude 아이콘이 **보인다**
- [ ] 아무 사이트(예: 쇼핑몰 상품 페이지)에서 아이콘을 눌러 사이드 패널을 열었다
- [ ] 화면 공유 후 "이 화면에서 가장 눈에 띄는 버튼 3개가 뭐야?"라고 물었다
- [ ] Claude가 말한 버튼 3개가 실제 화면에 있는지 눈으로 확인했다
- [ ] (선택) 평소 어려웠던 설정 화면(DNS·서치 콘솔 등)에서 "다음에 어디를 눌러?"를 물어 안내대로 한 단계 진행했다
:::

---

## 오늘의 체크리스트

- [ ] Chrome Extension을 설치했다
- [ ] 사이드 패널을 열었다
- [ ] 화면을 공유해서 Claude에게 특정 UI 위치를 물어봤다
- [ ] 복잡한 설정 페이지에서 Extension의 도움을 받아 완료했다

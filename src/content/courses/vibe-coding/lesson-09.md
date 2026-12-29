---
number: 9
title: CLAUDE.md
subtitle: AI에게 프로젝트의 규칙을 알려주는 설명서
goal: 프로젝트 규칙 파일을 만들어 AI가 매 대화마다 같은 맥락과 원칙을 따르게 만듭니다.
minutes: 30
part: 2부 · 기획과 프롬프트
---

## 매번 같은 말을 반복하고 있다면

8강까지 오면서 이런 말을 몇 번이나 했을 겁니다.

- "다른 파일은 건드리지 마"
- "한국어로 설명해줘"
- "Tailwind로 스타일해줘"
- "PLAN.md 참고해줘"

AI 코딩 도구는 대화가 새로 시작되면 이전 대화를 잊습니다. 그래서 프로젝트 폴더에 **규칙 파일**을 두면, 도구가 매번 자동으로 읽고 시작합니다. Claude Code는 `CLAUDE.md`, 다른 도구는 `AGENTS.md`나 `.cursorrules` 같은 이름을 씁니다. 역할은 같습니다: **신입 동료에게 주는 온보딩 문서**.

## 무엇을 적나요?

신입 개발자가 첫날 물어볼 것들을 적으면 됩니다.

### 1. 이 프로젝트가 뭔지
```markdown
# my-service

1인 가구 직장인을 위한 냉장고 재료 기반 저녁 메뉴 추천 서비스.
자세한 기획은 PLAN.md 참고.
```

### 2. 기술 스택
```markdown
## 기술
- Next.js (App Router), TypeScript, Tailwind CSS
- 데이터: (12강에서 추가)
- 배포: Vercel, main 브랜치(기본 작업 줄기)에 push하면 자동 배포
```

### 3. 작업 규칙
```markdown
## 작업 규칙
- 요청한 파일만 수정한다. 다른 파일을 고쳐야 하면 먼저 물어본다.
- 새 라이브러리 설치가 필요하면 이유를 설명하고 허락을 받는다.
- 기능 하나가 끝나면 브라우저에서 확인하는 방법을 3단계로 알려준다.
- 설명은 한국어로, 짧게, 코드 먼저.
```

### 4. 하지 말 것
```markdown
## 하지 말 것
- PLAN.md의 "안 만들 것"에 있는 기능을 추가하지 않는다.
- .env 파일의 내용을 출력하거나 코드에 복사하지 않는다.
- 테스트 목적으로 실제 데이터를 삭제하지 않는다.
```

### 5. 자주 쓰는 명령
```markdown
## 명령
- 개발 서버: npm run dev
- 빌드 확인: npm run build
```

## 따라하기: 내 CLAUDE.md 만들기

AI에게 시키세요.

<div class="prompt-box not-prose" data-prompt="9-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 9-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"PLAN.md를 읽고, 이 프로젝트의 CLAUDE.md를 만들어줘. 항목은 '프로젝트 소개, 기술, 작업 규칙, 하지 말 것, 명령' 5개. 작업 규칙에는 '요청한 파일만 수정', '새 라이브러리는 허락 후 설치', '완료 후 확인 방법 3단계 안내', '한국어로 짧게'를 넣어줘."

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>

만들어진 파일을 **직접 읽어보고** 고치세요. 이 파일만큼은 여러분이 내용을 다 알아야 합니다.

**확인:** VS Code 탐색기에 `CLAUDE.md`가 생겼고, 열면 다섯 제목이 보입니다. 모르는 줄은 AI에게 "이 줄이 무슨 뜻이야?"라고 물어보세요.

## 효과 확인하기

새 대화를 시작하고 규칙을 전혀 언급하지 않은 채 요청해보세요.

<div class="prompt-box not-prose" data-prompt="9-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 9-2</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"메뉴 카드 컴포넌트 만들어줘."

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>

AI가 알아서 한국어로 짧게 설명하고, 다른 파일을 안 건드리고, 확인 방법을 알려주면 성공입니다.

::: practice
- [ ] VS Code 탐색기에서 프로젝트 맨 위에 `CLAUDE.md`가 보인다
- [ ] CLAUDE.md를 직접 읽고 한 줄 이상 내 말로 고쳤다
- [ ] 새 대화에서 규칙을 말하지 않았는데도 답이 한국어·짧게·확인 방법 포함으로 왔다
- [ ] "요청한 파일만 수정"이 지켜졌는지 비교 화면에서 바뀐 파일 수를 세어봤다
:::

## 키워 나가기

CLAUDE.md는 한 번 쓰고 끝이 아닙니다. AI가 같은 실수를 두 번 하면 그때마다 한 줄 추가하세요.

- AI가 자꾸 영어 주석을 달면 → "주석은 한국어로"
- AI가 자꾸 `any` 타입(타입 검사를 끄는 느슨한 표시)을 쓰면 → "TypeScript any 사용 금지"
- AI가 파일을 이상한 폴더에 만들면 → "컴포넌트는 src/components/ 에"

3주 뒤 이 파일은 여러분 프로젝트의 가장 귀한 문서가 되어 있을 겁니다.

## 오늘의 체크리스트

직접 해보고 **눈으로 확인한 것만** 체크하세요.

::: practice
- [ ] 프로젝트 루트에 규칙 파일(`CLAUDE.md`)이 있다
- [ ] 내용을 직접 읽고 한 줄 이상 고쳤다
- [ ] 새 대화에서 규칙이 적용되는 것을 확인했다
- [ ] 커밋했다 (`git log`에서 내 커밋이 보인다)
:::

## 다음 강의

10강은 **수직 슬라이싱**. 큰 기능을 "한 입 크기"로 잘라 매일 하나씩 완성하는 법입니다.

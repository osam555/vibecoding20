---
number: 4
title: STEP 2 · 에이전트로 홈페이지 만들기
subtitle: 설계도를 에이전트에게 그대로 주고, 첫 시안을 받아 말로 고쳐요
goal: STEP 1에서 만든 설계도를 에이전트에게 전달해 첫 시안을 받고, 수정 요청을 한 번 이상 보내 화면이 바뀌는 것을 확인합니다.
minutes: 40
part: 2부 · 설계도와 제작
---

| 구분 | 내용 |
|---|---|
| **할 일** | 설계도를 에이전트에게 주고, 첫 시안을 받아 마음에 들 때까지 고치기 |
| **예상 소요 시간** | 40분 |
| **완료 확인 체크** | 에이전트가 만든 첫 화면을 눈으로 보고, 수정 요청을 한 번 이상 보내 화면이 바뀌는 것을 확인했다 |

## 에이전트는 이렇게 일해요

- 에이전트(뮤즈·피클 등)에게 설계도를 주면 파일을 만들고, 화면을 보여 주고, "이렇게 바꿀까요?"라고 물어봐요.
- 내가 할 일은 **읽고, 허용하고, 고쳐 달라고 말하기** 세 가지예요. 코드는 몰라도 돼요.

## 1단계. 에이전트 새 대화 열기

에이전트 앱을 열고 **새 대화**를 시작해요. 이미 다른 대화가 있어도 새 대화로 시작하는 게 깔끔해요.

## 2단계. 설계도 붙여넣고 보내기

STEP 1에서 만든 완성형 프롬프트를 아래 틀의 `[ ]` 자리에 그대로 붙여넣고 보내요.

<div class="prompt-box not-prose" data-prompt="4-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 4-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

아래는 내 홈페이지 설계도야. 이 내용 그대로 한 페이지 홈페이지를 만들어줘.  
나는 코딩을 모르는 왕초보야. 쉬운 말로 설명해 주고, 다 만들면 어떤 파일을 만들었는지와 화면을 볼 수 있는 방법을 알려줘.  
[여기에 STEP 1에서 완성한 프롬프트를 붙여넣기]  

</div>
</div>

- 에이전트가 만드는 데 몇 분 걸릴 수 있어요. "만드는 중" 표시가 보이면 기다려요.
- 파일을 만들거나 프로그램을 설치하겠다고 **허용**을 물어보면, 무엇을 하려는지 읽고 괜찮으면 허용해요. 모르겠으면 "무슨 일이야?"라고 물어봐요.
- 에이전트가 "Next.js 같은 도구로 만들겠다"고 하면, 초보자는 "한 파일짜리 간단한 홈페이지(index.html)로 해줘"라고 말해도 돼요. 그 편이 STEP 3 배포(끌어다 놓기)가 쉬워요.

## 3단계. 첫 시안 보기

- 에이전트가 화면(스크린샷)이나 미리보기 링크를 보여 줘요. 직접 열어 봐요.
- **확인할 것**: 제목·한 줄 소개가 맨 위에 있나요? 섹션이 설계도 순서대로 있나요? 빠진 내용은 없나요? 글자가 읽기 편한가요?

## 4단계. 수정 요청하기 — 한 번에 한 가지씩

마음에 안 드는 부분은 **어떤 부분을 어떻게** 바꿀지 말로 하면 돼요. 아래 예시 문장을 그대로 복사해 `[ ]`만 바꿔 보내도 돼요.

<div class="prompt-box not-prose" data-prompt="4-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 4-2</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

· "맨 위 제목을 두 배로 크게 해줘. 나머지는 그대로 둬."  
· "배경색을 좀 더 따뜻하게 바꿔줘. 베이지랑 갈색 계열로."  
· "글씨가 너무 작아요. 본문을 폰에서 읽기 편하게 조금만 키워줘."  
· "대표 메뉴를 맨 위 소개 바로 아래로 옮겨줘. 다른 부분은 건드리지 마."  
· "맨 아래 연락처는 전화번호 대신 이메일만 남겨줘."  
· "방금 바꾼 게 마음에 안 들어요. 바꾸기 전으로 되돌려줘."  

</div>
</div>

> 💡 **수정 요청 잘하는 세 가지**
> - **한 번에 한 가지**만 부탁해요. "색 바꾸고 글씨도 키우고 사진도 넣어줘"보다 하나씩이 결과가 좋아요.
> - **"나머지는 그대로 둬"**라고 덧붙이면 엉뚱한 곳이 바뀌지 않아요.
> - **"원래대로 돌려줘"**라고 하면 되돌릴 수 있어요. 마음에 들 때까지 서너 번 고치면 충분해요.

## 5단계. 마음에 들면 "잠깐!" — 대화는 닫지 마세요

- 지금 화면이 마음에 들어도 **대화를 닫지 말고** 그대로 둬요. STEP 3에서 **같은 대화에 이어서** "Vercel로 배포할 수 있게 파일을 정리해줘"라고 말할 거예요.
- 마음에 드는 화면은 스크린샷으로 찍어 둬요. STEP 3에서 쓸 수 있게, 에이전트가 만든 파일을 어떻게 내려받는지도 물어봐 둬요.

::: practice
- [ ] 에이전트에게 설계도를 붙여넣고 첫 시안을 받았다
- [ ] 첫 화면을 눈으로 확인하고 설계도와 다른 점을 찾았다
- [ ] 수정 요청을 한 번 이상 보내 화면이 바뀌는 것을 확인했다
- [ ] 마음에 드는 화면을 스크린샷으로 남겼다
:::

## 막히면

- 에이전트가 아무것도 안 해요: 화면에 "허용"이나 "확인"을 기다리는 안내가 있는지 봐요.
- 결과가 이상해요: "설계도의 ○○이 빠졌어요. 다시 넣어 줘"라고 구체적으로 말해요.
- 더 보기: [자주 막히는 포인트 FAQ](/lectures/agent-homepage/lesson-07)

---

<small>에이전트 앱마다 화면과 버튼 이름이 달라요(확인일 2026-12-19). 더 읽기: [프롬프트 패턴](/basics/vibe-prompt-patterns)</small>

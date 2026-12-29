---
number: 7
title: 좋은 프롬프트의 기술
subtitle: 구체적으로, 하나만, 하지 말 것을 말하세요
goal: 나쁜 요청을 좋은 요청으로 고치는 4가지 원칙을 익히고 내 프로젝트의 첫 요청문을 작성합니다.
minutes: 30
part: 2부 · 기획과 프롬프트
---

## 같은 AI, 다른 결과

아래 두 요청은 같은 AI에게 보냈지만 결과가 완전히 다릅니다.

<div class="prompt-box not-prose" data-prompt="7-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 7-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

❌ "재료 입력하는 거 만들어줘"

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>

<div class="prompt-box not-prose" data-prompt="7-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 7-2</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

✅ "재료를 입력하는 화면을 만들어줘.
- 텍스트 입력창 하나와 '추가' 버튼
- 추가하면 아래에 재료가 목록으로 쌓이고, 각 항목 옆에 삭제(×) 버튼
- 재료가 0개면 '추천받기' 버튼은 비활성화
- 스타일은 아직 신경 쓰지 말고 동작만
- 다른 파일은 건드리지 말고 `IngredientInput` 컴포넌트 하나만 만들어줘"

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>

첫 번째는 AI가 스무 가지를 추측해야 합니다. 두 번째는 추측할 게 없습니다.

### 직접 비교해보기

Claude 채팅(또는 Code 탭 계획 모드)에 ❌ 요청과 ✅ 요청을 **각각 새 대화에서** 보내보세요. 코드를 이해할 필요는 없고, 결과가 얼마나 다른지만 눈으로 보면 됩니다.

::: practice
- [ ] ❌ 요청의 답에서 AI가 임의로 정한 것(색, 위치, 기능)을 2개 찾아 적었다
- [ ] ✅ 요청의 답이 내가 쓴 조건(× 버튼, 비활성 버튼 등)을 빠짐없이 지켰는지 하나씩 대조했다
- [ ] 두 결과의 차이를 한 줄로 적었다
:::

## 원칙 1: 구체적으로

AI는 여러분 머릿속을 못 봅니다. "예쁘게", "적당히", "잘"은 정보가 0입니다.

| 모호한 말 | 구체적인 말 |
|---|---|
| 예쁘게 | 배경은 흰색, 버튼은 초록색(#2f8f5b), 모서리 둥글게 |
| 빠르게 | 목록이 100개여도 스크롤이 끊기지 않게 |
| 저장되게 | 브라우저를 닫았다 열어도 목록이 남아 있게 |
| 에러 처리해줘 | 입력이 비어 있으면 빨간 글씨로 "재료를 입력하세요" 표시 |

**팁**: 무엇을 원하는지 모르겠으면 "어떻게 할 수 있는지 선택지 3개를 먼저 알려줘, 아직 코드는 쓰지 마"라고 하세요.

## 원칙 2: 한 번에 하나만

"재료 입력하고, 추천받고, 저장까지 되게 해줘"는 세 가지 요청입니다. AI가 한 번에 셋을 하면 어디서 잘못됐는지 찾기 어렵고, 되돌릴 때 잘 된 것까지 날아갑니다.

**한 요청 = 한 기능 = 한 커밋.** 이게 10강 "수직 슬라이싱"의 토대입니다.

## 원칙 3: 하지 말 것을 말하기

AI는 친절해서 시키지 않은 것까지 합니다. 막아야 합니다.

- "다른 파일은 수정하지 마"
- "새 라이브러리는 설치하지 마"
- "기존 스타일은 그대로 두고"
- "설명은 짧게, 코드 먼저"

6강의 "안 만들 것" 목록이 여기서 재활용됩니다.

## 원칙 4: 확인 기준을 같이 주기

"다 됐어"라는 AI의 말을 믿지 마세요. 어떻게 확인할지 요청에 포함시키면 AI도 그 기준에 맞춰 작업합니다.

<div class="prompt-box not-prose" data-prompt="7-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 7-3</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"완료되면, 내가 브라우저에서 무엇을 클릭해서 어떻게 확인하면 되는지 3단계로 알려줘."

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>

## 요청문 템플릿

```
[무엇을] ___를 만들어줘 / 고쳐줘.

[상세]
- 
- 
- 

[하지 말 것]
- 다른 파일은 건드리지 마
- 

[확인 방법]
완료되면 확인하는 방법을 알려줘.
```

이 템플릿을 `PROMPT_TEMPLATE.md`로 저장해두고 복사해서 쓰세요.

## 따라하기: 내 프로젝트의 첫 요청 쓰기

`PLAN.md`의 핵심 기능 1번을 골라 위 템플릿으로 요청문을 씁니다. **아직 AI에게 보내지 마세요.** 8강에서 프로젝트를 만든 뒤에 보냅니다.

쓰고 나서 스스로 점검:
- 이 요청을 처음 보는 사람이 읽어도 무엇을 만들라는 건지 알 수 있는가?
- 기능이 하나인가?
- 하지 말 것이 있는가?

## 오늘의 체크리스트

직접 해보고 **눈으로 확인한 것만** 체크하세요.

::: practice
- [ ] 4가지 원칙(구체적으로 / 하나만 / 하지 말 것 / 확인 기준)을 안 보고 말할 수 있다
- [ ] VS Code에 `PROMPT_TEMPLATE.md`가 저장돼 있다
- [ ] 핵심 기능 1번의 요청문을 템플릿으로 완성했고, 위 점검 3문항에 모두 "예"라고 답할 수 있다
:::

## 다음 강의

8강, 드디어 프로젝트를 만듭니다. 오늘 안에 인터넷 주소(URL)를 갖게 됩니다.

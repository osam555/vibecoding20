---
number: 5
title: 4단계 — 체크한 내용을 구글 시트로 옮기는 법
subtitle: 맨 아래 「체크 내용 시트 반영 요청」 버튼 한 번이면 돼요
goal: 폰에서 체크한 내용을 구글 시트로 옮겨, PC에서 한눈에 숫자를 세고 가족·직원과 함께 볼 수 있게 합니다.
minutes: 15
part: 3부 · 버튼 세 개와 구글 시트
---

## 폰의 체크와 구글 시트, 무엇이 다른가요?

| | 내 폰의 미니앱 | 구글 시트(컴퓨터에서도 열림) |
|---|---|---|
| 어디서 보나요 | 내 폰 (피클 앱 안) | 컴퓨터, 태블릿, 다른 사람과 함께 |
| 무엇에 좋나요 | 손끝으로 바로 누르기 | 한눈에 표로 세어 보기, 인쇄하기 |
| 누가 보나요 | 나만 | 내가 허락한 사람과 함께 |
| 저장 | 누르는 순간 자동 | 버튼을 눌러 옮긴 뒤 저장 |

**둘 다 있어야 편합니다.** 폰에서 누르고, PC에서 한눈에 셈하는 거죠.

## 옮기는 방법 — 순서대로 다섯 번

<figure style="margin:1.25rem auto;max-width:360px">
<img src="/images/lectures/miniapp-crm/04-sheet-flow.webp" alt="버튼 하나만 누르면 구글 시트에 자동 반영 — 폰으로 체크하고 PC 시트로 한눈에 집계" style="width:100%;height:auto;display:block;border-radius:12px;border:1px solid var(--line)" loading="lazy" />
<figcaption style="margin-top:.5rem;text-align:center;font-size:.85rem;color:var(--muted)">폰에서 체크하면 → 버튼 한 번 → 구글 시트에 줄줄이 옮겨집니다</figcaption>
</figure>

<figure style="margin:1.25rem auto;max-width:560px">
<img src="/images/lectures/miniapp-crm/04-sheet-button-closeup.webp" alt="입장·답장을 체크한 아래에 있는 「체크 내용 시트 반영 요청」 버튼" style="width:100%;height:auto;display:block;border-radius:12px;border:1px solid var(--line)" loading="lazy" />
<figcaption style="margin-top:.5rem;text-align:center;font-size:.85rem;color:var(--muted)">목록 맨 아래, 이 큰 버튼이 「체크 내용 시트 반영 요청」입니다</figcaption>
</figure>

1. 미니앱 화면을 **맨 아래까지** 내립니다.
2. 맨 아래에 있는 **「체크 내용 시트 반영 요청」 버튼**을 누릅니다.
3. 피클에게 보낼 말이 적힌 창이 뜹니다 — "카톡 발송 현황판에서 내가 체크한 내용을 구글 시트에도 반영해 주세요."
4. 말을 고치지 말고 그대로 **보내기**를 누릅니다.
5. 피클이 "반영했어요"라고 답하면, 구글 시트를 열어 확인합니다.

## 구글 시트에는 이렇게 들어갑니다

| 구분 | 이름 | 발송 | 입장 | 답장 | 제외 |
|---|---|---|---|---|---|
| 단톡방 | 예시 모임 | 완료 | ✓ | ✓ | — |
| 1:1 | 이○○ 고객 | 완료 | — | ✓ | — |
| 단톡방 | 예시 과정 1기 | 완료 | ✓ | — | — |

체크한 곳에는 **✓ 표시**가 들어가고, 비어 있는 곳은 **— 표시**로 남습니다. 이 표만 보면 "누가 들어왔고 누가 답장했는지"가 한눈에 보입니다.

## 버튼이 잘 안 눌릴 때는

그냥 피클 채팅창에 아래 문장을 복사해서 보내도 똑같이 옮겨 줍니다.

<div class="prompt-box not-prose" data-prompt="5-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 5-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

카톡 발송 현황판에서 내가 체크한 내용을 구글 시트에도 반영해 주세요.  
반영한 뒤에는 몇 건이 옮겨졌는지 한 줄로 알려 주세요.

[입력] 자료: [고객 명단·연락처·최근 연락 내용을 붙여넣기, 개인정보는 가리고] / 목표: [예: 신년 인사 대상 추리기]
[출력] 표로 정리해줘. 칸은 이름·구분·다음 행동·보낼 문구로 하고, 확인이 필요한 사람은 따로 표시해줘.

</div>
</div>

<div class="tip-box"><div class="tip-box-title">✅ 옮긴 뒤에 꼭 확인하세요</div>피클이 "반영했어요"라고 해도, <strong>구글 시트를 직접 열어 맨 아래 줄까지 한 번 훑어보세요.</strong> 빠진 사람이 보이면 "○○이 빠졌어요. 다시 확인해 줘"라고 한 줄 보내면 됩니다. 확인하는 습관이 제일 안전합니다.</div>

<div class="help-box"><div class="help-box-title">⚠️ 구글 시트도 내 소중한 명단입니다</div>시트를 다른 사람과 함께 보려면 구글 시트 화면 오른쪽 위의 <strong>공유</strong> 버튼으로 <strong>보기만 가능</strong>하게 주는 것이 안전합니다. 주소를 아무에게나 보내지 마세요.</div>

<div class="tip-box"><div class="tip-box-title">✅ 이 강에서 해야 할 일</div><ol style="margin:0;padding-left:1.2rem;line-height:1.9"><li><strong>STEP 1.</strong> 미니앱 맨 아래로 내려 큰 버튼을 찾는다</li><li><strong>STEP 2.</strong> 「체크 내용 시트 반영 요청」을 눌러 그대로 보낸다</li><li><strong>STEP 3.</strong> 구글 시트를 열어 ✓ 표시를 확인한다</li></ol></div>

## 오늘의 체크리스트

- [ ] 미니앱 맨 아래의 「체크 내용 시트 반영 요청」 버튼을 찾았다
- [ ] 버튼을 눌러 그대로 보내 봤다
- [ ] 구글 시트에 들어간 표(구분·이름·발송·입장·답장·제외)를 확인했다
- [ ] 시트 공유는 '보기만 가능'으로 준다는 것을 기억한다

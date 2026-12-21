---
number: 6
title: 복사해서 바로 쓰는 프롬프트 3개
subtitle: 내 카톡에서 바로 따라 할 수 있는 한 줄 지시 템플릿
goal: 리스트업·정제·순차 발송을 한 줄 지시로 옮길 수 있도록, 그대로 복사해 쓰는 프롬프트 3개를 익힙니다.
minutes: 20
part: 4부 · 프롬프트와 운영
---

## 쓰는 방법

- `[대괄호]` 안만 내 상황으로 바꿔서 피클에게 붙여넣습니다.
- 한 번에 다 시키지 말고, 1번 → 결과 확인 → 2번 → 결과 확인 → 3번 순서로 진행합니다.
- 각 단계 사이에 **아직 보내지 마**를 꼭 넣습니다.

## 프롬프트 1 — 전수 리스트업 (읽기 전용)

<div class="prompt-box not-prose" data-prompt="6-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 6-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

내 카카오톡에서 [강사과정 · 강사1기 · 강사2기 · 강사3기 · 강사관리 · 강사관심 · 프로강사 · 대충영어 특강] 키워드로 대화방과 친구를 전수 검색해 줘.  
메시지는 절대 보내지 말고 검색·열람만 해.  
결과는 ① 강사과정·파트너 단톡방 ② 검색으로 이름·인원만 보인 방 ③ 1:1 친구·대화방으로 나눠서, 방 이름·인원·최근 대화일을 표로 정리해 줘.  
이름이 비슷하거나 누구인지 모호한 방은 임의로 판단하지 말고 후보로 표시해 줘.

</div>
</div>

## 프롬프트 2 — 안전장치로 명단 정제

<div class="prompt-box not-prose" data-prompt="6-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 6-2</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

위 리스트업 결과에서 발송 전에 다음 3가지를 확인해서 정리해 줘.  
1) 같은 이름이 두 번 나오면 방 종류·상태메시지·최근 대화를 대조해서 같은 사람인지 다른 사람인지 표시해 줘. 확정할 수 없으면 임의로 보내지 말고 "확인 필요"로 남겨 줘.  
2) 방을 열었을 때 최근 말풍선에 오늘 보낸 문구([오늘 보낸 문구의 고유 단어])가 있으면 "오늘 기발송"으로 표시해 줘.  
3) 인원이 1명(본인만)인 방과 1:1 대화방은 그룹 발송 목록에서 빼 줘.  
결과는 "발송 후보"와 "제외" 두 표로 나눠서 보여 줘. 아직 아무것도 보내지 마.

</div>
</div>

## 프롬프트 3 — 승인 문구로 순차 발송

<div class="prompt-box not-prose" data-prompt="6-3" data-level="intermediate">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 6-3</span><span class="prompt-level prompt-level-intermediate">🟡 중급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

내가 승인한 아래 문구를 "발송 후보" 목록의 방과 사람에게 한 곳당 한 번씩만 순서대로 보내 줘.  
문구는 한 글자도 바꾸지 말고 그대로 보내.  
[여기에 승인한 안내 문구를 그대로 붙여넣기]  
규칙:  
- 발송 사이에 2~3초 이상 간격을 두고, 매 건마다 성공·스킵·실패를 기록해 줘.  
- 보내기 전에 최근 말풍선에서 오늘 이미 보낸 흔적이 있으면 건너뛰어 줘.  
- 화면이 다른 창에 가려 실패하면 그 건은 건너뛰고, 나중에 다시 시도해 줘.  
- 30건마다 "발송 N건 · 스킵 M건 · 실패 K건"으로 중간 보고해 줘.  
- 끝나면 성공·스킵·실패 표로 보고하고, 전용 폰을 원래 상태로 돌려놔 줘.

</div>
</div>

## 프롬프트를 고칠 때 기억할 것

- 문구는 대괄호 안에 그대로 넣고, "변형하지 마"를 붙입니다.
- 대상이 모호하면 "임의로 보내지 말고 후보로 보고해"를 붙입니다.
- 한 번에 100곳을 다 시키기보다 "먼저 3곳만 시험"으로 시작합니다.
- 결과는 "성공·스킵·실패 표"로 받습니다.

## 이 강좌의 프롬프트 모아보기

이 강의 프롬프트 3개는 강좌 페이지 위쪽의 **📋 프롬프트 모아보기**에서도 복사할 수 있습니다.

## 오늘의 체크리스트

- [ ] `[대괄호]`를 내 키워드·문구로 바꿨다
- [ ] 단계마다 "아직 보내지 마"를 확인했다
- [ ] 먼저 3곳만 시험 발송했다
- [ ] 결과를 표로 받았다

---

<small>프롬프트의 `[대괄호]` 자리는 내 상황에 맞게 바꿔서 쓰세요. 발송은 사람이 승인한 문구로만 진행합니다.</small>

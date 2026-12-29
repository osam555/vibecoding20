---
number: 6
title: 5단계 — 우리 가게·지인 신년 인사에 응용하는 법
subtitle: 복사해서 바로 쓰는 프롬프트 3종 — 자영업자 예약·단골용 / 지인 신년 인사·명절 안부용 / 동창회·모임 연락망용
goal: 이 미니앱을 내 업무와 생활에 맞게 바꿔 쓸 수 있도록, 세 가지 상황의 주문 문장을 그대로 복사해 적용합니다.
minutes: 20
part: 4부 · 우리 가게와 신년 인사
---

## 같은 미니앱, 쓰임새는 훨씬 넓습니다

<figure style="margin:1.25rem auto;max-width:360px">
<img src="/images/lectures/miniapp-crm/05-usage.webp" alt="미용실·학원·식당·1인 강사 어디든 통합니다 — 예약 확인, 단골 등급, 재방문 알림, 미답장 추적" style="width:100%;height:auto;display:block;border-radius:12px;border:1px solid var(--line)" loading="lazy" />
<figcaption style="margin-top:.5rem;text-align:center;font-size:.85rem;color:var(--muted)">자영업자 고객관리뿐 아니라 지인 신년 인사·명절 안부·연락 챙기기에도 그대로!</figcaption>
</figure>

| 상황 | 이렇게 바꿔 쓰세요 | 버튼 세 개의 이름 |
|---|---|---|
| 미용실·식당·학원·1인 강사 | 예약 확인 · 단골 관리 · 재방문 알림 · 미답장 추적 | 예약확인 · 재방문 · 제외 |
| 지인 신년 인사 · 명절 안부 | 인사 보낸 사람 · 답장 온 사람 · 챙길 사람 | 답장 · 안부확인 · 제외 |
| 동창회 · 모임 · 동호회 | 참석 여부 · 공지에 답한 사람 · 연락망 정리 | 참석 · 답장 · 제외 |

## 프롬프트 1 — 자영업자 예약·단골용

<div class="prompt-box not-prose" data-prompt="6-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 6-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

이번 달 내 가게(학원)에 예약·문의가 있었던 고객 명단으로 「고객 관리 현황판」 미니앱을 만들어 줘.  
화면에는 ① 전체·예약·단골·신규 필터 버튼 ② 이름·메모를 바로 찾는 검색창 ③ 고객마다 「예약확인 · 재방문 · 제외」 체크 버튼을 넣어 줘.  
체크한 내용은 자동 저장되고, 맨 아래 「체크 내용 시트 반영 요청」 버튼을 누르면 구글 시트의 구분 / 이름 / 예약확인 / 재방문 / 제외 줄에 옮겨 줘.

[입력] 자료: [고객 명단·연락처·최근 연락 내용을 붙여넣기, 개인정보는 가리고] / 목표: [예: 신년 인사 대상 추리기]
[출력] 표로 정리해줘. 칸은 이름·구분·다음 행동·보낼 문구로 하고, 확인이 필요한 사람은 따로 표시해줘.

</div>
</div>

## 프롬프트 2 — 지인 신년 인사·명절 안부용

<div class="prompt-box not-prose" data-prompt="6-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 6-2</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

내가 신년 인사(명절 안내)를 보낸 지인 명단으로 「새해 인사 현황판」 미니앱을 만들어 줘.  
화면에는 ① 전체·가족·친구·모임별 필터 버튼 ② 이름·관계·메모 검색창 ③ 한 사람마다 「답장 · 안부확인 · 제외」 체크 버튼을 넣어 줘.  
답장이 온 사람만 따로 모아 볼 수 있게 해 주고, 맨 아래 「체크 내용 시트 반영 요청」 버튼을 누르면 구글 시트에 옮겨 줘.

[입력] 자료: [고객 명단·연락처·최근 연락 내용을 붙여넣기, 개인정보는 가리고] / 목표: [예: 신년 인사 대상 추리기]
[출력] 표로 정리해줘. 칸은 이름·구분·다음 행동·보낼 문구로 하고, 확인이 필요한 사람은 따로 표시해줘.

</div>
</div>

## 프롬프트 3 — 동창회·모임 연락망용

<div class="prompt-box not-prose" data-prompt="6-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 6-3</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

동창회·모임 회원 연락망 정리용 「모임 연락 현황판」 미니앱을 만들어 줘.  
화면에는 ① 전체·참석·불참·미정 필터 버튼 ② 이름·기수·지역 검색창 ③ 한 사람마다 「참석 · 답장 · 제외」 체크 버튼을 넣어 줘.  
정기 모임 공지나 회비 안내를 보낸 뒤 누가 답했는지 체크해서, 맨 아래 「체크 내용 시트 반영 요청」 버튼으로 구글 시트에 모아 줘.

[입력] 자료: [고객 명단·연락처·최근 연락 내용을 붙여넣기, 개인정보는 가리고] / 목표: [예: 신년 인사 대상 추리기]
[출력] 표로 정리해줘. 칸은 이름·구분·다음 행동·보낼 문구로 하고, 확인이 필요한 사람은 따로 표시해줘.

</div>
</div>

## 내 상황에 맞게 한 줄만 바꿔 보세요

- 단어만 바꾸면 내 업종에 딱 맞습니다 — 「예약확인」을 「수리완료」로, 「재방문」을 「정기점검」으로.
- "전화번호는 넣지 말고 이름과 메모만 넣어 줘"라고 꼭 덧붙이세요.
- "색을 더 진하게 해 줘", "글씨를 더 크게 해 줘"처럼 보기 편하게 고쳐 달라고 해도 됩니다.

<div class="help-box"><div class="help-box-title">⚠️ 인사와 안내를 보낼 때 지켜 주세요</div>내가 아는 사람에게만 보냅니다. 광고·홍보 문구를 보낼 때는 '광고' 표시와 받는 분의 동의 등 지켜야 할 선을 꼭 확인하세요. 받기 싫다고 하시는 분은 <strong>제외</strong>로 표시하고 다시 보내지 않습니다.</div>

<div class="tip-box"><div class="tip-box-title">✅ 이 강에서 해야 할 일</div><ol style="margin:0;padding-left:1.2rem;line-height:1.9"><li><strong>STEP 1.</strong> 세 프롬프트 중 내 상황에 맞는 것 하나를 고른다</li><li><strong>STEP 2.</strong> 📋 버튼으로 복사해 피클에게 보낸다</li><li><strong>STEP 3.</strong> 내 명단을 붙여넣고, 버튼 이름 한 군데를 내 상황에 맞게 바꾼다</li></ol></div>

## 오늘의 체크리스트

- [ ] 자영업자 예약·단골용 프롬프트를 복사해 보았다
- [ ] 지인 신년 인사·명절 안부용 프롬프트를 복사해 보았다
- [ ] 동창회·모임 연락망용 프롬프트를 복사해 보았다
- [ ] 전화번호·주소는 명단에 넣지 않기로 했다
- [ ] 받기 싫은 분은 '제외'로 표시하고 다시 보내지 않기로 했다

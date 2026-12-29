---
number: 1
title: 큰 그림 — 책 한 권이 쇼츠 루틴이 되기까지
subtitle: 발췌, 제작, 발송, 측정 한 바퀴
goal: 책 발간 후 쇼츠 홍보가 어떤 단계로 돌아가는지 이해하고, 내 책만 쓴다는 저작권 원칙과 사람이 확인할 지점을 정합니다.
minutes: 25
part: 1부 · 발췌
---

## 책을 냈다고 끝이 아니에요

책이 나온 뒤 가장 어려운 일은 "꾸준히 알리기"예요. 매일 홍보 글을 새로 쓰고 영상을 만들면 금방 지쳐요. 그런데 책에는 이미 쓴 문장이 수백 개 있어요. 그중에서 짧게 보여 줄 만한 한 문장을 골라 쇼츠(짧은 세로 영상)로 만들고, 정해진 요일에 내보내는 루틴으로 바꾸는 것이 이 과정이에요.

## 네 단계 한 바퀴

```
① 발췌   →   ② 제작   →   ③ 발송   →   ④ 측정
책 원고에서     자막 카드      유튜브 예약,    조회·클릭·
한 문장 뽑기    쇼츠 만들기    블로그·SNS,    구매 링크 보기
                              단톡방 안내
```

| 단계 | 하는 일 | 이 과정의 강 | 사람이 하는 것 |
|---|---|---|---|
| ① 발췌 | 원고에서 후보 뽑기, 대본 확정 | 2~4강 | 후보 고르기, 원문 대조 |
| ② 제작 | 카드, 음성, 영상 조립, 썸네일 | 5~7강 | 완성본 눈과 귀로 확인 |
| ③ 발송 | 유튜브 예약, 블로그·SNS, 단톡방 | 8~9강 | 예약·발송 확정 |
| ④ 측정 | 숫자 보고 다음 주에 반영 | 10강 | 무엇을 바꿀지 결정 |

클로드가 초안과 반복 작업을 맡고, 사람은 **고르는 일과 확정하는 일**을 맡아요. 이 분업이 이 과정 전체를 관통해요.

## 이미 있는 방법을 다시 써요

2부와 3부에서 쓰는 방법은 이 사이트에 이미 있어요. 새 기술을 만들지 않고 링크로 연결해요.

- 쇼츠 만들기: [쇼츠 자동화](/lectures/shorts), [영상 자동화](/lectures/video-automation)
- 블로그·SNS와 브라우저 조작: [Aside 업무 자동화](/lectures/aside), [SNS 배포 자동화](/lectures/sns), [네이버 블로그 자동화](/lectures/naver-blog)

이 과정에서 새로 다루는 것은 **책 홍보에 맞춘 차이점**이에요. 책 원고에서 뽑는 법, 영상 끝에 붙이는 표지·구매 링크 카드, 시리즈 번호, 그리고 단톡방 안내의 큰 그림이에요.

## 먼저 정하는 원칙 세 가지

**1. 내 책만 써요.** 내가 쓴 책 원고는 내 저작물이라 쇼츠로 발췌해도 괜찮아요. 공동 저자나 출판사와 계약한 책이라면 계약서에 홍보용 발췌 조건이 있는지 먼저 확인해요. **남의 책을 발췌해 영상으로 만드는 일은 이 과정에서 하지 않아요.**

**2. 보장하지 않아요.** 쇼츠를 올린다고 조회수나 판매가 늘어난다는 보장은 없어요. 이 과정은 루틴을 만들어 꾸준히 해 보고, 숫자를 보며 고치는 방법을 알려 줘요.

**3. 올리기 전에 사람이 봐요.** 영상 파일은 내가 직접 재생해서 확인하고, 업로드와 발송은 내가 확정해요. 처음에는 한 편, 한 채널로 시작해요.

## 처음 나오는 말 한 줄 풀이

- **쇼츠**: 세로로 보는 짧은 영상. 유튜브 도움말 기준으로 길이는 최대 3분이에요. 책 홍보용은 30~60초를 권해요.
- **후킹 문장**: 첫 3초 안에 "뒷이야기가 궁금해지게" 만드는 문장.
- **TTS**: 글을 읽어 주는 음성 합성. 더빙에 써요.
- **예약 업로드**: 영상을 미리 올려 두고 정해진 날짜·시각에 공개되게 하는 기능.

## 따라하기: 내 책 정보 한 장 적기

Code 탭을 열고 아무 폴더에서 이렇게 시켜 보세요.

> 내 책 홍보 쇼츠 프로젝트를 시작할 거야. `book-info.md` 파일을 만들고 아래를 채울 수 있게 빈칸 양식을 만들어줘: 책 제목, 부제, 한 줄 소개, 독자(누가 읽으면 좋은지), 구매 링크, 표지 이미지 파일 이름, 홍보에서 쓰지 말아야 할 표현(예: 효과 보장).

터미널로도 할 수 있어요. `claude`로 실행한 뒤 같은 문장을 입력해요. 양식이 만들어지면 내가 직접 칸을 채워요.

::: practice
- [ ] 네 단계(발췌·제작·발송·측정)를 보지 않고 종이에 적어 봤다
- [ ] `book-info.md`에 책 제목, 한 줄 소개, 구매 링크를 직접 적었다
- [ ] "내 책만 쓴다" 원칙을 읽고, 계약서에 발췌 조건이 있는지 확인할 책이 있으면 표시했다
:::

## 오늘의 체크리스트

- [ ] 네 단계와 사람이 확인할 지점을 말할 수 있다
- [ ] 2부·3부가 기존 과정 링크를 재사용한다는 것을 알았다
- [ ] `book-info.md`가 있다

## 다음 강의

2강에서 원고 파일을 작업 폴더에 넣고, 클로드가 지킬 규칙 파일을 만들어요.

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

초보자는 아래 순서대로 하나씩 쓰면 됩니다. 파란 상자의 **📋 복사 버튼**을 누르고 `[대괄호]` 부분만 내 내용으로 바꿔 보내세요. 한 단계가 끝나면 결과를 확인하고 다음으로 넘어가세요.

### STEP 1. 후보 뽑기

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 후보 뽑기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 이 강좌 실습을 돕는 도우미야.
[입력] 아래 지시에 필요한 내 자료: [자료 붙여넣기, 없으면 비워 둬]
[단계] 1) 내 책 원고에서 쇼츠 후보 10개를 뽑아줘. 후킹 문장, 장면, 쪽수를 함께 적어줘. 내 책만 사용해줘. 2) 단계마다 결과를 먼저 보여줘.
[출력] 표나 목록으로 보여줘. 칸 이름은 항목, 내용, 확인할 것으로 해줘.
[검수] 끝나면 틀린 곳과 확인 못 한 곳을 따로 적어줘. 바깥으로 나가는 일은 내 승인 뒤에만 해줘.

</div>
</div>

### STEP 2. 대본 확정

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 대본 확정</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 이 강좌 실습을 돕는 도우미야.
[입력] 아래 지시에 필요한 내 자료: [자료 붙여넣기, 없으면 비워 둬]
[단계] 1) 고른 후보를 30~60초 대본으로 다듬어줘. 원문과 대조해서 과장된 표현은 빼줘. 2) 단계마다 결과를 먼저 보여줘.
[출력] 표나 목록으로 보여줘. 칸 이름은 항목, 내용, 확인할 것으로 해줘.
[검수] 끝나면 틀린 곳과 확인 못 한 곳을 따로 적어줘. 바깥으로 나가는 일은 내 승인 뒤에만 해줘.

</div>
</div>

### STEP 3. 자막 카드 문구

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 자막 카드 문구</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 이 강좌 실습을 돕는 도우미야.
[입력] 아래 지시에 필요한 내 자료: [자료 붙여넣기, 없으면 비워 둬]
[단계] 1) 이 대본으로 자막 카드 문구를 만들어줘. 카드마다 큰 글자 한 줄, 마지막은 책 표지와 구매 링크 안내로 해줘. 2) 단계마다 결과를 먼저 보여줘.
[출력] 표나 목록으로 보여줘. 칸 이름은 항목, 내용, 확인할 것으로 해줘.
[검수] 끝나면 틀린 곳과 확인 못 한 곳을 따로 적어줘. 바깥으로 나가는 일은 내 승인 뒤에만 해줘.

</div>
</div>

### STEP 4. 제목·설명 만들기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 제목·설명 만들기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 이 강좌 실습을 돕는 도우미야.
[입력] 아래 지시에 필요한 내 자료: [자료 붙여넣기, 없으면 비워 둬]
[단계] 1) 이 쇼츠의 제목 후보 3개, 설명, 고정 댓글을 만들어줘. 구매 링크: [링크] 2) 단계마다 결과를 먼저 보여줘.
[출력] 표나 목록으로 보여줘. 칸 이름은 항목, 내용, 확인할 것으로 해줘.
[검수] 끝나면 틀린 곳과 확인 못 한 곳을 따로 적어줘. 바깥으로 나가는 일은 내 승인 뒤에만 해줘.

</div>
</div>

### STEP 5. 주간 루틴표

<div class="prompt-box not-prose" data-prompt="1-5" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-5 · 주간 루틴표</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 이 강좌 실습을 돕는 도우미야.
[입력] 아래 지시에 필요한 내 자료: [자료 붙여넣기, 없으면 비워 둬]
[단계] 1) 요일별 쇼츠 홍보 루틴표를 만들어줘. 조회·클릭을 기록하는 칸도 넣어줘. 2) 단계마다 결과를 먼저 보여줘.
[출력] 표나 목록으로 보여줘. 칸 이름은 항목, 내용, 확인할 것으로 해줘.
[검수] 끝나면 틀린 곳과 확인 못 한 곳을 따로 적어줘. 바깥으로 나가는 일은 내 승인 뒤에만 해줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

## 복사 프롬프트 — 내 책 정보 한 장 정리

아래 프롬프트를 복사해 AI에게 보내세요. 대괄호 안만 내 내용으로 바꾸세요.

```text
[역할] 너는 책 홍보 기획 도우미야.
[입력] 책 제목·한 줄 소개·독자·구매 링크 [예: 제목/소개/링크]
[단계] 1) 빈칸 양식을 만들어줘. 2) 내가 채운 내용을 한 장으로 정리해줘. 3) 홍보에서 쓰지 말 표현을 따로 적어줘.
[출력] book-info.md 양식과 채운 예시
[검수] 없는 정보는 지어내지 말고 [확인 필요]로 표시했는지 확인해줘.
```

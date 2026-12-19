---
number: 7
title: STEP 5 · 고칠 일이 생기면?
subtitle: 에이전트에게 수정 요청 → GitHub에 다시 올라감 → Vercel이 자동으로 다시 배포
goal: 수정 요청이 GitHub 업데이트를 거쳐 Vercel에 자동으로 다시 배포되는 흐름을 한 번 겪고, 오늘의 실습 목표(내 웹 주소 하나)를 확인합니다.
minutes: 20
part: 4부 · 고치고 막히면
---

| 구분 | 내용 |
|---|---|
| **할 일** | 에이전트에게 수정을 부탁하고 → GitHub에 다시 올라가고 → Vercel이 자동으로 다시 배포하는 흐름을 한 번 겪어 보기 |
| **예상 소요 시간** | 20분 |
| **완료 확인 체크** | 고친 내용이 내 `vercel.app` 주소에 1~2분 안에 반영됐다 |

## 한 줄 요약

> **에이전트에게 수정 요청 → GitHub에 다시 올리기 → Vercel이 자동으로 다시 배포 → 주소 새로고침**

한 번 연결해 두면 그다음부터는 이 순서만 반복하면 돼요. Vercel 설정을 다시 만질 필요가 없어요.

## 1단계. 에이전트에게 수정 부탁하기

- 새로 만들 필요 없이 **예전 대화**(홈페이지를 만든 대화)에 이어서 말해요. 대화를 잃어버렸다면 "전에 만든 내 홈페이지(GitHub 저장소 [저장소 주소])를 불러와서 고쳐 줘"라고 말해요.
- 아래처럼 말하면 돼요. `[ ]` 안만 바꿔요.

<div class="prompt-box not-prose" data-prompt="7-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 7-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

내 홈페이지를 이렇게 고쳐줘: [바꿀 내용 — 예: 메뉴에 "신메뉴 말차 라떼 5,500원" 한 줄 추가]  
고친 다음, 같은 GitHub 저장소에 다시 올려줘. 나머지는 그대로 둬.  

</div>
</div>

## 2단계. GitHub에 올라갔는지 확인하기

- github.com → 내 저장소 → 제일 위 **commits**(또는 파일 오른쪽의 시간 표시)를 눌러요.
- 방금 시각의 새 기록("Update ..." 등)이 맨 위에 있으면 다시 올라간 거예요.

## 3단계. Vercel이 알아서 다시 배포하기

- GitHub 저장소에 새 내용이 올라가면 Vercel이 **자동으로** 다시 배포를 시작해요.
- Vercel → 내 프로젝트 → **Deployments** 탭을 보면 제일 위에 새 배포가 "Building → Ready"로 바뀌어요. 보통 1~2분이면 끝나요.
- 끝난 뒤 `https://내이름.vercel.app` 을 **새로고침**하면 고친 내용이 보여요. 휴대폰은 브라우저 탭을 닫았다가 다시 열어 보세요.

## 4단계. 바로 안 보이면

1. 새로고침을 한 번 더, 휴대폰은 탭을 닫았다가 다시 열어요.
2. Vercel의 Deployments에서 제일 위 배포가 **Ready**이고 "Current" 표시가 붙었는지 봐요.
3. 에이전트에게 "GitHub에 다시 올려 줬어?"라고 물어봐요. 에이전트가 고치기만 하고 올리기를 잊을 때가 있어요.
4. 그래도 안 바뀌면 몇 분 더 기다렸다가 확인해요.

## 수업 후 체크리스트 — 오늘의 실습 목표

오늘 수업이 끝나면, 아래 **내 소개·가게·모임·서비스 중 하나**의 실제 웹 주소를 손에 들고 끝내요. (해당하는 것 하나에만 체크!)

- [ ] **내 소개** 홈페이지 주소: `https://__________.vercel.app`
- [ ] **가게** 홈페이지 주소: `https://__________.vercel.app`
- [ ] **모임** 홈페이지 주소: `https://__________.vercel.app`
- [ ] **서비스** 홈페이지 주소: `https://__________.vercel.app`

::: practice
- [ ] 에이전트에게 수정 요청을 보냈다
- [ ] GitHub 저장소에 새 커밋이 생긴 것을 봤다
- [ ] Vercel Deployments에서 새 배포가 Ready가 된 것을 봤다
- [ ] 내 `vercel.app` 주소에서 고친 내용이 반영된 것을 확인했다
- [ ] 내 소개·가게·모임·서비스 중 하나의 실제 웹 주소를 손에 들었다
:::

---

<small>Vercel의 자동 배포는 GitHub 저장소의 프로덕션 브랜치(보통 main)에 올라갈 때 일어나요(확인일 2026-12-19). 더 읽기: [깃-버셀 연동과 배포](/basics/git-vercel-deploy) · [깃허브 기초](/basics/github-basics)</small>

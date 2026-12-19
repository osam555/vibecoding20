---
number: 5
title: STEP 3 · Vercel로 인터넷에 올리기(배포)
subtitle: 에이전트에게 받은 홈페이지 파일(폴더·zip)을 vercel.com/drop에 끌어다 놓으면 끝 — 내 주소가 생겨요
goal: 에이전트에게 배포용 파일을 받아 vercel.com/drop에 끌어다 놓아(드롭), 내 vercel.app 주소를 브라우저와 휴대폰에서 확인합니다.
minutes: 25
part: 3부 · 인터넷에 올리기
---

| 구분 | 내용 |
|---|---|
| **할 일** | 에이전트에게 배포용 파일(폴더 또는 zip)을 받아 Vercel Drop에 끌어다 놓고, 내 주소를 연다 |
| **예상 소요 시간** | 25분 |
| **완료 확인 체크** | `https://내이름.vercel.app` 주소가 열리고, 휴대폰에서도 보인다 |

## Vercel과 드롭(Drop)이 하는 일

- **Vercel**은 내 홈페이지 파일을 받아 **인터넷 주소**로 열어 주는 곳이에요.
- 이렇게 인터넷에 올리는 일을 **배포(deploy)라고** 해요. 배포가 끝나면 `https://프로젝트이름.vercel.app` 같은 주소가 생겨요.
- 올리는 방법은 **Vercel Drop(드롭)** 이에요. **vercel.com/drop** 페이지에 내 홈페이지 **폴더(또는 zip 파일)** 를 **끌어다 놓기만** 하면 돼요. 따로 설치할 것도, 설정할 것도 없어요.
- 무료 **Hobby** 플랜으로 시작할 수 있어요. 개인·비상업 용도이고, 사업용은 요금제를 확인해요(2강).

## 1단계. 에이전트에게 "올릴 수 있는 파일" 받기

STEP 2에서 만들던 **같은 대화**에 이어서 아래 문장을 보내요.

<div class="prompt-box not-prose" data-prompt="5-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 5-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

지금 만든 홈페이지를 Vercel로 배포할 수 있게 파일을 정리해줘.  
· 폴더 맨 위에 index.html 파일이 있게 해줘.  
· 사진이나 글꼴처럼 홈페이지에 쓰는 파일도 같은 폴더에 함께 넣어줘.  
· 그 폴더를 zip 파일 하나로 만들어서, 내가 내려받을 수 있는 링크나 파일로 보내줘.  
· 다 되면 내려받는 방법을 쉬운 말로 알려줘.  

</div>
</div>

- 에이전트가 만들어 준 **폴더** 또는 **zip 파일**을 내 컴퓨터로 내려받아요.
- 앱마다 내려받는 버튼 이름이 달라요(다운로드, 저장, 내보내기 등). 찾기 어려우면 에이전트에게 "이 파일을 내 컴퓨터로 내려받으려면 어디를 눌러야 해?"라고 물어보세요.
- **zip 파일은 풀지 않아도 돼요.** 그대로 끌어다 놓으면 돼요.
- 폴더 맨 위에 `index.html`이 있으면 첫 화면이 바로 열려요. 없으면 다음 단계에서 첫 화면으로 쓸 페이지를 고를 수 있어요.

## 2단계. Vercel에 로그인하고 Drop 페이지 열기

1. 컴퓨터 브라우저에서 **vercel.com** 을 열고 **Log In**(또는 **Sign Up**)을 눌러요. 2강에서 만든 계정으로 로그인해요(**Continue with Google** 또는 이메일).
2. 주소창에 **vercel.com/drop** 을 입력해요. "Drop It. It's Live." 화면이 나와요.

> ⚠️ **꼭 로그인부터 하세요.** 로그인하지 않고 끌어다 놓으면 **임시 주소**가 만들어지고, 화면에 나오는 시간이 지나면 사라져요. 로그인하고 올려야 내 주소로 계속 남아요.

## 3단계. 폴더(또는 zip) 끌어다 놓기

1. 내려받은 **폴더나 zip 파일**을 Drop 페이지 가운데에 **끌어다 놓아요**. 끌어다 놓기가 어려우면 화면의 **file** 또는 **folder** 글자를 눌러 골라도 돼요.
2. 로그인한 팀(보통 내 이름의 개인 계정)을 고르고, **프로젝트 이름**을 입력해요. 이 이름이 주소가 돼요. 영문 소문자·숫자·하이픈으로 짧게 정해요(예: `dalkom-bakery`, `my-homepage`).
3. **Deploy** 버튼을 눌러요.
4. 몇 초에서 1분쯤 기다리면 완료 화면과 함께 인터넷 주소가 나와요.

- 폴더 맨 위에 `index.html`이 없으면 "어떤 페이지를 첫 화면으로 보여 줄까요?"라고 물어봐요. **Root (/)** 목록에서 첫 화면으로 쓸 페이지를 고르면 돼요.
- 폴더에 Next.js 같은 프로그램이 들어 있으면 Vercel이 알아서 만들어 주기도 해요. 다만 오늘은 **한 파일짜리 홈페이지(index.html)** 로 하는 게 가장 간단해요.

## 4단계. 내 주소 확인하기

1. 화면에 나온 주소(예: `https://dalkom-bakery.vercel.app`)를 눌러요.
2. 내 홈페이지가 뜨나요? 제목, 소개, 섹션, 연락처가 다 보이는지 봐요.
3. **휴대폰**에서도 같은 주소를 열어 봐요. 글자가 작지 않고 버튼·메뉴가 잘 눌리나요?
4. 가족·친구에게 링크를 보내 한 번 열어 보게 해요. (같은 와이파이가 아니어도 열려야 정상이에요.)

> 💡 **주소를 메모해 두세요.** `https://프로젝트이름.vercel.app` 이 내 홈페이지 주소예요. 프로젝트 이름을 바꾸면 주소도 바뀌어요.

## 한 가지 더 — 에이전트가 직접 올려 줄 수도 있어요

- 쓰고 있는 에이전트 앱에 따라, "이 홈페이지를 Vercel에 올려줘"라고 말하면 에이전트가 대신 올려 줄 수도 있어요.
- 이때 처음 한 번은 Vercel 로그인 화면이 뜨고, **로그인과 허용은 내가 직접** 해요. 에이전트에게 비밀번호를 말로 알려 주지 않아요.
- 앱마다 되는지가 다르고, 안 되면 위 2~4단계(끌어다 놓기)로 하면 돼요.

## 도메인은 필요할 때만

- `vercel.app` 주소로도 홈페이지는 충분히 열려요. 도메인은 **필수가 아니에요**.
- 내 도메인(예: `mybakery.com`)이 이미 있다면: Vercel 프로젝트 → **Settings → Domains** → 도메인 추가 → 안내대로 DNS 설정을 해요. 처음이면 나중에 해도 돼요. ([도메인 기초](/basics/domain-basics))
- 도메인은 보통 별도로 사야 하고 비용이 들어요. 지금은 건너뛰어도 돼요.

## 배포가 안 되면

- 빨간 화면이나 "Error"가 나오면, 화면의 오류 문장을 복사해 에이전트에게 "이 오류가 났어. 고쳐 줘"라고 보내요.
- 파일이 한 개짜리 `index.html`이면 대부분 첫 배포에서 성공해요.
- 로그인하지 않고 올려서 주소가 사라졌다면, 로그인한 뒤 다시 끌어다 놓아요.
- 자세한 순서: [배포 후 확인과 흔한 실패](/basics/deploy-troubleshooting)

::: practice
- [ ] 에이전트에게 "Vercel로 배포할 수 있게 파일 정리해줘"라고 말해 폴더(또는 zip)를 받았다
- [ ] Vercel에 로그인하고 vercel.com/drop을 열었다
- [ ] 폴더(또는 zip)를 끌어다 놓고 프로젝트 이름을 정해 Deploy를 눌렀다
- [ ] `https://내이름.vercel.app` 주소를 브라우저와 휴대폰에서 열었다
- [ ] 내 홈페이지 주소를 메모해 두었다
:::

---

<small>출처(확인일 2026-12-19): [Vercel Drop](https://vercel.com/docs/drop) · [Hobby 플랜](https://vercel.com/docs/plans/hobby) · [도메인](https://vercel.com/docs/domains/working-with-domains/add-a-domain). 화면과 버튼 이름은 바뀔 수 있어요.</small>

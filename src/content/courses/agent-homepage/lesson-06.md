---
number: 6
title: STEP 4 · Vercel로 인터넷에 올리기(배포)
subtitle: Vercel에서 내 GitHub 저장소를 가져와 Deploy 버튼 한 번, 그리고 내 주소를 열어요
goal: Vercel에서 GitHub 저장소를 Import하고 Deploy를 눌러, 내 vercel.app 주소를 브라우저와 휴대폰에서 확인합니다.
minutes: 25
part: 3부 · 인터넷에 올리기
---

| 구분 | 내용 |
|---|---|
| **할 일** | Vercel에서 GitHub 저장소를 가져와(Import) Deploy를 누르고, 내 주소를 연다 |
| **예상 소요 시간** | 25분 |
| **완료 확인 체크** | `https://내이름.vercel.app` 주소가 열리고, 휴대폰에서도 보인다 |

## Vercel이 하는 일

- **Vercel**은 GitHub 보관함에서 내 홈페이지를 가져가 **인터넷 주소**로 열어 주는 곳이에요.
- 이렇게 인터넷에 올리는 일을 **배포(deploy)**라고 해요. 배포가 끝나면 `https://저장소이름.vercel.app` 같은 주소가 생겨요.
- 무료 **Hobby** 플랜으로 시작할 수 있어요. 개인·비상업 용도이고, 사업용은 요금제를 확인해요(2강).

## 1단계. Vercel 열고 GitHub로 로그인

1. 브라우저에서 **vercel.com** 을 열어요.
2. **Sign Up**(또는 **Log In**) → **Continue with GitHub**를 눌러요.
3. GitHub 로그인 화면이 나오면 내 계정으로 로그인하고 **Authorize**(허용)를 눌러요.

## 2단계. 새 프로젝트 만들기 → 저장소 가져오기

1. Vercel 위쪽의 **Add New…** → **Project**를 눌러요.
2. **Import Git Repository** 칸에 STEP 3의 저장소가 보이면 **Import**를 눌러요.
3. 저장소가 안 보이면 같은 칸 아래의 **Adjust GitHub App Permissions**(또는 **Configure GitHub App**) → 내 저장소에 접근 허용 → Vercel로 돌아와 새로고침해요.

## 3단계. 설정 확인하고 Deploy 누르기

1. **Project Name**: 주소에 쓰일 이름이에요. 그대로 쓰면 `저장소이름.vercel.app`이 돼요. 바꾸고 싶으면 영문 소문자·숫자·하이픈으로 적어요(예: `dalkom-bakery`).
2. **Framework Preset** 등 나머지 설정은 대부분 자동으로 잡혀요. 그대로 둬요.
3. **Deploy** 버튼을 눌러요.
4. 빌드·배포가 진행돼요. 1~3분 걸리고, "Congratulations" 같은 축하 화면이 나오면 끝이에요.

## 4단계. 내 주소 확인하기

1. 화면에 나온 주소(예: `https://dalkom-bakery.vercel.app`)를 눌러요.
2. 내 홈페이지가 뜨나요? 제목, 소개, 섹션, 연락처가 다 보이는지 봐요.
3. **휴대폰**에서도 같은 주소를 열어 봐요. 글자가 작지 않고 버튼·메뉴가 잘 눌리나요?
4. 가족·친구에게 링크를 보내 한 번 열어 보게 해요. (같은 와이파이가 아니어도 열려야 정상이에요.)

## 도메인은 필요할 때만

- `vercel.app` 주소로도 홈페이지는 충분히 열려요. 도메인은 **필수가 아니에요**.
- 내 도메인(예: `mybakery.com`)이 이미 있다면: Vercel 프로젝트 → **Settings → Domains** → 도메인 추가 → 안내대로 DNS 설정을 해요. 처음이면 나중에 해도 돼요. ([도메인 기초](/basics/domain-basics))
- 도메인은 보통 별도로 사야 하고 비용이 들어요. 지금은 건너뛰어도 돼요.

## 배포가 실패하면

- 빨간 화면이나 "Error"가 나오면, 화면의 오류 문장을 복사해 에이전트에게 "이 오류가 났어. 고쳐 줘"라고 보내요.
- 파일이 한 개짜리 `index.html`이면 대부분 첫 배포에서 성공해요.
- 자세한 순서: [배포 후 확인과 흔한 실패](/basics/deploy-troubleshooting)

::: practice
- [ ] Vercel에 GitHub 계정으로 로그인했다
- [ ] Add New → Project에서 내 저장소를 Import했다
- [ ] Deploy를 눌러 배포가 끝난 것을 봤다
- [ ] `https://내이름.vercel.app` 주소를 브라우저와 휴대폰에서 열었다
- [ ] 내 홈페이지 주소를 메모해 두었다
:::

---

<small>출처(확인일 2026-12-19): [vercel.com/docs — 깃 연동](https://vercel.com/docs/git) · [Hobby 플랜](https://vercel.com/docs/plans/hobby) · [도메인](https://vercel.com/docs/domains/working-with-domains/add-a-domain). 대시보드 버튼 이름은 바뀔 수 있어요.</small>

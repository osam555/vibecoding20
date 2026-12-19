---
number: 5
title: STEP 3 · GitHub에 저장하기
subtitle: 에이전트에게 "GitHub 새 저장소에 올려줘"라고 말하고, 저장된 것을 눈으로 확인해요
goal: 에이전트에게 홈페이지를 GitHub 새 저장소에 올려 달라고 하고, github.com에서 저장소 주소와 파일을 직접 확인합니다.
minutes: 25
part: 3부 · 인터넷에 올리기
---

| 구분 | 내용 |
|---|---|
| **할 일** | 에이전트에게 "GitHub 새 저장소에 올려줘"라고 말하고, GitHub에 파일이 들어간 것을 직접 확인하기 |
| **예상 소요 시간** | 25분 |
| **완료 확인 체크** | github.com에서 내 저장소를 열었을 때 홈페이지 파일이 보인다 |

## GitHub에 왜 저장해요?

- **GitHub = 내 홈페이지 설계도 보관함.** 컴퓨터가 꺼져도, 휴대폰이 바뀌어도 파일이 인터넷에 남아 있어요.
- 고칠 때마다 기록이 남아서, 언제 무엇을 바꿨는지 볼 수 있어요.
- **Vercel은 GitHub에 저장된 파일을 가져가 인터넷 주소로 열어 줘요.** 그래서 STEP 4 전에 꼭 거쳐요.

| 용어 | 쉬운 풀이 |
|---|---|
| **저장소(repository)** | GitHub 안의 폴더 하나. 홈페이지 하나 = 저장소 하나 |
| **커밋(commit)** | 저장할 때마다 남는 "이렇게 바꿨어요" 기록 |
| **푸시(push)** | 내 파일을 GitHub에 올리기 |

## 1단계. 에이전트에게 말하기

STEP 2에서 만들던 **같은 대화**에 이어서 아래 문장을 보내요. `[ ]` 안의 저장소 이름만 정하면 돼요.

<div class="prompt-box not-prose" data-prompt="5-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 5-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋';1500})})" title="복사">📋</button></div>
<div class="prompt-box-body">

지금 만든 홈페이지를 내 GitHub 계정에 새 저장소로 올려줘.  
· 저장소 이름: [예: my-homepage]  
· 누구나 볼 수 있는 공개(Public) 저장소로 만들어줘.  
· 다 올리면 저장소 주소(github.com 주소)를 알려줘.  

</div>
</div>

- 저장소 이름은 **영문 소문자·숫자·하이픈**으로 짧게 정해요 (예: `my-homepage`, `dalkom-bakery`). 이 이름이 나중에 주소의 일부가 될 수 있어요.
- 에이전트가 GitHub 연결이나 로그인·권한 허용을 요청하면, **내 GitHub 계정으로 직접 로그인하고 허용**해요. 에이전트에게 비밀번호를 말로 알려 주지 않아요.
- 제안하는 이름이 마음에 안 들면 "저장소 이름은 OO로 해줘"라고 말해요.

## 2단계. 저장된 것 확인하기

1. 브라우저에서 **github.com** 을 열고 로그인해요.
2. 오른쪽 위 내 동그라미(프로필) → **Your repositories** → 방금 만든 저장소를 눌러요.
3. 저장소 안에 `index.html` 같은 홈페이지 파일이 보이면 성공이에요.
4. 파일 목록 위의 **commits** 숫자나 기록을 누르면 방금 저장된 기록이 보여요.

> 💡 에이전트가 알려 준 `https://github.com/내아이디/저장소이름` 주소를 메모해 둬요. STEP 4에서 이 저장소를 Vercel에 가져와요.

## 3단계. 안 될 때

- **저장소가 안 보여요**: github.com에 로그인한 계정과 에이전트에 연결한 계정이 같은지 확인해요. 이메일이 여러 개면 다른 계정일 수 있어요.
- **비공개(Private)로 만들어졌어요**: 내 저장소면 Vercel에서 가져올 수 있어요. 공개로 하고 싶으면 에이전트에게 "공개(Public)로 바꿔줘"라고 말해요.
- **올리는 데 실패했다고 해요**: 화면에 나온 오류 문장을 그대로 복사해 에이전트에게 보내면 대부분 해결돼요.

::: practice
- [ ] 에이전트에게 GitHub 새 저장소에 올려 달라고 말했다
- [ ] github.com → Your repositories에서 내 저장소를 직접 열었다
- [ ] 저장소 안에 홈페이지 파일(index.html 등)이 보인다
- [ ] 저장소 주소를 메모해 두었다
:::

---

<small>화면과 버튼 이름은 바뀔 수 있어요(확인일 2026-12-19). 더 읽기: [깃허브 기초](/basics/github-basics) · [깃-버셀 연동과 배포](/basics/git-vercel-deploy)</small>

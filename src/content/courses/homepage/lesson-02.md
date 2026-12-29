---
number: 2
title: 준비물 설치하기
subtitle: 인공지능 비서 앱 설치하기, 클릭 몇 번이면 끝!
goal: 홈페이지를 대신 만들어줄 Claude 데스크탑 앱을 설치하고 로그인한 뒤 Code 탭을 엽니다.
minutes: 10
part: 1부 · 준비
---

## 오늘 설치할 2가지

홈페이지를 만들기 위해 딱 2개의 프로그램만 설치하면 됩니다.

1. **Claude 데스크탑 앱**: 안의 **Code 탭**이 나 대신 코딩을 해줄 똑똑한 인공지능 비서입니다.
2. **Git (깃)**: 나중에 내 홈페이지를 인터넷에 올릴 때 필요한 도우미입니다. (지금은 뭔지 몰라도 괜찮습니다!)

---

## 1. 인공지능 비서 (Claude 데스크탑 앱) 설치하기

이 비서 프로그램은 일반 컴퓨터 프로그램 설치하듯 쉽게 설치할 수 있습니다.

1. [claude.ai/download](https://claude.ai/download) 에 접속해서 **다운로드(Download)** 버튼을 누릅니다.
2. 내 컴퓨터(Windows 또는 Mac)에 맞는 파일이 자동으로 받아집니다.

::: windows
**윈도우(Windows) 컴퓨터라면:**
1. 다운로드 받은 설치 파일을 더블클릭합니다.
2. 설치 화면이 나오면 고민하지 말고 무조건 **다음(Next)**만 누르세요.
3. 설치가 끝나면 앱을 실행합니다.
:::

::: mac
**맥(Mac) 컴퓨터라면:**
1. 다운로드 받은 `.dmg` 파일을 더블클릭합니다.
2. `Claude` 아이콘을 옆에 있는 **Applications(응용 프로그램)** 폴더로 드래그해서 넣으세요.
3. 응용 프로그램에서 실행합니다. ("인터넷에서 다운로드한 앱입니다" 경고가 뜨면 **열기**를 누르세요.)
:::

### 로그인하기

앱을 처음 켜면 로그인 화면이 나옵니다.

1. **"Claude 계정으로 로그인"** 버튼을 클릭하세요.
2. 인터넷 창이 열리면 로그인하고 **"허용"**을 클릭합니다.
3. 다시 앱 화면으로 돌아오면 로그인 성공입니다!

### Code 탭 열기

앱 위쪽(또는 옆)에 **Chat**, **Cowork**, **Code** 탭이 보입니다. 이 강좌에서는 **Code** 탭을 쓰니, 한 번 눌러 열어 보세요. 폴더를 고르는 곳과 입력창이 나오면 성공입니다. (폴더 연결은 3강에서 합니다.) 화면 이름이 조금 달라도 비슷한 이름을 찾으면 됩니다.

<div class="prompt-box not-prose" data-prompt="2-1" data-level="required">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 2-1</span><span class="prompt-level prompt-level-required">⭐ 필수</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

아직 Claude 계정이 없다면 먼저 가입해 주세요. 참고로 이 인공지능 비서를 쓰려면 **유료 구독(Pro)**이 필요합니다. 한 달에 약 3만 원 정도인데, 외주로 홈페이지를 만드는 것보다 훨씬 저렴하고 유용하답니다!

[검수] 끝나면 로그인·인증이 실제로 됐는지, 비밀번호나 API 키 같은 비밀값이 화면·코드에 드러나지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 2. 인터넷 도우미 (Git) 설치하기

이 도우미는 8강에서 홈페이지를 전 세계에 공개할 때 쓸 거예요. 미리 설치만 해둡시다.

::: windows
**윈도우(Windows) 컴퓨터라면:**
1. [git-scm.com](https://git-scm.com) 에 들어가서 **Download for Windows**를 누르고 설치 파일을 받습니다.
2. 설치 파일을 실행하면 영어 창이 많이 뜨는데, 걱정 말고 계속 **Next**만 눌러서 끝까지 설치하세요.
3. 설치 끝!
:::

::: mac
**맥(Mac) 컴퓨터라면:**
맥은 이 프로그램이 기본적으로 준비되어 있어서 **지금 당장 아무것도 안 해도 됩니다!** 만세! (나중에 8강에서 클릭 한 번으로 켤 수 있어요)
:::

<div class="not-prose my-6">
  <div class="tip-box">
    <div class="font-bold text-accent text-sm mb-1">💡 설치가 너무 어렵나요?</div>
    <div class="text-sm text-text-muted">
      설치하다가 에러 창이 떴나요? 화면의 글씨를 그대로 복사해서 claude.ai 인터넷 창에 붙여넣고 "이게 무슨 뜻이야? 어떻게 해?"라고 물어보세요. AI가 친절하게 해결 방법을 알려줄 거예요.
    </div>
  </div>
</div>

### 터미널로도 할 수 있어요

앱 대신 터미널에서 같은 Claude Code를 쓰고 싶다면 CLI로 설치할 수도 있습니다. (이 강좌는 앱 기준으로 진행하니, 처음이라면 건너뛰어도 됩니다.)

```bash
npm install -g @anthropic-ai/claude-code
claude
```

## 오늘의 실습 체크

::: practice
- [ ] Claude 데스크탑 앱을 설치하고 로그인했다.
- [ ] 앱 위쪽의 Code 탭을 열어 봤다.
- [ ] Git 프로그램도 설치했다.
:::

## 다음 강의

3강에서는 내 홈페이지의 '빈 방(폴더)'을 만들고, 방금 설치한 인공지능 비서와 첫인사를 나눠보겠습니다!

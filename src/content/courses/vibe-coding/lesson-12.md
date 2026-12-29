---
number: 12
title: 백엔드 기초
subtitle: 데이터 저장하기
goal: 브라우저 저장과 데이터베이스 저장의 차이를 이해하고, 내 서비스에 데이터베이스를 연결해 첫 테이블에 데이터를 저장합니다.
minutes: 50
part: 3부 · 만들기
---

## 저장에는 두 단계가 있습니다

### 1단계: 브라우저에 저장 (localStorage)
새로고침해도 남아 있지만, **이 브라우저에서만** 보입니다. 폰에서 열면 없습니다. 회원 개념도 없습니다.

- 장점: 서버 없이 5분이면 됨
- 쓸 때: 설정값, 임시 입력, 로그인 없는 개인용 도구

### 2단계: 데이터베이스에 저장
서버에 저장되어 **어디서 열어도** 같은 데이터가 보입니다. 사용자별로 구분할 수 있습니다.

- 장점: 진짜 서비스
- 쓸 때: 여러 기기, 여러 사용자, 데이터가 자산인 경우

오늘은 1단계를 10분 만에 끝내고, 2단계를 합니다.

## 따라하기 1: 브라우저 저장 (10분)

<div class="prompt-box not-prose" data-prompt="12-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"IngredientInput의 재료 목록이 새로고침해도 남아 있도록 localStorage에 저장하고 불러오게 해줘. 키 이름은 'ingredients'. 다른 파일은 건드리지 마."

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>

**확인:** 재료 추가 → 새로고침 → 남아 있음 → 커밋.

TODO.md의 "새로고침해도 남기" 조각이 끝났습니다. (개발자 도구 `F12` → Application → Local Storage에서 `ingredients` 항목을 눈으로 볼 수도 있습니다.)

## 데이터베이스 고르기: Supabase

입문자에게 추천하는 조합은 **Supabase**(데이터베이스를 웹 화면에서 관리해주는 서비스)입니다.

- PostgreSQL이라는 검증된 데이터베이스를 웹 화면에서 관리
- 테이블을 엑셀처럼 화면에서 만들고 볼 수 있음
- 14강의 로그인 기능도 같이 제공
- 무료 플랜으로 충분

## 따라하기 2: Supabase 프로젝트 만들기

1. supabase.com 가입 → **New project** → 이름, 비밀번호(메모!), 지역은 Northeast Asia (Seoul)
2. 왼쪽 **Table Editor** → **New table**
3. 첫 테이블을 만듭니다. 예: `saved_menus`

| 컬럼 | 타입 | 설명 |
|---|---|---|
| id | int8 | 자동 (기본 생성됨) |
| created_at | timestamptz | 자동 (기본 생성됨) |
| name | text | 메뉴 이름 |
| ingredients | text | 재료 (쉼표 구분) |

4. 테이블을 만들 때 **Enable Row Level Security(RLS)** 는 **켠 채로** 둡니다.
5. **Settings → API** 에서 `Project URL`과 `anon public` 키를 복사해둡니다.

> **주의** — **RLS(행 수준 보안)를 끄지 마세요.** `anon public` 키는 브라우저에 그대로 보이는 공개용 키입니다. RLS를 끄면 이 키를 본 사람이 테이블을 읽고, 고치고, 지울 수 있습니다.

RLS를 켜면 허용한 일만 됩니다. 아직 로그인이 없으니 **연습용으로 저장과 보기만** 엽니다. 아래 요청으로 받은 SQL을 Supabase **SQL Editor**에 붙여넣고 **Run**을 누르세요.

<div class="prompt-box not-prose" data-prompt="12-2" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-2</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"saved_menus 테이블에 쓸 RLS SQL을 만들어줘. RLS는 켜고, 로그인하지 않은 사용자(anon)는 insert와 select만 할 수 있게 해줘. update와 delete는 허용하지 마. 정책 이름은 practice_insert, practice_select로 해줘."

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>

::: practice
- [ ] localStorage 저장: 재료 추가 후 새로고침해도 목록이 남아 있다
- [ ] Supabase **Table Editor**에서 `saved_menus` 테이블과 4개 컬럼이 눈에 보인다
- [ ] `saved_menus`의 RLS가 켜져 있고, 연습용 정책 2개(저장·보기)가 보인다
- [ ] Settings → API에서 Project URL과 anon public 키를 복사해 메모해 뒀다
:::

> 이 연습용 정책에서는 **누구나 메뉴를 보고 추가할 수 있습니다.** 이름·전화번호 같은 개인정보는 넣지 마세요. 14강에서 로그인을 붙이며 연습용 정책을 지우고 "내 것만 보기"로 바꿉니다.

## 환경변수: 키는 코드에 적지 않습니다

복사한 URL과 키는 코드에 직접 적으면 GitHub에 올라가서 누구나 볼 수 있습니다. 프로젝트 루트에 `.env.local` 파일을 만들어 넣습니다.

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...
```

`.env.local`은 Next.js가 기본으로 Git에서 제외합니다(`.gitignore`). Code 탭에서 확인합니다.

> "git이 .env.local을 추적하지 않는지 확인해줘. 파일 내용은 출력하지 마."

추적하지 않는다고 답하면 정상입니다.

### 터미널로도 할 수 있어요

```bash
git status
```

`.env.local`이 목록에 **안 보이면** 정상입니다.

## 따라하기 3: 연결하고 저장하기

이제 AI에게 시킵니다. 라이브러리(남이 만든 코드 묶음) 설치가 필요하니 허락을 포함해서, **3단계로** 나눠 보냅니다.

**단계 1: 연결 파일 만들기**

<div class="prompt-box not-prose" data-prompt="12-3" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-3</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"Supabase를 연결하려고 해. @supabase/supabase-js 설치를 허락할게. src/lib/supabase.ts에 클라이언트를 만들어줘. URL과 키는 .env.local의 NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY를 써. 다른 파일은 건드리지 마."

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>

**확인:** VS Code에 `src/lib/supabase.ts`가 생겼고, 파일 안에 키 값이 직접 적혀 있지 **않고** `process.env`로 읽는 줄이 보입니다.

**단계 2: 저장 버튼**

<div class="prompt-box not-prose" data-prompt="12-3a" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-3a</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"메뉴 카드의 '저장' 버튼을 누르면 saved_menus 테이블에 name과 ingredients를 insert(새 행 추가) 해줘. 성공하면 '저장했어요'를 보여줘. 확인하는 방법도 알려줘."

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>

**확인:** 저장을 누르고 Supabase **Table Editor**를 새로고침하면 방금 저장한 행이 생깁니다.

**단계 3: 목록 화면**

<div class="prompt-box not-prose" data-prompt="12-3b" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-3b</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"/menus 화면을 만들어서 saved_menus를 최신순으로 목록으로 보여줘. 다른 파일은 건드리지 마."

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>

**확인:** 주소창에 `/menus`를 붙이면 저장한 메뉴가 최신순으로 보입니다.

폰에서 보이려면 Vercel에도 환경변수를 넣어야 합니다: Vercel 프로젝트 → Settings → Environment Variables에 같은 두 값 추가 → Redeploy. (16강에서 정리하지만 오늘 해두면 좋습니다.)

## 오늘의 체크리스트

직접 해보고 **눈으로 확인한 것만** 체크하세요.

::: practice
- [ ] `.env.local`이 Git에 추적되지 않는다 (Code 탭에 확인을 시켰거나, 터미널이면 `git status`에 안 보인다)
- [ ] 저장 클릭 → Table Editor에 새 행이 생기는 것을 눈으로 확인했다
- [ ] `/menus`에 저장한 메뉴가 보인다
- [ ] Vercel에 환경변수를 넣고 Redeploy(같은 코드로 다시 배포)한 뒤, **폰에서 배포 주소로 열어도** 같은 메뉴가 보인다
:::

## 더 해보기(선택)

본 과정에 꼭 필요하지 않은 심화입니다. 시간이 남거나 더 궁금할 때 해보세요.

### CRUD 나머지 채우기

연습용 정책은 지우기와 고치기를 막아 둡니다. 이 부분은 **14강에서 로그인과 정책을 바꾼 뒤** 해보세요.

읽기(R)와 만들기(C)가 됐으니, 지우기(D)와 고치기(U)는 조각 하나씩:

<div class="prompt-box not-prose" data-prompt="12-4" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 12-4</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

"/menus의 각 항목에 삭제 버튼을 추가해줘. 누르면 확인창 뒤 Supabase에서 delete."

[입력] 자료: [만들 서비스 한 줄과 필요한 화면 적기. 예: 수강 신청 목록, 신청·목록·상세 화면] / 목표: [예: 신청 저장까지 동작]
[출력] 단계 목록으로 보여줘. 칸은 순서·만든 것·확인 방법·결과로 하고, 실제 주소에서 눌러 본 결과를 마지막에 적어줘.

</div>
</div>


## 다음 강의

13강, 가짜 메뉴 대신 진짜 AI가 추천하게. 외부 API 붙이기.

---
number: 17
title: 어드민 대시보드 (풀) — Supabase + 카카오 로그인
subtitle: PostgreSQL DB · Studio 어드민 · 카카오 OAuth 인증까지 한 번에
goal: Supabase Studio를 어드민 대시보드로 사용하고, 이메일 및 카카오 OAuth 인증을 홈페이지에 연결합니다. 예약·주문 데이터를 실시간으로 관리합니다.
minutes: 75
part: 고급 · 어드민 & 인증
---

## Supabase가 뭔가요?

**Supabase**는 PostgreSQL 기반의 오픈소스 Firebase 대안입니다.

```
Supabase 프로젝트
  ├─ Studio (어드민 대시보드) → 테이블·데이터 시각적 편집
  ├─ PostgreSQL DB           → 강력한 관계형 데이터베이스
  ├─ Auth                    → 이메일·카카오·구글·카카오 로그인
  ├─ Storage                 → 사진·파일 업로드
  ├─ Edge Functions          → 서버 코드 (알림, 자동화)
  └─ Realtime                → 실시간 데이터 동기화
```

**무료 플랜**: DB 500MB, 월 50만 행 읽기, Auth 50,000 MAU — 소규모 사업장에 충분.

**Pocketbase vs Supabase 선택 기준**

| | Pocketbase | Supabase |
|---|---|---|
| 예약·회원 없이 메뉴만 관리 | ✅ 충분 | 과할 수 있음 |
| 카카오 로그인 회원 관리 | 설정 복잡 | ✅ 공식 지원 |
| 예약 시스템, 실시간 알림 | 기본 수준 | ✅ Edge Functions |
| 향후 앱 확장 가능성 | 제한적 | ✅ 스케일 가능 |

---

## 1. Supabase 프로젝트 생성

1. [supabase.com](https://supabase.com) → **Start your project** → GitHub 계정으로 가입
2. **New Project** → Organization 선택 → 이름: `mycafe` → DB 비밀번호 설정 (저장해두기) → Region: **Northeast Asia (Seoul)** → **Create**
3. 프로젝트 생성 완료까지 약 1분

### Supabase Studio 둘러보기

왼쪽 사이드바:

```
Table Editor   ← 스프레드시트처럼 데이터 편집
SQL Editor     ← SQL 직접 실행
Auth           ← 사용자 목록·설정
Storage        ← 파일 업로드
Edge Functions ← 서버 코드
Settings       ← API 키, 도메인
```

---

## 2. 테이블 만들기

### Table Editor 방식 (클릭으로)

Claude Code에게 안내받거나 직접:

1. **Table Editor** → **New Table**
2. 이름: `reservations`
3. 컬럼 추가:
   - `name` (text, not null)
   - `phone` (text)
   - `date` (date)
   - `time` (time)
   - `party_size` (int2)
   - `message` (text)
   - `status` (text, default: 'pending')

> **주의** — 예약에는 이름과 전화번호가 들어갑니다. **RLS(행 수준 보안)를 끈 채로 두지 마세요.** 끄면 홈페이지에 있는 공개용 키만으로 남의 예약을 볼 수 있습니다. 클릭으로 만들었다면 RLS를 켜 두고, 아래 SQL 방식에서 정책 부분만 받아 실행하세요.

### SQL 방식 (Claude Code로)

<div class="prompt-box not-prose" data-prompt="17-1" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 17-1</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Supabase SQL Editor에서 실행할 예약 테이블 SQL을 작성해줘.
컬럼: id, name, phone, date, time, party_size, message, status(pending/confirmed/cancelled), created_at
status는 enum 타입, 기본값은 pending.
RLS(Row Level Security)를 켜고, 방문자는 status가 pending인 예약을 insert만 할 수 있게 해줘.
조회(select)·수정(update)·삭제(delete)는 아직 아무에게도 열지 마.

[검수] 끝나면 지우라고 한 것만 없어졌고 나머지 내용과 기능은 그대로인지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 3. 카카오 로그인 설정

카카오 로그인을 홈페이지에 달면 방문자가 카카오 계정으로 예약·회원가입을 할 수 있습니다.

### 카카오 앱 등록

1. [developers.kakao.com](https://developers.kakao.com) → 내 애플리케이션 → 애플리케이션 추가
2. 앱 이름 입력 → 생성
3. **앱 설정 → 카카오 로그인 → 활성화**
4. **Redirect URI 추가**: `https://[프로젝트ID].supabase.co/auth/v1/callback`
   - Supabase 프로젝트 URL은 Settings → API에서 확인
5. **REST API 키** 복사

### Supabase에 카카오 연결

Supabase 대시보드 → **Auth → Providers → Kakao** → 토글 ON:
- Client ID: 위에서 복사한 REST API 키
- Client Secret: 카카오 앱 → **보안 → Client Secret** 발급 후 입력
- **Save**

### 홈페이지에 카카오 로그인 버튼 추가

<div class="prompt-box not-prose" data-prompt="17-2" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 17-2</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Supabase JS SDK를 써서 contact.html에 카카오 로그인 버튼을 추가해줘.
로그인하면 예약 폼이 보이고, 이름과 이메일이 자동으로 채워지게.
로그아웃 버튼도.
Supabase URL: [Settings → API에서 복사]
Supabase Anon Key: [Settings → API에서 복사]

[검수] 끝나면 로그인·인증이 실제로 됐는지, 비밀번호나 API 키 같은 비밀값이 화면·코드에 드러나지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 4. 예약 폼 → Supabase 저장

<div class="prompt-box not-prose" data-prompt="17-3" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 17-3</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

contact.html의 예약 폼을 Supabase reservations 테이블에 저장되게 수정해줘.
방문자는 insert만 할 수 있으니, 저장한 뒤 그 행을 다시 조회(select)하지 마.
저장 성공하면 "예약이 접수됐습니다. 확인 후 연락드리겠습니다." 표시.
실패하면 "잠시 후 다시 시도해주세요." 표시.

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 5. Studio에서 예약 관리

매일 사용하는 어드민 루틴:

1. [supabase.com/dashboard](https://supabase.com/dashboard) → 내 프로젝트
2. **Table Editor → reservations**
3. 새 예약 확인 → status를 `confirmed` 또는 `cancelled`로 변경
4. 필터: `status = pending` → 아직 확인 안 한 예약만 보기

### 예약 확인 이메일 자동 발송 (Edge Function)

<div class="prompt-box not-prose" data-prompt="17-4" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 17-4</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Supabase Edge Function을 만들어줘.
reservations 테이블에 새 행이 들어오면 내 이메일([내 이메일])로
"새 예약: [이름], [날짜], [인원]" 알림을 보내줘.
Resend나 Supabase 내장 이메일을 써.

[검수] 끝나면 요청한 항목이 빠짐없이 들어갔는지, 기존 내용은 그대로이고 스마트폰 화면에서도 글자·버튼이 겹치거나 잘리지 않는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 6. Claude Code MCP로 Supabase 연동

Supabase 공식 MCP 서버를 사용하면 Claude Code가 Supabase를 직접 다룹니다. 비밀 키 없이 **브라우저 로그인**으로 연결합니다.

> **주의** — **`service_role` 키를 대화창에 붙여 넣지 마세요.** RLS를 무시하고 모든 데이터를 읽고 지울 수 있는 키입니다. 이미 붙여 넣은 적이 있다면 Supabase의 API 키 설정에서 새 키로 바꾸세요.

<div class="prompt-box not-prose" data-prompt="17-5" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 17-5</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

Supabase 공식 MCP 서버를 이 프로젝트에 추가해줘.
주소: https://mcp.supabase.com/mcp?project_ref=[내 프로젝트 ID]&read_only=true
읽기 전용으로 연결하고, 로그인은 내가 브라우저에서 직접 할게. 비밀 키는 묻지 마.

[검수] 끝나면 로그인·인증이 실제로 됐는지, 비밀번호나 API 키 같은 비밀값이 화면·코드에 드러나지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

추가한 뒤 Claude Code에서 `/mcp`를 열어 Supabase에 로그인합니다. 설정 후:

<div class="prompt-box not-prose" data-prompt="17-6" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 17-6</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

reservations 테이블에서 오늘 예약을 가져와서 정리해줘.

[검수] 끝나면 요청한 결과가 실제로 나왔는지, 빠진 항목은 없는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

<div class="prompt-box not-prose" data-prompt="17-7" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 17-7</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

status가 pending인 예약이 5건 이상이면 나에게 알려줘.

[검수] 끝나면 답한 내용이 실제 화면·자료에 근거한 것인지, 없는 내용을 지어내지 않았는지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 7. Row Level Security (RLS) 점검과 관리자 권한

RLS는 2번에서 이미 켰습니다. 여기서는 제대로 막혔는지 점검하고, 관리자 한 사람에게만 조회·수정을 엽니다.

1. Supabase **Auth → Users → Add user**로 관리자 이메일 계정을 만듭니다.
2. 만들어진 계정의 **User UID**를 복사합니다. UID는 비밀번호가 아닙니다.

카카오 로그인 회원도 "로그인한 사용자"입니다. 그래서 "로그인하면 조회 가능"이 아니라 **관리자 UID 한 명만** 허용해야 합니다.

<div class="prompt-box not-prose" data-prompt="17-8" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 17-8</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>this.textContent='📋',1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

reservations 테이블의 RLS를 점검하고 관리자 정책 SQL을 만들어줘.
- RLS가 켜져 있는지 확인
- 예약 삽입(insert): 누구나 가능, 단 status는 pending만
- 예약 조회(select)·수정(update): 관리자 UID [관리자 User UID] 한 명만 가능
- 삭제(delete): 아무에게도 열지 않기
적용한 뒤, 로그인하지 않은 상태와 일반 회원으로 조회가 막히는지 확인하는 방법도 알려줘.

[검수] 끝나면 지우라고 한 것만 없어졌고 나머지 내용과 기능은 그대로인지 스스로 확인하고, 안 된 곳과 확인 못 한 곳을 따로 적어줘.

</div>
</div>

---

## 오늘의 실습 체크

::: practice
- [ ] Supabase 프로젝트가 Seoul 리전으로 생성됐다
- [ ] reservations 테이블이 있고 Studio에서 데이터가 보인다
- [ ] 카카오 로그인이 홈페이지에서 동작한다
- [ ] 예약 폼 제출 → Supabase에 저장 → Studio에서 확인된다
- [ ] 로그인하지 않은 상태와 카카오 로그인 상태에서 예약 목록이 조회되지 않는다
- [ ] (선택) 새 예약 이메일 알림이 온다
- [ ] (선택) Supabase MCP를 Claude Code에 연결했다
:::

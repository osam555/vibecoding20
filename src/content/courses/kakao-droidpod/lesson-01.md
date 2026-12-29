---
number: 1
title: 준비물과 전용 폰 세팅
subtitle: 메인 폰이 아니라 따로 비워 둔 폰 하나를 맡기기
goal: 준비물을 갖추고 전용 폰에 넣을 앱·계정 범위를 좁게 정합니다.
minutes: 15
part: 1부 · 준비와 설치
---

## 드로이드팟과 테일스케일 역할

처음 보면 이름이 두 개라 헷갈립니다. 역할은 이렇게 나뉩니다.

- **피클** — 무엇을 할지 판단하는 머리입니다. 「새 카톡이 왔는지 보고, 답장 초안을 만들어」 같은 지시를 정합니다.
- **드로이드팟(DroidPod)** — 폰 안에 있는 **눈과 손**입니다. 화면을 읽고, 알림을 확인하고, 앱을 열고, 글자를 입력하고, 카카오톡 답장을 보냅니다.
- **테일스케일(Tailscale)** — 피클이 폰까지 찾아오는 **전용 도로**입니다. 피클과 폰을 안전하게 연결하고, 폰 주소가 바뀌어도 찾을 수 있게 해 줍니다.

흐름은 **피클 → 테일스케일 → 드로이드팟 → 카카오톡 앱** 순서입니다. 피클의 지시가 테일스케일 길을 타고 폰에 닿으면, 드로이드팟이 실제 앱을 조작하고, 결과를 같은 길로 돌려보냅니다.

그래서 둘 다 필요합니다. 테일스케일만 있으면 길은 있는데 폰을 만질 손이 없고, 드로이드팟만 있으면 손은 있는데 피클이 폰에 닿을 길이 없습니다.

### 듀얼넘버 한 개 폰이면 테일스케일이 필요 없나요?

필요합니다. 듀얼넘버는 두 번째 번호로 **카카오톡 계정을 개인 계정과 나누는 방법**일 뿐, 피클과 폰을 연결해 주지는 않습니다. 폰이 한 개든 두 개든, 피클이 폰에 닿으려면 테일스케일 연결이 있어야 합니다.

### 연결 방식과 어떻게 이어지나요?

3강에서 고르는 Public Funnel과 Tailnet Only도 테일스케일 길을 여는 방식 차이입니다. Public Funnel은 클라우드 에이전트(피클 등)가 공개 주소로 닿게 하고, Tailnet Only는 내 테일스케일 네트워크 안 기기만 닿게 합니다. 어느 쪽이든 폰을 실제로 조작하는 일은 드로이드팟이 합니다.

## 드로이드팟이 하는 일

DroidPod는 **남는 안드로이드 폰을 AI 에이전트가 직접 쓰는 전용 폰으로 만드는 앱**입니다. 폰에 APK 하나를 설치하면 에이전트가 실제 앱을 열고, 화면을 읽고, 알림을 확인하고, 카카오톡·WhatsApp 같은 메시지에 답할 수 있습니다.

대표 용도는 네 가지입니다.

1. **메시지 답장** — 카카오톡·WhatsApp 알림을 읽고, 지시를 받으면 답장을 보냅니다.
2. **알림 전달** — 새 알림 중 중요한 것만 골라 에이전트 대화로 알려 줍니다.
3. **앱에서 정보 찾기** — 예약 앱을 열어 시간과 장소를 확인하고 가족 채팅방으로 보내는 식의 다단계 작업을 합니다.
4. **주문 보조** — 메뉴와 쿠폰을 비교해 총액을 계산하고, 결제 전에 사람 확인을 받습니다.

## 준비물 체크리스트

- [ ] 남는 안드로이드 폰 1대 (Android 9 이상, arm64 / armeabi-v7a)
- [ ] 무료 Tailscale 계정 (피클과 폰을 잇는 길 — 드로이드팟 안에서 로그인)
- [ ] 연결할 AI 에이전트 계정 (피클 등)
- [ ] 상시 충전과 와이파이
- [ ] 전용 폰에서 쓸 카카오톡 계정

## 전용 폰 세팅 원칙

메인 폰에 설치하는 것은 권하지 않습니다. 에이전트가 실제 앱과 알림에 접근하므로, 전용 폰에는 **필요한 앱과 계정만** 넣는 편이 안전합니다.

- 은행·결제·인증 앱은 아예 설치하지 않는 것이 가장 확실합니다.
- 알림과 화면 내용을 에이전트가 읽으므로, 넣는 계정과 앱 범위를 좁게 잡습니다.
- 폰이 꺼지거나 네트워크가 끊기면 에이전트도 폰을 쓸 수 없습니다. 충전기에 꽂아 두는 운용이 전제입니다.

## 듀얼넘버로 한 개 폰으로 하는 방법

남는 폰이 없으면 **메인 폰 한 대에 두 번째 번호와 두 번째 카카오톡을 따로 만들어** 쓰는 방법도 있습니다. 핵심은 번호만 늘리는 것이 아니라, 에이전트가 쓸 카카오톡 계정을 개인 계정과 분리하는 것입니다.

### 1. 두 번째 번호 준비

- 통신사 부가서비스를 신청합니다. 이름은 회사마다 다릅니다. SK텔레콤 넘버플러스II, KT 듀얼번호 Lite, LG U+ 듀얼넘버 같은 상품입니다.
- 가입 뒤에는 안내에 따라 폰을 재부팅해 두 번째 번호로 전화·문자가 되는지 먼저 확인합니다.
- 카카오톡 가입 인증이 가상번호에서 막힐 수 있습니다. 인증이 안 되면 억지로 반복하지 말고, 본인 명의 알뜰폰 eSIM 회선을 두 번째 번호로 개통하는 쪽이 확실합니다.

### 2. 두 번째 카카오톡 만들기 (갤럭시 기준)

1. **설정 → 유용한 기능 → 듀얼 메신저**로 들어갑니다. 메뉴 이름이 다르면 설정 검색창에 「듀얼」을 입력합니다.
2. 사용 가능한 앱에서 **카카오톡** 스위치를 켜고 설치합니다.
3. 설치 중 **듀얼 앱용 연락처**를 켜서 개인 주소록이 에이전트용 카카오톡에 넘어가지 않게 합니다.
4. 아이콘에 작은 배지가 붙은 두 번째 카카오톡을 실행합니다.
5. **새로운 카카오계정 만들기**를 눌러 두 번째 번호로 인증합니다. 기존 개인 계정으로 로그인하면 개인 계정이 옮겨갈 수 있으니 주의합니다.
6. 프로필 이름은 개인 계정과 헷갈리지 않게 정하고, 필요한 상대·채팅방만 초대합니다.

다른 안드로이드 폰은 앱 복제·멀티 계정 기능 이름과 지원 여부가 다릅니다. 듀얼 메신저가 없으면 이 방법은 쓸 수 없고, 전용 폰 방식이 필요합니다.

### 3. 드로이드팟 연결과 분리 운용

1. 같은 폰에 DroidPod를 설치하고 2강 순서로 에이전트와 연결합니다.
2. 3강의 **민감 앱 보호**에 개인 카카오톡, 은행·결제·인증 앱, 개인 메일·사진 앱을 넣습니다.
3. 에이전트에게는 **배지가 붙은 두 번째 카카오톡만** 열게 지시합니다. 개인 카카오톡을 열거나 답장하지 않는 규칙을 처음부터 정합니다.
4. 두 번째 카카오톡 알림은 켜 두되, 개인 알림과 구분되게 소리·팝업을 따로 설정합니다.
5. 처음에는 알림 읽기와 채팅방 확인만 시험합니다. 개인 채팅방을 건드리지 않는지 확인한 뒤에만 답장 발송을 시험합니다.
6. 폰을 직접 쓰는 동안 에이전트가 화면을 조작하면 충돌할 수 있습니다. 중요한 일을 할 때는 DroidPod **일시정지(Pause)**를 켜고, 끝나면 다시 해제합니다.

### 한 개 폰 방식의 주의점

- 전용 폰보다 위험 범위가 넓습니다. 에이전트가 메인 폰의 실제 앱과 알림에 접근하므로, 민감 앱 보호와 일시정지 위치를 먼저 익혀야 합니다.
- 폰을 들고 다니면 배터리·네트워크·화면 잠금 상태에 따라 작업이 끊길 수 있습니다. 상시 충전과 와이파이가 되는 전용 폰 방식이 더 안정적입니다.
- 듀얼 메신저를 끄거나 원래 카카오톡을 삭제하면 두 번째 카카오톡 대화도 함께 사라질 수 있습니다. 끄기 전에 대화 백업을 먼저 합니다.
- 두 번째 번호 서비스를 해지하면 그 번호로 만든 카카오톡 계정 인증·복구가 어려워질 수 있습니다. 계정을 계속 쓸 계획이면 번호 유지 비용까지 계산합니다.


::: practice
- [ ] 전용 폰의 Android 버전이 9 이상인지 확인했다
- [ ] 넣을 앱 목록과 넣지 않을 앱 목록을 적었다
- [ ] 상시 충전 위치와 와이파이를 정했다
- [ ] 한 개 폰으로 할 경우 두 번째 번호와 두 번째 카카오톡을 분리했다
:::

## 📋 프롬프트 모아보기 — 복사해서 바로 쓰기

초보자는 아래 순서대로 하나씩 쓰면 됩니다. 파란 상자의 **📋 복사 버튼**을 누르고 `[대괄호]` 부분만 내 내용으로 바꿔 보내세요. 한 단계가 끝나면 결과를 확인하고 다음으로 넘어가세요.

### STEP 1. 읽기만 시험

<div class="prompt-box not-prose" data-prompt="1-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-1 · 읽기만 시험</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 전용 폰 알림 읽기 도우미야. 답장은 보내지 마.
[입력] 확인할 시간 범위 [예: 오늘 아침부터]
[단계] 1) 새 알림만 읽어줘. 2) 보낸 사람·방·핵심을 한 줄씩 정리해줘. 3) 급한 것만 따로 표시해줘.
[출력] 알림 목록 표와 급한 일 표시
[검수] 알림에 없는 내용을 지어내지 않았는지, 답장을 보내지 않았는지 확인해줘.

</div>
</div>

### STEP 2. 초안만 만들기

<div class="prompt-box not-prose" data-prompt="1-2" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-2 · 초안만 만들기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 카톡 답장 초안 도우미야. 보내지 말고 내 확인을 기다려.
[입력] 채팅방 이름과 전할 내용 [예: 수강생방 / 내일 9시 안내]
[단계] 1) 방의 최근 대화를 읽고 맥락을 정리해줘. 2) 초안을 2개 만들어줘. 3) 보내기 전에 내가 확인할 숫자와 날짜를 표시해줘.
[출력] 초안 2개와 확인 표시
[검수] 승인 없이 전송하지 않았는지, 날짜·시간이 입력과 맞는지 확인해줘.

</div>
</div>

### STEP 3. 승인 뒤 보내기

<div class="prompt-box not-prose" data-prompt="1-3" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-3 · 승인 뒤 보내기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 카톡 발송 실행 도우미야. 내가 승인한 문장만 보내.
[입력] 채팅방 이름과 승인한 문장 [붙여넣기]
[단계] 1) 방 이름이 맞는지 먼저 보여줘. 2) 승인 문장 그대로 보내줘. 3) 보낸 뒤 화면을 확인해 결과를 알려줘.
[출력] 보낸 방·문장·시각 기록
[검수] 문장이 한 글자도 바뀌지 않았는지, 다른 방에 보내지 않았는지 확인해줘.

</div>
</div>

### STEP 4. 예약 찾기

<div class="prompt-box not-prose" data-prompt="1-4" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-4 · 예약 찾기</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 예약 정보 정리 도우미야. 공유는 내 승인 뒤에만 해.
[입력] 찾을 예약의 단서 [예: 어제 한 식당 예약]
[단계] 1) 대화에서 예약을 찾아줘. 2) 시간·인원·주소를 표로 정리해줘. 3) 빠진 정보는 [확인 필요]로 표시해줘.
[출력] 예약 정보 표
[검수] 대화에 없는 시간·주소를 지어내지 않았는지 확인해줘.

</div>
</div>

### STEP 5. 안전 규칙

<div class="prompt-box not-prose" data-prompt="1-5" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 1-5 · 안전 규칙</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

[역할] 너는 자동화 안전 규칙을 지키는 도우미야.
[입력] 맡길 일의 범위 [예: 카톡 읽기와 초안까지]
[단계] 1) 은행·결제·인증 앱은 건드리지 마. 2) 돈이 나가는 일은 결제 직전에 멈추고 나에게 물어봐. 3) 규칙을 어길 뻔한 상황이 있으면 바로 알려줘.
[출력] 안전 규칙 확인 문장과 멈춘 지점 보고
[검수] 결제·전송 같은 바깥으로 나가는 일을 승인 없이 하지 않았는지 확인해줘.

</div>
</div>

## 오늘의 체크리스트

- [ ] 프롬프트를 순서대로 하나씩 써 봤다
- [ ] 결과를 확인하고 다음 단계로 넘어갔다
- [ ] 바깥으로 나가는 일은 내 승인 뒤에만 하게 했다

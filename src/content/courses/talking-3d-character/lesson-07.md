---
number: 7
title: AI에게 맡기는 프롬프트
subtitle: 복사해서 Claude Code에 붙여 넣는 세 가지 — 점검, 한국어 입모양 비교, 문장 목록 일괄 처리
goal: 이 과정의 작업을 Claude Code 같은 AI에게 맡길 때 쓰는 프롬프트를 내 상황에 맞게 고쳐서 씁니다.
minutes: 20
part: 3부 · 영상 만들기
---

## 먼저 알아 둘 것

- 아래 프롬프트는 이 과정의 스크립트(`render_lines.py`, `make_dialogue.py`, `tts_voxcpm.py`, `envelope_cues.py`)와 함께 쓰는 걸 전제로 해요. 스크립트 파일을 작업 폴더에 먼저 저장하세요.
- **API 키·토큰은 채팅에 붙여 넣지 마세요.** 키가 필요한 서비스(Azure·Typecast·ElevenLabs·Tripo)는 환경변수에 직접 등록하고, 프롬프트에는 변수 이름만 적어요.
- 한 번에 많이 시키지 말고 **문장 한 개 → 세 개 → 목록 전체** 순서로 넓혀요.

## 프롬프트 1 — 내 캐릭터 3D 점검과 시험 영상 한 편

<div class="prompt-box not-prose" data-prompt="7-1" data-level="beginner">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 7-1</span><span class="prompt-level prompt-level-beginner">🟢 초급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

내 Blender 파일 [character.blend] 의 얼굴 메시 [Face] 로 말하는 세로 영상(720×1280, 30fps)을 만들 거야. 영상 생성 서비스는 쓰지 않아.
먼저 파일을 열어서 아래를 확인하고, 없는 것은 만들지 말고 "없음"이라고 표로 먼저 보고해 줘.
① 정면 카메라가 있고 Scene 카메라로 지정되어 있는지
② 얼굴 메시에 모양키 mouth_A~mouth_H, mouth_X, blink 가 있는지 (mouth_X 는 없어도 돼)
③ A 와 X(쉬는 입)를 켰을 때 입이 완전히 닫히는지
확인이 끝나면 작업 폴더의 render_lines.py 와 shape_test.json 으로 모양 9개를 한 장(sheet.png)에 모아 보여 줘.
그다음 내가 승인하면 [영어 한 문장] 으로 시험 영상 한 편(WAV → Rhubarb → render_lines.py → ffmpeg)을 만들어 줘.
규칙: 같은 입·눈 상태는 한 번만 그려 재사용하고, A·X 닫힌 입은 2프레임 이상 유지해 줘. 기존 파일은 덮어쓰지 말고 새 이름으로 만들어 줘.

</div>
</div>

## 프롬프트 2 — 한국어 입모양 세 가지 비교

<div class="prompt-box not-prose" data-prompt="7-2" data-level="intermediate">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 7-2</span><span class="prompt-level prompt-level-intermediate">🟡 중급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

한국어 문장 5개로 입모양을 세 방법으로 비교해 줘. 문장: [한국어 문장 5개를 줄마다 하나씩]
방법 ① rhubarb -r phonetic ② envelope_cues.py(소리 크기) ③ ① 결과에서 ㅁ·ㅂ·ㅍ 구간에 A 를 넣어 손으로 고친 것
각 문장마다 render_lines.py 로 세 가지 영상을 만들고, 화면 한쪽에 세 개를 나란히 붙인 비교 영상 하나로 보여 줘.
나는 "닫아야 할 소리에서 입이 닫히는지", "입 벌림이 소리 크기와 맞는지" 두 가지를 볼 거야.
Rhubarb 가 한국어 대사 글(-d)을 어떻게 다루는지는 공식 README 에 없으니, 확인되지 않은 효과를 있다고 말하지 마.
결과는 문장 × 방법 표(닫힘 OK/NG, 입 벌림 OK/NG)로 정리하고, 가장 나은 방법을 근거와 함께 추천해 줘. 영상 파일은 기존 것을 덮어쓰지 말고 새 이름으로 만들어 줘.

</div>
</div>

## 프롬프트 3 — 문장 목록 일괄 처리 (영어+한국어, 캐릭터 둘)

<div class="prompt-box not-prose" data-prompt="7-3" data-level="advanced">
<div class="prompt-box-header"><span class="prompt-box-badge">프롬프트 7-3</span><span class="prompt-level prompt-level-advanced">🔴 고급</span><button class="prompt-copy-btn" onclick="navigator.clipboard.writeText(this.closest('.prompt-box').querySelector('.prompt-box-body').innerText).then(()=>{this.textContent='✅';setTimeout(()=>{this.textContent='📋'},1500)})" title="복사">📋</button></div>
<div class="prompt-box-body">

아래 대본으로 dialogue.json 을 만들어 줘. 캐릭터는 [gyeol_en, gyeol_ko → Face_A / mina → Face_B] 이고, 문장마다 id(d001부터 고정), speaker, lang(en 또는 ko), text 를 넣어 줘.
대본: [영어/한국어 대본을 줄마다 "화자: 문장" 형태로]
순서는 이래.
① 문장 3개만 먼저 tts_voxcpm.py 로 목소리를 만들고(reference_wav_path 로 같은 목소리 고정) 내게 들려줄 파일 목록을 보여 줘. 내가 승인하기 전에는 나머지를 만들지 마.
② 승인하면 make_dialogue.py 로 3문장 영상을 만들고, 입모양·소리·길이가 맞는지 ffprobe 로 확인한 결과를 알려 줘.
③ 다시 승인하면 전체를 50문장씩 나눠서 돌리고, 50문장마다 "성공 N · 건너뜀 M · 실패 K" 와 실패한 id 표를 보고해 줘.
규칙: 이미 있는 audio/·out/ 파일은 덮어쓰지 말고 건너뛰어. 목소리를 바꾸려면 새 폴더를 만들어. 서비스 API 키는 환경변수로만 쓰고 내용을 출력하거나 저장하지 마. 공개 목소리(Fish Sheila 등)는 상업 이용 범위가 불분명하니 쓰지 마.

</div>
</div>

## 프롬프트를 고칠 때 기억할 것

- `[대괄호]` 안은 내 값으로 바꿔요. 파일·메시 이름이 다르면 그대로 알려 주세요.
- AI가 **확인하지 않은 것을 사실처럼 말하면** 근거를 물어보세요. 특히 한국어 입모양 효과, 목소리 라이선스, 서비스 요금이 그래요.
- 「시험 → 승인 → 확대」 순서를 지키면 잘못된 설정으로 수천 문장을 돌리는 일을 막을 수 있어요.

::: practice
- [ ] 프롬프트 7-1의 `[대괄호]`를 내 파일 이름으로 바꿔 시험 영상을 한 편 만들었다
- [ ] 한국어 문장 5개로 입모양 세 가지를 비교해 가장 나은 방법을 정했다
- [ ] 문장 3개로 7-3의 ①~②를 마치고 나서야 전체를 돌렸다
:::

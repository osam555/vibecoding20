---
number: 3
title: 목소리 만들기
subtitle: 영어·한국어 문장마다 WAV 한 개 — 무료 VoxCPM2가 기본, 유료는 대안
goal: 문장 목록을 문장 단위로 읽혀 같은 목소리의 WAV 파일들을 만들고, 스펙트럼으로 음질을 확인합니다.
minutes: 40
part: 2부 · 재료 만들기
---

## 목소리가 하는 일

문장마다 **WAV 한 개**가 필요해요. 입모양 시각표(4강)가 이 소리에서 나오고, 완성 영상의 소리도 이 파일이에요. 목소리가 바뀌면 영상 전체가 어색해지니, **한 캐릭터는 한 목소리**로 고정해요.

## 기본: VoxCPM2 (무료, 로컬)

VoxCPM2는 OpenBMB가 공개한 TTS 모델이에요. 공식 README에서 확인한 내용이에요.

- 라이선스: 코드와 모델 가중치 모두 **Apache-2.0** — 상업 이용 무료라고 적혀 있어요.
- **30개 언어**를 지원하고 영어와 한국어가 모두 들어 있어요. 출력은 **48kHz**예요.
- **목소리 설계(Voice Design)**: 참조 음성 없이 설명으로 목소리를 만들어요. 텍스트 맨 앞에 괄호로 적어요. 예: `(A young woman, gentle and sweet voice)Hello!`
- **참조 음성으로 목소리 고정(Controllable Cloning)**: `reference_wav_path`에 짧은 WAV를 주면 그 목소리 색으로 읽어요. 같은 참조를 계속 쓰면 같은 목소리가 나와요.
- 설치 요건(README): Python 3.10 이상 3.13 미만, PyTorch 2.5 이상, CUDA 12 이상. 앱 실행 옵션에 `mps`가 있어 애플 실리콘도 가능성이 보이지만, **맥에서 모델이 도는지는 이 글에서 확인하지 못했어요.** 직접 시험해 보세요.

### 쓰는 순서

1. **목소리 설계로 한 문장**을 만들어 마음에 드는 목소리를 찾아요.
2. 마음에 드는 WAV 하나를 **참조 음성**으로 저장해요(`voices/gyeol_ref.wav`).
3. 이후 모든 문장은 `reference_wav_path`로 그 참조를 줘서 같은 목소리로 읽어요.
4. **긴 글은 한 번에 만들지 말고 문장 단위로** 만들어요. 한 번에 길게 읽히면 빨라지거나 구절이 빠지는 일이 생겨서, 문장마다 한 번씩 만들어 이어 붙이는 쪽이 안전해요. (영상도 문장마다 만들 거라 구조가 같아요.)

### 문장 목록 `dialogue.json`

영어·한국어를 한 파일에 섞을 수 있어요. 6강에서 이 파일을 그대로 써요.

```json
{
  "characters": {
    "gyeol": {"mesh": "Face_A"},
    "mina":  {"mesh": "Face_B"}
  },
  "lines": [
    {"id": "d01", "speaker": "gyeol", "lang": "en", "text": "Where are you going?"},
    {"id": "d02", "speaker": "mina",  "lang": "ko", "text": "카페에 가요. 같이 갈래요?"}
  ]
}
```

### 문장마다 WAV 만들기 `tts_voxcpm.py`

> **미검증**: 이 스크립트는 VoxCPM2 README의 Python API(`VoxCPM.from_pretrained`, `model.generate`, `reference_wav_path`, `model.tts_model.sample_rate`)를 따라 썼고, 파이썬 문법 검사만 했어요. 모델을 설치해 실제로 돌려 보지는 못했어요.

```python
"""dialogue.json 의 문장마다 VoxCPM2 로 WAV(48kHz 24-bit mono)를 만든다. 이미 있는 파일은 건너뛴다.
실행: python tts_voxcpm.py dialogue.json voices.json
voices.json 예: {"gyeol": {"reference_wav_path": "voices/gyeol_ref.wav"},
                 "mina":  {"design": "A young woman, clear and friendly voice"}}
"""
import json
import sys
from pathlib import Path

import soundfile as sf
from voxcpm import VoxCPM


def main(dialogue_path, voices_path):
    spec = json.loads(Path(dialogue_path).read_text(encoding="utf-8"))
    voices = json.loads(Path(voices_path).read_text(encoding="utf-8"))
    out_dir = Path("audio")
    out_dir.mkdir(exist_ok=True)
    model = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False)
    for line in spec["lines"]:
        dest = out_dir / f"{line['id']}.wav"
        if dest.exists():
            continue
        voice = voices[line["speaker"]]
        kwargs = {"cfg_value": 2.0, "inference_timesteps": 10, "seed": 42}
        if "reference_wav_path" in voice:               # 같은 참조 음성 → 같은 목소리
            kwargs["reference_wav_path"] = voice["reference_wav_path"]
            text = line["text"]
        else:                                           # 참조가 없으면 설명으로 목소리 설계
            text = f"({voice['design']}){line['text']}"
        wav = model.generate(text=text, **kwargs)       # 한 문장씩 만든다
        sf.write(dest, wav, model.tts_model.sample_rate, subtype="PCM_24")
        print("wrote", dest)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
```

`voices.json` 예시예요. 목소리 설계로 처음 만든 뒤 마음에 드는 WAV를 참조로 바꿔 쓰세요.

```json
{
  "gyeol": {"reference_wav_path": "voices/gyeol_ref.wav"},
  "mina":  {"design": "A young woman, clear and friendly voice"}
}
```

```bash
pip install voxcpm soundfile
python tts_voxcpm.py dialogue.json voices.json     # audio/d01.wav, audio/d02.wav …
```

- 파일 이름이 문장 `id`예요. **이미 있는 파일은 건너뛰어요.** 목소리를 바꾸고 싶으면 덮어쓰지 말고 새 폴더·새 이름으로 만들어 비교해요.
- WAV는 **24-bit 48kHz 모노**로 저장해요(소리 원본은 AAC로 만들지 않아요).

## 유료 대안

| 서비스 | 쓰임 | 확인한 것 |
|---|---|---|
| Azure TTS | 한국어 남성 `ko-KR-BongJinNeural`, 여성 `ko-KR-SunHiNeural`. 영어 `en-US-JennyNeural`(여), `en-US-AndrewNeural`(남) 등 | 위 목소리 이름은 Microsoft Learn의 언어·목소리 목록(2026-12-22 확인)에 있어요. 요금은 확인하지 못했어요 |
| Typecast | 한국어 목소리 선택지가 넓어요 | 이 글에서는 약관·가격을 확인하지 못했어요 |
| ElevenLabs | 영어 품질과 목소리 복제 | 이 글에서는 약관·가격을 확인하지 못했어요 |

- **`ko-KR-HyunsuNeural`은 쓰지 않아요.** Microsoft 목록에는 있지만, 우리가 스펙트럼을 봤더니 12kHz 위가 비어 있었어요(아래). 새로 만들 때는 BongJin·SunHi를 써요.
- Fish Audio의 공개 목소리(Sheila 등)는 상업 이용 범위가 불분명해서 쓰지 않아요(1강).
- 유료 서비스를 쓸 때도 **WAV 24-bit 48kHz 모노로 받아** 이 강의 구조(문장마다 `audio/<id>.wav`)에 맞추면 4강부터는 똑같아요.

## 음질은 파일 이름이 아니라 스펙트럼으로 확인

목소리 이름만 믿지 말고 소리를 눈으로 봐요. 높은 소리(위쪽)가 비어 있으면 소리가 먹먹해요.

```bash
ffmpeg -y -i audio/d01.wav -lavfi "showspectrumpic=s=1000x500" spec.png
```

세로축 위쪽(12kHz 근처)까지 색이 이어지는지 봐요. 12kHz 위가 통째로 비면 대역이 잘린 목소리예요. 사람이 듣고도 같이 판단하세요.

## 속도(배속)와 인공 고주파

- 2배속 파일이 필요하면 영상은 `setpts`, 소리는 `atempo`로 만들어요(6강 응용).
- 소리가 먹먹하다고 **인공 고주파를 더하지 않아요.** 더 좋은 목소리나 다른 서비스로 바꾸는 게 맞아요.

::: practice
- [ ] `dialogue.json`에 영어 한 문장, 한국어 한 문장을 적었다
- [ ] 목소리 설계로 한 문장을 만들어 참조 WAV로 저장했다 (또는 Azure BongJin·SunHi로 한 문장씩 받았다)
- [ ] 두 문장이 `audio/d01.wav`, `audio/d02.wav`로 있다
- [ ] 스펙트럼 그림으로 위쪽 대역이 살아 있는지 봤다
:::

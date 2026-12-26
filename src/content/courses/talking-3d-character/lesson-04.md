---
number: 4
title: 입모양 시각표 만들기
subtitle: Rhubarb Lip Sync — 영어는 대사 글과 함께, 한국어는 phonetic, 그리고 한국어의 한계와 대안
goal: 문장마다 소리에서 입모양 시각표(JSON)를 뽑고, 한국어에서 나타나는 한계를 알고 대안을 고릅니다.
minutes: 35
part: 2부 · 재료 만들기
---

## Rhubarb Lip Sync가 하는 일

Rhubarb Lip Sync는 **녹음된 소리를 분석해서 "몇 초에 어떤 입 모양"** 인지를 적어 주는 프로그램이에요. 입 모양은 A~H와 X, 모두 9가지예요(2강). 결과는 TSV·XML·JSON으로 받을 수 있어서, 이 과정은 JSON을 써요.

공식 README·라이선스 문서에서 확인한 것:

- 라이선스는 **MIT**예요. 만든 입모양 데이터는 쓰는 사람의 것이라고 라이선스 요약에 적혀 있어요.
- 입력은 **WAV(.wav) 또는 Ogg Vorbis(.ogg)** 예요.
- 설치는 릴리스를 내려받아 압축을 풀면 끝이에요(저장소 Releases). 애플 실리콘 맥용 빌드가 있는지는 이 글에서 확인하지 못했으니 릴리스 목록에서 직접 확인하세요.

## 기본 사용법

```bash
rhubarb -f json -o d01.json d01.analysis.wav
```

`d01.json`은 이렇게 생겼어요(공식 README 예시).

```json
{
  "metadata": { "soundFile": "hi.wav", "duration": 0.47 },
  "mouthCues": [
    { "start": 0.00, "end": 0.05, "value": "X" },
    { "start": 0.05, "end": 0.27, "value": "D" },
    { "start": 0.27, "end": 0.31, "value": "C" },
    { "start": 0.31, "end": 0.43, "value": "B" },
    { "start": 0.43, "end": 0.47, "value": "X" }
  ]
}
```

- 처음은 항상 0.00초의 **X**(쉬는 입)이고, 마지막은 소리 끝의 닫힌 입이에요.
- 각 줄은 "이 구간 동안 이 입 모양"이에요. 5강 스크립트가 이걸 프레임마다 읽어요.

## 영어: 대사 글을 함께 넣기

영어 소리는 기본 인식기(`pocketSphinx`)가 단어를 알아듣는 방식이라, **대사 글(dialog file)** 을 함께 주면 그 단어를 우선해서 더 정확해져요. README 설명: 대사 글은 ASCII 또는 UTF-8 일반 텍스트 파일이고, Rhubarb는 여전히 내부에서 단어를 인식하되 대사 글에 나오는 단어·구절을 우선한다고 해요.

```bash
printf '%s' "Where are you going?" > d01.txt
rhubarb -f json -r pocketSphinx -d d01.txt -o d01.json d01.analysis.wav
```

## 한국어: phonetic 인식기와 그 한계

README에 따르면 `pocketSphinx`는 **영어만** 알아들어요. 영어가 아닌 소리에는 `phonetic` 인식기를 쓰라고 해요. phonetic은 단어 대신 **개별 소리·음절**을 인식해서 언어에 상관없이 쓸 수 있지만, README도 "결과는 보통 pocketSphinx보다 덜 정확하다"고 적었어요.

```bash
rhubarb -f json -r phonetic -o d02.json d02.analysis.wav
```

### 한국어에서 기대하면 안 되는 것

- **대사 글(`-d`)을 한국어에 쓰는 법은 README에 없어요.** 대사 글은 단어 인식 과정에서 쓴다고만 설명되어 있고, phonetic에서도 효과가 있는지는 확인하지 못했어요. 한국어에서는 대사 글 효과를 기대하지 마세요.
- Rhubarb의 입 모양 9개는 **영어 소리** 기준으로 설명돼요(예: "father"의 a → D). 한국어의 모음(ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ)과 받침 ㅁ·ㅂ·ㅍ이 어느 모양에 대응되는지는 공식 설명이 없어요. 대략 닫는 소리(ㅁ ㅂ ㅍ)는 A, 오므리는 ㅗ·ㅜ는 F·E, 크게 여는 ㅏ는 D·C 쪽이 되겠지만 **직접 눈으로 확인**해야 해요.
- 그래서 한국어는 "대충 맞다"가 정상이고, **A(닫힘)가 ㅁ·ㅂ·ㅍ에서 빠지는지**를 특히 봐요.

### 대안 3가지 (쉬운 순)

1. **그대로 phonetic을 쓰고 눈으로 확인**: 문장 몇 개로 5강 시험 렌더를 돌려 보고, 어색하면 아래 2·3번으로 가요.
2. **소리 크기만 따라가는 입모양 만들기**: 음소를 맞히지 않고 "입을 얼마나 벌리나"만 소리 크기로 정해요. 한국어에서도 같은 방식이라 안정적이고, 영어 소리에도 쓸 수 있어요(아래 스크립트).
3. **JSON을 손으로 보정**: 어색한 구간만 `value`를 바꿔요. 예: ㅁ·ㅂ·ㅍ 구간에 A를 직접 넣어요.

| 방법 | 정확도 | 노력 | 한국어에서 |
|---|---|---|---|
| phonetic | 음절 단위, 덜 정확 | 낮음 | 공식 지원 |
| 소리 크기(envelope) | 입 벌림 정도만 | 낮음 | 안정적, 닫는 소리(ㅁㅂㅍ)는 못 잡음 |
| 손 보정 | 필요한 곳만 | 높음 | 가장 자연스러움 |

다른 한국어 음소 정렬 도구를 쓰는 방법도 생각할 수 있지만, 이 글에서는 확인하지 못해서 적지 않아요.

### 소리 크기로 입모양 만들기 `envelope_cues.py`

16-bit PCM WAV를 읽어서 Rhubarb와 **같은 모양의 JSON**을 만들어요. (사인파 WAV로 실행해 JSON이 만들어지는 것까지 확인했고, 실제 사람 목소리·한국어 영상으로는 확인하지 못했어요.)

```python
"""WAV의 소리 크기만으로 입 모양 JSON을 만든다 (Rhubarb 결과가 한국어에서 어색할 때의 대체).
사용: python envelope_cues.py in.wav out.json
정확한 음소를 따르지 않고 '입을 얼마나 벌리나'만 따라간다. 모양: X(쉼) A(닫힘) B(조금) C(벌림) D(크게)
"""
import json
import sys
import wave

import numpy as np

STEP = 1 / 30          # 30fps에 맞춰 프레임마다 한 값
LEVELS = (("D", 0.60), ("C", 0.35), ("B", 0.12), ("A", 0.04))   # 최대 크기 대비 비율


def main(src, dst):
    with wave.open(src, "rb") as w:
        sr, ch, width = w.getframerate(), w.getnchannels(), w.getsampwidth()
        raw = w.readframes(w.getnframes())
    if width != 2:
        raise SystemExit("16-bit PCM WAV만 지원합니다 (24-bit는 ffmpeg로 16-bit 사본을 만드세요)")
    x = np.frombuffer(raw, dtype="<i2").astype(np.float32)
    x = x.reshape(-1, ch).mean(axis=1) / 32768.0
    hop = int(sr * STEP)
    n = len(x) // hop
    rms = np.sqrt((x[: n * hop].reshape(n, hop) ** 2).mean(axis=1))
    peak = max(rms.max(), 1e-9)
    shapes = []
    for r in rms / peak:
        shapes.append(next((s for s, t in LEVELS if r >= t), "X"))
    cues, start = [], 0
    for i in range(1, n + 1):
        if i == n or shapes[i] != shapes[start]:
            cues.append({"start": round(start * STEP, 2), "end": round(i * STEP, 2), "value": shapes[start]})
            start = i
    json.dump({"metadata": {"soundFile": src, "duration": round(len(x) / sr, 2)}, "mouthCues": cues},
              open(dst, "w", encoding="utf-8"), ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
```

```bash
python envelope_cues.py d02.analysis.wav d02.json
```

모양 이름은 X·A·B·C·D만 쓰기 때문에 모양키는 그 5개만 있어도 돼요. 비율(`LEVELS`)은 목소리 크기에 따라 조정하세요.

## 닫힌 입은 2프레임 이상

b·p·m 소리는 **입이 완전히 닫히는 순간**이 있어야 말처럼 보여요. 30fps에서 한 프레임은 약 0.033초라, Rhubarb가 0.04초짜리 A를 줘도 프레임에는 1장밖에 안 잡히거나 건너뛰어질 수 있어요. 가이드의 규칙도 같아요.

> **A·X 구간마다 입이 완전히 닫힌 프레임이 두 장 이상** 있어야 b·p·m이 자연스럽다.

5강 `render_lines.py`의 `enforce_closed_runs`가 이 규칙을 지켜요. A·X가 1프레임만 이어지면 다음 프레임도 닫힌 입으로 바꿔 2프레임 이상으로 늘려요.

## 한 문장에서 JSON까지 (스크립트 흐름)

6강의 `make_dialogue.py`가 아래를 문장마다 해 줘요. 손으로 하려면 이 순서예요.

```bash
# 1) 분석용 16-bit 16kHz 모노 사본 (소리 길이는 그대로. 24-bit WAV를 바로 읽는지는 확인하지 못해서 안전하게 변환)
ffmpeg -y -loglevel error -i audio/d01.wav -ac 1 -ar 16000 -c:a pcm_s16le d01.analysis.wav
# 2) 영어는 대사 글과 함께, 그 밖의 언어는 phonetic
rhubarb -f json -r pocketSphinx -d d01.txt -o d01.json d01.analysis.wav
```

기본으로는 9개 모양을 다 써요. **확장 모양(G·H·X)을 안 만들었다면** `--extendedShapes` 로 끌 수 있어요. 예: G·X만 쓰면 `--extendedShapes GX`, 기본 여섯 개만 쓰면 `--extendedShapes ""`.

::: practice
- [ ] Rhubarb를 내려받아 `rhubarb -f json -o out.json 문장.wav`를 한 번 돌렸다
- [ ] 영어 문장은 대사 글과 함께(`-r pocketSphinx -d`) 돌려 JSON을 열어 봤다
- [ ] 한국어 문장은 `-r phonetic`으로 돌려 JSON을 열어 봤다
- [ ] 마음에 안 들면 `envelope_cues.py`로 만든 JSON과 비교해 봤다
:::

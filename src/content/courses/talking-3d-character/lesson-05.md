---
number: 5
title: 렌더하고 영상으로 합치기
subtitle: Blender 파이썬이 시각표대로 입·눈을 바꿔 그리고, ffmpeg가 소리와 묶습니다
goal: 문장 하나의 WAV와 입모양 JSON으로 PNG 프레임을 렌더하고, ffmpeg로 720×1280, 30fps MP4를 만듭니다.
minutes: 50
part: 3부 · 영상 만들기
---

## 흐름

```text
audio/d01.wav ─┬→ (4강) rhubarb → d01.json ─┐
               └────────────────────────────┴→ render_lines.py (Blender) → frames/d01/00001.png …
                                                         └→ ffmpeg → out/d01.mp4
```

몸은 그대로 두고 **입 모양키 · 눈 깜빡임 · (선택) 고개 숙임**만 프레임마다 바꿔요. 입 벌림에 맞춰 턱·볼이 내려가는 건 2강에서 모양키에 이미 넣어 둔 변형이에요.

## 1. 렌더 스크립트 `render_lines.py`

> **검증한 것과 못 한 것** (이 글을 쓸 때 실제로 한 일)
> - **검증함**: Blender 5.0.1의 `bpy` 파이썬 모듈로, 모양키가 달린 합성 구체 씬(카메라·조명 포함)에 이 스크립트를 실행했어요. 렌더 엔진은 Workbench로 바꿔서 돌렸고, 프레임 PNG가 소리 길이만큼 만들어지는 것, 같은 상태는 다시 그리지 않고 재사용되는 것, A·X 1프레임 구간이 2프레임으로 늘어나는 것을 확인했어요.
> - **검증 못 함**: 실제 캐릭터 파일, 실제 Rhubarb 출력, EEVEE/Cycles의 화질·속도, Blender 4.x(4.x에서도 같은 API라고 보지만 돌려 보지 못했어요), 고개(`--head`) 움직임의 보기 좋음.
> - 그러니 **미검증 부분은 시험 렌더 몇 장으로 직접 확인**하세요.

핵심 규칙은 이렇게 정해 뒀어요.

| 규칙 | 값 | 이유 |
|---|---|---|
| 프레임 | 30fps, 720×1280 | 가이드 영상과 같은 세로 규격 |
| 입 모양 선택 | 프레임 **가운데 시각**의 Rhubarb 구간 | 구간 경계의 흔들림 방지 |
| 닫힌 입 | A·X가 1프레임만 이어지면 다음 프레임도 닫힘으로 | 4강: 2프레임 이상 |
| 눈 깜빡임 | 3.2초마다 4프레임(0.5→1→1→0.5) | 눈 상태를 3단계로만 써서 재사용을 늘림 |
| 고개 | 입 모양별로 정한 작은 값(선택) | 큰 소리 구간에서 살짝 숙임 |
| 재사용 | (말하는 캐릭터, 입, 눈, 고개) 상태마다 PNG 하나 | 문장이 달라도 같은 그림은 한 번만 |
| 소리가 끝난 뒤 | 0.25초 닫힌 입으로 유지 | 마지막 소리가 잘려 보이지 않게 |

```python
"""Rhubarb 입모양 JSON + WAV 한 쌍 → PNG 프레임 묶음.

실행 (Blender 4.x 이상):
  blender -b character.blend --python render_lines.py -- \
      --cues s1.json --audio s1.wav --out frames/s1 --mesh Face
"""
import argparse
import bisect
import json
import math
import shutil
import sys
import wave
from pathlib import Path

import bpy

FPS = 30
SHAPES = "ABCDEFGHX"
CLOSED = {"A", "X"}
MIN_CLOSED_FRAMES = 2          # A·X 닫힌 입은 2프레임 이상 유지
TAIL_SECONDS = 0.25            # 소리가 끝난 뒤 입을 닫고 잠깐 더 둔다
BLINK_PERIOD_S = 3.2           # 눈 깜빡임 간격
BLINK_PROFILE = (0.5, 1.0, 1.0, 0.5)   # 4프레임 동안 감김 정도
# 입 모양별 고개 숙임(라디안). 작게. 단계가 적을수록 같은 프레임을 재사용하기 쉽다.
HEAD_PITCH = {"D": 0.03, "C": 0.02, "E": 0.02, "H": 0.015}


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    p = argparse.ArgumentParser()
    p.add_argument("--cues", required=True, help="rhubarb -f json 결과")
    p.add_argument("--audio", required=True, help="같은 문장의 WAV")
    p.add_argument("--out", required=True, help="PNG를 쓸 폴더")
    p.add_argument("--mesh", default="Face", help="말하는 캐릭터의 메시 오브젝트 이름")
    p.add_argument("--idle", default="", help="말하지 않는 캐릭터 메시 (쉼표로 구분, 눈만 깜빡임)")
    p.add_argument("--head", default="", help="고개를 숙일 오브젝트 이름(선택)")
    p.add_argument("--cache", default="cache", help="이미 그린 (입·눈·고개) 상태 PNG를 모아 두는 폴더")
    return p.parse_args(argv)


def wav_seconds(path):
    with wave.open(path, "rb") as w:
        return w.getnframes() / w.getframerate()


def load_cues(path):
    cues = json.loads(Path(path).read_text(encoding="utf-8"))["mouthCues"]
    for c in cues:
        if c["value"] not in SHAPES:
            raise ValueError(f"알 수 없는 입 모양: {c['value']}")
    return cues


def shapes_per_frame(cues, n_frames):
    starts = [c["start"] for c in cues]
    out = []
    for f in range(n_frames):
        i = max(bisect.bisect_right(starts, (f + 0.5) / FPS) - 1, 0)   # 프레임 가운데 시각 기준
        out.append(cues[i]["value"])
    return out


def enforce_closed_runs(shapes):
    """닫힌 입(A·X)이 1프레임만 이어지면 다음 프레임까지 늘려 2프레임 이상으로 만든다."""
    out = list(shapes)
    i = 0
    while i < len(out):
        if out[i] not in CLOSED:
            i += 1
            continue
        j = i
        while j < len(out) and out[j] in CLOSED:
            j += 1
        if j - i < MIN_CLOSED_FRAMES and j < len(out):
            out[j] = out[j - 1]
            j += 1
        i = j
    return out


def blink_value(frame):
    period = round(BLINK_PERIOD_S * FPS)
    k = frame % period
    return BLINK_PROFILE[k] if k < len(BLINK_PROFILE) else 0.0


def key_blocks(obj):
    if obj is None or obj.data.shape_keys is None:
        raise RuntimeError(f"{obj and obj.name}: 모양키(Shape Keys)가 없습니다")
    return obj.data.shape_keys.key_blocks


def set_pose(speaker, idles, head, shape, blink):
    kb = key_blocks(speaker)
    for s in SHAPES:
        name = f"mouth_{s}"
        if name in kb:                       # mouth_X 는 없어도 된다(기본 모양 = 쉬는 입)
            kb[name].value = 1.0 if s == shape else 0.0
    kb["blink"].value = blink
    for obj in idles:
        key_blocks(obj)["blink"].value = blink
    if head is not None:
        head.rotation_euler.x = HEAD_PITCH.get(shape, 0.0)


def main():
    a = parse_args()
    scene = bpy.context.scene
    scene.render.resolution_x, scene.render.resolution_y = 720, 1280
    scene.render.resolution_percentage = 100
    scene.render.fps = FPS
    scene.render.image_settings.file_format = "PNG"
    if scene.camera is None:
        raise RuntimeError("씬에 카메라가 없습니다")

    objs = bpy.data.objects
    speaker = objs.get(a.mesh)
    idles = [objs[n] for n in a.idle.split(",") if n]
    head = objs.get(a.head) if a.head else None
    cues = load_cues(a.cues)
    used = {c["value"] for c in cues} - {"X"}
    for need in [f"mouth_{s}" for s in sorted(used)] + ["blink"]:
        if need not in key_blocks(speaker):
            raise RuntimeError(f"{a.mesh}에 모양키 {need} 가 없습니다")

    total = wav_seconds(a.audio) + TAIL_SECONDS
    n_frames = math.ceil(total * FPS)
    shapes = enforce_closed_runs(shapes_per_frame(cues, n_frames))

    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    cache_dir = Path(a.cache)
    cache_dir.mkdir(parents=True, exist_ok=True)
    rendered = 0
    for f, shape in enumerate(shapes):
        blink = blink_value(f)
        pitch = HEAD_PITCH.get(shape, 0.0) if head else 0.0
        # 같은 (말하는 캐릭터, 입, 눈, 고개) 상태는 PNG 하나로 둔다 → 문장이 달라도 재사용
        cached = cache_dir / f"{a.mesh}_{shape}_b{round(blink * 10):02d}_p{round(pitch * 1000):03d}.png"
        if not cached.exists():
            set_pose(speaker, idles, head, shape, blink)
            scene.render.filepath = str(cached)
            bpy.ops.render.render(write_still=True)
            rendered += 1
        shutil.copyfile(cached, out / f"{f + 1:05d}.png")
    print(f"프레임 {n_frames}장 중 새로 그린 것 {rendered}장 (재사용 {n_frames - rendered}장)")


main()
```

### 실행

```bash
# macOS 예: /Applications/Blender.app/Contents/MacOS/Blender 를 blender 대신 쓰세요
blender -b character.blend --python render_lines.py -- \
  --cues d01.json --audio audio/d01.wav --out frames/d01 --mesh Face --cache cache
```

- `-b`는 화면 없이(백그라운드) 실행하는 옵션이에요. `--` 뒤의 인자는 스크립트가 받아요.
- `--head 오브젝트이름`을 주면 그 오브젝트의 고개 숙임(X축 회전)을 입 모양에 맞춰 바꿔요. 머리가 따로 움직이는 오브젝트(빈 오브젝트 아래 머리)일 때 쓰세요. 안 주면 고개는 가만히 둬요.
- 렌더 엔진·샘플 수는 **`character.blend`에 저장된 설정을 그대로** 써요. 빠른 쪽이 필요하면 Blender에서 엔진을 EEVEE로 하고 샘플을 낮춰 저장하세요.

### 속도: 같은 상태는 한 번만 그리기

캐릭터·카메라·조명이 그대로니까, **입(9) × 눈(3단계)** 조합이 같으면 그림도 똑같아요. 스크립트는 상태마다 `cache/` 폴더에 PNG를 하나씩 두고, 이미 있으면 **그리지 않고 복사**해요. 문장이 달라도 `cache/`를 같이 쓰면, 처음 몇 문장 뒤에는 거의 그리지 않게 돼요. (가이드도 "같은 입·눈 상태는 한 번만 그려 다시 쓰면 렌더가 빨라진다"고 적었어요.)

- 시험에서는 1.2초 문장(44프레임)에서 7장만 새로 그렸고, 이어서 다른 문장을 같은 `cache`로 돌리자 89프레임 중 6장만 새로 그렸어요. (합성 씬 기준이라 실제 캐릭터에서는 숫자가 달라요.)
- **캐릭터·카메라·조명·모양키를 고치면 `cache/`의 그림이 옛것이에요.** 폴더를 새 이름으로 바꿔서(예: `cache_v2`) 새로 만들어요.

## 2. 프레임 → MP4

```bash
ffmpeg -y -framerate 30 -i frames/d01/%05d.png -i audio/d01.wav \
  -c:v libx264 -pix_fmt yuv420p -crf 18 -c:a aac -b:a 192k -shortest out/d01.mp4
```

- `-pix_fmt yuv420p`는 휴대폰·SNS 어디서든 재생되게 하는 설정이에요.
- 이 명령은 실제로 실행해서 720×1280, 30fps, H.264 + AAC 영상이 만들어지는 것까지 확인했어요.

### 무손실 원음이 필요할 때

공유용 MP4는 AAC로 충분하지만, 소리를 그대로 남기고 싶으면 PCM으로 내려요. **16-bit PCM 48kHz**로 내리는 예(디더 포함):

```bash
ffmpeg -y -i audio/d01.wav -i out/d01.mp4 -map 1:v -map 0:a \
  -af "aresample=out_sample_fmt=s16:dither_method=triangular" \
  -c:v copy -c:a pcm_s16le out/d01_lossless.mkv
```

> **안드로이드에서 소리가 안 날 때**: 우리 경험상 안드로이드 Media3(ExoPlayer)는 `.mov` 안의 **24-bit PCM(`pcm_s24le`)** 을 재생하지 못해 **영상만 나오고 무음**이에요. 24-bit이면 `.mkv` 사본을 올리거나 16-bit로 내리세요. 앱에 올릴 영상은 `ffprobe`로 소리 코덱을 확인하고, **URL이 열리는 것·ffprobe가 통과하는 것은 재생 검증이 아니에요.** 출시 전 실기기에서 소리까지 들어 보세요.

### 2배속 파일

영상은 `setpts`, 소리는 `atempo`로 같이 빠르게 해요. (실행해서 1.2초 → 0.67초가 되는 것을 확인했어요.)

```bash
ffmpeg -y -i out/d01.mp4 -filter_complex "[0:v]setpts=0.5*PTS[v];[0:a]atempo=2.0[a]" \
  -map "[v]" -map "[a]" out/d01_2x.mp4
```

## 3. 문제가 생겼을 때

| 증상 | 확인 |
|---|---|
| `모양키(Shape Keys)가 없습니다` | 얼굴 메시 이름이 `--mesh`와 같은지, 2강 스크립트로 키를 만들었는지 |
| `모양키 mouth_D 가 없습니다` | 시각표에 D가 있는데 키가 없어요. 키를 만들거나 4강 `--extendedShapes`로 해당 모양을 끄세요 |
| `씬에 카메라가 없습니다` | 3단계 카메라를 만들고 Scene 카메라로 지정 |
| 입이 안 움직여요 | 모양키 슬라이더를 직접 1로 올려 변형이 보이는지, Relative/Absolute 설정(Relative가 기본)을 확인 |
| 입술이 다물리지 않아요 | `mouth_A` 키 모양 수정(2강) |
| 영상 길이가 소리보다 길어요 | 정상이에요. 끝에 0.25초가 더 붙어요(`TAIL_SECONDS`) |
| 한 장도 다시 그리지 않아요 | `cache/`에 옛 그림이 있어요. 새 이름의 폴더를 주세요 |

::: practice
- [ ] `render_lines.py`를 저장하고 시험 문장 한 개를 `--cache cache`로 렌더했다
- [ ] `frames/d01/`에 프레임이 소리 길이(+0.25초)만큼 있다
- [ ] ffmpeg로 MP4를 만들어 소리와 입이 맞는지 재생해 봤다
- [ ] 같은 `cache/`로 두 번째 문장을 렌더해서 새로 그리는 장수가 줄어드는 것을 확인했다
:::

---
number: 6
title: 회화 영상으로 확장하기
subtitle: 두 캐릭터·영어+한국어 대화 — 문장 목록 하나로 목소리부터 한 편까지 돌리기
goal: 문장 목록(dialogue.json) 하나로 목소리 → 입모양 → 렌더 → 문장별 MP4 → 대화 한 편까지 이어서 돌립니다.
minutes: 40
part: 3부 · 영상 만들기
---

## 대화 영상의 구조

회화 영상은 **문장 여러 개를 이어 붙인 것**이에요. 문장 하나는 이미 5강에서 만들었으니, 남은 건 (1) 누가 말하는지, (2) 어느 언어인지를 문장마다 적어 주고, (3) 같은 일을 반복시키는 거예요.

```text
dialogue.json ─→ tts_voxcpm.py ─→ audio/<id>.wav
                                        │
                make_dialogue.py: 문장마다  rhubarb → render_lines.py → ffmpeg → out/<id>.mp4
                                        │
                                  out/dialogue.mp4   (문장 클립을 순서대로 이어 붙임)
```

## 1. 한 장면에 캐릭터 둘

- Blender 파일에 얼굴 메시 두 개를 둬요. 예: `Face_A`(결이), `Face_B`(미나). 각각 2강대로 `mouth_*`와 `blink` 키가 있어야 해요.
- 세로 화면(720×1280)이라 **위아래로 나누거나**, 작게 해서 **좌우로** 놓는 구도가 무난해요. 카메라는 하나로 두고, 둘이 모두 보이게 맞춰요.
- 말하는 캐릭터만 입이 움직이고, **말하지 않는 캐릭터는 눈만 깜빡여요**(`--idle`). 입은 쉬는 상태로 있어요.

## 2. 영어 한 문장 + 한국어 한 문장 (같은 캐릭터가 두 언어로)

같은 캐릭터가 영어와 한국어를 모두 말하게 하려면, 말하는 **목소리를 언어별로 따로** 두고 같은 얼굴(메시)에 연결해요. 이름(`speaker`)이 목소리 열쇠이고, `mesh`가 얼굴이에요.

```json
{
  "characters": {
    "gyeol_en": {"mesh": "Face_A"},
    "gyeol_ko": {"mesh": "Face_A"},
    "mina":     {"mesh": "Face_B"}
  },
  "lines": [
    {"id": "d01", "speaker": "gyeol_en", "lang": "en", "text": "Where are you going?"},
    {"id": "d02", "speaker": "gyeol_ko", "lang": "ko", "text": "어디 가세요?"},
    {"id": "d03", "speaker": "mina",     "lang": "ko", "text": "카페에 가요."}
  ]
}
```

`voices.json`도 같은 이름으로 맞춰요(3강).

```json
{
  "gyeol_en": {"reference_wav_path": "voices/gyeol_en_ref.wav"},
  "gyeol_ko": {"reference_wav_path": "voices/gyeol_ko_ref.wav"},
  "mina":     {"reference_wav_path": "voices/mina_ko_ref.wav"}
}
```

- 언어(`lang`)에 따라 4강의 인식기가 바뀌어요. **`en`은 `pocketSphinx` + 대사 글, 그 밖은 `phonetic`**. 한국어 입모양이 어색하면 4강의 대안(소리 크기, 손 보정)을 써요.
- VoxCPM2는 언어 태그 없이 여러 언어를 읽는다고 README에 적혀 있어요. **한 목소리가 영어·한국어에서 같은 목소리로 들리는지는 확인하지 못했어요.** 위 예시는 안전하게 언어마다 참조를 따로 둔 거예요.

## 3. 문장 목록으로 한꺼번에 돌리기 `make_dialogue.py`

> **검증한 것과 못 한 것**
> - **검증함**: 가짜 `rhubarb`·`blender`(고정 JSON과 시험 프레임을 만들어 주는 셸 스크립트)를 PATH에 두고 돌려서, 영어는 `-r pocketSphinx -d`, 그 밖은 `-r phonetic`으로 호출되는 것, 말하는 얼굴과 `--idle` 얼굴이 문장마다 올바르게 바뀌는 것, 문장 클립 3개가 이어 붙은 `dialogue.mp4`가 만들어지는 것, 이미 만든 클립을 건너뛰는 것을 확인했어요.
> - **검증 못 함**: **진짜 Rhubarb와 진짜 Blender로 이 스크립트를 끝까지 돌려 보지는 못했어요. 미검증이에요.** 두 프로그램의 옵션은 공식 README에서 확인한 대로 썼어요.

```python
"""dialogue.json → 문장별 MP4 → 대화 한 편.
전제: audio/<id>.wav (3강 스크립트로 먼저 만든 목소리), rhubarb·blender·ffmpeg 가 PATH에 있음.
실행: python make_dialogue.py dialogue.json character.blend
"""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

BLENDER = os.environ.get("BLENDER", "blender")
RHUBARB = os.environ.get("RHUBARB", "rhubarb")
RENDER_SCRIPT = Path(__file__).with_name("render_lines.py")


def run(cmd):
    print("$", " ".join(str(c) for c in cmd))
    subprocess.run([str(c) for c in cmd], check=True)


def make_cues(line, work):
    """한 문장의 Rhubarb 입모양 JSON을 만든다. 영어는 대사 글을 함께, 그 밖의 언어는 phonetic."""
    wav = Path("audio") / f"{line['id']}.wav"
    probe = work / f"{line['id']}.16k.wav"          # 분석용 16-bit 16kHz 사본 (소리 길이는 그대로)
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-ac", "1", "-ar", "16000",
         "-c:a", "pcm_s16le", probe])
    cues = work / f"{line['id']}.json"
    cmd = [RHUBARB, "-f", "json", "-o", cues]
    if line["lang"] == "en":
        text = work / f"{line['id']}.txt"
        text.write_text(line["text"], encoding="utf-8")
        cmd += ["-r", "pocketSphinx", "-d", text]
    else:
        cmd += ["-r", "phonetic"]
    run(cmd + [probe])
    return cues


def render_line(blend, line, cues, meshes, speaker_mesh, work):
    frames = work / f"{line['id']}_frames"
    idle = ",".join(m for m in meshes if m != speaker_mesh)
    run([BLENDER, "-b", blend, "--python", RENDER_SCRIPT, "--",
         "--cues", cues, "--audio", Path("audio") / f"{line['id']}.wav",
         "--out", frames, "--mesh", speaker_mesh, "--idle", idle])
    clip = work / f"{line['id']}.mp4"
    run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", 30, "-i", frames / "%05d.png",
         "-i", Path("audio") / f"{line['id']}.wav", "-c:v", "libx264", "-pix_fmt", "yuv420p",
         "-crf", 18, "-c:a", "aac", "-b:a", "192k", "-ar", 48000, "-shortest", clip])
    return clip


def main(dialogue_path, blend):
    spec = json.loads(Path(dialogue_path).read_text(encoding="utf-8"))
    meshes = sorted({c["mesh"] for c in spec["characters"].values()})
    out_dir = Path("out")
    out_dir.mkdir(exist_ok=True)
    clips = []
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        for line in spec["lines"]:
            clip_path = out_dir / f"{line['id']}.mp4"
            if not clip_path.exists():                 # 이미 만든 문장은 건너뛴다 (덮어쓰지 않음)
                mesh = spec["characters"][line["speaker"]]["mesh"]
                clip = render_line(blend, line, make_cues(line, work), meshes, mesh, work)
                clip.replace(clip_path)
            clips.append(clip_path)
        listing = work / "list.txt"
        listing.write_text("".join(f"file '{c.resolve()}'\n" for c in clips), encoding="utf-8")
        run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", 0, "-i", listing,
             "-c", "copy", out_dir / "dialogue.mp4"])


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
```

```bash
python tts_voxcpm.py dialogue.json voices.json           # 3강: audio/<id>.wav
python make_dialogue.py dialogue.json character.blend    # out/<id>.mp4, out/dialogue.mp4
```

- **이어 하기**: `out/<id>.mp4`가 이미 있으면 건너뛰어요. 중간에 멈춰도 다시 실행하면 이어서 가요. 문장을 고쳤다면 그 `id`의 클립만 지우고 다시 실행하세요. (다른 문장은 그대로 둬요.)
- **같은 `cache/`**: `render_lines.py`의 `--cache`가 기본 `cache`라서 한 번 실행할 때마다 같은 폴더를 써요. 두 캐릭터는 `--mesh` 이름이 키에 들어가 있어서 서로 그림이 섞이지 않아요.
- `BLENDER`, `RHUBARB` 환경변수로 실행 파일 경로를 바꿀 수 있어요(예: macOS의 Blender).

## 4. 문장이 많을 때

가이드의 5400문장 추정(1강)처럼 문장이 많아지면 이렇게 나눠요.

1. **목소리를 먼저 모두** 만들어요. 가이드는 목소리 요청을 4개 동시에 보내서 시간을 줄이는 방식을 가정했어요. 목소리와 렌더는 서로 기다리지 않으니, 목소리를 만드는 동안 앞 문장은 렌더를 시작할 수 있어요.
2. 문장 `id`는 **고정**해요. 순번이 바뀌면 이어 하기가 꼬여요.
3. 한꺼번에 5400개를 돌리지 말고 **50~100개씩** 나눠서 `dialogue_01.json`, `dialogue_02.json`처럼 파일을 나눠요. 중간에 목소리·입모양이 이상한 문장을 먼저 걸러내요.
4. 실패한 문장은 `out/`에 클립이 없는 `id`예요. 로그를 보고 그 문장만 다시 돌려요.
5. 한 편으로 이어 붙이는 순서는 `lines`의 순서예요. 편집할 때는 `lines` 순서만 바꾸면 돼요.

## 5. 영어+한국어 학습 영상 패턴

가이드의 예시 영상은 영어 문장 하나를 읽는 짧은 영상이에요. 회화 학습 영상으로 확장하는 패턴 몇 가지예요.

| 패턴 | 문장 목록 |
|---|---|
| 영어 → 한국어 뜻 | `gyeol_en`(영어) → `gyeol_ko`(한국어) 한 쌍씩 |
| 두 사람 대화 | `gyeol_en` ↔ `mina_en` 번갈아 |
| 한 문장 반복 | 같은 문장을 두 번 (두 번째는 5강의 2배속 파일) |

화면에 자막을 넣으려면 가이드처럼 **영상 화면에는 글자를 넣지 않고**, 자막은 별도 파일(SRT)로 만들거나 편집 단계에서 얹어요. 문장 시간은 `audio/<id>.wav` 길이로 알 수 있어요.

::: practice
- [ ] `dialogue.json`에 영어 한 문장과 한국어 한 문장을 각각 다른 `speaker`로 적었다
- [ ] `tts_voxcpm.py`(또는 다른 목소리)로 두 문장의 WAV를 만들었다
- [ ] `make_dialogue.py`를 돌려 `out/dialogue.mp4`를 만들었다
- [ ] 한 문장만 고쳐서 그 클립만 다시 만들었다 (다른 클립은 건드리지 않았다)
:::

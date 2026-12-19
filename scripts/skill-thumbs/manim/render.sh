#!/bin/sh
# 사용: scripts/skill-thumbs/manim/render.sh   (python3 -m venv /tmp/manim-venv && /tmp/manim-venv/bin/pip install manim)
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../../.." && pwd)"
MANIM="${MANIM:-/tmp/manim-venv/bin/manim}"
OUT="$(mktemp -d)"
"$MANIM" -s --resolution 1600,600 --media_dir "$OUT" "$HERE/scene.py" ManimThumb >/dev/null 2>&1
PNG="$(find "$OUT" -name '*.png' | head -1)"
mkdir -p "$ROOT/public/skill-thumbs/manim-skills"
node -e 'require(process.argv[1])("sharp")(process.argv[2]).resize(1200,450,{fit:"cover"}).webp({quality:82}).toFile(process.argv[3])' "$ROOT/package.json" "$PNG" "$ROOT/public/skill-thumbs/manim-skills/manim.webp" 2>/dev/null || \
node -e 'require(require("path").join(process.argv[1],"node_modules/sharp"))(process.argv[2]).resize(1200,450,{fit:"cover"}).webp({quality:82}).toFile(process.argv[3])' "$ROOT" "$PNG" "$ROOT/public/skill-thumbs/manim-skills/manim.webp"
echo "-> public/skill-thumbs/manim-skills/manim.webp"

#!/bin/bash
# Run after build.sh. The scene writes the synchronized stereo WAV at startup.
set -eu
cd "$(dirname "$0")"
mkdir -p review
export PATH="/opt/homebrew/bin:$PATH"
export BLOODSHOT_SPP="${BLOODSHOT_SPP:-8}"
cd engine
./target/damage_control --backend ffmpeg --crf 15 --render ../review/DAMAGE-CONTROL-01.mp4

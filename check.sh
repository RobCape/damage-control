#!/bin/bash
# Scan a resized copy of every decoded frame and the exact-length stereo track.
set -eu
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:$PATH"
bs="${BLOODSHOT_BIN:-bloodshot}"
movie=review/DAMAGE-CONTROL.mp4
mkdir -p checks/frames
ffprobe -v error -show_streams -show_chapters -show_format -of json "$movie" > checks/probe.json
ffmpeg -nostdin -v error -xerror -i "$movie" -map 0:v -map 0:a -f null -
ffmpeg -nostdin -y -v error -i "$movie" -map 0:v:0 -vf scale=640:360 -start_number 0 checks/frames/%04d.png -map 0:a:0 -t 13.5 checks/playback.wav
"$bs" sheet --in "$movie" --frames 3,26,47,66,70,107,119,125,139,158,183,199,226,242,267,311 --cols 4 --tile-w 480 --labels --out review/contact.png
"$bs" qa --frames checks/frames --fps 24 --audio checks/playback.wav --cues 'press:2.875,left:4.75,right:5.333,verdict:11.75' --json > checks/playback.json

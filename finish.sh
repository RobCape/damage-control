#!/bin/bash
# Preserve the rendered H.264 stream. Let the two cotton close-ups sound softer.
set -eu
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:$PATH"
ffmpeg -nostdin -y -v error -i engine/target/damage_control.wav \
  -af "highpass=f=22,highshelf=frequency=470:gain=-14:enable='lt(t,1.25)+between(t,9.72,10.5)',volume=-0.7dB" \
  -ar 48000 -ac 2 review/foley.wav
ffmpeg -nostdin -y -v error -i review/DAMAGE-CONTROL-01.mp4 -i review/foley.wav -i cues.ffmeta \
  -map 0:v:0 -map 1:a:0 -map_metadata 2 -map_chapters 2 -c:v copy -c:a aac -b:a 256k \
  -movflags +faststart -t 13.5 review/DAMAGE-CONTROL.mp4

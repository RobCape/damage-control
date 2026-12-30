#!/bin/bash
set -eu
cd "$(dirname "$0")"
pin=ff7732d4d40683674059ffa9d87e336167136947
if [ ! -d engine ]; then
    git clone --depth 1 --branch v0.1.1 https://github.com/anomalyco/bloodshot.git engine
fi
cd engine
if [ "$(git rev-parse HEAD)" != "$pin" ]; then
    echo "This scene expects Bloodshot v0.1.1 at $pin. Use an empty engine directory or the matching checkout." >&2
    exit 1
fi
./scripts/bloodshot setup

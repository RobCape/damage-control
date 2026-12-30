#!/bin/bash
set -eu
cd "$(dirname "$0")"
cp damage_control.blood engine/src/examples/flagship/
cd engine
./scripts/bloodshot build damage_control

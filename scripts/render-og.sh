#!/usr/bin/env bash
# Render scripts/og.html to public/og.png (1200x630) with headless Chrome.
# Renders the cat on black; no text, so nothing gets cropped in previews.
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=5000 \
  --screenshot="$PWD/public/og.png" "file://$PWD/scripts/og.html"

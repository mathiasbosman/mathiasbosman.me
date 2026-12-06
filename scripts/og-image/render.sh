#!/usr/bin/env bash
# Renders scripts/og-image/template.html to public/og-image.jpg (1200×630).
# Needs Google Chrome or Chromium (set CHROME to override) and Python 3 with Pillow for the JPEG conversion.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
template="$root/scripts/og-image/template.html"
output="$root/public/og-image.jpg"
chrome="${CHROME:-$(command -v google-chrome || command -v chromium || command -v chromium-browser)}"
png="$(mktemp --suffix=.png)"
trap 'rm -f "$png"' EXIT

"$chrome" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --window-size=1200,630 --virtual-time-budget=3000 --screenshot="$png" "file://$template" >/dev/null 2>&1

python3 - "$png" "$output" <<'PY'
import sys
from PIL import Image

Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2], quality=88, optimize=True, progressive=True)
PY

echo "Wrote $output"

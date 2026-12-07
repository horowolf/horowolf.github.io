#!/bin/bash
# Rebuild the printable cards:
#   seat-sheet-bw-letter.pdf  black and white, US Letter, blank top band for the headrest-post holes
#   seat-card-4x6.pdf / .png  colour 4 x 6 in card (PNG at 300 dpi)
# Needs: qrencode (brew install qrencode), Google Chrome.
set -euo pipefail
cd "$(dirname "$0")"
URL="${1:-https://horowolf.github.io/}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

qrencode -t PNG -l H -m 0 -s 40 -o qr.png "$URL"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=seat-sheet-bw-letter.pdf "file://$PWD/card-bw.html"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf=seat-card-4x6.pdf "file://$PWD/card.html"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,1800 --screenshot=seat-card-4x6.png "file://$PWD/card.html?png"
echo "Built cards for $URL"

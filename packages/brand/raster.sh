#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
[ -x "$chrome" ] || { echo "raster: Chrome not found at $chrome; set CHROME" >&2; exit 1; }
command -v sips >/dev/null || { echo "raster: sips not found; this script needs macOS" >&2; exit 1; }
python3 -c "import PIL" 2>/dev/null || { echo "raster: python3 with Pillow is required" >&2; exit 1; }
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
color() { node -p "require('@afluem/tokens').tokens.$1"; }
ground="$(color light.color.surface)"
ink_light="$(color light.color.ink)"
ink_dark="$(color dark.color.ink)"
display="$(color base.font.family.display)"
mark="file://$PWD/assets/mark.svg"
woff2="$PWD/../ui/node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2"
[ -f "$woff2" ] || { echo "raster: $woff2 not found; run just install" >&2; exit 1; }
cp "$woff2" "$tmp/display.woff2"

shoot() {
  "$chrome" --headless=new --disable-gpu --hide-scrollbars --default-background-color="$1" \
    --force-device-scale-factor="$2" --window-size="$3" --virtual-time-budget=6000 \
    --allow-file-access-from-files --screenshot="$4" "file://$5" 2>/dev/null
}

trim() {
  python3 - "$1" "$2" <<'PY'
import sys
from PIL import Image
image = Image.open(sys.argv[1]).convert("RGBA")
box = image.getchannel("A").getbbox()
if box is None:
    sys.exit("raster: rendered image is empty")
image.crop(box).save(sys.argv[2], optimize=True)
PY
}

printf '<!doctype html><body style="margin:0"><img src="%s" style="display:block;width:512px;height:512px">' "$mark" >"$tmp/mark.html"
shoot 00000000 1 512,512 "$tmp/clear.png" "$tmp/mark.html"
shoot "${ground#\#}ff" 1 512,512 "$tmp/solid.png" "$tmp/mark.html"
shoot 00000000 2 512,512 "$tmp/clear-1024.png" "$tmp/mark.html"

out=assets/favicons
mkdir -p "$out"
sips -z 16 16 "$tmp/clear.png" --out "$out/favicon-16x16.png" >/dev/null
sips -z 32 32 "$tmp/clear.png" --out "$out/favicon-32x32.png" >/dev/null
sips -s format ico -z 32 32 "$tmp/clear.png" --out "$out/favicon.ico" >/dev/null
sips -z 192 192 "$tmp/clear.png" --out "$out/android-chrome-192x192.png" >/dev/null
cp "$tmp/clear.png" "$out/android-chrome-512x512.png"
sips -z 180 180 "$tmp/solid.png" --out "$out/apple-touch-icon.png" >/dev/null

png=assets/png
mkdir -p "$png"
cp "$tmp/clear-1024.png" "$png/mark-1024.png"
cp "$tmp/clear.png" "$png/mark-512.png"
for size in 256 128 64 32 16; do
  sips -z "$size" "$size" "$tmp/clear-1024.png" --out "$png/mark-$size.png" >/dev/null
done

lockup() {
  cat >"$tmp/lockup.html" <<HTML
<!doctype html><head>
<style>
@font-face { font-family: "Bricolage Grotesque Variable"; font-weight: 200 800; src: url("file://$tmp/display.woff2") format("woff2"); }
body { margin: 0; padding: 40px; background: transparent; }
.lockup { display: inline-flex; align-items: center; gap: 28px; }
.lockup img { display: block; width: 112px; height: 112px; }
.lockup span { font-family: $display; font-size: 88px; line-height: 1; font-weight: 800; letter-spacing: -0.03em; color: $1; white-space: nowrap; }
</style></head>
<body><div class="lockup"><img src="$mark" alt=""><span>afluem</span></div></body>
HTML
  shoot 00000000 2 1000,200 "$tmp/lockup-raw.png" "$tmp/lockup.html"
  trim "$tmp/lockup-raw.png" "$2"
}
lockup "$ink_light" "$png/lockup-on-light.png"
lockup "$ink_dark" "$png/lockup-on-dark.png"

printf '<!doctype html><body style="margin:0"><img src="file://%s/assets/avatar.svg" style="display:block;width:512px;height:512px">' "$PWD" >"$tmp/avatar.html"
shoot "${ground#\#}ff" 2 512,512 "$png/avatar-1024.png" "$tmp/avatar.html"
sips -z 512 512 "$png/avatar-1024.png" --out "$png/avatar-512.png" >/dev/null

paper="$(color 'light.color["stamp-paper"]')"
glyph() {
  printf '<!doctype html><body style="margin:0"><div style="width:512px;height:512px;background:%s;mask:url(file://%s/assets/glyph.svg) center / contain no-repeat"></div>' "$1" "$PWD" >"$tmp/glyph.html"
  shoot 00000000 2 512,512 "$2" "$tmp/glyph.html"
}
glyph "$ink_light" "$png/glyph-on-light-1024.png"
glyph "$paper" "$png/glyph-on-dark-1024.png"

echo "raster: favicons in packages/brand/$out, marks, lockups, glyphs and avatars in packages/brand/$png"

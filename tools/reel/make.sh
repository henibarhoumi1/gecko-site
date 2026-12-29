#!/bin/bash
# Makes a Gecko reel again after a change in film.html: bash tools/reel/make.sh pilates|food|fashion
# Needs Chrome, ffmpeg and Node 22. Writes the site's version; the full 1080 x 1920 one for Instagram stays in the temp folder.
set -e; R=$1; H=$(cd "$(dirname "$0")" && pwd); P=$H/../../public/work; T=${T:-$(mktemp -d)}; mkdir -p "$P/reels"
case $R in pilates) PORT=9461;; food) PORT=9462;; *) PORT=9463;; esac  # one each, so the three can run together
[ -f "$T/fr-$R/0000.jpg" ] || node "$H/film.mjs" "$T" "$R" all $PORT
ffmpeg -v error -y -framerate 24 -i "$T/fr-$R/%04d.jpg" -c:v libx264 -crf 25 -preset medium -pix_fmt yuv420p -movflags +faststart "$T/gecko-$R-1080.mp4"
web() { ffmpeg -v error -y -framerate 24 -i "$T/fr-$R/%04d.jpg" -vf scale=540:960:flags=lanczos -c:v libx264 -crf 29 -preset slow -pix_fmt yuv420p -movflags +faststart -an "$1"; }
still() { (cd "$H/../.." && node -e 'const [f,w,o]=process.argv.slice(1);require("sharp")(f).resize(+w).webp({quality:80}).toFile(o)' "$T/fr-$R/$(printf %04d "$1").jpg" "$2" "$3"); }
web "$P/reels/$R.mp4"; still 30 540 "$P/reels/$R.webp"
echo "$T/gecko-$R-1080.mp4"

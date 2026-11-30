#!/bin/sh
# Iron Verdict · tools/build-itch.sh · Zips the playable game for an itch.io HTML upload.
# Run from the repo root: sh tools/build-itch.sh  →  iron-verdict-itch.zip (index.html at the zip root)
set -e
cd "$(dirname "$0")/.."
rm -f iron-verdict-itch.zip
zip -q -r iron-verdict-itch.zip index.html manifest.webmanifest sw.js icons LICENSE
echo "Wrote iron-verdict-itch.zip ($(du -k iron-verdict-itch.zip | cut -f1)K)"

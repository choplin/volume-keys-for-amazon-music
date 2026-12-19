#!/usr/bin/env bash
# Build the Chrome Web Store upload zip into dist/.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
version="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' "$root/extension/manifest.json")"
out="$root/dist/volume-keys-for-amazon-music-$version.zip"

mkdir -p "$root/dist"
rm -f "$out"
(cd "$root/extension" && zip -qr -X "$out" . -x '.*')
echo "$out"

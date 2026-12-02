#!/bin/sh
# Bundles the chip explorer with three.js into model/chips.js.
# THREE points at a checkout of github.com/mrdoob/three.js (r187). DEBUG=true keeps a window.__c handle for screenshots.
set -e
cd "$(dirname "$0")/../.."
THREE="${THREE:-../three.js}"
esbuild src/model/chips/main.js --bundle --minify --format=esm --target=es2020 --define:DEBUG="${DEBUG:-false}" \
  --alias:three="$THREE/src/Three.js" --alias:three-addons="$THREE/examples/jsm" \
  --banner:js="/*! three.js r187 | MIT License | Copyright © 2010-2025 three.js authors */" \
  --outfile=model/chips.js

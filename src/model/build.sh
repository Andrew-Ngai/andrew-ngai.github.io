# Builds both 3D pages at once. three.js and anything else they share goes into one shared file,
# so a visitor who opens both pages downloads it once.
set -e
cd "$(dirname "$0")/../.."
THREE="${THREE:-../three.js}"
# keep the shared file the published pages point at, so a page cached from before this build still finds it
KEEP=$(git show HEAD:model/index.html 2>/dev/null | grep -o 'shared\.[A-Za-z0-9]*\.js' | head -1 || true)
for f in model/shared.*.js; do [ -e "$f" ] && [ "$(basename "$f")" != "$KEEP" ] && rm "$f"; done
esbuild model=src/model/model.js chips=src/model/chips/main.js --bundle --splitting --minify --format=esm --target=es2020 \
  --define:DEBUG="${DEBUG:-false}" --alias:three="$THREE/src/Three.js" --alias:three-addons="$THREE/examples/jsm" \
  --banner:js="/*! three.js r187 | MIT License | Copyright © 2010-2025 three.js authors */" \
  --outdir=model --chunk-names=shared.[hash] --log-level=warning
SHARED=$(grep -o 'shared\.[A-Za-z0-9]*\.js' model/model.js | head -1)
# point both pages' early-download hints at the new shared file
sed -i "s|shared\.[A-Za-z0-9]*\.js|$SHARED|" model/index.html model/chips/index.html
echo "built model/model.js, model/chips.js and model/$SHARED"

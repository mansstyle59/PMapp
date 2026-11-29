#!/usr/bin/env sh
# Assemble l'appli en un seul fichier dans _site/
set -eu
rm -rf _site && mkdir -p _site
cat src/head.html src/logic.js src/ui.js > _site/index.html
cp src/apple-touch-icon.png _site/
touch _site/.nojekyll
echo "Build OK : _site/index.html"

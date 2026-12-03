#!/usr/bin/env bash
set -euo pipefail
rm -rf dist
mkdir -p dist
cp index.html styles.css app.js app.config.ts manus-routes.json robots.txt sitemap.xml dist/
cp -R assets contato servicos dist/

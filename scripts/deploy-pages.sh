#!/bin/sh
# Build the deck and publish it to the gh-pages branch (GitHub Pages).
# Usage: sh scripts/deploy-pages.sh
set -e
cd "$(dirname "$0")/.."

BASE=/good-news-slides/
DECK=good-news-game
REMOTE=$(git remote get-url origin)
NAME=$(git config user.name)
EMAIL=$(git config user.email)
OUT=$(mktemp -d)

OPEN_SLIDE_BASE=$BASE npx open-slide build --out-dir "$OUT"

cd "$OUT"
# GitHub Pages has no SPA rewrites: give each route a real index.html,
# and let 404.html load the app for anything else.
cp index.html 404.html
for p in "s/$DECK" "s/$DECK/presenter" "s/$DECK/embed"; do
  mkdir -p "$p"
  cp index.html "$p/index.html"
done
touch .nojekyll

git init -q -b gh-pages
git add -A
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy $(date +%Y-%m-%d)"
git push -f "$REMOTE" gh-pages
echo "Deployed from $OUT"

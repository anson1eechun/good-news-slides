#!/bin/sh
# Build the deck and publish it to the gh-pages branch (GitHub Pages).
# Adds one commit on top of gh-pages and pushes it normally (no force push).
# Usage: sh scripts/deploy-pages.sh
set -e
cd "$(dirname "$0")/.."

BASE=/good-news-slides/
DECK=good-news-game
REMOTE=$(git remote get-url origin)
NAME=$(git config user.name)
EMAIL=$(git config user.email)
OUT=$(mktemp -d)

OPEN_SLIDE_BASE=$BASE npx open-slide build --out-dir "$OUT/site"

cd "$OUT/site"
# GitHub Pages has no SPA rewrites: give each route a real index.html,
# and let 404.html load the app for anything else.
cp index.html 404.html
for p in "s/$DECK" "s/$DECK/presenter" "s/$DECK/embed"; do
  mkdir -p "$p"
  cp index.html "$p/index.html"
done
touch .nojekyll

# Commit the built site as the whole tree of the next gh-pages commit.
git clone -q --no-checkout --single-branch --branch gh-pages "$REMOTE" "$OUT/pages"
export GIT_DIR="$OUT/pages/.git" GIT_WORK_TREE="$OUT/site"
git add -A
if git diff --cached --quiet HEAD; then
  echo "Nothing changed; gh-pages is already up to date."
  exit 0
fi
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy $(date +%Y-%m-%d)"
git push origin gh-pages
echo "Deployed from $OUT/site"

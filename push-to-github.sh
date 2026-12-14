#!/usr/bin/env bash
# One-shot publish of this repository to GitHub.
# Usage (Git Bash / macOS / Linux):
#   export GITHUB_TOKEN=ghp_xxx      # needs repo scope
#   bash push-to-github.sh           # defaults to user naonao888
#   export GITHUB_USER=other-name    # optional override
#   export GITHUB_REPO=china-in-english   # optional
# The token is used only in the push URL and is never written to .git/config.
set -euo pipefail

: "${GITHUB_TOKEN:?Please export GITHUB_TOKEN (needs repo scope)}"
GITHUB_USER="${GITHUB_USER:-naonao888}"
REPO="${GITHUB_REPO:-china-in-english}"
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"

if [ ! -d .git ]; then
  git init -b main
fi

git add -A
if ! git diff --cached --quiet; then
  git -c user.name="${GIT_AUTHOR_NAME:-$GITHUB_USER}" \
      -c user.email="${GIT_AUTHOR_EMAIL:-$GITHUB_USER@users.noreply.github.com}" \
      commit -m "China in English: mini program + web edition"
fi

echo "Creating repository ${GITHUB_USER}/${REPO} if needed..."
STATUS=$(curl -sS -o /tmp/cie_repo.json -w "%{http_code}" \
  -X POST \
  -H "Authorization: Bearer ${GITHUB_TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  https://api.github.com/user/repos \
  -d "{\"name\":\"${REPO}\",\"description\":\"Explore China in English - WeChat mini program + web edition\",\"private\":false,\"has_issues\":true}" || true)

case "$STATUS" in
  201) echo "Repository created." ;;
  422) echo "Repository already exists, reusing it." ;;
  *)   echo "GitHub API returned HTTP ${STATUS}:"; cat /tmp/cie_repo.json 2>/dev/null || true; exit 1 ;;
esac

echo "Pushing main..."
git push "https://${GITHUB_TOKEN}@github.com/${GITHUB_USER}/${REPO}.git" HEAD:main

echo ""
echo "Done: https://github.com/${GITHUB_USER}/${REPO}"

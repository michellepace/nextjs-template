#!/bin/bash
set -euo pipefail
[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0

# Claude only sees stdout, and only on exit 0
exec 3>&1 1>&2
warn() { echo "⚠️ $*" >&3; }
trap 'warn "session-start.sh failed at line $LINENO; later steps skipped"; exit 0' ERR
cd "$CLAUDE_PROJECT_DIR"

# `n auto` reads .nvmrc
export N_PREFIX=~/.local/node
if [ -x "$N_PREFIX/bin/node" ] || npx --yes n auto; then
  export PATH="$N_PREFIX/bin:$PATH"
  echo "export PATH=\"$N_PREFIX/bin:\$PATH\"" >>"$CLAUDE_ENV_FILE"
else
  warn "Node $(<.nvmrc) not installed; using $(node -v)"
fi

# Install packages and Lefthook, only if the lockfile changed
installed_lock=node_modules/.installed-package-lock.json
cmp -s package-lock.json "$installed_lock" \
  || { npm ci --no-audit --no-fund && cp package-lock.json "$installed_lock"; } \
  || warn "npm ci failed: no dependencies or git hooks"

# Cloud's Chromium isn't the build Playwright needs
npx --no-install playwright install --only-shell chromium || warn "Chromium not installed: pre-push e2e will fail"

# Cloud ignores settings.json plugins
settings=.claude/settings.json
jq -r '.extraKnownMarketplaces // {} | .[].source.repo' "$settings" \
  | while read -r repo; do
    claude plugin marketplace add "$repo" --scope project || warn "marketplace not added: $repo"
  done
jq -r '.enabledPlugins // {} | to_entries[] | select(.value == true) | .key' "$settings" \
  | while read -r plugin; do
    claude plugin install "$plugin" --scope project || warn "plugin not installed: $plugin"
    claude plugin update "$plugin" --scope project || warn "plugin not updated: $plugin"
  done

# Not in the cloud image
command -v playwright-cli >/dev/null \
  || npm install -g @playwright/cli@latest || warn "playwright-cli not installed"
command -v vercel >/dev/null \
  || npm install -g vercel@latest || warn "vercel not installed"

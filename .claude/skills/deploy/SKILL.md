---
name: deploy
description: Deploy the expense tracker to the staging branch. Runs lint, builds the production bundle, and publishes dist/ to the 'staging' git branch via a worktree. Use when the user asks to deploy, deploy to staging, or ship a build.
---

# Deploy to staging

Three steps. Abort on the first failure — do not continue past a broken step.

## 1. Lint

Run `npm run lint`. If it exits non-zero, stop and show the errors.

Note: this project has no test framework configured, so lint is the pre-deploy gate. If `npm test` is ever added, run that after lint before proceeding.

## 2. Build

Run `npm run build`. Verify the `dist/` directory exists and is non-empty.

## 3. Publish `dist/` to the `staging` branch

Use a dedicated git worktree so the main checkout stays untouched. `dist/` is gitignored on `main`, so a worktree on a separate branch is the clean way to publish it.

```bash
git fetch origin staging 2>/dev/null || true

# Set up a worktree on the staging branch (create orphan if it doesn't exist yet)
if git show-ref --verify --quiet refs/remotes/origin/staging; then
  git worktree add -B staging .deploy-staging origin/staging
else
  git worktree add --detach .deploy-staging HEAD
  git -C .deploy-staging checkout --orphan staging
  git -C .deploy-staging rm -rf . >/dev/null 2>&1 || true
fi

# Replace worktree contents with the fresh build
find .deploy-staging -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +
cp -r dist/. .deploy-staging/

# Commit and push
SRC_SHA=$(git rev-parse --short HEAD)
git -C .deploy-staging add -A
git -C .deploy-staging commit -m "deploy: $SRC_SHA"
git -C .deploy-staging push -u origin staging

# Clean up
git worktree remove .deploy-staging
```

Report the deployed source SHA (`$SRC_SHA`) back to the user.

## Rules

- **Only deploy from `main`.** If `git rev-parse --abbrev-ref HEAD` is not `main`, confirm with the user before continuing.
- **Never force-push to `main`.** The deploy target is `staging` only.
- If any step fails, stop and report. Don't retry silently.
- If `.deploy-staging/` is left over from a previous failed run, remove it with `git worktree remove --force .deploy-staging` before retrying.
- If there is no `origin` remote, stop and ask the user where `staging` should be pushed.

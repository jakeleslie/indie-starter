# Runbook

## Local development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` in a browser. Changes under `app/` reload
automatically during development.

## Before committing

Run the repository checks:

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
```

If formatting fails, run `pnpm format`, review the changes, and run the checks
again.

## Environment variables

No environment variables are currently required. Future secrets belong in a
local `.env.local` file and in the deployment provider's secret store. Never
commit `.env*` files or place secrets in source code.

## Deployment

Push the `main` branch to GitHub. GitHub Actions verifies the repository, and
Vercel should create a preview deployment for pull requests and deploy the
production branch after it is connected.

After deployment, verify the homepage and review the build logs if it fails.

## Recovery

The source of truth is the Git repository. To recover locally:

```bash
git clone <repository-url>
cd indie-starter
pnpm install
```

Restore deployment secrets through the hosting provider rather than from a
local backup.

## Application Shell

The application sidebar can be toggled with:

- macOS: `Command+B`
- Windows/Linux: `Control+B`

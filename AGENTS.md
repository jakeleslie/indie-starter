# AGENTS.md

## Project

This repository is Jake's reusable starter for quickly launching small
internet products.

The starter should optimize for:

- fast iteration
- understandable architecture
- reliable deployments
- low operational burden
- strong defaults
- easy reuse across multiple products

Do not optimize for hypothetical scale.

## Technical Stack

- TypeScript
- Next.js App Router
- React
- Tailwind CSS
- pnpm
- Vitest
- Playwright
- Vercel

Additional infrastructure such as authentication, databases, payments, email,
analytics, and monitoring will be introduced incrementally.

## Working Principles

1. Prefer the smallest complete solution.
2. Do not introduce infrastructure without a current requirement.
3. Do not add dependencies when the platform or existing stack already solves
   the problem adequately.
4. Keep product logic separate from framework and infrastructure details where
   practical.
5. Favor clear code over clever abstractions.
6. Do not refactor unrelated code while implementing a focused task.
7. Preserve existing behavior unless the task explicitly changes it.
8. Never expose secrets in source code, logs, tests, screenshots, or commits.
9. Ask before making destructive changes or broad architectural changes.

## Development Workflow

Before modifying code:

1. Read the relevant files.
2. Understand the current implementation.
3. State a concise implementation plan.
4. Identify assumptions or risks.
5. Keep the change narrowly scoped.

After modifying code:

1. Review the diff.
2. Run the relevant checks.
3. Confirm the requested behavior.
4. Update documentation when architecture or behavior changes.

## Required Checks

Run before considering a task complete:

```bash
pnpm lint
pnpm format:check
pnpm typecheck
pnpm build
```

## Definition of Done

A task is complete when:

- the requested behavior works
- formatting, linting, and type checking pass
- the production build succeeds
- relevant tests pass when tests exist
- error states are handled
- documentation is updated when necessary
- no secrets or unrelated changes are included

## Repository Documentation

- `docs/product.md`: product goals, users, scope, and non-goals
- `docs/architecture.md`: system structure and technical decisions
- `docs/roadmap.md`: planned milestones
- `docs/status.md`: current project status
- `docs/runbook.md`: development and operational procedures
- `docs/decisions/`: architecture decision records

## Git

- Keep commits focused.
- Use clear imperative commit messages.
- Do not commit generated secrets or local environment files.
- Do not rewrite shared history without explicit approval.

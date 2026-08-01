# Indie Starter

Indie Starter is Jake's reusable foundation for launching small paid internet
products quickly.

It favors a simple, single-application architecture, managed infrastructure,
and strong defaults that one developer can understand and operate.

## Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- pnpm
- Vercel-ready deployment

## Local development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm build
```

## Repository guide

- [`AGENTS.md`](AGENTS.md): instructions for contributors and coding agents
- [`docs/product.md`](docs/product.md): goals, scope, and non-goals
- [`docs/architecture.md`](docs/architecture.md): system structure and decisions
- [`docs/roadmap.md`](docs/roadmap.md): planned milestones
- [`docs/status.md`](docs/status.md): current project state
- [`docs/runbook.md`](docs/runbook.md): development and operations procedures
- [`docs/decisions/`](docs/decisions/): architecture decision records

## Deployment

The intended deployment target is Vercel. Connect the GitHub repository in
Vercel, keep the default Next.js settings, and configure production secrets
only through the Vercel project settings.

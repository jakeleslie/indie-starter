# Architecture

## Purpose

This repository is a reusable foundation for launching small internet products
quickly.

The architecture prioritizes:

- fast development
- low operational overhead
- maintainability
- clear separation of concerns
- managed infrastructure
- one-person operation

It does **not** optimize for hypothetical internet-scale traffic.

---

# Current Architecture

```
Browser
    │
    ▼
Next.js Application
    │
    ├── App Router
    ├── Server Components
    ├── Client Components
    ├── Server Actions
    └── Route Handlers
```

Everything currently lives inside one deployable Next.js application.

---

# Planned Production Architecture

```
                Users
                  │
                  ▼
             Vercel Hosting
                  │
                  ▼
        Next.js Application
                  │
     ┌────────────┼────────────┐
     │            │            │
     ▼            ▼            ▼
 Supabase      Stripe       Resend
(Postgres)    Payments       Email
     │
     ├────────────┐
     ▼            ▼
 PostHog       Sentry
Analytics      Monitoring
```

The application remains a single deployment until there is clear evidence that
additional services are required.

---

# Technology Stack

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

## Backend

- Next.js Route Handlers
- Server Actions

## Infrastructure

- Vercel
- Supabase
- Stripe
- Resend
- PostHog
- Sentry

---

# Architectural Principles

## 1. Single Application

Keep frontend and backend together until there is a demonstrated need to split
them.

Avoid microservices.

---

## 2. Managed Infrastructure

Prefer managed services over self-hosting.

Engineering time is more valuable than infrastructure maintenance.

---

## 3. Server First

Prefer:

- Server Components
- Server Actions

Only use Client Components when browser interactivity requires them.

---

## 4. Simplicity Before Abstraction

Duplicate small amounts of code before introducing reusable abstractions.

Avoid generic utility layers until repeated patterns naturally emerge.

---

## 5. Feature-Based Organization

As the application grows, organize code by feature rather than by technical
layer.

Example:

```
features/
    auth/
    billing/
    dashboard/
    settings/
```

instead of

```
controllers/
services/
helpers/
utils/
```

---

## 6. Explicit Boundaries

Business logic should not be tightly coupled to:

- UI components
- database libraries
- payment providers
- analytics providers

External services should be replaceable with minimal impact.

---

# Quality Standards

Every completed task should satisfy:

- TypeScript compiles
- ESLint passes
- Production build succeeds
- No secrets committed
- Documentation updated when architecture changes

---

# Current Dependencies

- Next.js
- React
- TypeScript
- Tailwind CSS
- ESLint
- pnpm

---

# Planned Future Decisions

Architecture Decision Records (ADRs) will document significant choices such as:

- authentication
- database access
- testing strategy
- logging
- analytics
- background jobs
- feature flags
- caching
- search

# Tickets CRUD

A full-stack Tickets CRUD app built with Next.js App Router, using Next.js API Routes as the backend — no external API server.

## Stack

- **Next.js** (App Router, TypeScript, Tailwind CSS)
- **Prisma + SQLite** — persistence, via the `@prisma/adapter-better-sqlite3` driver adapter (Prisma 7 dropped the inline datasource `url`; see `prisma.config.ts`)
- **TanStack Query** — server-state fetching/caching, backed by **axios**
- **zustand** — client-only filter UI state
- **react-hook-form + zod** — form handling and validation, shared between client and API routes
- **shadcn/ui** (New York-equivalent `base-vega` style, built on `@base-ui/react`) — UI components
- **sonner** — toasts
- **Jest + ts-jest** — unit tests for schemas, services, and utils

## Architecture

Strict one-way dependency chain:

```
Pages/Components → Hooks (TanStack Query) → Services (axios) → API Routes → Prisma → SQLite
```

## Getting Started

Install dependencies and run the initial database migration:

```bash
npm install
npx prisma migrate dev
```

Then run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to `/tickets`.

## Scripts

```bash
npm run dev          # start the dev server
npm run build         # production build
npm run start         # run the production build
npm run lint           # eslint
npm test               # jest (schemas, services, utils)
npx tsc --noEmit        # typecheck
```

Full acceptance gate (all must pass):

```bash
npx tsc --noEmit && npm run lint && npm test && npm run build
```

## Project Structure

```
src/
  app/
    api/tickets/          # GET/POST list+create, GET/PATCH/DELETE by id
    tickets/               # list page, detail page, loading skeletons
  components/tickets/     # ticket card, add/update dialogs, delete button
  components/ui/           # shadcn/ui primitives
  hooks/useTickets.ts      # TanStack Query hooks
  lib/                     # axios instance, prisma client, cn() helper
  schemas/ticket.schema.ts # zod schemas (shared client/server validation)
  services/ticket.service.ts # thin axios wrappers
  store/ticket-filters.store.ts # zustand filter state
  types/                   # Ticket, ApiError types
  utils/                   # extractApiError, getPageNumbers
```

## Docker

```bash
docker build -t tickets-crud .
docker run -p 3000:3000 tickets-crud
```

Multi-stage build (deps → builder → runner) producing a Next.js `standalone` output running as a non-root user.

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**FLX (Flexible Logistics Exchange)** — a Next.js marketplace for on-demand warehouse/fulfillment space. Two authenticated personas drive the whole app:

- **Business / seller / warehouse** — lists space, manages inventory, bookings, operations (`/business/*`).
- **Customer / buyer** — searches, books, tracks shipments and inventory (`/customer/*`).

The same domain (booking, inventory, finance, operations, dashboard) exists for both sides. Folder names encode this duality with parentheses, e.g. `src/api/seller(warehouse)/`, `src/api/buyer/`, `src/redux/features/customer(buyer)/`. Component views follow a `<Feature>View_Business.tsx` / `<Feature>View_Customer.tsx` naming pattern under `src/components/use-case/main/{Business,Customer}/Views/`.

## Commands

```bash
npm run dev      # next dev (http://localhost:3000)
npm run build    # next build
npm run start    # next start (prod server)
npm run lint     # eslint (next/core-web-vitals + next/typescript)
```

No test runner is configured. `pnpm-lock.yaml` is the most recent lockfile (a `package-lock.json` also exists); prefer pnpm.

The root-level `*.js` files (`deleteAllUsers.js`, `getAllUsersStats.js`, `revokeInvitations.js`) are one-off Clerk admin scripts run manually with `node`, not part of the app.

## Stack

- **Next.js 16 App Router** + **React 19** + **TypeScript** (strict). Path alias `@/*` → `src/*`.
- **Tailwind CSS v4** (`@tailwindcss/postcss`) + **shadcn/ui** (new-york style, `src/components/ui/`, base color neutral, lucide icons).
- **Clerk** for auth. **Redux Toolkit + redux-persist** for client state. **TanStack Query** for server state. **axios** for HTTP. **sonner** for toasts. **recharts** for charts.

## Architecture

### Three-layer data flow (governed by `.claude/rules/`)

Server data flows through three strictly-separated layers. **Read the rule files before touching any of these layers** — they are detailed and enforced:

1. **API layer** — `src/api/` (`.claude/rules/api-functions.md`). Framework-agnostic. One resource per file. Every function is `<action><Resource>Api` (e.g. `getSellerInventoriesApi`), thin (build params → call backend → return typed response), fully typed (no `any`), and routes all errors through `handleApiError` from `src/api/api-error.ts` which normalizes to the `ApiError` shape. No React, no formatting, no UI concepts.

2. **Query-hook layer** — `src/hooks/<resource>.ts` (`.claude/rules/api-integration.md`). Every `useQuery`/`useMutation` is wrapped in a named hook (`use<Resource>`, `use<Action><Resource>`) — never called inline in components. Each resource file defines a hierarchical **query-key factory** (`<resource>Keys`) at the top and uses it everywhere, including invalidation. Mutations invalidate via the factory and surface toasts; errors typed as `ApiError`. `src/hooks/handlingRequests.ts` is the canonical reference implementation.

   > Several older hooks (`useInventory.ts`, `useWatchlist.ts`, `booking.ts`, `finance.ts`, `BuyerDashboard.ts`, `BuyerInventoryCharts.ts`) still use the legacy `useState`+`useEffect`+`.then` pattern. Do **not** copy them; rewrite them to `useQuery` when next touched.

3. **Component layer** — `src/components/use-case/` (`.claude/rules/tables.md`). Consumes hooks; owns all display formatting. Tables must use the shared `<TableSkeleton>` (loading), `<EmptyState>` (empty/error with Retry → `refetch`), truncation with `title` tooltips, the `columnWidths` config convention, and date formatting via `src/lib/helpers/format.ts` (`formatDate`, `formatDateTime`, `formatDateRange`, `formatRelativeTime`) — never raw ISO strings or inline `new Date()`.

### Auth & HTTP

- **`src/proxy.ts`** is the Next.js middleware (Next 16 renamed `middleware.ts` → `proxy.ts`). It runs `clerkMiddleware` and calls `auth.protect()` on private routes (`/business/*`, `/customer/*`, `/warehouse/*/booking`).
- **`src/api/apiClient.ts`** is the single axios instance and the only HTTP entry point. Its request interceptor reads the Clerk `__session` cookie directly from `document.cookie` and attaches it as a `Bearer` token. Base URL comes from `NEXT_PUBLIC_BASE_URL`. Never call `axios`/`fetch` directly in a resource file.

### Providers & state

- **`src/providers/index.tsx`** (`SuperProvider`) composes the full provider tree in order: `ClerkProvider` → `ReduxProvider` → `PersistGate` → `ReactQueryProvider` → `Toaster`. It is mounted once in `src/app/layout.tsx`. Add new providers here.
- **`src/redux/store.ts`** — only the `app` slice is persisted (redux-persist whitelist); `registration.formData` is excluded from serializability checks. Slices live in `src/redux/features/`. **Do not store server data in Redux** — that belongs in TanStack Query.
- **`src/providers/ReactQueryProvider.tsx`** holds the global Query defaults (`staleTime: 60s`). Override per-query only when justified; fix the default rather than sprinkling overrides.

### Routing (App Router)

`src/app/` uses route groups: `(auth)` for login/register flows (multi-step business/individual/warehouse registration under numbered segments), `(main)/(public)` for search/warehouse browsing, `(main)/(private)` for the authenticated business/customer dashboards. Registration step state is held in `src/contexts/auth/RegistrationContext.tsx` and the `registration` Redux slice.

### Conventions

- **Named exports only** across `api/`, types, and hooks (the axios `apiClient` default export is the deliberate exception).
- **Barrel files** in `src/lib/imports/` (`components.ts`, `wrappers.ts`, `assets.ts`) centralize imports; `src/api/index.api.ts` is the API barrel.
- `src/components/authPageComponents[Deprecated]/` is dead — do not extend it; auth UI lives in `src/components/use-case/auth/`.

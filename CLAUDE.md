# order-mng-be

Express 5 + TypeScript REST backend for order/logistics management. Data and auth are provided by Supabase.

## Commands
- `npm run dev` — run with hot reload (`tsx watch src/server.ts`)
- `npm run build` — type-check and compile to `dist/` (`tsc`); use this to verify changes (no tests or linter yet)
- `npm start` — run compiled output (`node dist/server.js`)

## Environment
`.env` (gitignored) needs `PORT`, `SUPABASE_URL`, `SUPABASE_KEY`. Never read, print, or commit its values.

## Architecture
Layered: `routes/` → `controllers/` → `services/` → Supabase.
- `src/app.ts` builds the Express app; all routes are mounted under `/api/v1` (`routes/index.ts`: `/auth`, `/orders`). `src/server.ts` loads dotenv and listens.
- `src/config/supabase.ts` exports the single shared Supabase client; import it, don't create new clients.
- `src/middlewares/require-auth.ts` validates the `Authorization: Bearer <token>` via `supabase.auth.getUser` and puts the user on `res.locals.user`.
- Services are classes that throw `Error(error.message)` on Supabase errors; controllers handle HTTP status/response.
- Orders are scoped to the authenticated user as `assignor_id`; always filter by it on reads/updates.
- Order statuses are defined in `ORDER_STATUSES` in `services/order.service.ts`.

## Conventions
- TypeScript `strict`, CommonJS output (`module: Node16`). Source lives in `src/`, output in `dist/` (never edit `dist/`).
- Snake_case for DB fields and request payload keys (e.g. `assignee_id`, `client_name`).
- Commit messages follow conventional style (`feat: ...`).

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `louisthamyc/logistic-app-be` (via the `gh` CLI). See `docs/agents/issue-tracker.md`.

### Triage labels

Default vocabulary: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

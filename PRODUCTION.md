# Production Readiness — Firm

## Tier

**T0 MVP / side project**

One synthetic quote, no accounts, no payments, no real users. State lives in a single JSON file on disk. The submission deadline is 26 Nov 2026. Kane CLI and Playwright prove the freeze in a real browser on localhost.

## Must-haves for this demo

- Zod validates every write. Bad labels and non-integer amounts never touch the file.
- Amounts are integer cents. Display divides by 100.
- `GET /health` returns `{ "status": "ok" }`.
- `.env.example` lists `FIRM_LEAK` and `FIRM_ALLOW_RESET`. No real secrets.
- Nothing sensitive is prefixed `NEXT_PUBLIC_`.
- The first accept writes the snapshot. A later accept returns that same snapshot.
- Playwright checks that a draft edit does not change the client page.
- Kane CLI, in agent mode, opens the client link. The verify script writes a failure file the agent can read. The default server uses the frozen copy.

## Deferred until a trigger

- InsForge, Postgres: more than one writer, or data that must survive a disk mistake.
- Auth: freelancers and clients need separate identities.
- Stripe: real charges.
- Kubernetes: more than one service that must scale on its own.
- Sentry: real users and an on-call path.
- Structured request logs, rate limits, backups, `/ready`: no database and no public traffic yet.

## Moving to T1

T1 starts when a freelancer depends on Firm for a real client's money. That needs a database with backups, auth around the draft, a payment provider with idempotent webhooks, error reporting, and a deploy that can roll back. Accepted snapshots stay immutable records through that move.

# Firm

Firm is a quote link for freelancers that stops changing once the client says yes.

Here is the problem it addresses. A freelancer sends a client a quote, the client accepts it, and then the freelancer keeps editing the working draft: a line gets added, a price shifts. With most tools the client's link follows the latest edit, so the number they agreed to can quietly change. In Firm, accepting a quote saves a separate frozen copy. The client's link shows that copy from then on, no matter what happens to the draft.

The demo ships with one synthetic quote. Mara Ellison, a freelance designer, has a quote for Northline Studio. The client, Jonah Peck, accepted $4,200 on 12 Nov 2026. Since then Mara has added a Rush weekend line, and her draft now totals $5,100. Jonah's link still shows $4,200 and does not mention Rush weekend. The names and amounts are made up, and no real money moves.

## What is built

- **A desk for the freelancer** at `/`. It shows the working draft, lets you edit line labels and amounts, add and remove lines, and copy the client link. Once the quote is accepted, it shows how far the draft has drifted from the accepted total.
- **A client page** at `/q/northline`. Before acceptance it shows the draft and an Accept button. After acceptance it shows only the frozen copy, with the accepted date.
- **Freeze on accept.** The first acceptance writes a snapshot of the lines and total. Accepting again returns the same snapshot instead of replacing it, and editing the draft never touches it.
- **Amounts as integer cents.** Money is stored and summed in cents and only formatted as dollars for display.
- **Validation on every write.** Zod checks labels and amounts, drafts are limited to 50 lines, and a draft needs at least one line before it can be accepted.
- **A health check** at `GET /health`, which returns `{ "status": "ok" }`.

## How it works

Firm is a Next.js (App Router) and TypeScript app. The quote lives in a single JSON file, `data/quote.json`, so there is no database, no accounts and no payment provider. Writes go through a small in-process queue and are saved by writing a temporary file and renaming it, so a save either lands completely or not at all.

The freeze comes down to one function, `clientSlip` in `lib/slip.ts`. It decides what the client page shows: the live draft if the quote has not been accepted, or the stored snapshot if it has.

There is also a deliberate bug switch for testing. Setting `FIRM_LEAK=1` makes `clientSlip` read the live draft after acceptance, so the accepted total moves with the draft. It exists so the browser tests have something real to catch. Leave it unset for normal behavior.

### Project structure

```
app/
  page.tsx              Freelancer desk
  q/northline/          Client page
  actions.ts            Server action for saving the draft
  api/quote/accept/     Accept endpoint
  api/quote/reset/      Reset to the seed quote (off unless FIRM_ALLOW_RESET=1)
  health/               Health check
components/             Page shell and copy-link button
lib/
  slip.ts               What the client sees (draft or frozen snapshot)
  store.ts              JSON file storage, validation, locking
  money.ts              Dollar and cent parsing and formatting
  slip.test.ts          Unit tests for the freeze logic
data/                   seed.json and the working quote.json
tests/
  freeze.spec.ts        Playwright tests
  client_slip_test.md   Kane CLI flow
scripts/                seed.mjs and verify.mjs
```

## Running it

You need Node.js 20 or newer.

```bash
npm install
npx playwright install chromium
npm run seed
npm run dev
```

Open http://127.0.0.1:3000 for the desk and http://127.0.0.1:3000/q/northline for the client link. `npm run seed` resets the quote to the demo state described above.

### Configuration

Environment variables, set in `.env` (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `FIRM_LEAK` | Set to `1` to turn on the planted bug where the client page reads the live draft. Leave unset otherwise. |
| `FIRM_ALLOW_RESET` | Set to `1` to allow `POST /api/quote/reset`, which the tests use to restore the seed quote. |

### Tests

| Command | What it checks |
| --- | --- |
| `npm run test:logic` | The freeze logic in `lib/slip.ts`, with no browser |
| `npm test` | Playwright in Chromium: editing the draft does not change the client page, and accepting twice keeps the first snapshot |
| `npm run verify` | Runs the Kane CLI flow in `tests/client_slip_test.md` against the running app and writes the result to `.firm/last-run.md` |

`npm run verify` needs the Kane CLI installed and the app running. If a run fails, the report points at `clientSlip` in `lib/slip.ts` as the function to look at. The first run of a Kane flow spends credits and replays are free. Set `FIRM_URL` to point the check at a different address.

## Status

This is a demo, not a production service. It has one quote, one JSON file and no users. [PRODUCTION.md](PRODUCTION.md) lists what would need to change before a freelancer relied on it for a real client: a database with backups, authentication around the draft, a payment provider, error reporting, and a deploy that can roll back. Accepted snapshots would stay immutable through that move.

Further notes on the product and design are in [PRODUCT.md](PRODUCT.md), [DESIGN.md](DESIGN.md) and [APP_FLOW.md](APP_FLOW.md).

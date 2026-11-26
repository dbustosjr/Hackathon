# Firm

The quote total a client accepted stays on their link after the working draft moves.

Mara Ellison's desk shows a synthetic quote for Northline Studio. Jonah Peck accepted $4,200 on 12 Nov 2026. The draft has since gained a Rush weekend line and now totals $5,100. Jonah's link still shows $4,200, and the words Rush weekend are not on that page.

This is a demo. The names and the money are synthetic.

## Run

```bash
npm install
npx playwright install chromium
npm run seed
npm run dev
```

Open http://127.0.0.1:3000 for the desk and http://127.0.0.1:3000/q/northline for the client link.

`npm run test:logic` checks the freeze in code. `npm test` checks it in Chromium. `GET /health` returns `{ "status": "ok" }`.

## Kane CLI

With the app running, `npm run verify` runs the committed Kane flow in `tests/client_slip_test.md` and writes `.firm/last-run.md`. A failed run names the function to change: `clientSlip` in `lib/slip.ts`.

`FIRM_LEAK=1` is the planted bug. It makes the client page read the live draft, so the accepted total moves. Leave it unset for the real slip. A committable flow is in `tests/client_slip_test.md`:

```bash
kane-cli testmd run tests/client_slip_test.md --agent
```

The first authoring run spends credits. Replays are free.

## Production

This is a T0 demo: one JSON file, no accounts, no payments. See [PRODUCTION.md](PRODUCTION.md). Amounts are integer cents. Accepting twice does not replace the snapshot.

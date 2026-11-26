import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { clientSlip, sumCents } from "./slip.ts";
import { parseDollars } from "./money.ts";
import type { Quote } from "./types.ts";

const quote = JSON.parse(
  readFileSync(new URL("../data/seed.json", import.meta.url), "utf8"),
) as Quote;

test("the accepted slip ignores a later draft line", () => {
  const slip = clientSlip(quote, false);
  assert.equal(slip.totalCents, 420000);
  assert.equal(slip.leaked, false);
  assert.equal(
    slip.lines.some((line) => line.label === "Rush weekend"),
    false,
  );
});

test("the leak switch shows the live draft on the accepted quote", () => {
  const slip = clientSlip(quote, true);
  assert.equal(slip.totalCents, sumCents(quote.lines));
  assert.equal(slip.leaked, true);
  assert.equal(
    slip.lines.some((line) => line.label === "Rush weekend"),
    true,
  );
});

test("dollar parsing stays in whole cents", () => {
  assert.equal(parseDollars("2400"), 240000);
  assert.equal(parseDollars("$1,800.50"), 180050);
  assert.equal(parseDollars("19.999"), null);
  assert.equal(parseDollars("-5"), null);
});

import { randomUUID } from "node:crypto";
import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { parseDollars } from "./money";
import { sumCents } from "./slip";
import type { Line, Quote, Snapshot } from "./types";

const dataPath = path.join(process.cwd(), "data", "quote.json");
const seedPath = path.join(process.cwd(), "data", "seed.json");
const maxLines = 50;

const lineSchema = z.object({
  id: z.string().min(1).max(80),
  label: z.string().trim().min(1, "Each line needs a label.").max(120),
  cents: z.number().int().nonnegative().max(100_000_000),
});

let chain: Promise<unknown> = Promise.resolve();

function exclusive<T>(job: () => Promise<T>): Promise<T> {
  const run = chain.then(job, job);
  chain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

export async function readQuote(): Promise<Quote> {
  const raw = await readFile(dataPath, "utf8");
  return JSON.parse(raw) as Quote;
}

async function writeQuote(quote: Quote): Promise<void> {
  const body = JSON.stringify(quote, null, 2) + "\n";
  const temporary = `${dataPath}.tmp`;
  await writeFile(temporary, body, "utf8");
  await rename(temporary, dataPath);
}

export function draftFromForm(formData: FormData): { lines: Line[] } | { error: string } {
  const ids = formData.getAll("id").map(String);
  const labels = formData.getAll("label").map(String);
  const amounts = formData.getAll("amount").map(String);
  if (ids.length !== labels.length || ids.length !== amounts.length) {
    return { error: "The draft form was incomplete. Reload and try again." };
  }

  const lines: Line[] = [];
  for (let index = 0; index < ids.length; index += 1) {
    const cents = parseDollars(amounts[index] ?? "");
    if (cents === null) {
      return { error: "Amounts use dollars and cents, like 1800 or 1800.50." };
    }
    const parsed = lineSchema.safeParse({
      id: ids[index],
      label: labels[index],
      cents,
    });
    if (!parsed.success) {
      return { error: parsed.error.issues[0]?.message ?? "A line could not be saved." };
    }
    lines.push(parsed.data);
  }

  if (lines.length === 0) {
    return { error: "The draft needs at least one line." };
  }
  if (lines.length > maxLines) {
    return { error: `A draft can hold ${maxLines} lines.` };
  }
  return { lines };
}

export async function saveLines(lines: Line[]): Promise<Quote> {
  return exclusive(async () => {
    const quote = await readQuote();
    quote.lines = lines;
    await writeQuote(quote);
    return quote;
  });
}

export async function acceptQuote(): Promise<{ quote: Quote; error?: string }> {
  return exclusive(async () => {
    const quote = await readQuote();
    if (quote.accepted) return { quote };
    if (quote.lines.length === 0) {
      return { quote, error: "Add a line before the client accepts." };
    }
    const snapshot: Snapshot = {
      lines: quote.lines.map((line) => ({ ...line })),
      totalCents: sumCents(quote.lines),
      acceptedAt: new Date().toISOString(),
    };
    quote.accepted = snapshot;
    await writeQuote(quote);
    return { quote };
  });
}

export async function addBlankLine(): Promise<void> {
  await exclusive(async () => {
    const quote = await readQuote();
    if (quote.lines.length >= maxLines) return;
    quote.lines.push({ id: randomUUID(), label: "", cents: 0 });
    await writeQuote(quote);
  });
}

export async function resetQuote(): Promise<void> {
  await exclusive(async () => {
    const seed = JSON.parse(await readFile(seedPath, "utf8")) as Quote;
    await writeQuote(seed);
  });
}

export async function removeLine(id: string): Promise<void> {
  await exclusive(async () => {
    const quote = await readQuote();
    quote.lines = quote.lines.filter((line) => line.id !== id);
    await writeQuote(quote);
  });
}

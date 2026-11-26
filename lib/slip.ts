import type { Line, Quote, Slip } from "./types.ts";

export function sumCents(lines: Line[]): number {
  return lines.reduce((total, line) => total + line.cents, 0);
}

export function clientSlip(quote: Quote, leak: boolean): Slip {
  if (!quote.accepted) {
    return {
      lines: quote.lines,
      totalCents: sumCents(quote.lines),
      acceptedAt: null,
      leaked: false,
    };
  }

  if (leak) {
    return {
      lines: quote.lines,
      totalCents: sumCents(quote.lines),
      acceptedAt: quote.accepted.acceptedAt,
      leaked: true,
    };
  }

  return {
    lines: quote.accepted.lines,
    totalCents: quote.accepted.totalCents,
    acceptedAt: quote.accepted.acceptedAt,
    leaked: false,
  };
}

export function formatAcceptedDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

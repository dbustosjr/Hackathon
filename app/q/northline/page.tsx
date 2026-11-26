import { connection } from "next/server";
import { Shell } from "@/components/shell";
import { formatCents } from "@/lib/money";
import { clientSlip, formatAcceptedDate } from "@/lib/slip";
import { readQuote } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function ClientPage() {
  await connection();
  const quote = await readQuote();
  const slip = clientSlip(quote, process.env.FIRM_LEAK === "1");

  return (
    <Shell current="client">
      <p className="synthetic">Synthetic demo. This page is what {quote.contactName} is sent.</p>
      <article className="client">
        <header>
          <h1>{quote.clientName}</h1>
          <p>From {quote.freelancerName}</p>
          {slip.acceptedAt ? (
            <p className="stamp">Accepted {formatAcceptedDate(slip.acceptedAt)}</p>
          ) : (
            <p>Not accepted yet.</p>
          )}
        </header>
        <ul>
          {slip.lines.map((line) => (
            <li key={line.id}>
              <span>{line.label}</span>
              <span>{formatCents(line.cents)}</span>
            </li>
          ))}
        </ul>
        <p className="slip-total">{formatCents(slip.totalCents)}</p>
        {slip.acceptedAt ? (
          <p className="fine">Agreed on {formatAcceptedDate(slip.acceptedAt)}. Later draft edits stay on Mara&apos;s desk.</p>
        ) : (
          <form action="/api/quote/accept" method="post">
            <button className="primary" type="submit">
              Accept this quote
            </button>
          </form>
        )}
      </article>
    </Shell>
  );
}

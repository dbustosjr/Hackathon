import { headers } from "next/headers";
import { connection } from "next/server";
import { Shell } from "@/components/shell";
import { CopyLink } from "@/components/copy-link";
import { updateDraft } from "@/app/actions";
import { dollarsInput, formatCents } from "@/lib/money";
import { formatAcceptedDate, sumCents } from "@/lib/slip";
import { readQuote } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function DeskPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  await connection();
  const quote = await readQuote();
  const params = await searchParams;
  const draftTotal = sumCents(quote.lines);
  const host = (await headers()).get("host") ?? "127.0.0.1:3000";
  const ahead =
    quote.accepted && draftTotal !== quote.accepted.totalCents
      ? draftTotal - quote.accepted.totalCents
      : 0;

  return (
    <Shell current="desk">
      <p className="synthetic">Synthetic demo. Northline Studio is not a real client.</p>
      <div className="work">
        <section className="pane" aria-labelledby="draft-heading">
          <div className="pane-head">
            <h1 id="draft-heading">Working draft</h1>
            <p>
              {quote.clientName}, {quote.contactName}
            </p>
          </div>
          {params.error ? (
            <p className="banner" role="alert">
              {params.error}
            </p>
          ) : null}
          {params.saved ? <p className="banner saved">Draft saved.</p> : null}
          {ahead > 0 ? (
            <p className="banner ahead">
              Draft is {formatCents(ahead)} ahead of the accepted slip.
            </p>
          ) : null}
          <form action={updateDraft}>
            <table>
              <caption className="sr">Draft lines</caption>
              <thead>
                <tr>
                  <th scope="col">Line</th>
                  <th scope="col">Amount</th>
                  <th scope="col">
                    <span className="sr">Remove</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {quote.lines.map((line) => (
                  <tr key={line.id}>
                    <td>
                      <input type="hidden" name="id" value={line.id} />
                      <input
                        name="label"
                        aria-label="Line"
                        defaultValue={line.label}
                        maxLength={120}
                        required
                      />
                    </td>
                    <td>
                      <input
                        name="amount"
                        aria-label="Amount in dollars"
                        inputMode="decimal"
                        defaultValue={dollarsInput(line.cents)}
                        required
                      />
                    </td>
                    <td>
                      <button
                        type="submit"
                        name="intent"
                        value={`remove:${line.id}`}
                        aria-label={`Remove ${line.label || "blank line"}`}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="row-actions">
              <button type="submit" name="intent" value="add">
                Add a line
              </button>
              <button type="submit" name="intent" value="save" className="primary">
                Save draft
              </button>
            </div>
          </form>
          <p className="total ink">
            Draft total <strong>{formatCents(draftTotal)}</strong>
          </p>
          <CopyLink href={`http://${host}/q/northline`} />
        </section>

        <section className="pane slip" aria-labelledby="slip-heading">
          <div className="pane-head">
            <h2 id="slip-heading">Accepted slip</h2>
            {quote.accepted ? (
              <p className="stamp">Accepted {formatAcceptedDate(quote.accepted.acceptedAt)}</p>
            ) : (
              <p>Client has not accepted yet.</p>
            )}
          </div>
          {quote.accepted ? (
            <>
              <ul>
                {quote.accepted.lines.map((line) => (
                  <li key={line.id}>
                    <span>{line.label}</span>
                    <span>{formatCents(line.cents)}</span>
                  </li>
                ))}
              </ul>
              <p className="slip-total">{formatCents(quote.accepted.totalCents)}</p>
              <p className="fine">This figure is the one Jonah accepted. Saving the draft does not change it.</p>
            </>
          ) : (
            <p className="fine">The slip appears here after Jonah accepts the client link.</p>
          )}
        </section>
      </div>
    </Shell>
  );
}

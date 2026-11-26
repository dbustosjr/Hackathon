# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js (App Router) and TypeScript, with quote state in one local JSON file. Chosen because the user said to proceed and Kane CLI needs one local URL. No database, no account system, no payment processor. Inferred from the brief; the user did not name a framework.

## Users

A freelance designer who just received a yes, and the client who opens the link they were sent. The freelancer keeps editing the working draft. The client must keep seeing the lines and the total they accepted.

## Product Purpose

Firm is a quote link that freezes when the client accepts. Success means the accepted page still shows the agreed total after the draft has changed, and a line that exists only on the draft is absent from the client's page.

## Positioning

The accepted link is a separate frozen copy, not a view of the live draft. A neighboring invoice tool that only stores the latest edit cannot make that claim.

## Operating Context

One demo quote on localhost, opened in a browser. Kane CLI, in agent mode, opens the client link and checks the frozen total. A verify script writes a failed Kane run to a file the coding agent reads. Playwright checks the same freeze locally. Chrome DevTools checks the running page for console and network failures.

## Capabilities and Constraints

- One quote. Line items have a label and an amount in integer cents.
- Accepting freezes a snapshot. Accepting again does not replace it.
- Editing the draft never changes the snapshot.
- The client page shows the snapshot after acceptance, and the draft before it.
- A planted switch, `FIRM_LEAK=1`, makes the client page read the live draft. That is the bug Kane is meant to catch. The shipped default is the frozen copy.
- Synthetic demo only. No real client, no real money movement.
- Deadline: submit by 26 November 2026, 10:29 AM Pacific.
- Build path for this session: code-led, not stored. Image generation is available, so the unset Impeccable default would be comp-first. This session takes code-led because a comp-approval round would miss the deadline. The user told the build to proceed.

## Brand Commitments

The product name is Firm. No logo, palette, or typeface was specified.

## Evidence on Hand

No customer quotes, testimonials, or production data. The on-screen quote is synthetic and must be labeled as such.

## Product Principles

- The number the client agreed to is the number that stays.
- The draft may move. The accepted slip may not.
- Money is integer cents, never a float.
- Kane proves the slip in a real browser. The agent reads a failure and changes the code.
- A demo a judge can open in one command.

## Accessibility & Inclusion

No product-specific requirement was stated. The interface uses semantic controls, visible focus, and body text at or above 4.5:1 contrast.

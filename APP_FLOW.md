# APP_FLOW.md — Firm

User-journey map for the Firm demo: one freelancer desk, one client link, draft vs. frozen accepted slip. No accounts, payments, or billing.

---

## Entry points

| Entry | Route | Who | First view |
| --- | --- | --- | --- |
| Local home | `http://localhost/` (Desk) | Freelancer | Working draft + status of client acceptance + frozen slip when accepted |
| Client deep link | `http://localhost/q/northline` | Client (Jonah Peck) | Draft quote **or** frozen accepted slip, depending on acceptance state |

**Out of scope for this product:** login, signup, billing, payments, delete account, multiple quotes, invites beyond copying the link.

---

## Primary journey

**Freelancer: prepare → share → client accepts → keep editing draft**

```
Desk (/) — view/edit working draft
  → Copy client link
  → [Client opens /q/northline]
  → Client reviews draft → Accept
  → Frozen slip created (immutable)
  → Desk shows draft + frozen slip side by side
  → Freelancer edits draft → Save draft
  → Client reopens link → still sees frozen slip only (not new draft lines)
```

**Client: open link → review → accept → return anytime**

```
Open /q/northline
  → [Not yet accepted] See current draft + Accept
  → Accept confirms agreement
  → [Accepted] See frozen lines, frozen total, accepted date only
  → Return later → same frozen view (draft changes invisible on client page)
```

---

## Synthetic demo seed (labeled)

All on-screen quote data is **synthetic demo data**, not a real client or transaction.

| Field | Value |
| --- | --- |
| Client / studio | Northline Studio |
| Contact | Jonah Peck |
| Quote slug | `northline` (path `/q/northline`) |
| **Frozen accepted slip** | Identity system — $2,400; Launch page — $1,800; **Total — $4,200**; **Accepted — 12 Nov 2026** |
| **Working draft** (additional line) | Above two lines **plus** Rush weekend — $900; **Draft total — $5,100** |

**Rule:** After acceptance, the client page must **not** show Rush weekend or the $5,100 total. The desk may show both draft and slip.

---

## Screen details

### 1. Desk — `/`

**Purpose:** Single workspace for the freelancer to edit the working draft, save changes, copy the client link, and see whether the client has accepted and what was frozen.

**Required content**

- Product context: Firm; quote for **Northline Studio** / **Jonah Peck** (synthetic).
- **Working draft:** editable line items (label + amount). Show draft line count and **draft total** (integer dollars for display; stored as integer cents per product rules).
- **Acceptance status:**
  - *Not yet accepted:* clear message that the client has **not** accepted (e.g. “Client has not accepted yet”).
  - *Accepted:* show **frozen slip** beside the draft (read-only): frozen lines, frozen total, accepted date — matching the seed slip above unless demo is reset.
- Label synthetic data where it appears.

**Inputs**

- Per line: text label, amount (user-entered; validated on save).
- Add/edit/remove lines on the draft (implementation may use inline rows; flow assumes draft is fully editable until save).

**Primary action:** **Save draft** — persists working draft only; never overwrites the frozen slip.

**Secondary actions**

- **Copy client link** — copies `http://localhost/q/northline` (or current origin + `/q/northline`) to clipboard; brief success feedback.

**System responses**

| Event | Response |
| --- | --- |
| Save success | Draft persisted; desk refreshes draft total; frozen slip unchanged if already accepted |
| Save in progress | Disable save or show saving state; prevent double submit |
| Copy link | Toast or inline “Copied” |

**Validation (on save)**

| Error | Condition | User sees | Recovery |
| --- | --- | --- | --- |
| Empty line label | Any line with blank/whitespace-only label | Inline or summary error; save blocked | Fill label or remove line |
| Invalid amount | Negative, non-numeric, or empty amount | Inline or summary error; save blocked | Enter valid non-negative integer amount |
| Save failure | Local file / IO / server error | Error message with **Retry** | Fix underlying issue; retry Save draft |

**Rules**

- Editing and saving the draft **never** changes the frozen slip after acceptance.
- Client-visible draft (before accept) updates when draft is saved; after accept, client page ignores draft updates.
- No “accept” on the desk; acceptance happens only on the client page.

---

### 2. Client page — `/q/northline`

**Purpose:** Let the client review the quote and accept once; after acceptance, show only the immutable agreement.

**Required content**

- **Synthetic** header: Northline Studio / Jonah Peck (or equivalent quote title).
- **Before acceptance:** current **working draft** — all lines and draft total as last saved by freelancer.
- **After acceptance:** **frozen slip only** — frozen line labels and amounts, **frozen total**, **accepted date** (12 Nov 2026 in seed). **Do not** render lines that exist only on the later draft (e.g. Rush weekend).

**Primary action (before acceptance only):** **Accept** — creates frozen snapshot from current draft at accept time; idempotent or disabled if already accepted (accepting again does not replace slip — per product).

**Secondary actions:** None required for demo (no login, no download). User may use browser back/refresh.

**System responses**

| Event | Response |
| --- | --- |
| Accept success | Transition to post-accept view; show frozen total and date |
| Accept in progress | Disable Accept; prevent double accept |
| Already accepted | Show frozen slip only; no Accept button (or disabled with explanation) |

**Validation**

| Error | Condition | User sees | Recovery |
| --- | --- | --- | --- |
| Accept with no lines | Draft has zero line items | Error; accept blocked | Freelancer must add lines on desk and save; client refreshes |
| Empty draft line | If client view mirrors invalid draft | Prefer freelancer fixes on desk; if client sees broken draft, show clear “quote incomplete” and block Accept | Return after freelancer saves valid draft |

**Rules**

- Pre-accept: client page reflects **latest saved draft**.
- Post-accept: client page reflects **frozen snapshot only**, forever for this demo.
- A line added to the draft **after** accept (e.g. Rush weekend) **must not** appear on the client page.

---

## Secondary flows

### Return to an already-accepted quote

**Client**

1. Opens `/q/northline` again (bookmark, email, pasted link).
2. Lands on **post-accept** view: frozen lines, $4,200 total (seed), accepted 12 Nov 2026.
3. No Accept; no draft-only lines.

**Freelancer**

1. Opens `/`.
2. Sees working draft (may include Rush weekend, $5,100) **and** frozen slip ($4,200) side by side.
3. Can Save draft without changing what the client sees on the client page.

### Edit draft after accept

1. Freelancer on Desk adds/edits lines (e.g. Rush weekend $900).
2. **Save draft** — succeeds; draft total becomes $5,100.
3. Frozen slip on Desk unchanged ($4,200, two lines).
4. Client opens `/q/northline` — still two frozen lines and $4,200; Rush weekend absent.
5. Failure path: save validation errors same as Desk; client unaffected until valid save (and even then client post-accept view unchanged).

### Copy link before vs. after accept

- **Before accept:** Client sees live draft until they accept.
- **After accept:** Same URL; client always sees frozen slip. Freelancer can still copy link for records.

### Flows explicitly not in product

- Forgot password, settings, billing, notifications, delete account, payment checkout — **not applicable.**

---

## Important states

| State | Where | Meaning | UI hint |
| --- | --- | --- | --- |
| Loading | Desk, Client | Quote JSON / page loading | Skeleton or spinner; actions disabled |
| Empty lines (draft) | Desk | Zero line items | Draft total $0; editable |
| Empty lines (client) | Client pre-accept | Cannot accept | Accept disabled + message |
| Not accepted | Desk | No frozen slip yet | Status: client has not accepted; no slip panel or empty slip placeholder |
| Accepted | Desk | Slip exists | Side-by-side draft + frozen slip |
| Pre-accept client | Client | Draft mode | Accept visible |
| Post-accept client | Client | Snapshot mode | Accept hidden; frozen total + date |
| Validation error | Desk save | Bad label/amount | Inline errors; no persist |
| Save failure | Desk | IO/server error | Message + retry |
| Draft ahead of slip | Desk post-accept | Extra draft lines | Visual separation; client page must not leak draft |
| Saved | Desk | Draft persist OK | Brief success or updated “last saved” if shown |
| Network error | Either (if fetch) | Request failed | Retry refresh or save |

**Empty rule (product):** A quote with **no lines** cannot be accepted — enforce on Client **Accept** and communicate on Desk if freelancer shares link too early.

---

## Decision points

```mermaid
flowchart TD
  A[User lands] --> B{Route?}
  B -->|/| C[Desk]
  B -->|/q/northline| D{Accepted?}
  D -->|No| E[Show draft + Accept]
  D -->|Yes| F[Show frozen slip only]
  E --> G{Lines > 0?}
  G -->|No| H[Accept blocked]
  G -->|Yes| I[Accept]
  I --> F
  C --> J{Draft valid on save?}
  J -->|No| K[Validation errors]
  J -->|Yes| L[Draft saved]
  L --> M{Already accepted?}
  M -->|Yes| N[Slip unchanged]
  M -->|No| O[Client pre-accept sees new draft on refresh]
```

---

## Screen-by-screen checklist

### Desk (`/`)

| Item | Spec |
| --- | --- |
| **Purpose** | Edit working draft; save; copy client link; see acceptance status and frozen slip when applicable |
| **Required content** | Synthetic Northline / Jonah; editable line items; draft total; acceptance status; frozen slip when accepted |
| **Primary action** | Save draft |
| **Secondary action** | Copy client link |
| **Loading** | Initial quote load |
| **Empty** | Draft with zero lines allowed on desk; status may warn client cannot accept yet |
| **Error** | Empty label; invalid amount; save failure |
| **Flag** | Clarify “last saved” vs. unsaved edits if UI uses dirty state (optional for demo) |

### Client (`/q/northline`)

| Item | Spec |
| --- | --- |
| **Purpose** | Review quote; accept once; view frozen agreement thereafter |
| **Required content** | Synthetic client identity; pre-accept draft OR post-accept frozen lines, total, date |
| **Primary action** | Accept (pre-accept only) |
| **Secondary action** | — (browser refresh/back only) |
| **Loading** | Initial quote load |
| **Empty** | Zero lines → Accept disabled + explanation |
| **Error** | Accept when no lines; load failure → retry |
| **Flag** | Post-accept: verify Rush weekend and $5,100 never appear (regression check for “draft leak”) |

---

## Missing steps / build notes

| Gap | Recommendation |
| --- | --- |
| Unsaved draft on Desk | Define whether client pre-accept sees only **saved** draft (recommended: yes — matches “save then share”) |
| Double Accept | Disable button after success; second accept does not replace slip |
| Add/remove line UX | Not specified in flow; any pattern OK if validation rules hold |
| Multiple quotes | Out of scope — only `northline` |
| Origin for copied link | Use `window.location.origin` on localhost |

---

## Success criteria (journey-level)

1. Client accepts draft with two lines ($4,200); accepted date recorded.
2. Freelancer adds Rush weekend ($900) and saves; desk shows $5,100 draft and $4,200 slip.
3. Client page shows $4,200 and two lines only — **no** Rush weekend.
4. Save rejects empty labels and invalid amounts; accept rejects empty quote.
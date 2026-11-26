---
test: ../client_slip_test.md
status: passed
started: 2026-11-26T11:33:21.834Z
duration_s: 46
session_id: 546d6019-ff05-4d0a-b4f8-c2da91c44a32
---

# Client slip stays frozen — Result

## Open the accepted quote ✓ passed (6.4s)
md5: 108f39e3154a4a248738fd5fec4a4e18
Open http://127.0.0.1:3000/q/northline

## The agreed total is still there ✓ passed (17.6s)
md5: 73ec18f049853bed25916b5c6291d935
Verify the page shows $4,200 and that the quote was accepted on 12 Nov 2026.

## The later draft line is absent ✓ passed (17.5s)
md5: a45e987796f0e681aa217ff2cfceb5c8
Verify the words Rush weekend do not appear anywhere on the page, and the page does not show $5,100.

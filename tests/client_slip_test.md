---
url: http://127.0.0.1:3000/q/northline
mode: testing
max_steps: 25
tags: [freeze]
---

# Client slip stays frozen

## Open the accepted quote
Open http://127.0.0.1:3000/q/northline

## The agreed total is still there
Verify the page shows $4,200 and that the quote was accepted on 12 Nov 2026.

## The later draft line is absent
Verify the words Rush weekend do not appear anywhere on the page, and the page does not show $5,100.

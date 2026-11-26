---
name: Firm
description: The quote total a client accepted, kept after the draft moves.
colors:
  navy: "#1b3a4b"
  carbon: "#5c4d7a"
  stamp: "#9d2c2c"
  saved: "#1f6b45"
  ink: "#1c2430"
  muted: "color-mix(in srgb, #1c2430 72%, #1b3a4b)"
  ground: "#e4ebf0"
  panel: "#f7fafb"
  field: "#ffffff"
  line: "#c5d2dc"
  alert-wash: "#f8e8e6"
  saved-wash: "#e5f3eb"
  selection: "#d9cfe8"
typography:
  display:
    fontFamily: "\"Source Serif 4\", \"Palatino Linotype\", serif"
    fontSize: "clamp(2.6rem, 6vw, 4.4rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.04em"
    fontFeature: "tnum"
  headline:
    fontFamily: "\"Familjen Grotesk\", \"Segoe UI\", sans-serif"
    fontSize: "1.7rem"
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "\"Familjen Grotesk\", \"Segoe UI\", sans-serif"
    fontSize: "1.35rem"
    fontWeight: 600
    letterSpacing: "-0.03em"
  body:
    fontFamily: "\"Familjen Grotesk\", \"Segoe UI\", sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "normal"
  label:
    fontFamily: "\"Familjen Grotesk\", \"Segoe UI\", sans-serif"
    fontSize: "0.78rem"
    fontWeight: 600
    letterSpacing: "0.06em"
rounded:
  control: "2px"
  square: "0px"
spacing:
  row: "0.45rem"
  control: "0.75rem"
  gap: "1rem"
  panel: "1.25rem"
  inset: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.panel}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.45rem 0.75rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.45rem 0.75rem"
  input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0.45rem 0.55rem"
    width: "100%"
  nav-bar:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.panel}"
    typography: "{typography.body}"
    padding: "0.85rem 1.5rem"
  pane:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "1.25rem 1.35rem 1.5rem"
  stamp:
    backgroundColor: "transparent"
    textColor: "{colors.stamp}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.28rem 0.5rem"
  banner-alert:
    backgroundColor: "{colors.alert-wash}"
    textColor: "{colors.stamp}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "0.55rem 0.7rem"
  banner-saved:
    backgroundColor: "{colors.saved-wash}"
    textColor: "{colors.saved}"
    typography: "{typography.body}"
    rounded: "{rounded.square}"
    padding: "0.55rem 0.7rem"
  frozen-total:
    textColor: "{colors.carbon}"
    typography: "{typography.display}"
  slip-line:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "0.45rem 0"
---

# Design System: Firm

## Overview

**Creative North Star: "Cool North Light"**

Firm is a studio desk under cool north light. A navy bar sits on a grey-blue ground, and the work lives on white panels edged by a hairline rule. The density is a form being filled in. The draft and the accepted slip sit side by side, so the figure that can still move and the figure that cannot are on the desk together.

Familjen Grotesk carries the interface. Source Serif 4 carries the frozen total, large and in carbon purple. Oxide red is the Accepted stamp and the wash behind an alert. A saved draft turns a green wash. The ticket-wallet gesture survives as that stamp, rotated a degree and a half, settling once. Surfaces stay flat, and the page carries no pictures.

**Key Characteristics:**

- Navy bar, grey-blue ground, white panels with a 1px rule
- Familjen Grotesk for the interface; Source Serif 4 only for the frozen total
- Carbon purple reserved for the frozen total; oxide red for the stamp and the alert wash
- Square panels; 2px corners only on fields and buttons
- Flat stack, no shadows; one motion, the stamp settling to -1.5 degrees

## Colors

The room is cool and low-chroma. Carbon purple and oxide red are reserved marks, and saved green appears only after a draft is stored.

### Primary

- **North Navy** (#1b3a4b): The bar, the primary action fill, the outline border on every button, and the focus ring.

### Secondary

- **Carbon Purple** (#5c4d7a): The frozen total. It does not appear on the draft, the bar, or the buttons.

### Tertiary

- **Oxide Red** (#9d2c2c): The Accepted stamp's border and type, and the type on an alert.
- **Saved Green** (#1f6b45): The type on the confirmation that a draft was saved.

### Neutral

- **Desk Ink** (#1c2430): Body text, outline-button type, and field type.
- **Muted Ink** (color-mix(in srgb, #1c2430 72%, #1b3a4b)): The synthetic-demo line under the bar. It is 72% desk ink mixed with north navy.
- **North Ground** (#e4ebf0): The page background behind the panels.
- **Panel White** (#f7fafb): Panel fill, and the type on the navy bar and on primary buttons.
- **Field White** (#ffffff): The inside of text fields. It is brighter than the panel.
- **Rule Grey** (#c5d2dc): Panel borders, field borders, table headers, and the rules under accepted lines.
- **Oxide Wash** (#f8e8e6): The background of an alert, whether the draft is ahead of the slip or the form returned an error.
- **Saved Wash** (#e5f3eb): The background of the saved-draft confirmation.
- **Carbon Selection** (#d9cfe8): The text-selection wash, with desk ink on top.

### Named Rules

**The Frozen Figure Rule.** Carbon purple colors the frozen total and nothing else.

**The Oxide Rule.** Oxide red is the Accepted stamp and the alert wash behind a draft-ahead warning or a form error. It does not fill a button, color a link, or set the draft total.

## Typography

**Display Font:** Source Serif 4 (with Palatino Linotype, then serif)
**Body Font:** Familjen Grotesk (with Segoe UI, then sans-serif)

**Character:** A working grotesque for the form, and a serif reserved for the figure that has stopped moving. Wordmark and section titles track at -0.03em. The frozen total tracks at -0.04em.

### Hierarchy

- **Display** (weight 600, clamp(2.6rem, 6vw, 4.4rem), line-height 0.95): The frozen total, in carbon purple, with tabular numerals.
- **Headline** (1.7rem, line-height 1.1, tracking -0.03em): The draft title, the slip title, and the client name.
- **Title** (weight 600, 1.35rem, tracking -0.03em): The Firm wordmark in the bar.
- **Body** (weight 400, 1.0625rem, line-height 1.45): Interface copy, fields, nav links, and table text. Column headers are this size at weight 600. The note under a total stops at 36rem.
- **Label** (weight 600, 0.78rem, tracking 0.06em, uppercase): The Accepted stamp.

### Named Rules

**The Serif Freeze Rule.** Source Serif 4 sets the frozen total. Familjen Grotesk sets the rest of the interface, including headings and the stamp.

**The Tabular Money Rule.** The frozen total, the accepted lines, and the client-link field use tabular numerals.

## Layout

The bar is full width. The page column is `min(1120px, calc(100% - 2rem))`, centered, with 1.5rem of space above the work and 3rem below it. On the desk, two panels sit in a grid of 1.4fr and 0.9fr with a 1.25rem gap: draft on the left, accepted slip on the right. The client page uses one panel, capped at 40rem. The synthetic-demo line sits under the bar, with 1rem beneath it.

At 800px and below, the desk becomes one column, the bar aligns to the start, and panel headers wrap.

### Named Rules

**The Desk Split Rule.** Above 800px the desk is two columns, draft at 1.4fr and slip at 0.9fr, with a 1.25rem gap. At 800px and below the columns stack.

## Elevation & Depth

The system is flat. Depth comes from stacking three tones: the navy bar, the grey-blue ground, and the white panel, with a 1px rule grey border on the panel. There is no box-shadow. The stamp's rotation is a mark, not a lift.

### Named Rules

**The Flat Stack Rule.** Depth is the navy bar on the grey-blue ground, with white panels separated by a 1px rule. There is no shadow.

## Shapes

Panels, the bar, banners, and the stamp are square. Fields and buttons take a 2px corner. The stamp is a rectangle with a 2px oxide border, set 1.5 degrees off square. When the user has not asked for reduced motion, that stamp animates from -8 degrees to -1.5 degrees over 520ms with a cubic-bezier(0.16, 1, 0.3, 1) ease.

### Named Rules

**The Square Panel Rule.** Panels, the bar, banners, and the stamp are square. A 2px corner belongs only to fields and buttons.

## Components

Actions are small, square-cornered, and quiet. The stamp is the one mark that looks handled.

### Buttons

- **Shape:** A 2px corner (2px). Every button has a 1px north navy border.
- **Primary:** North navy fill, panel-white type, padding 0.45rem 0.75rem. Used for Save draft and Accept this quote.
- **Hover / Focus:** Hover does not change the fill. Focus is a 2px solid north navy outline, 3px outside the control.
- **Outline:** Transparent fill, desk-ink type, the same border, radius, and padding. Used for Add a line, Remove, and Copy.

### Cards / Containers

- **Corner Style:** Square (0px).
- **Background:** Panel white on the north ground.
- **Shadow Strategy:** None. See Elevation & Depth.
- **Border:** 1px solid rule grey.
- **Internal Padding:** 1.25rem on the top and inline start, 1.35rem on the inline end, 1.5rem on the bottom. The client panel uses the same chrome and caps at 40rem.

### Inputs / Fields

- **Style:** Field white inside, 1px rule grey border, 2px corner, padding 0.45rem 0.55rem, full width of the cell. Type is the body face in desk ink.
- **Focus:** The same 2px north navy outline, 3px outside the field.
- **Error / Disabled:** A form error is an alert banner above the table. Fields themselves do not change color. The client-link field is this control with tabular numerals; the draft amount fields are not.

### Navigation

The bar is north navy with panel-white type, padded 0.85rem 1.5rem, with 1rem between the wordmark and the links. Links sit 1.25rem apart, in the body face, with no underline until the current page, which underlines at a 0.35rem offset. The wordmark is the title style. At 800px and below, the bar aligns to the start so the wordmark and the links can wrap.

### Accepted Stamp

Uppercase Familjen Grotesk, 0.78rem, weight 600, tracking 0.06em, padding 0.28rem 0.5rem. Oxide red type and a 2px oxide border on a transparent ground. It rests at -1.5 degrees. It sits on the slip header and on the client header once the quote is accepted.

### Banners

A square strip, padding 0.55rem 0.7rem, in the body face. The alert banner is oxide wash with oxide type, for a draft that is ahead of the slip and for a form error. The saved banner is saved wash with saved-green type, and it reads "Draft saved."

### Frozen Total

Source Serif 4, weight 600, clamp(2.6rem, 6vw, 4.4rem), line-height 0.95, tracking -0.04em, carbon purple, tabular numerals. It is the accepted figure on the desk slip and on the client page.

### Accepted Lines

A plain list. Each line is a row with the label and the amount at opposite ends, 0.45rem of padding, a 1rem gap, and a 1px rule grey rule underneath. Amounts use tabular numerals. The type stays desk ink in Familjen Grotesk.

## Do's and Don'ts

### Do:

- **Do** set the frozen total in Source Serif 4, weight 600, at clamp(2.6rem, 6vw, 4.4rem), in carbon purple, with tabular numerals.
- **Do** mark acceptance with the oxide stamp: 2px border, uppercase, 0.06em tracking, 0.78rem, weight 600, resting at -1.5 degrees.
- **Do** fill a primary action with north navy and panel-white type, a 1px navy border, a 2px corner, and padding of 0.45rem 0.75rem.
- **Do** keep an outline action transparent, with ink type and a 1px north navy border.
- **Do** set the synthetic-demo line in the muted mix, directly under the bar.

### Don't:

- **Don't** use carbon purple on draft amounts, buttons, links, or the bar.
- **Don't** set headings, the stamp, or body copy in Source Serif 4.
- **Don't** add a box-shadow, a hard offset shadow, or a picture.
- **Don't** round the panels, the bar, the banners, or the stamp.
- **Don't** use oxide red as a button fill or as the draft total.

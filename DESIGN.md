---
name: kiragroh.github.io start page
description: Classic profile page with a ruled hall catalogue of every public repository, in the UKL slide palette.
colors:
  blue: "#008ac9"
  blue-text: "#0075ab"
  blue-deep: "#005f8c"
  purple: "#7b4c9d"
  ink: "#243357"
  muted: "#566676"
  ground-text: "#4a5a6a"
  line: "#dbe3e9"
  paper: "#ffffff"
  ground: "#e8edf1"
  tint: "#f3f7fa"
typography:
  display:
    fontFamily: "Schibsted Grotesk, Arial, Helvetica, sans-serif"
    fontSize: "clamp(2.75rem, 7.4vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted Grotesk, Arial, Helvetica, sans-serif"
    fontSize: "clamp(1.875rem, 3.4vw, 2.75rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Schibsted Grotesk, Arial, Helvetica, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title-row:
    fontFamily: "Schibsted Grotesk, Arial, Helvetica, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Schibsted Grotesk, Arial, Helvetica, sans-serif"
    fontSize: "clamp(1.1875rem, 1.9vw, 1.5rem)"
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "Schibsted Grotesk, Arial, Helvetica, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Schibsted Grotesk, Arial, Helvetica, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.2
  hall:
    fontFamily: "Schibsted Grotesk, Arial, Helvetica, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.01em"
  cell-name:
    fontFamily: "Schibsted Grotesk, Arial, Helvetica, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  cell-text:
    fontFamily: "Schibsted Grotesk, Arial, Helvetica, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.35
rounded:
  none: "0"
spacing:
  page-margin: "1.25rem"
  wrap: "min(76rem, 100% - 2.5rem)"
  section: "clamp(3rem, 7vw, 5.5rem)"
  column-gap: "clamp(2rem, 4vw, 4rem)"
  row: "1.1rem"
  cell: "0.65rem 0.75rem 0.6rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "1.05rem 1.4rem"
  button-primary-hover:
    backgroundColor: "{colors.blue-deep}"
    textColor: "{colors.paper}"
  lang-toggle:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.65rem"
  lang-toggle-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  filter-input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.8rem"
  hall-band:
    backgroundColor: "{colors.purple}"
    textColor: "{colors.paper}"
    typography: "{typography.hall}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0.8rem"
  hall-band-archived:
    backgroundColor: "{colors.ground-text}"
    textColor: "{colors.paper}"
  cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.cell-name}"
    rounded: "{rounded.none}"
    padding: "0.65rem 0.75rem 0.6rem"
    height: "8.25rem"
  cell-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  footer-bar:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.line}"
    padding: "1.75rem 0 2rem"
---

# Design System: kiragroh.github.io start page

## Overview

**Creative North Star: "The Hall Catalogue"**

The page is a classic profile page on white, set like a printed exhibition catalogue. Name, one plain sentence and a portrait come first, then ruled lists for pinned projects, talks, publications, focus areas, CV and contact. In the middle sits the catalogue: a grey band in which every public repository is one cell of a ruled grid, grouped into halls (C#, Python, Other, Archived). The six repositories pinned on GitHub are circled with a hand-drawn violet pen loop, the way a visitor marks a floor plan.

The system is flat and square. There are no shadows, no gradients and no rounded corners anywhere in the build. Structure comes from rules of four fixed weights, from a two-column section layout with the heading on the left, and from one grotesque family whose weight carries the hierarchy. Colour follows the UKL slide starter: one blue for fields, two darker blues for links, one violet as the only spot colour, ink for text and heavy rules.

The owner named the previous page as the anti-reference: dark ground, gradient headline, card grid, fake terminal. Nothing from that look returns.

**Key Characteristics:**
- White page, ink text, 9px blue bar across the top of the document.
- Lists are ruled rows, not cards: 2px ink rule on top, 1px grey hairlines between rows.
- The catalogue is one ruled grid with shared 1.5px ink borders, on the only grey band of the page.
- Violet marks things: hall bands, pen loops, the focus ring, the base line of the portrait.
- One family, Schibsted Grotesk, in weights 400 to 900.
- Motion is small and functional; the one authored moment is the pen loop drawing itself.

## Colors

The palette is the UKL slide starter: cool, clinical blues on white, with a single violet. Values are in the frontmatter; `site.css` holds them as custom properties on `:root`.

### Primary
- **UKL Blue** (`blue`): a field colour. The 9px bar at the top of the document, the field behind the portrait, the underline under a hovered header link. It does not carry text: white on it is 3.8:1.
- **Text Blue** (`blue-text`): links and link icons on white (5.1:1) and on the row hover tint.
- **Deep Blue** (`blue-deep`): links on the grey ground (5.9:1, where Text Blue only reaches 4.3:1) the hover state of the primary button and the text selection.

### Secondary
- **Pen Violet** (`purple`): the single spot colour. Hall bands, pen loops and their legend, the 3px focus ring, the 9px base line under the portrait.

### Neutral
- **Ink** (`ink`): body text, headings, the primary button, the footer bar, every rule of 1.5px and 2px, and the hover fill of a catalogue cell.
- **Muted** (`muted`): secondary text on white: descriptions, dates, meta lines, the facts line.
- **Ground Text** (`ground-text`): secondary text on the grey ground (6.0:1), the filter placeholder and count, and the band of the Archived hall. In `site.css` this value is written as a literal; it has no custom property yet.
- **Line** (`line`): 1px hairlines between rows and sections, and the text colour of the footer bar.
- **Paper** (`paper`): the page, the header, catalogue cells, the filter input.
- **Ground** (`ground`): the catalogue band only.
- **Tint** (`tint`): hover fill of a contact row.

Three more values exist only as states of one component and are not palette tokens: the faint violet-white fill of a pinned cell (#fbf9fd), secondary text inside a hovered cell (#c9d6e2), and the hover colour of footer links (#9fd6f0).

### Named Rules
**The Blue Field Rule.** UKL Blue is a surface, never a text colour and never a ground for text. Links are Text Blue on white and Deep Blue on the grey ground.

**The One Spot Rule.** Violet is the only spot colour and it always marks something: a hall, a pin, the focused element, the base of the portrait. It is not used for headings, body text, buttons or large fills.

**The Ground Contrast Rule.** On the grey ground, secondary text uses Ground Text and links use Deep Blue. Muted and Text Blue belong to white.

## Typography

**Display Font:** Schibsted Grotesk (with Arial, Helvetica, sans-serif)
**Body Font:** Schibsted Grotesk (with Arial, Helvetica, sans-serif)

**Character:** One variable grotesque, loaded from Google Fonts with the weight axis 400 to 900. Headings are black and tightly tracked, text is regular and open. There is no second family and no monospace.

### Hierarchy
- **Display** (900, clamp(2.75rem, 7.4vw, 6rem), 0.95, -0.035em): the name in the hero, once per page.
- **Headline** (900, clamp(1.875rem, 3.4vw, 2.75rem), 1.02, -0.03em): section headings, including the catalogue heading.
- **Title** (800, 1.3125rem, 1.2, -0.015em): names of pinned projects. Row headings in talks and CV use the same weight at 1.1875rem; focus-area terms at 1.125rem; publication titles drop to 700 at 1.0625rem; contact names rise to 900 at 1.5rem.
- **Lead** (500, clamp(1.1875rem, 1.9vw, 1.5rem), 1.4): the hero sentence, max 34ch. The pull sentence in the focus section uses 600 at a similar size, max 40ch.
- **Body** (400, 1.0625rem, 1.55; 1rem below 40rem): running text. Measures are capped per block between 44ch and 64ch.
- **Label** (600 to 700, 0.875rem): meta lines, the filter label, the language toggle. Header links are 600 at 0.9375rem. No uppercase, no added tracking.
- **Hall** (800, 1rem, 1.2, +0.01em): hall names on the violet band, followed by the count at 600, 0.875rem.
- **Cell** (name 800, 0.9375rem, 1.2; description 400, 0.8125rem, 1.35, three lines then ellipsis; foot 600, 0.75rem): the dense type inside catalogue cells.

### Named Rules
**The One Family Rule.** All type is Schibsted Grotesk. Hierarchy comes from weight (400, 500, 600, 700, 800, 900) and size, never from a second typeface, italics or capitals.

**The Tabular Figures Rule.** Every line that carries counts or dates (facts line, star counts, hall counts, date column, filter count) sets `font-variant-numeric: tabular-nums`, because the daily update changes those figures.

## Layout

The content column is `min(76rem, 100% - 2.5rem)`, centred. The header is sticky, white, 3.75rem high, with a 1px hairline below; anchor targets are offset by 5rem.

- **Hero:** two columns, 1.25fr text and 0.75fr portrait, aligned to the bottom edge, gap clamp(2rem, 5vw, 4.5rem). The portrait field stretches to the text height with a minimum of 26rem.
- **Sections:** each starts with a 1px hairline and has vertical padding of clamp(3rem, 7vw, 5.5rem). Inside, a 3fr heading column (heading plus a short intro, max 26ch) sits next to a 9fr body column, gap clamp(2rem, 4vw, 4rem).
- **Catalogue:** a full-width grey band between the white sections. Heading, legend and filter sit above the grid; the grid is `repeat(auto-fill, minmax(12.5rem, 1fr))`, six columns at 1440px. Hall bands span all columns.
- **Rows:** dated rows use a fixed 9.5rem first column (4.25rem for publication years); focus areas are a two-column definition list.

Breakpoints:
- **Below 56rem:** hero and sections become one column, the portrait gets a fixed height of clamp(17rem, 52vw, 24rem), the focus list becomes one column.
- **Below 40rem:** body text is 1rem; the header wraps to two lines with the section links on their own scrollable line (anchor offset 7rem); the primary button fills the line; row grids stack; the catalogue is exactly two columns with cells of 7rem minimum height.

Print hides the header, the filter and the language toggle and drops the blue bar.

## Elevation & Depth

The system is flat. No element has a shadow, a gradient or a blur. Depth is expressed in three ways only: the grey ground under the catalogue, the ink fill of a hovered cell, and stacking order (sticky header above content, pen loop above its cell and its neighbours).

### Named Rules
**The Flat Rule.** No `box-shadow`, no gradients, no backdrop effects. A surface separates from another by a rule or by a change of ground.

## Shapes

Every corner is square (radius 0), including the button, the input, the language toggle and the portrait field. Form comes from rules, in four fixed weights:

- **1px, Line:** hairlines between rows, under the header, above each section.
- **1.5px, Ink:** the catalogue grid, the filter input, the language toggle; also the underline of text links.
- **2px, Ink:** the top rule of every list (pinned projects, dated rows, focus areas, contact).
- **9px bars:** UKL Blue across the top of the document, Pen Violet under the portrait.

The only curved form is the pen loop: a 3px violet stroke with round caps, slightly rotated, drawn as an open loop whose ends overlap. Icons are inline SVG on a 24 unit grid, stroke 1.9 with round caps and joins, in the current text colour, sized 1em. Three exist: arrow down, arrow out, star outline.

### Named Rules
**The Square Rule.** No rounded corners. The pen loop is the one hand-made shape, and it is reserved for pins.

## Components

Markup for the pinned rows, the catalogue (hall bands, cells, pen loops) and the publication rows is produced by `profile-view.mjs`. A daily server job calls the same renderer and rewrites the marked blocks in `index.html` (`pinned-repos`, `catalog`, `publications`) and the `data-count` figures; the browser calls it again when `data/profile.json` is newer. Changes to these three components are made in `profile-view.mjs` and `site.css` together, never by editing the snapshot blocks. English text is in the HTML; German is a key dictionary in `i18n.js`, bound by `data-i18n` attributes that the renderer also emits.

### Buttons
- **Shape:** square, no border.
- **Primary:** Ink fill, white text at 700, 1.0625rem, padding 1.05rem 1.4rem, with a trailing arrow icon. One per page, in the hero.
- **Hover / Focus:** fill changes to Deep Blue over 0.2s; the arrow moves 3px down. Focus shows the violet ring.
- **Plain links beside it:** Text Blue, 700, underlined 1.5px with 0.2em offset; hover turns them Ink.
- **Language toggle:** white with a 1.5px Ink border, 700 at 0.875rem, padding 0.45rem 0.65rem; hover inverts to Ink with white text.

### Cards / Containers
There are no cards. Lists are ruled rows:
- **Pinned row:** name as Title with a small arrow-out icon in Text Blue, meta (language, stars) right-aligned on the first line, description below in Muted, max 62ch. Padding 1.15rem 0 1.2rem. Hover underlines the name in Text Blue and nudges the icon 2px up and right.
- **Dated row:** fixed first column with the date or label at 700 in Muted, then heading, text and an optional line of links. Padding 1.1rem 0 1.15rem.
- **Contact row:** the whole row is the link: name at 900, 1.5rem, a Muted explanation, an arrow-out icon. Hover fills the row with Tint and indents it by 0.6rem.

### Inputs / Fields
- **Style:** white field, 1.5px Ink border, square, padding 0.7rem 0.8rem, text 500 at 1rem, placeholder in Ground Text. The label sits above at 700, 0.875rem; a live count ("12 / 53") sits below in tabular figures.
- **Focus:** the violet ring.
- **Behaviour:** the filter is hidden without JavaScript and revealed by the page script. It matches every typed word against name, language and description, hides empty halls, and shows a bordered white notice when nothing matches.

### Navigation
- **Header:** brand name at 800, 1.0625rem on the left; section links at 600, 0.9375rem in Ink without underline; language toggle at the far right. Hover draws a 2px UKL Blue line under the link. No active state.
- **Mobile:** below 40rem the links move to a second line at 0.8125rem and scroll sideways without a visible scrollbar.
- **Footer:** Ink bar with Line-coloured text at 0.9375rem and white links.

### Hall Catalogue (signature)
- **Grid:** one container with a 1.5px Ink border on top and left; every band and cell adds the right and bottom border, so all rules are shared and single.
- **Hall band:** full-width violet band with the hall name and its count. The Archived hall uses Ground Text as its band colour and sets cell names at 600.
- **Halls and order:** C#, Python, Other, Archived. Each repository is in exactly one hall. Inside a hall the order is stars, then name. The language is shown in the cell foot only in Other and Archived.
- **Cell:** a link, white, minimum height 8.25rem, padding 0.65rem 0.75rem 0.6rem: name, description clamped to three lines, foot with stars. Long names break after `_` and `-` and at camelCase joints.
- **Hover / Focus:** the cell fills with Ink and its text turns white over 0.18s. The focus ring is drawn 3px inside the cell so neighbours do not cover it.
- **Pinned cell:** a faint violet-white fill and the pen loop. The loop is an SVG that overhangs the cell by 7px left and right and 6px top and bottom (5px below 40rem), so it never crosses the text. Three path variants with rotations of -0.9deg, 0.7deg and -0.5deg alternate so neighbours differ. A legend above the grid explains the mark; a visually hidden "pinned" label carries it for screen readers.
- **Drawing:** when 60% of a pinned cell is in view, its loop draws once over 1.1s (`cubic-bezier(0.45, 0.05, 0.3, 1)`, 0.1s delay) and stays. Without JavaScript, without IntersectionObserver or with reduced motion the loops are simply shown.

### Motion
All state changes use `cubic-bezier(0.16, 1, 0.3, 1)` at 0.18s to 0.3s and change colour, or move an icon by 2 to 3px. `prefers-reduced-motion` removes every transition and smooth scrolling.

### Named Rules
**The Rows Not Cards Rule.** Content lists are ruled rows with a 2px Ink rule on top and hairlines between. The only boxed layout is the catalogue, and its cells share their borders; nothing floats with a gap, a radius or a shadow.

**The Pen Is For Pins Rule.** The pen loop marks the repositories pinned on GitHub and nothing else. It sits outside the cell and draws once.

**The Renderer Rule.** Pinned rows, catalogue and publications are rendered by `profile-view.mjs`. The snapshot blocks in `index.html` are output, not source.

## Do's and Don'ts

### Do:
- **Do** keep the page white with Ink text, and keep the grey ground for the catalogue band alone.
- **Do** build new lists as ruled rows: 2px Ink rule on top, 1px Line between rows, heading column on the left at 3fr.
- **Do** use Text Blue for links on white and Deep Blue for links on the grey ground.
- **Do** keep every corner square and every surface flat.
- **Do** set counts and dates in tabular figures.
- **Do** keep content readable without JavaScript: static markup first, the script only refreshes and animates.
- **Do** give every new visible string a `data-i18n` key and a German entry in `i18n.js`.
- **Do** keep the violet 3px focus ring on every link, button and input.

### Don't:
- **Don't** bring back the previous page: dark ground, gradient headline, card grid, fake terminal.
- **Don't** set text in UKL Blue or on UKL Blue.
- **Don't** spend violet on headings, buttons or decoration; it marks halls, pins, focus and the portrait base.
- **Don't** add shadows, gradients, rounded corners or a second typeface.
- **Don't** use the pen loop for anything but GitHub pins, and don't let it cross the text of a cell.
- **Don't** edit the `pinned-repos`, `catalog` or `publications` blocks in `index.html` by hand; the daily job overwrites them.

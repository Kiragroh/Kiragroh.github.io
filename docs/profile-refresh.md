# Start page: content refresh

Last reworked 2026-12-07 (new start page: classic profile plus a catalogue of all public repositories).

## What the page shows

- The six repositories pinned on the public GitHub profile, in profile order. GitHub pins are authoritative: there is no star-based fallback.
- A catalogue of every public repository that is not a fork, grouped by main language (C#, Python, other). Each cell shows the name, the description and the stars; the pinned ones are circled. Archived repositories form their own group at the end.
- The six most recent ORCID works, sorted by the full available publication date.
- Talks, focus areas, short CV and contact are hand-written in `index.html`; German text lives in `i18n.js`, keyed by `data-i18n`.

`poster.html` stays for old external links and is not linked from the start page. `esapi/` is a separate sub-page.

## Refreshing the content

Run `node scripts/update-profile-data.mjs` with Node.js 20 or newer. It reads the public GitHub profile, the repository API and the ORCID public API; no token is required. It updates **both** `data/profile.json` and the snapshots in `index.html`:

- the blocks between `<!-- pinned-repos:start/end -->`, `<!-- catalog:start/end -->` and `<!-- publications:start/end -->`;
- every `<b data-count="repos|works">` and `<time data-count="updated">`.

Commit both files when it runs in a scheduled job. If the pin list is unavailable or unrecognisable, or ORCID returns nothing, the refresh fails before any file is written. The browser also reads the JSON snapshot and re-renders with the same functions (`profile-view.mjs`), so the static markup and the live page agree. Without JavaScript the saved snapshot is shown.

Run `node --test scripts/profile-data.test.mjs` for the data and rendering checks: pin order, catalogue groups and circles, escaping, DOI normalisation, ORCID date order and entity decoding.

## Design

Product facts are in `PRODUCT.md`, the visual system in `DESIGN.md`. Colours follow the UKL slide palette. The page is a personal page, not an official UKL site, and says so in the footer.

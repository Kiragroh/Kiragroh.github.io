# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three groups with equal weight (confirmed by the owner, 2026-12-07):

- Colleagues in other clinics (medical physics, clinic IT) who look for his tools and scripts and want the right repository quickly.
- People who know him from talks and workshops and look up slides, scripts and links afterwards.
- Vendors and project partners who want to judge what he does and what he is working on.

Most arrive from a link in a mail, a slide, a GitHub profile or a QR code, often on a clinic PC with an older browser, sometimes on a phone.

## Product Purpose

The personal start page of Maximilian Grohmann at kiragroh.github.io. It says who he is and leads to his public work: the six repositories pinned on GitHub, further ARIA and ESAPI tools, talks and workshops, publications, a short CV and contact links. Success: a visitor knows within seconds what he does and finds the repository, paper or contact they came for.

## Positioning

A medical physicist who writes the software himself, inside a working radiotherapy department: tools that come from daily clinical use and are published as open source.

## Operating Context

- Static GitHub Pages site, repository Kiragroh/Kiragroh.github.io, no build step.
- A scheduled job runs `scripts/update-profile-data.mjs` daily. It reads the GitHub pins and ORCID and rewrites `data/profile.json` and the marked snapshots in `index.html` (`pinned-repos`, `catalog`, `publications`, plus the `data-count` figures). GitHub pins are authoritative.
- `esapi/` is a separate sub-page (ESAPI link collection) with its own design; it is not part of the start page.
- `poster.html` is kept for old external links and is not linked from the start page.

## Capabilities and Constraints

- English by default with a German switch (`i18n.js`); the choice is remembered.
- Content must be readable without JavaScript: the snapshots are static markup.
- Sections (confirmed): pinned GitHub projects, talks and workshops, the catalogue of all public repositories, publications, focus areas, short CV, contact.
- Archived repositories (ESAPI_Beam-Namer, ESAPI_SingleFilePlugins, ESAPI_DataMiner_PortalDosimetry) now live in the Legacy folder of ESAPI-Workshops.
- No patient data, no internal host names or paths, no credentials.

## Brand Commitments

- Name: Maximilian Grohmann; GitHub handle Kiragroh.
- Portrait: `assets/portrait-grohmann.webp` (transparent background), supplied by the owner for this page.
- The owner called the previous look generic "IT/AI slop" (dark ground, gradient headline, card grid, fake terminal). It is the anti-reference.

## Evidence on Hand

- Pinned repositories and star counts from GitHub (`data/profile.json`).
- Publication list from ORCID (31 works; the latest six are shown).
- ESAPI Workshop Leipzig, 1 to 2 December 2026: repository Kiragroh/ESAPI-Workshops and the link collection at `esapi/`.
- CV facts: Medical Informatics Specialist at Universitätsklinikum Leipzig; before that medical physicist at University Medical Center Hamburg-Eppendorf; M.Sc. Medical Physics, Martin Luther University Halle-Wittenberg.
- No testimonials, customer logos or benchmarks exist; none may be invented.

## Product Principles

1. The work leads: repositories, talks and papers come before self-description.
2. Say it plainly, in the words a clinic colleague uses.
3. Everything shown is real and current; the page updates itself from GitHub and ORCID.
4. Fast and readable on a clinic PC and on a phone.

## Accessibility & Inclusion

WCAG 2.1 AA contrast, full keyboard use, reduced-motion respected.

# Decisions log

Decision IDs (D01–D24) refer to "05 — MOSAC Review Board, Decisions & Approval Checklist".

| Date | Item | Decision | Status |
| --- | --- | --- | --- |
| 2026-11-17 | Palette | From doc 06: Midnight #0B111B, Racing Red #E7353B, Pit White #F7F5EF, Signal Gold #F4C63E, Steel Blue #385577 | Decided |
| 2026-11-17 | Menu | From doc 06: About, Events, News, People, Join, Contact | Decided |
| 2026-11-17 | Logo | Current MOSAC mark for now | Decided |
| 2026-11-17 | Stack | As doc 03: Next.js, TypeScript, utility CSS, headless CMS (Sanity) | Decided |
| 2026-11-17 | Esports | Credits as docs 01/03; link to thinkIT for standings, results and registration | Decided |
| 2026-11-17 | Esports dates | Follow the thinkIT platform: Rounds 1–3 completed (Round 3 on 6–8 Nov), Grand Finale 18–20 Dec 2026 | Decided |
| 2026-11-17 | Photo rights | Cleared | Decided |
| 2026-11-17 | Homepage hero | Kigezi Boona 2022 night arch (IMG_7723), as doc 04 recommends | Decided |
| — | Domain and hosting (D10) | Later | Deferred |
| — | Club facts, committee, FMU wording (D01–D04) | Placeholders marked "pending" | Deferred |
| — | Events, results, membership fees, payments, inboxes, policies (D09, D11, D18, D20, D21) | "Register interest" forms only | Deferred |

## Technical decisions (proposed, for review)

| Date | Item | Decision | Why |
| --- | --- | --- | --- |
| 2026-11-17 | Framework version | Next.js 16, React 19, Tailwind CSS 4 | Current stable releases; no known vulnerabilities at setup |
| 2026-11-17 | Fonts | Barlow Condensed (display) and Inter (body), self-hosted via npm | Doc 06 sets no fonts; doc 02 asks for self-hosting. **Replaced 2026-11-20, see below** |
| 2026-11-17 | Accessible red | Buttons use #C8232B; red text on light uses #B91F27; small accent text on dark uses Signal Gold | Racing Red #E7353B with white text is 4.2:1, below WCAG AA (4.5:1) for normal-size text. #E7353B is kept for stripes, accents and large headings |
| 2026-11-17 | Menu placement of other pages | Esports, Competitor Centre, Safety under Events; History, Motorsport under About; Gallery under News; Partners under Join | Doc 06 menu has six items; Esports also gets a homepage feature |
| 2026-11-17 | Content before CMS | Typed local content files behind `src/lib/content.ts` | Build can continue before the CMS account exists |
| 2026-11-17 | Forms | Validate on the server; show "not connected yet" until an inbox is configured | Doc 03: never show success without real delivery |
| 2026-11-20 | Fonts (redesign) | Archivo variable font, self-hosted in `src/fonts` (SIL Open Font Licence): extra-wide 125% heavy for headlines, normal width for text | Reviewer asked for better fonts; option B chosen from three shown. Still self-hosted, as doc 02 asks |
| 2026-11-20 | Look and feel (redesign) | Dark "immersive racing" theme across the whole site: cinematic hero zoom, red race stripes (06 concept 01), angled buttons, timing-strip ticker, glass header with scroll-progress bar, card hover lift, outlined MOSAC watermark | Reviewer asked for a more engaging design; doc 06 says "dark, editorial canvases; high-energy red CTAs; subtle gold for key event highlights". All motion is switched off for visitors who turn off animations |
| 2026-11-20 | Colours (redesign) | Same five doc 06 colours. Added navy tints of Midnight for cards (#121C2E, #192842) and a light red #FF6B6F for small red text on dark | Small Racing Red text on Midnight is below WCAG AA; the light red passes (6.2:1) |
| 2026-11-17 | Search indexing | Off until `NEXT_PUBLIC_ALLOW_INDEXING=true` | Doc 03: indexation on staging disabled |

## FIA.com patterns used (17 Nov 2026)

FIA is a reference for navigation, news hierarchy and presentation only — no FIA layouts or assets are copied.

| FIA pattern | Where it is on the MOSAC site |
| --- | --- |
| Utility bar above the main menu | Header: Est. 1990 · FMU member club, Competitor Centre, Safety, Esports standings |
| "Est. 1904" eyebrow + big headline hero | Homepage: "Motorsport Africa Club · Est. 1990" + "Born for the stage" |
| Sport menu grouping competitions, regulations and safety | Events menu: Calendar, Esports, Competitor Centre, Safety |
| Latest news high on the homepage, dated headline list + "See all" | Homepage "From the paddock": lead story + dd.mm.yy headline list |
| Race list: dates, event, country/venue, status, Add to calendar | Homepage and Events "Calendar" rows, with .ics downloads |
| Championship tiles (greyscale → colour) with "Standings" | Homepage "Results & standings" tiles |
| "Official Documents" promo | Homepage Competitor Centre and Safety promo blocks |
| Calendar filters (type, year) | Event archive: discipline tabs, year filter, cards/list toggle |
| News "Filter by" with counts | News page category filter with counts |
| Not used yet | Looping hero video (needs footage); social follower row (needs verified accounts) |

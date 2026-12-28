# DIY Project Calculators: notes before launch

This file sits outside `docs/`, so it is not published.

- **What it is:** Twelve free material calculators for the house and yard, each with a plain-English explainer, plus a "how to measure" guide.
- **Template:** tool hub (site-kit)
- **Who searches for it:** Homeowners and renters mid-project who type things like "how much paint for a 12x12 room", "how many bags of concrete for a 10x10 slab" or "fence picket calculator" before a store run.
- **Address:** https://diy-project-calculators.pages.dev on Cloudflare Pages (free). Settings: production branch `main`, no build command, output directory `docs`.
- **Page addresses have no `.html`.** Cloudflare redirects `.html` to the short form, so canonical tags, links and the sitemap use the short form.
- **Money plan:** affiliate links now, ads after there is traffic and a real domain. Empty ad spots stay hidden until ad code is pasted in.
- **Name:** "DIY Project Calculators" is the draft name. Change it in every page's header, footer and title if you pick a new one.

## Placeholders to fill (search the code for these)

| What | Search for |
|---|---|
| Affiliate programs you join, named on disclosure.html | `EDIT` |
| Affiliate links: each is a plain Amazon search link now. Swap for your tagged link after joining. Keep `rel="sponsored noopener"`. | `AFFILIATE LINK` |
| Ad spots: empty `<div class="ad-spot">` boxes, hidden while empty. None on trust pages. Update the ads lines in privacy.html and disclosure.html when ads go on | `AD SPOT` |
| Moving to another address: replace `https://diy-project-calculators.pages.dev` in every file in docs/, add the domain to the Cloudflare project, then add a Bulk Redirect (301) from the pages.dev address so rankings follow | `pages.dev` |

## Sources used on the pages

- Concrete bag yields (40/50/60/80/90 lb) and fence post hole guidance (bury about 1/3 of the post, hole about 3x post width): [Quikrete Concrete Mix data sheet](https://www.quikrete.com/PDFs/DATA_SHEET-Concrete%20Mix%201101.pdf), checked 2026-12-03.
- Nominal vs actual lumber (1x6 is about 5.5 in, 4x4 is 3.5 in): [Lowe's nominal and actual lumber sizes](https://www.lowes.com/n/how-to/nominal-actual-lumber-sizes).
- Paint cross-check linked on the page: [Sherwin-Williams paint calculator](https://www.sherwin-williams.com/en-us/color/color-tools/paint-calculator).
- 811 call-before-you-dig: [call811.com](https://call811.com/).

## Unverified items (check or cut before launch)

1. Paint: "most cans list roughly 350 to 400 sq ft per gallon" on smooth walls. Common on labels, but not checked against a specific maker page. Default input is 350.
2. Paint: door = 21 sq ft, window = 15 sq ft. Rule of thumb (3x7 door, 3x5 window), labelled as such on the page.
3. Paint: primer default 300 sq ft per gallon. Placeholder; primers vary widely.
4. Tile: waste by pattern (10/12/15/18%). Installer rule of thumb, labelled as such.
5. Tile: 15 sq ft per box default. Placeholder; the page tells people to use their carton.
6. Concrete: "1.5 cubic yards is the point to price ready-mix". Rule of thumb, labelled as such.
7. Fence: rails per section (2 up to 4.5 ft tall, 3 up to 6.5 ft, 4 above). Rule of thumb, labelled as such.
8. Fence: "2 nails or screws per picket per rail" FAQ answer. Common practice, not sourced.
9. Fence: stock post lengths assumed 8/10/12/14/16 ft.
10. Product blurbs in the "What you'll need" lists describe the tool type, not a specific product. No prices, ratings or "we tested" anywhere.

## How the calculators were checked (2026-12-03)

34 test inputs run in a real browser (default values, zero, very large numbers, metric toggle, pattern and bag menus). 33 matched hand math exactly. The one gap: switching fence to metric rounds lengths to 2 decimals, so 100 ft becomes 30.48 m and the picket count can shift by 1. Fixed in this pass: tile count rounded 132 sq ft to 67 tiles instead of 66 (floating-point bug), concrete and fence unit toggle did not convert the numbers already typed in, tile box size and paint coverage stayed in imperial units in metric mode, fence concrete was a flat 2 bags per post (now from hole size), fence had no picket waste or post length.

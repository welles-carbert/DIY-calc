# Project calculators: logic rules (written before the code)

Covers square-footage.html, sod.html, paver.html, deck.html, retaining-wall.html. All five share docs/projects.js.
Every calculation runs in feet and inches. Metric input is converted on the way in (1 m = 3.28084 ft, 1 in = 2.54 cm).

## P0. All pages
- Blank, negative or non-number input counts as 0. If a needed number is 0, show "Enter your measurements", never NaN or Infinity.
- Anything bought by the piece rounds up. An exact fit does not round up again.
- Extra % multiplies the count or area before rounding up.

## P1. Square footage
- Rectangle = length x width. Triangle = base x height / 2. Circle = pi x (diameter / 2)^2.
- Each side is feet + inches / 12.
- Each shape is added or subtracted. A total below 0 shows as 0 with a note.
- Also show square yards (/ 9), square metres (/ 10.7639) and acres (/ 43,560).

## P2. Sod
- lawn = area - area to skip (never below 0). order = lawn x (1 + extra%).
- rolls = ceil(order / roll coverage). pallets = ceil(order / pallet coverage).
- Also show full pallets plus loose rolls, since some farms sell both.
- Roll and pallet coverage are inputs because they vary by farm and grass.

## P3. Pavers
- pavers = ceil(area x 144 / ((L + joint) x (W + joint)) x (1 + extra%)).
- Base extends past the paved edge on every side. Rectangle: (L + 2e)(W + 2e). Circle: diameter + 2e. Known area: treated as a square.
- base volume = base area x base depth, x (1 + compaction%). Sand = paved area x sand depth.
- dig depth = base + sand + paver thickness.

## P4. Deck boards
- rows = ceil((deck width + gap) / (board width + gap)). There is no gap after the last board.
- If one stock board covers the deck length, each board gives floor(stock / length) rows. Otherwise boards = rows x length / stock.
- boards to buy = ceil(boards x (1 + extra%)).
- joists = ceil(length / spacing) + 1.
- screws = 2 x rows x joists, plus 2 for each end-to-end joint per row.
- Spacing above 16 in: warn. Beams, posts, footings and joist size are NOT calculated.

## P5. Retaining wall
- courses = ceil(visible height / block height) + buried courses.
- blocks per course = ceil(length / block width). blocks = ceil(courses x per course x (1 + extra%)).
- caps = ceil(length / cap width x (1 + extra%)).
- base = length x trench width x base depth. Drainage = length x drainage depth x full wall height (buried part included).
- tons = cubic yards x tons per yard.
- Full height (buried part included) above 4 ft: warn that it usually needs an engineer and a permit.

## Worked examples (done by hand, tests come from these)
- S1 L-shaped room: 12 ft x 10 ft plus 6 ft x 4 ft 6 in = 120 + 27 = 147 sq ft = 16.33 sq yd.
- S2 triangle 10 x 8 = 40. Circle 10 ft across = 78.54.
- S3 20 x 15 minus 5 x 4 = 280. Subtracting more than there is = 0.
- D1 sod: 50 x 40, skip 200 = 1,800; +10% = 1,980; 9 sq ft rolls = 220; 450 sq ft pallets = 4.4, so 5, or 4 pallets + 20 rolls (180 / 9).
- D2 exact fit: 900 sq ft, 0% extra, 450 pallet = 2 pallets, 0 loose rolls.
- V1 pavers: 12 x 10 patio, 8 x 4 in paver, no joint, 5% = 120 x 4.5 x 1.05 = 567. Base 4 in, 8 in past the edge, 0% = 13.333 x 11.333 x 0.3333 = 50.37 ft3 = 1.87 yd3. Sand 1 in = 10 ft3 = 0.37 yd3. Dig 4 + 1 + 2.375 = 7.375 in.
- V2 same patio, 1/8 in joint: 17,280 / (8.125 x 4.125) x 1.05 = 541.4, so 542.
- K1 deck: 16 ft long, 12 ft wide, 5.5 in boards, 1/8 in gap, 16 ft stock, 10%, 16 in joists = 144.125 / 5.625 = 25.6, so 26 rows; 28.6, so 29 boards; 13 joists; 676 screws.
- K2 20 ft long with 12 ft stock: 26 x 20 / 12 = 43.33 boards, 0% = 44; 16 joists; screws 26 x 16 x 2 + 26 x 2 = 884.
- K3 8 ft long with 16 ft stock: each board gives 2 rows, 26 rows = 13 boards at 0%.
- W1 wall: 24 ft x 3 ft, 6 x 16 in block, 1 buried, 10% = 7 courses x 18 = 126, 138.6, so 139 blocks; caps 16 in = 19.8, so 20; base 24 x 2 x 0.5 = 24 ft3 = 0.89 yd3; drainage 24 x 1 x 3.5 = 84 ft3 = 3.11 yd3; no warning at 3.5 ft.
- W2 wall 4 ft visible + 1 buried 6 in course = 4.5 ft: warning.
- Z1 blanks on every calculator: ok = false, no NaN.

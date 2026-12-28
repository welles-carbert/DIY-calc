# Yard material calculators: logic rules (write before code)

Covers mulch.html, gravel.html, topsoil.html. All three share docs/yard.js.

## R1. Area
- Rectangle: area = length x width.
- Circle: area = pi x (diameter / 2)^2.
- Known area: the number typed.
- Metric mode: lengths in metres, area in square metres; converted to feet inside (1 m = 3.28084 ft).
- Negative, blank or non-numbers count as 0. Area 0 shows "Enter your measurements", never NaN.

## R2. Volume
- volume_ft3 = area_ft2 x depth_in / 12 (metric: depth cm / 2.54 first).
- Extra % (settling/compaction/uneven ground) multiplies the volume: total = volume x (1 + extra/100). Default 0; user sets it.
- cubic yards = ft3 / 27. cubic metres = ft3 / 35.3147.

## R3. Bags
- bags = ceil(total_ft3 / bag_ft3), never rounded down. Bag size comes from the label (input).
- 1 cubic yard = 27 / bag_ft3 bags (shown as a fact line).

## R4. Weight (gravel only)
- tons = cubic yards x density (tons per cubic yard). Default 1.4 is a rule of thumb (Southwest Boulder & Stone: about 1.25 for most landscape rock), so it's an input.

## R5. Depth warnings (mulch only)
- depth > 4 in: warn. Penn State Extension: 2-4 inches, more than 4 may harm roots.
- depth < 2 in: note that 1-2 in is only for fine/double-shredded mulch (same source).

## Worked examples (tests come from these)
- E1 mulch: 10 x 12 ft, 3 in, 2 ft3 bags -> 30 ft3, 1.11 yd3, 15 bags.
- E2 gravel: 20 x 3 ft, 3 in, 0.5 ft3 bags, 1.4 t/yd3 -> 15 ft3, 0.56 yd3, 30 bags, 0.78 tons.
- E3 topsoil: 10 x 20 ft, 2 in, 0.75 ft3 bags -> 33.33 ft3, 1.23 yd3, 45 bags.
- E4 circle: 6 ft diameter, 3 in -> 28.27 ft2, 7.07 ft3, 4 bags of 2 ft3.
- E5 extra: E1 with 10% extra -> 33 ft3, 17 bags.
- E6 metric: 3 m x 4 m, 7.5 cm -> 0.9 m3 (31.78 ft3), 16 bags of 2 ft3.
- E7 exact fit: 4 ft3 with 2 ft3 bags -> 2 bags (not 3).
- E8 blank: area 0 -> no NaN, prompt shown.

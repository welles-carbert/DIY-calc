import React, { useState } from 'react';
import { AdSpot, AffiliateDisclosureBox } from './SharedBlocks';

export function GuidePage({
  onNavigate,
}: {
  onNavigate: (page: 'paint' | 'tile' | 'concrete' | 'fence') => void;
}) {
  // Interactive mini odd-shape (L-shape) splitter inside the guide so readers can test splitting two rectangles
  const [rectALength, setRectALength] = useState<number>(12);
  const [rectAWidth, setRectAWidth] = useState<number>(10);
  const [rectBLength, setRectBLength] = useState<number>(6);
  const [rectBWidth, setRectBWidth] = useState<number>(8);

  const areaA = Math.max(0, rectALength) * Math.max(0, rectAWidth);
  const areaB = Math.max(0, rectBLength) * Math.max(0, rectBWidth);
  const combinedArea = areaA + areaB;

  return (
    <div className="space-y-8 max-w-3xl">
      <header className="border-b border-stone-200 pb-5">
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
          Before You Buy: How to Measure Any Room or Yard
        </h1>
        <p className="mt-2 text-sm sm:text-base text-stone-600 leading-relaxed">
          Most extra trips to the hardware store happen because of two things: measuring an odd-shaped room as one big guess, or buying the exact mathematical square footage with zero allowance for cuts. Here is how to get solid numbers in five minutes before you pay.
        </p>
      </header>

      {/* Section 1: Measuring tools */}
      <section className="space-y-3 text-stone-800 leading-relaxed">
        <h2 className="text-xl font-bold text-stone-900">
          1. Choosing the right measuring tool for the job
        </h2>
        <p className="text-sm sm:text-base">
          You do not need a truckload of survey gear to measure a bedroom, patio, or fence line, but using a flimsy 12-foot kitchen drawer tape across a 20-foot living room introduces three or four inches of drift every time you mark the floor with your finger and slide the tape forward.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
          <li>
            <strong>A 25-foot locking steel tape with a 1-inch wide blade:</strong> This is the workhorse for 90% of indoor and patio jobs. A 1-inch blade has enough "standout" (stiffness) that you can reach 8 to 9 feet up a wall to the ceiling alone without the tape buckling in half. Remember that the metal hook on the end of a tape measure is intentionally loose by 1/16 inch—it slides out when hooked over an edge and pushes in when pressed against a baseboard so inside and outside measurements stay accurate.
          </li>
          <li>
            <strong>A pocket laser distance measure for high ceilings and furnished rooms:</strong> If you are measuring around sofas, kitchen islands, or 14-foot vaulted ceilings, a small laser measure lets you press the back of the tool flat against one baseboard, aim the red dot at the opposite wall, and read the distance to a fraction of an inch in one second.
          </li>
          <li>
            <strong>A 100-foot open-reel fiberglass tape (or mason's string) for fence lines:</strong> Never step off a backyard fence run in paces or move a 25-foot tape four times through tall grass. Drive a stake at each corner, pull a 100-foot reel or a piece of mason's twine tight, and measure the straight span once.
          </li>
        </ul>
      </section>

      <AdSpot label="AD SPOT — Between guide sections" />

      {/* Section 2: Splitting odd shapes into rectangles */}
      <section className="space-y-4 text-stone-800 leading-relaxed">
        <h2 className="text-xl font-bold text-stone-900">
          2. How to split odd shapes (L-shaped rooms, bay windows, and alcoves) into rectangles
        </h2>
        <p className="text-sm sm:text-base">
          Almost every room or patio that isn't a plain box is just two or three smaller rectangles stuck together. Instead of measuring the longest outer walls and trying to guess how much empty corner to subtract, <strong>slice the floor into separate boxes on a scrap of paper</strong>:
        </p>
        <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base">
          <li>
            <strong>Sketch the outline from above:</strong> Draw a quick bird's-eye box of the room—it doesn't have to be to scale.
          </li>
          <li>
            <strong>Draw a dotted dividing line across the L-joint or hallway nook:</strong> Label the main part of the room <strong>Box A</strong> and the bump-out or alcove <strong>Box B</strong>.
          </li>
          <li>
            <strong>Measure length and width of each box separately:</strong> Make sure you stop measuring Box A where the dotted line begins so you don't count the overlapping corner twice.
          </li>
          <li>
            <strong>Multiply each box and add the totals:</strong> Once you have the combined square footage, you can plug that total into the{' '}
            <button
              type="button"
              onClick={() => onNavigate('tile')}
              className="underline text-amber-800 font-medium hover:text-amber-950"
            >
              Tile Calculator
            </button>{' '}
            or{' '}
            <button
              type="button"
              onClick={() => onNavigate('concrete')}
              className="underline text-amber-800 font-medium hover:text-amber-950"
            >
              Concrete Calculator
            </button>{' '}
            (enter the combined area as Length and 1 as Width, or run each box separately).
          </li>
        </ol>

        {/* Interactive Odd-Shape Splitter helper */}
        <div className="p-5 bg-stone-50 border border-stone-300 rounded space-y-4">
          <div className="text-sm font-semibold text-stone-900">
            Quick L-Shape / Two-Rectangle Area Adder
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label
                htmlFor="guide-a-len"
                className="block text-xs font-medium text-stone-700 mb-1"
              >
                Box A length (ft)
              </label>
              <input
                id="guide-a-len"
                type="number"
                min="0"
                step="0.5"
                value={rectALength}
                onChange={(e) => setRectALength(parseFloat(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 text-sm bg-white border border-stone-300 rounded tabular-nums"
              />
            </div>
            <div>
              <label
                htmlFor="guide-a-wid"
                className="block text-xs font-medium text-stone-700 mb-1"
              >
                Box A width (ft)
              </label>
              <input
                id="guide-a-wid"
                type="number"
                min="0"
                step="0.5"
                value={rectAWidth}
                onChange={(e) => setRectAWidth(parseFloat(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 text-sm bg-white border border-stone-300 rounded tabular-nums"
              />
            </div>
            <div>
              <label
                htmlFor="guide-b-len"
                className="block text-xs font-medium text-stone-700 mb-1"
              >
                Box B length (ft)
              </label>
              <input
                id="guide-b-len"
                type="number"
                min="0"
                step="0.5"
                value={rectBLength}
                onChange={(e) => setRectBLength(parseFloat(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 text-sm bg-white border border-stone-300 rounded tabular-nums"
              />
            </div>
            <div>
              <label
                htmlFor="guide-b-wid"
                className="block text-xs font-medium text-stone-700 mb-1"
              >
                Box B width (ft)
              </label>
              <input
                id="guide-b-wid"
                type="number"
                min="0"
                step="0.5"
                value={rectBWidth}
                onChange={(e) => setRectBWidth(parseFloat(e.target.value) || 0)}
                className="w-full px-2.5 py-1.5 text-sm bg-white border border-stone-300 rounded tabular-nums"
              />
            </div>
          </div>
          <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-700">
            <span>
              Box A: <strong className="tabular-nums">{areaA.toFixed(1)} sq ft</strong> + Box B:{' '}
              <strong className="tabular-nums">{areaB.toFixed(1)} sq ft</strong>
            </span>
            <span className="text-sm font-bold text-stone-900 tabular-nums">
              Combined Area: {combinedArea.toFixed(1)} sq ft (+10% waste = {(combinedArea * 1.1).toFixed(1)} sq ft)
            </span>
          </div>
        </div>
      </section>

      <AdSpot label="AD SPOT — Between guide sections" />

      {/* Section 3: How much extra to buy and why */}
      <section className="space-y-3 text-stone-800 leading-relaxed">
        <h2 className="text-xl font-bold text-stone-900">
          3. How much extra to buy—and why exact math leaves you short
        </h2>
        <p className="text-sm sm:text-base">
          Materials don't shrink or stretch to fit your room's exact dimensions. Every material has its own real-world waste factor:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
          <li>
            <strong>Paint (round up to the next practical container + keep touch-up):</strong> A roller cover itself holds nearly a cup of paint that washes down the utility sink at the end of the job, and porous patches drink extra coat thickness. Rounding up to the next quart or full gallon guarantees you have matching paint from the same tint batch for future wall scuffs.
          </li>
          <li>
            <strong>Tile (10% straight grid, 15% diagonal, 18%+ herringbone):</strong> When you cut 4 inches off a 24-inch tile to fit against a baseboard, the remaining 20-inch piece now has a raw, cut porcelain edge that often cannot be used in the middle of the floor. In addition, ceramic and porcelain are fired in kiln dye lots—if you buy one box too few and return a week later, the store pallet may be a slightly different shade.
          </li>
          <li>
            <strong>Concrete (5% to 10% subgrade buffer):</strong> Dirt and compacted gravel trenches are never laser-flat. If a 10×10 patio sub-base sits just 3/8 inch lower in the center than around the 2×4 wood forms, that dip takes 5 extra 80 lb bags of concrete. You can always return unopened dry bags on your next hardware store run.
          </li>
          <li>
            <strong>Fence pickets (5% to 10% cull allowance):</strong> Lumber bundles contain knots, bark wane, and twisted boards. Buying 10 to 15 extra pickets on a 200-picket fence lets you set the warped boards aside for short gate bracing or return them afterward.
          </li>
        </ul>
      </section>

      {/* Section 4: When to ask the store to check your numbers */}
      <section className="space-y-3 text-stone-800 leading-relaxed">
        <h2 className="text-xl font-bold text-stone-900">
          4. When to ask the store desk to double-check your numbers
        </h2>
        <p className="text-sm sm:text-base">
          Bring your paper sketch with wall lengths, ceiling heights, and photos on your phone whenever your project involves any of these three situations:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
          <li>
            <strong>Custom-order or non-returnable materials:</strong> Special-order tile cartons, custom-tinted 5-gallon paint pails, and cut-to-length fencing or metal trim usually carry a restocking fee or cannot be returned at all. Ask the pro desk or paint counter to verify coverage from their product spec binder before paying.
          </li>
          <li>
            <strong>Transitions, bullnose trim, and setting materials:</strong> While calculating field tile is straightforward, matching shower niche bullnose pieces, Schluter edge profiles, and pairing the right trowel notch size to your thinset mortar bag coverage takes a quick 60-second check with the flooring specialist.
          </li>
          <li>
            <strong>Local building code rules on fence posts and concrete footings:</strong> Municipal frost-line depths and HOA wind-load rules vary by zip code. The lumber desk at a local yard will know right away whether your town requires 36-inch or 42-inch post holes.
          </li>
        </ul>
      </section>

      {/* Affiliate spots ONLY for a tape measure and a laser measure, with "Check current price" buttons and no prices written in */}
      <section className="mt-10 pt-8 border-t border-stone-200">
        <h2 className="text-xl font-semibold text-stone-900 mb-3">
          Recommended measuring tools
        </h2>
        <AffiliateDisclosureBox />
        <div className="divide-y divide-stone-200 border-t border-b border-stone-200">
          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span className="font-medium text-stone-800">
                  25-Foot Heavy-Duty Locking Tape Measure (1-inch wide blade)
                </span>
                <span aria-hidden="true">·</span>
                <span>Everyday room &amp; yard staple</span>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                Look for a stiff blade with at least 9 feet of rigid standout and clear fraction markings down to 1/8 inch so you can measure floor-to-ceiling heights solo.
              </p>
            </div>
            <div className="shrink-0">
              {/* AFFILIATE LINK */}
              <a
                href="https://www.amazon.com/s?k=25+foot+heavy+duty+tape+measure"
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-block px-3.5 py-2 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-300 rounded hover:bg-amber-100 transition-colors whitespace-nowrap"
              >
                Check current price
              </a>
            </div>
          </div>

          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <div className="flex items-center gap-2 text-xs text-stone-500">
                <span className="font-medium text-stone-800">
                  Pocket Laser Distance Measure (100–165 ft range)
                </span>
                <span aria-hidden="true">·</span>
                <span>Fast solo room &amp; ceiling reads</span>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                Measures wall-to-wall distances across furniture and high ceilings at the push of a button, and calculates area or volume automatically on the screen.
              </p>
            </div>
            <div className="shrink-0">
              {/* AFFILIATE LINK */}
              <a
                href="https://www.amazon.com/s?k=pocket+laser+distance+measure"
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-block px-3.5 py-2 text-xs font-medium text-amber-900 bg-amber-50 border border-amber-300 rounded hover:bg-amber-100 transition-colors whitespace-nowrap"
              >
                Check current price
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

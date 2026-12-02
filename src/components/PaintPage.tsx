import React, { useState } from 'react';
import { calculatePaint, PaintInput, UnitSystem } from '../utils/calculators';
import { AdSpot, WhatYouNeedList } from './SharedBlocks';

export function PaintPage() {
  const [unit, setUnit] = useState<UnitSystem>('imperial');
  const [roomLength, setRoomLength] = useState<number>(12);
  const [roomWidth, setRoomWidth] = useState<number>(12);
  const [wallHeight, setWallHeight] = useState<number>(8);
  const [includeCeiling, setIncludeCeiling] = useState<boolean>(false);
  const [doorsCount, setDoorsCount] = useState<number>(1);
  const [windowsCount, setWindowsCount] = useState<number>(2);
  const [doorAreaEach, setDoorAreaEach] = useState<number>(21);
  const [windowAreaEach, setWindowAreaEach] = useState<number>(15);
  const [coats, setCoats] = useState<number>(2);
  const [includePrimer, setIncludePrimer] = useState<boolean>(true);
  const [primerCoats, setPrimerCoats] = useState<number>(1);
  const [paintCoveragePerGal, setPaintCoveragePerGal] = useState<number>(350);
  const [primerCoveragePerGal, setPrimerCoveragePerGal] = useState<number>(300);

  const handleUnitSwitch = (newUnit: UnitSystem) => {
    if (newUnit === unit) return;
    if (newUnit === 'metric') {
      setRoomLength(Number((roomLength * 0.3048).toFixed(1)));
      setRoomWidth(Number((roomWidth * 0.3048).toFixed(1)));
      setWallHeight(Number((wallHeight * 0.3048).toFixed(1)));
      setDoorAreaEach(1.95);
      setWindowAreaEach(1.4);
    } else {
      setRoomLength(Number((roomLength / 0.3048).toFixed(1)));
      setRoomWidth(Number((roomWidth / 0.3048).toFixed(1)));
      setWallHeight(Number((wallHeight / 0.3048).toFixed(1)));
      setDoorAreaEach(21);
      setWindowAreaEach(15);
    }
    setUnit(newUnit);
  };

  const applyPreset = (l: number, w: number, h: number, d: number, win: number) => {
    setUnit('imperial');
    setRoomLength(l);
    setRoomWidth(w);
    setWallHeight(h);
    setDoorsCount(d);
    setWindowsCount(win);
    setDoorAreaEach(21);
    setWindowAreaEach(15);
  };

  const input: PaintInput = {
    unit,
    roomLength,
    roomWidth,
    wallHeight,
    includeCeiling,
    doorsCount,
    windowsCount,
    doorAreaEach,
    windowAreaEach,
    coats,
    includePrimer,
    primerCoats,
    paintCoveragePerGal,
    primerCoveragePerGal,
  };

  const res = calculatePaint(input);
  const lenLabel = unit === 'imperial' ? 'ft' : 'm';
  const areaLabel = unit === 'imperial' ? 'sq ft' : 'sq m';

  return (
    <div className="space-y-8">
      <header className="border-b border-stone-200 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              Paint Calculator: Walls, Ceiling &amp; Primer
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 max-w-2xl">
              Find out how many gallons and quarts to pick up at the paint counter, minus doors and windows, rounded up the way paint is actually sold.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-stone-100 border border-stone-200 rounded">
            <button
              type="button"
              onClick={() => handleUnitSwitch('imperial')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                unit === 'imperial'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Imperial (ft / gal)
            </button>
            <button
              type="button"
              onClick={() => handleUnitSwitch('metric')}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                unit === 'metric'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Metric (m / L)
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-stone-600">
          <span>Quick room presets:</span>
          <button
            type="button"
            onClick={() => applyPreset(12, 12, 8, 1, 2)}
            className="underline hover:text-stone-900"
          >
            12×12 Bedroom
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => applyPreset(10, 8, 8, 1, 1)}
            className="underline hover:text-stone-900"
          >
            10×8 Bathroom/Office
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => applyPreset(15, 20, 9, 2, 4)}
            className="underline hover:text-stone-900"
          >
            15×20 Living Room (9ft ceiling)
          </button>
        </div>
      </header>

      {/* Calculator Grid */}
      <section
        aria-label="Paint quantity calculator"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Inputs */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded p-5 sm:p-6 space-y-6">
          <div>
            <h2 className="text-base font-semibold text-stone-900 mb-3">
              1. Room dimensions ({lenLabel})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="paint-length"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Room length ({lenLabel})
                </label>
                <input
                  id="paint-length"
                  type="number"
                  min="1"
                  step="0.5"
                  value={roomLength}
                  onChange={(e) => setRoomLength( parseFloat(e.target.value) || 0 )}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="paint-width"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Room width ({lenLabel})
                </label>
                <input
                  id="paint-width"
                  type="number"
                  min="1"
                  step="0.5"
                  value={roomWidth}
                  onChange={(e) => setRoomWidth( parseFloat(e.target.value) || 0 )}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="paint-height"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Wall height ({lenLabel})
                </label>
                <input
                  id="paint-height"
                  type="number"
                  min="1"
                  step="0.5"
                  value={wallHeight}
                  onChange={(e) => setWallHeight( parseFloat(e.target.value) || 0 )}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="inline-flex items-center gap-2.5 text-sm text-stone-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeCeiling}
                  onChange={(e) => setIncludeCeiling(e.target.checked)}
                  className="w-4 h-4 accent-amber-700 rounded"
                />
                <span>
                  Include ceiling with the same paint ({(roomLength * roomWidth).toFixed(0)} {areaLabel})
                </span>
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <h2 className="text-base font-semibold text-stone-900 mb-3">
              2. Doors &amp; windows to subtract
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 items-end">
              <div>
                <label
                  htmlFor="paint-doors"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Doors count
                </label>
                <input
                  id="paint-doors"
                  type="number"
                  min="0"
                  step="1"
                  value={doorsCount}
                  onChange={(e) => setDoorsCount(parseInt(e.target.value, 10) || 0)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="paint-door-size"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Door size ({areaLabel})
                </label>
                <input
                  id="paint-door-size"
                  type="number"
                  min="0"
                  step="1"
                  value={doorAreaEach}
                  onChange={(e) => setDoorAreaEach(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="paint-windows"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Windows count
                </label>
                <input
                  id="paint-windows"
                  type="number"
                  min="0"
                  step="1"
                  value={windowsCount}
                  onChange={(e) => setWindowsCount(parseInt(e.target.value, 10) || 0)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="paint-window-size"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Window size ({areaLabel})
                </label>
                <input
                  id="paint-window-size"
                  type="number"
                  min="0"
                  step="1"
                  value={windowAreaEach}
                  onChange={(e) => setWindowAreaEach(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <h2 className="text-base font-semibold text-stone-900 mb-3">
              3. Coats, primer &amp; can coverage (editable)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="paint-coats"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Finish paint coats
                </label>
                <select
                  id="paint-coats"
                  value={coats}
                  onChange={(e) => setCoats(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded bg-white focus:outline-none focus:border-amber-700"
                >
                  <option value={1}>1 coat (same-color touch-up)</option>
                  <option value={2}>2 coats (standard full coverage)</option>
                  <option value={3}>3 coats (drastic color change)</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="paint-coverage"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Paint coverage (sq ft per gallon on label)
                </label>
                <input
                  id="paint-coverage"
                  type="number"
                  min="100"
                  max="600"
                  step="10"
                  value={paintCoveragePerGal}
                  onChange={(e) => setPaintCoveragePerGal(parseFloat(e.target.value) || 350)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <label className="inline-flex items-center gap-2.5 text-sm text-stone-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includePrimer}
                  onChange={(e) => setIncludePrimer(e.target.checked)}
                  className="w-4 h-4 accent-amber-700 rounded"
                />
                <span>Calculate separate primer (recommended for bare drywall, patches, or dark colors)</span>
              </label>

              {includePrimer && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label
                      htmlFor="primer-coats"
                      className="block text-xs font-medium text-stone-700 mb-1"
                    >
                      Primer coats
                    </label>
                    <select
                      id="primer-coats"
                      value={primerCoats}
                      onChange={(e) => setPrimerCoats(parseInt(e.target.value, 10))}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded bg-white focus:outline-none focus:border-amber-700"
                    >
                      <option value={1}>1 coat primer</option>
                      <option value={2}>2 coats primer (raw drywall / stain block)</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="primer-coverage"
                      className="block text-xs font-medium text-stone-700 mb-1"
                    >
                      Primer coverage (sq ft per gallon)
                    </label>
                    <input
                      id="primer-coverage"
                      type="number"
                      min="100"
                      max="500"
                      step="10"
                      value={primerCoveragePerGal}
                      onChange={(e) => setPrimerCoveragePerGal(parseFloat(e.target.value) || 300)}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-5 bg-stone-50 border border-stone-300 rounded p-5 sm:p-6 space-y-5">
          <div>
            <div className="text-xs font-medium text-stone-500">
              What to buy at the counter
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-bold text-stone-900 tabular-nums">
                {res.recommendedGallonsToBuy} {res.recommendedGallonsToBuy === 1 ? 'gallon' : 'gallons'}
                {res.recommendedQuartsToBuy > 0
                  ? ` + ${res.recommendedQuartsToBuy} ${res.recommendedQuartsToBuy === 1 ? 'quart' : 'quarts'}`
                  : ''}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-stone-600">
              Exact requirement: <strong className="tabular-nums">{res.exactPaintGallons.toFixed(2)} gal</strong> ({res.exactPaintLiters.toFixed(1)} L) across {coats} {coats === 1 ? 'coat' : 'coats'}.
              {res.recommendedQuartsToBuy === 0 && res.exactPaintGallons > 0
                ? ' (Note: when 3 quarts are needed, buying a full 1-gallon can is cheaper and gives you touch-up paint.)'
                : ''}
            </p>
          </div>

          {res.primerNeeded && (
            <div className="pt-4 border-t border-stone-200">
              <div className="text-xs font-medium text-stone-500">
                Separate primer to buy
              </div>
              <div className="mt-1 text-xl font-bold text-stone-900 tabular-nums">
                {res.primerGallonsToBuy} {res.primerGallonsToBuy === 1 ? 'gallon' : 'gallons'}
                {res.primerQuartsToBuy > 0
                  ? ` + ${res.primerQuartsToBuy} ${res.primerQuartsToBuy === 1 ? 'quart' : 'quarts'}`
                  : ''}{' '}
                of primer
              </div>
              <p className="mt-0.5 text-xs text-stone-600">
                Exact primer needed: <span className="tabular-nums">{res.exactPrimerGallons.toFixed(2)} gal</span> ({primerCoats} {primerCoats === 1 ? 'coat' : 'coats'} at {primerCoveragePerGal} sq ft/gal).
              </p>
            </div>
          )}

          <div className="pt-4 border-t border-stone-200 space-y-2 text-xs text-stone-700">
            <div className="flex justify-between">
              <span>Gross wall area:</span>
              <span className="font-medium tabular-nums">{res.wallAreaSqFt.toFixed(0)} sq ft</span>
            </div>
            <div className="flex justify-between">
              <span>Minus doors &amp; windows ({doorsCount}d, {windowsCount}w):</span>
              <span className="font-medium tabular-nums">−{res.deductionsSqFt.toFixed(0)} sq ft</span>
            </div>
            {includeCeiling && (
              <div className="flex justify-between">
                <span>Plus ceiling area:</span>
                <span className="font-medium tabular-nums">+{res.ceilingAreaSqFt.toFixed(0)} sq ft</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-stone-200 text-sm font-semibold text-stone-900">
              <span>Net paintable surface (1 coat):</span>
              <span className="tabular-nums">
                {res.netPaintableAreaSqFt.toFixed(0)} sq ft ({res.netPaintableAreaSqM.toFixed(1)} m²)
              </span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Total surface across {coats} {coats === 1 ? 'coat' : 'coats'}:</span>
              <span className="tabular-nums">{res.totalPaintAreaSqFt.toFixed(0)} sq ft</span>
            </div>
          </div>
        </div>
      </section>

      <AdSpot label="AD SPOT — Between calculator and explainer" />

      {/* Explainer Section (400-700 words in exact requested order) */}
      <article className="prose-stone max-w-3xl space-y-8 text-stone-800 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            How to measure a room for paint (including L-shaped rooms)
          </h2>
          <p className="text-sm sm:text-base">
            You do not need to measure every wall separately if your room is a basic box, and you do not need fancy geometry if your room has an alcove or an L-shape. Follow these four steps before you head to the paint counter:
          </p>
          <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Measure the floor perimeter:</strong> Run your tape measure along the baseboard of each wall and write the numbers down in feet (or metres). For a rectangular room, just measure one long wall and one short wall, add them together, and double the number.
            </li>
            <li>
              <strong>Handle L-shaped rooms or alcoves by adding walls:</strong> For an L-shaped living room or a bedroom with a closet bump-out, measure the length of every wall segment you plan to paint and add them all into one total perimeter length. Enter half that perimeter as "Room length" and zero as "Room width"—or treat the L-shape as two separate rectangles and add the square footage together.
            </li>
            <li>
              <strong>Measure floor-to-ceiling height:</strong> Hook your tape at the top of the baseboard and measure straight up to the ceiling line. Most standard US homes have 8-foot or 9-foot ceilings. If you have a vaulted wall, average the low side and the peak height.
            </li>
            <li>
              <strong>Count standard doors and windows:</strong> You only need a quick count. A standard interior door is roughly 3 ft by 7 ft (21 sq ft), and a typical bedroom window is around 3 ft by 5 ft (15 sq ft). Do not subtract tiny bathroom vents or baseboards—keeping those few square feet in your math acts as a built-in safety buffer.
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            The math in plain words (with a 12×12 room example)
          </h2>
          <p className="text-sm sm:text-base">
            To find your paintable wall area, add the length of all four walls together (the perimeter) and multiply by the wall height. Next, subtract 21 square feet for each door and 15 square feet for each average window. If you are painting the ceiling with the same can, add the floor length times the floor width. Finally, multiply that net area by the number of coats you plan to roll on, and divide by the coverage rate printed on the back of the paint can.
          </p>
          <div className="p-4 bg-stone-100 border border-stone-200 rounded text-sm space-y-1.5">
            <div className="font-semibold text-stone-900">Worked example: A 12×12 bedroom with 8-foot ceilings</div>
            <p>
              Four 12-foot walls give a <strong>48-foot perimeter</strong>. Multiply 48 ft by 8 ft high to get <strong>384 sq ft</strong> of gross wall space. Subtract one door (21 sq ft) and two windows (30 sq ft total) to leave <strong>333 sq ft</strong> of actual wall. For <strong>2 coats</strong>, you are covering <strong>666 sq ft</strong> of surface. Divided by a typical spread rate of 350 sq ft per gallon, you need <strong>1.90 gallons</strong>—which rounds cleanly to <strong>2 gallons</strong> at the counter.
            </p>
          </div>
        </section>

        <AdSpot label="AD SPOT — Between explainer sections" />

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            What changes the answer
          </h2>
          <p className="text-sm sm:text-base">
            Most interior latex wall paints state a spread rate of <strong>350 to 400 square feet per gallon</strong> on smooth, previously painted drywall (always check the label or the manufacturer's technical data sheet for your exact product line). However, three real-world conditions pull that number down:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Textured or porous surfaces:</strong> Heavy orange-peel texture, knockdown stucco, unpainted plaster, or rough masonry can drink up paint at <strong>200 to 275 sq ft per gallon</strong> on the first pass. Dial the coverage box in the calculator down to 250 if your walls are heavily textured.
            </li>
            <li>
              <strong>Drastic color shifts:</strong> Going from a deep navy or terracotta red to a soft off-white almost always takes a dedicated high-hide primer coat plus two full finish coats, even if the can says "paint and primer in one."
            </li>
            <li>
              <strong>Spray vs. roller application:</strong> An airless sprayer puts down a beautiful finish on raw trim or empty rooms, but overspray and line priming typically consume 20% to 30% more paint than a 3/8-inch microfiber roller sleeve.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            Common mistakes before you buy
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Buying three separate quarts instead of a gallon:</strong> At almost every hardware store, a single quart costs around 40% of a gallon's price. Once you need 3 quarts (0.75 gallons), a full 1-gallon can is cheaper and leaves you labeled touch-up paint for scuffs later.
            </li>
            <li>
              <strong>Using wall sheen on the ceiling:</strong> Unless you are doing a deliberate monochrome room drench, ceilings take dead-flat ceiling paint (which hides drywall tape joints under overhead light) while walls usually take eggshell or satin. Do not check "Include ceiling" if you plan to buy flat white ceiling paint separately.
            </li>
            <li>
              <strong>Stretching a dry roller to make one gallon fit:</strong> Rolling with a starved cover forces you to press hard, leaving shiny roller tracking lines ("picture framing") and pinholes that require another full coat anyway.
            </li>
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-stone-900">
            Frequently asked questions
          </h2>
          <div className="space-y-4 text-sm sm:text-base">
            <div>
              <h3 className="font-semibold text-stone-900">
                How much paint do I need for a 12×12 room?
              </h3>
              <p className="text-stone-700 mt-1">
                For the walls only (8-foot ceiling, two coats, standard door and two windows), <strong>2 gallons</strong> of interior paint is the right buy. If you are painting the 144 sq ft ceiling with the exact same color and sheen, bump your order to <strong>3 gallons</strong>.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">
                Does "paint and primer in one" mean I only need one coat?
              </h3>
              <p className="text-stone-700 mt-1">
                Rarely. "Paint and primer" is a thicker, higher-solids paint that bonds well over existing painted walls without a separate primer coat, but you still need two coats for even sheen and true color depth unless you are refreshing the exact same shade.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">
                Should I box my paint cans together?
              </h3>
              <p className="text-stone-700 mt-1">
                Yes. If you buy 2 or 3 gallons of tinted paint, pour them into a clean 5-gallon bucket and stir them together ("boxing") before you start rolling. Slight tint variations between individual cans disappear when mixed together.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">
                When do I truly need a separate primer?
              </h3>
              <p className="text-stone-700 mt-1">
                Always use dedicated primer on bare drywall, fresh spackle patches (otherwise they flash dull through your topcoat), raw wood trim, glossy oil-based surfaces, or water/smoke stains.
              </p>
            </div>
          </div>
        </section>
      </article>

      <WhatYouNeedList
        title="What you'll need for a clean paint job"
        items={[
          {
            name: '1. Clean damp rag, putty knife & dish soap',
            tier: 'Free / On-hand first',
            whyItMatters:
              'Wiping dust and hand oils off walls around light switches and scraping loose flakes costs nothing and prevents peeling better than expensive tape.',
          },
          {
            name: '2. 9-inch roller frame & 3/8" microfiber sleeves (2-pack)',
            tier: 'Essential roller tool',
            whyItMatters:
              'Microfiber sleeves hold more paint with less spatter than cheap foam or linty bargain covers. Pick 3/8" nap for smooth-to-light-texture drywall.',
            affiliateUrl: 'https://www.amazon.com/s?k=9+inch+microfiber+paint+roller+3%2F8+nap',
          },
          {
            name: '3. Sturdy metal or deep-well plastic paint tray with liners',
            tier: 'Job staple',
            whyItMatters:
              'A deep-well tray holds a full half-gallon without sloshing onto the drop cloth when you move across the room.',
            affiliateUrl: 'https://www.amazon.com/s?k=deep+well+paint+roller+tray+kit',
          },
          {
            name: '4. 2-inch angled sash brush & multi-surface painter’s tape',
            tier: 'Cutting-in & trim protection',
            whyItMatters:
              'An angled nylon/polyester brush lets you cut a crisp line along ceiling corners by hand, while quality tape protects baseboards from roller spatter.',
            affiliateUrl: 'https://www.amazon.com/s?k=2+inch+angled+sash+paint+brush+and+painters+tape',
          },
        ]}
      />
    </div>
  );
}

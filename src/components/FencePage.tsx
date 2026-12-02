import React, { useState } from 'react';
import {
  calculateFence,
  FenceInput,
  getRecommendedRailsPerBay,
  UnitSystem,
} from '../utils/calculators';
import { AdSpot, WhatYouNeedList } from './SharedBlocks';

export function FencePage() {
  const [unit, setUnit] = useState<UnitSystem>('imperial');
  const [totalLength, setTotalLength] = useState<number>(100);
  const [postSpacing, setPostSpacing] = useState<number>(8);
  const [fenceHeight, setFenceHeight] = useState<number>(6);
  const [gateCount, setGateCount] = useState<number>(1);
  const [gateWidthTotal, setGateWidthTotal] = useState<number>(4);
  const [picketWidth, setPicketWidth] = useState<number>(5.5);
  const [picketGap, setPicketGap] = useState<number>(0);
  const [railsOverride, setRailsOverride] = useState<number>(3);

  const handleUnitSwitch = (newUnit: UnitSystem) => {
    if (newUnit === unit) return;
    if (newUnit === 'metric') {
      setTotalLength(Number((totalLength * 0.3048).toFixed(1)));
      setPostSpacing(Number((postSpacing * 0.3048).toFixed(2)));
      setFenceHeight(Number((fenceHeight * 0.3048).toFixed(2)));
      setGateWidthTotal(Number((gateWidthTotal * 0.3048).toFixed(2)));
      setPicketWidth(Number((picketWidth * 2.54).toFixed(1)));
      setPicketGap(Number((picketGap * 2.54).toFixed(1)));
    } else {
      setTotalLength(Number((totalLength / 0.3048).toFixed(0)));
      setPostSpacing(Number((postSpacing / 0.3048).toFixed(1)));
      setFenceHeight(Number((fenceHeight / 0.3048).toFixed(1)));
      setGateWidthTotal(Number((gateWidthTotal / 0.3048).toFixed(1)));
      setPicketWidth(Number((picketWidth / 2.54).toFixed(1)));
      setPicketGap(Number((picketGap / 2.54).toFixed(2)));
    }
    setUnit(newUnit);
  };

  const handleHeightChange = (h: number) => {
    setFenceHeight(h);
    const heightFt = unit === 'imperial' ? h : h * 3.28084;
    setRailsOverride(getRecommendedRailsPerBay(heightFt));
  };

  const applyFenceStylePreset = (style: 'privacy6' | 'picket4' | 'windy8') => {
    setUnit('imperial');
    if (style === 'privacy6') {
      setFenceHeight(6);
      setPostSpacing(8);
      setPicketWidth(5.5);
      setPicketGap(0);
      setRailsOverride(3);
    } else if (style === 'picket4') {
      setFenceHeight(4);
      setPostSpacing(8);
      setPicketWidth(3.5);
      setPicketGap(1.75);
      setRailsOverride(2);
    } else {
      setFenceHeight(8);
      setPostSpacing(6);
      setPicketWidth(5.5);
      setPicketGap(0);
      setRailsOverride(4);
    }
  };

  const input: FenceInput = {
    unit,
    totalLength,
    postSpacing,
    fenceHeight,
    gateCount,
    gateWidthTotal,
    picketWidth,
    picketGap,
    railsPerBayOverride: railsOverride,
  };

  const res = calculateFence(input);
  const lenLabel = unit === 'imperial' ? 'ft' : 'm';
  const smallUnitLabel = unit === 'imperial' ? 'inches' : 'cm';

  return (
    <div className="space-y-8">
      <header className="border-b border-stone-200 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              Fence Calculator: Posts, Rails &amp; Pickets
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 max-w-2xl">
              Calculate your exact lumber list—4×4 posts, 2×4 horizontal rails, vertical pickets, and post-hole concrete bags—from total fence length, post spacing, height, and gates.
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
              Imperial (ft / in)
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
              Metric (m / cm)
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-stone-600">
          <span>Quick fence presets:</span>
          <button
            type="button"
            onClick={() => applyFenceStylePreset('privacy6')}
            className="underline hover:text-stone-900"
          >
            6ft Side-by-Side Privacy (5.5" dog-ear pickets)
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => applyFenceStylePreset('picket4')}
            className="underline hover:text-stone-900"
          >
            4ft Front Yard Spaced Picket (3.5" pickets)
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => applyFenceStylePreset('windy8')}
            className="underline hover:text-stone-900"
          >
            8ft High-Wind Privacy (6ft post spacing, 4 rails)
          </button>
        </div>
      </header>

      <section
        aria-label="Fence material calculator"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Inputs */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded p-5 sm:p-6 space-y-6">
          <div>
            <h2 className="text-base font-semibold text-stone-900 mb-3">
              1. Fence run, post spacing &amp; height ({lenLabel})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="fence-length"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Total fence length ({lenLabel})
                </label>
                <input
                  id="fence-length"
                  type="number"
                  min="4"
                  step="1"
                  value={totalLength}
                  onChange={(e) => setTotalLength(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="fence-spacing"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Post spacing on-center ({lenLabel})
                </label>
                <input
                  id="fence-spacing"
                  type="number"
                  min="2"
                  max="12"
                  step="0.5"
                  value={postSpacing}
                  onChange={(e) => setPostSpacing(parseFloat(e.target.value) || 8)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="fence-height"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Fence height ({lenLabel})
                </label>
                <input
                  id="fence-height"
                  type="number"
                  min="2"
                  max="12"
                  step="0.5"
                  value={fenceHeight}
                  onChange={(e) =>
                    handleHeightChange(parseFloat(e.target.value) || 6)
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <h2 className="text-base font-semibold text-stone-900 mb-3">
              2. Gates &amp; horizontal rails
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="fence-gates"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Number of gates
                </label>
                <input
                  id="fence-gates"
                  type="number"
                  min="0"
                  max="10"
                  step="1"
                  value={gateCount}
                  onChange={(e) =>
                    setGateCount(parseInt(e.target.value, 10) || 0)
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="fence-gate-width"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Width per gate ({lenLabel})
                </label>
                <input
                  id="fence-gate-width"
                  type="number"
                  min="2"
                  max="16"
                  step="0.5"
                  value={gateWidthTotal}
                  onChange={(e) =>
                    setGateWidthTotal(parseFloat(e.target.value) || 4)
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="fence-rails"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  2×4 rails per section (editable)
                </label>
                <select
                  id="fence-rails"
                  value={railsOverride}
                  onChange={(e) =>
                    setRailsOverride(parseInt(e.target.value, 10))
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded bg-white focus:outline-none focus:border-amber-700"
                >
                  <option value={2}>2 rails (standard for 3ft–4ft fence)</option>
                  <option value={3}>3 rails (standard for 6ft privacy fence)</option>
                  <option value={4}>4 rails (heavy duty / 8ft fence)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <h2 className="text-base font-semibold text-stone-900 mb-3">
              3. Picket width &amp; gap between pickets ({smallUnitLabel}, editable)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="fence-picket-width"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Actual picket width ({smallUnitLabel})
                </label>
                <input
                  id="fence-picket-width"
                  type="number"
                  min="1"
                  max="20"
                  step="0.25"
                  value={picketWidth}
                  onChange={(e) =>
                    setPicketWidth(parseFloat(e.target.value) || 5.5)
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
                <span className="block mt-1 text-xs text-stone-500">
                  Nominal 1×6 dog-ear picket is 5.5" wide; 1×4 picket is 3.5" wide.
                </span>
              </div>
              <div>
                <label
                  htmlFor="fence-picket-gap"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Spacing gap between pickets ({smallUnitLabel})
                </label>
                <input
                  id="fence-picket-gap"
                  type="number"
                  min="0"
                  max="10"
                  step="0.125"
                  value={picketGap}
                  onChange={(e) => setPicketGap(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
                <span className="block mt-1 text-xs text-stone-500">
                  Use 0 for side-by-side privacy fences (wet pressure-treated wood shrinks ~1/8" as it dries).
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-5 bg-stone-50 border border-stone-300 rounded p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-3 gap-3 pb-4 border-b border-stone-200">
            <div>
              <div className="text-xs font-medium text-stone-500">Posts (4×4)</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-stone-900 tabular-nums">
                {res.totalPosts}
              </div>
              <div className="text-xs text-stone-600">
                includes gate posts
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-stone-500">Rails (2×4)</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-stone-900 tabular-nums">
                {res.totalRails}
              </div>
              <div className="text-xs text-stone-600">
                {res.railsPerBay} per section
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-stone-500">Pickets</div>
              <div className="mt-1 text-2xl sm:text-3xl font-bold text-stone-900 tabular-nums">
                {res.picketsNeeded.toLocaleString()}
              </div>
              <div className="text-xs text-stone-600">
                includes gates
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs text-stone-700">
            <div className="flex justify-between">
              <span>Fence sections (bays between posts):</span>
              <span className="font-medium tabular-nums">{res.baysCount} sections</span>
            </div>
            <div className="flex justify-between">
              <span>Net fence run (minus {gateCount} {gateCount === 1 ? 'gate' : 'gates'}):</span>
              <span className="font-medium tabular-nums">
                {res.netFenceLengthFt.toFixed(1)} ft ({res.netFenceLengthM.toFixed(1)} m)
              </span>
            </div>
            <div className="flex justify-between">
              <span>Recommended post length to buy:</span>
              <span className="font-medium tabular-nums">
                {unit === 'imperial'
                  ? `${Math.ceil(fenceHeight + 2)} ft (or ${Math.ceil(fenceHeight + 3)} ft in deep frost zones)`
                  : `${(fenceHeight + 0.7).toFixed(1)} m`}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-stone-200 text-sm font-semibold text-stone-900">
              <span>80 lb concrete bags for posts (~2 bags/post):</span>
              <span className="tabular-nums">{res.concreteBagsForPosts} bags</span>
            </div>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed">
            <strong>Lumber store tip:</strong> Toss 5% to 10% extra pickets onto your cart so you aren't forced to install banana-warped or split boards from the bottom of the bunk.
          </p>
        </div>
      </section>

      <AdSpot label="AD SPOT — Between calculator and explainer" />

      {/* Explainer Section */}
      <article className="prose-stone max-w-3xl space-y-8 text-stone-800 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            How to measure a yard line for a fence
          </h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Locate your property pins and check utility lines first:</strong> Call 811 (free utility locate in the US) two or three business days before digging, and step your fence 2 to 6 inches inside your legal property line so your concrete footings do not encroach on your neighbor's lot.
            </li>
            <li>
              <strong>Measure each straight run separately from corner to corner:</strong> Drive a wooden stake at every corner and gate opening, pull a 100-foot tape or mason's string tight between them, and write down each straight leg.
            </li>
            <li>
              <strong>Count corners and gate interruptions on odd-shaped lots:</strong> Every time a fence stops at the side of a house or splits for a walk-through gate, that break requires its own terminal post. Adding 1 extra post per gate or detached leg keeps your count accurate.
            </li>
            <li>
              <strong>Check slope changes:</strong> If your yard slopes gently, you will either "rack" the rails along the grade or "step" each 8-foot bay down like stairs. Steep stepped sections sometimes need an extra foot of post length on the downhill end.
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            The math in plain words (with a 100-foot privacy fence example)
          </h2>
          <p className="text-sm sm:text-base">
            First, subtract your gate widths from the total fence length to get the net run of regular fencing. Divide that net length by your post spacing (almost always <strong>8 feet on-center</strong> so standard 8-foot 2×4 rails span post-to-post without wasteful mid-air cuts) and round up to get the number of <strong>fence sections (bays)</strong>. Your post count is the number of sections <strong>plus 1 starter end post</strong>, plus <strong>1 extra post for each gate interruption</strong>. Multiply your sections by <strong>3 rails per section</strong> for a 6-foot privacy fence (or 2 rails for a 4-foot fence). Finally, convert the total fence length into inches and divide by the width of one picket plus the gap between pickets.
          </p>
          <div className="p-4 bg-stone-100 border border-stone-200 rounded text-sm space-y-1.5">
            <div className="font-semibold text-stone-900">Worked example: 100 feet of 6-foot privacy fence with one 4-foot gate</div>
            <p>
              Subtracting the 4-foot walk gate leaves <strong>96 feet</strong> of regular fence line. At 8-foot post spacing, 96 ÷ 8 = <strong>12 sections (bays)</strong>. Those 12 sections take 12 + 1 = 13 posts, plus 1 extra post where the gate interrupts the run = <strong>14 posts total</strong>. With 3 horizontal 2×4 rails per section, 12 × 3 = <strong>36 rails</strong>. To cover all 100 feet (1,200 inches, including the gate frame) with standard 1×6 dog-ear pickets (5.5 inches actual width, butted tightly with 0 gap), 1,200 ÷ 5.5 = <strong>219 pickets</strong>.
            </p>
          </div>
        </section>

        <AdSpot label="AD SPOT — Between explainer sections" />

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            What changes the answer
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Nominal vs. actual picket width:</strong> A "1×6" cedar or pressure-treated pine picket at the lumberyard actually measures <strong>5.5 inches wide</strong> (and a "1×4" measures <strong>3.5 inches wide</strong>). If you divide by 6 inches instead of 5.5 inches, you will come up nearly 20 pickets short on a 100-foot fence. Always measure one picket off the stack or check the retailer's product page.
            </li>
            <li>
              <strong>High-wind zones (6-foot post spacing vs. 8-foot):</strong> A solid 6-foot privacy fence acts like a sail in 50 mph gusts. In windy plains or coastal areas, builders tighten post spacing from 8 feet down to <strong>6 feet on-center</strong>, which adds 25% more posts and holes but prevents leaning after a storm.
            </li>
            <li>
              <strong>Board-on-board (shadowbox) privacy fences:</strong> If you alternate overlapping pickets on both sides of the rail so neighbors see the same finished look and wind can pass through, increase your picket count by roughly <strong>35% to 40%</strong> depending on the overlap width.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            Common mistakes before you buy
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Buying 6-foot posts for a 6-foot fence:</strong> At least one-third of a fence post belongs underground (minimum 24 inches deep for a 6-foot fence, or below your local winter frost line). A 6-foot tall fence requires <strong>8-foot long 4×4 posts</strong>.
            </li>
            <li>
              <strong>Spacing wet pressure-treated pickets with a gap on day one:</strong> Fresh pressure-treated pine pickets are heavy with moisture at the store. If you space them with a 1/4-inch nail gap during installation, they will shrink another 1/8 to 1/4 inch over the summer, opening half-inch gaps you can see right through. Butt wet privacy pickets tight together.
            </li>
            <li>
              <strong>Using indoor electro-galvanized nails or drywall screws outdoors:</strong> The copper preservatives in ACQ pressure-treated wood and the tannins in cedar eat through cheap screws and leave black weeping streaks down your pickets. Use hot-dipped galvanized or exterior-coated ring-shank nails/screws.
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
                Should I use 4×4 or 4×6 posts for my gate?
              </h3>
              <p className="text-stone-700 mt-1">
                For a standard 3.5-foot or 4-foot walk gate, a straight ground-contact 4×4 post set 30 to 36 inches deep in concrete holds fine. For wide 5-foot mower gates or double driveway gates, upgrading the hinge posts to <strong>4×6 or 6×6 posts</strong> keeps the latch from sagging over time.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">
                How many nails or screws do I need per fence picket?
              </h3>
              <p className="text-stone-700 mt-1">
                Drive <strong>2 ring-shank nails or exterior deck screws into each rail crossing</strong>—so a 6-foot picket crossing 3 horizontal rails takes <strong>6 fasteners per picket</strong> (roughly 1,320 fasteners for 220 pickets).
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">
                How deep should fence post holes be?
              </h3>
              <p className="text-stone-700 mt-1">
                Rule of thumb is <strong>1/3 to 1/2 of the above-ground fence height</strong> (so 24 to 30 inches deep for a 6-foot fence), or 6 inches below your local frost line—whichever is deeper—with 2 to 3 inches of gravel at the very bottom for drainage.
              </p>
            </div>
          </div>
        </section>
      </article>

      <WhatYouNeedList
        title="What you'll need for building a straight fence"
        items={[
          {
            name: '1. Scrap 1×4 spacer block & wooden batter-board stakes',
            tier: 'Free / On-hand first',
            whyItMatters:
              'Cut a scrap block to your exact rail height (e.g., 8 inches from the ground for the bottom rail) to rest each 2×4 on while screwing it to the post—no second pair of hands needed.',
          },
          {
            name: '2. Braided nylon mason’s string line (250–500 ft) & line level',
            tier: 'Straight-line essential',
            whyItMatters:
              'Pulling a tight mason string from corner post to corner post at top and bottom is the only way to keep 100 feet of post holes and picket tops from wandering.',
            affiliateUrl: 'https://www.amazon.com/s?k=braided+nylon+masons+string+line+and+level',
          },
          {
            name: '3. Fiberglass handle clamshell post hole digger & digging bar',
            tier: 'Hole digging staple',
            whyItMatters:
              'Even if you rent a power auger, you need a clamshell digger to scoop loose soil out of the bottom of 30-inch holes and a heavy steel bar to break roots or rocks.',
            affiliateUrl: 'https://www.amazon.com/s?k=fiberglass+post+hole+digger',
          },
          {
            name: '4. Magnetic post level (hands-free 2-axis strap level)',
            tier: 'Plumbing posts',
            whyItMatters:
              'Straps onto the 4×4 post so you can check plumb in both directions at once while packing concrete around the base.',
            affiliateUrl: 'https://www.amazon.com/s?k=hands+free+post+level',
          },
        ]}
      />
    </div>
  );
}

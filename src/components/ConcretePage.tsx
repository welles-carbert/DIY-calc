import React, { useState } from 'react';
import {
  calculateConcrete,
  ConcreteInput,
  ConcreteShape,
  getDefaultBagYieldCuFt,
  UnitSystem,
} from '../utils/calculators';
import { AdSpot, WhatYouNeedList } from './SharedBlocks';

export function ConcretePage() {
  const [unit, setUnit] = useState<UnitSystem>('imperial');
  const [shape, setShape] = useState<ConcreteShape>('slab');
  const [length, setLength] = useState<number>(10);
  const [width, setWidth] = useState<number>(10);
  const [thicknessOrDepth, setThicknessOrDepth] = useState<number>(4);
  const [holeDiameter, setHoleDiameter] = useState<number>(10);
  const [holeCount, setHoleCount] = useState<number>(8);
  const [bagWeightLbs, setBagWeightLbs] = useState<number>(80);
  const [bagYieldCuFt, setBagYieldCuFt] = useState<number>(0.6);
  const [wastePercent, setWastePercent] = useState<number>(5);

  const handleUnitSwitch = (newUnit: UnitSystem) => {
    if (newUnit === unit) return;
    if (newUnit === 'metric') {
      setLength(Number((length * 0.3048).toFixed(2)));
      setWidth(Number((width * 0.3048).toFixed(2)));
      setThicknessOrDepth(Number((thicknessOrDepth * 2.54).toFixed(0)));
      setHoleDiameter(Number((holeDiameter * 2.54).toFixed(0)));
    } else {
      setLength(Number((length / 0.3048).toFixed(1)));
      setWidth(Number((width / 0.3048).toFixed(1)));
      setThicknessOrDepth(Number((thicknessOrDepth / 2.54).toFixed(1)));
      setHoleDiameter(Number((holeDiameter / 2.54).toFixed(1)));
    }
    setUnit(newUnit);
  };

  const handleShapeChange = (newShape: ConcreteShape) => {
    setShape(newShape);
    if (unit === 'imperial') {
      if (newShape === 'slab') {
        setLength(10);
        setWidth(10);
        setThicknessOrDepth(4);
      } else if (newShape === 'footing') {
        setLength(20);
        setWidth(1.5);
        setThicknessOrDepth(12);
      } else {
        setHoleDiameter(10);
        setThicknessOrDepth(30);
        setHoleCount(8);
      }
    }
  };

  const handleBagWeightChange = (weight: number) => {
    setBagWeightLbs(weight);
    setBagYieldCuFt(getDefaultBagYieldCuFt(weight));
  };

  const input: ConcreteInput = {
    unit,
    shape,
    length,
    width,
    thicknessOrDepth,
    holeDiameter,
    holeCount,
    bagWeightLbs,
    bagYieldCuFt,
    wastePercent,
  };

  const res = calculateConcrete(input);
  const lenLabel = unit === 'imperial' ? 'ft' : 'm';
  const depthLabel = unit === 'imperial' ? 'inches' : 'cm';

  return (
    <div className="space-y-8">
      <header className="border-b border-stone-200 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              Concrete Calculator: Slabs, Footings &amp; Post Holes
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 max-w-2xl">
              Get your pour volume in cubic yards and the exact number of 80 lb, 60 lb, or 50 lb bags—plus an honest check on when ordering a ready-mix truck makes more sense than hauling bags.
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
              Imperial (ft / in / yd³)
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
              Metric (m / cm / m³)
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-stone-600">
          <span>Project type:</span>
          <button
            type="button"
            onClick={() => handleShapeChange('slab')}
            className={`px-3 py-1 rounded border font-medium ${
              shape === 'slab'
                ? 'bg-stone-900 text-white border-stone-900'
                : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
            }`}
          >
            Flat Slab / Patio
          </button>
          <button
            type="button"
            onClick={() => handleShapeChange('footing')}
            className={`px-3 py-1 rounded border font-medium ${
              shape === 'footing'
                ? 'bg-stone-900 text-white border-stone-900'
                : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
            }`}
          >
            Trench Footing / Wall
          </button>
          <button
            type="button"
            onClick={() => handleShapeChange('post-holes')}
            className={`px-3 py-1 rounded border font-medium ${
              shape === 'post-holes'
                ? 'bg-stone-900 text-white border-stone-900'
                : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
            }`}
          >
            Round Post Holes / Sonotubes
          </button>
        </div>
      </header>

      <section
        aria-label="Concrete quantity calculator"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Inputs */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded p-5 sm:p-6 space-y-6">
          <div>
            <h2 className="text-base font-semibold text-stone-900 mb-3">
              1. {shape === 'slab' ? 'Slab dimensions' : shape === 'footing' ? 'Footing dimensions' : 'Post hole dimensions'}
            </h2>

            {shape !== 'post-holes' ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="concrete-length"
                    className="block text-xs font-medium text-stone-700 mb-1"
                  >
                    Length ({lenLabel})
                  </label>
                  <input
                    id="concrete-length"
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={length}
                    onChange={(e) => setLength(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="concrete-width"
                    className="block text-xs font-medium text-stone-700 mb-1"
                  >
                    Width ({lenLabel})
                  </label>
                  <input
                    id="concrete-width"
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={width}
                    onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="concrete-depth"
                    className="block text-xs font-medium text-stone-700 mb-1"
                  >
                    {shape === 'slab' ? 'Slab thickness' : 'Footing depth'} ({depthLabel})
                  </label>
                  <input
                    id="concrete-depth"
                    type="number"
                    min="1"
                    step="0.5"
                    value={thicknessOrDepth}
                    onChange={(e) =>
                      setThicknessOrDepth(parseFloat(e.target.value) || 0)
                    }
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="concrete-hole-diam"
                    className="block text-xs font-medium text-stone-700 mb-1"
                  >
                    Hole diameter ({depthLabel})
                  </label>
                  <input
                    id="concrete-hole-diam"
                    type="number"
                    min="4"
                    step="1"
                    value={holeDiameter}
                    onChange={(e) =>
                      setHoleDiameter(parseFloat(e.target.value) || 0)
                    }
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="concrete-hole-depth"
                    className="block text-xs font-medium text-stone-700 mb-1"
                  >
                    Concrete depth per hole ({depthLabel})
                  </label>
                  <input
                    id="concrete-hole-depth"
                    type="number"
                    min="6"
                    step="2"
                    value={thicknessOrDepth}
                    onChange={(e) =>
                      setThicknessOrDepth(parseFloat(e.target.value) || 0)
                    }
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                  />
                </div>
                <div>
                  <label
                    htmlFor="concrete-hole-count"
                    className="block text-xs font-medium text-stone-700 mb-1"
                  >
                    Number of holes
                  </label>
                  <input
                    id="concrete-hole-count"
                    type="number"
                    min="1"
                    step="1"
                    value={holeCount}
                    onChange={(e) =>
                      setHoleCount(parseInt(e.target.value, 10) || 1)
                    }
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-stone-200">
            <h2 className="text-base font-semibold text-stone-900 mb-3">
              2. Bag size, yield &amp; subgrade waste buffer (editable)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div>
                <label
                  htmlFor="concrete-bag-size"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Bag size on shelf
                </label>
                <select
                  id="concrete-bag-size"
                  value={bagWeightLbs}
                  onChange={(e) =>
                    handleBagWeightChange(parseInt(e.target.value, 10))
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded bg-white focus:outline-none focus:border-amber-700"
                >
                  <option value={80}>80 lb bag (0.60 ft³)</option>
                  <option value={60}>60 lb bag (0.45 ft³)</option>
                  <option value={50}>50 lb bag (0.375 ft³)</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="concrete-bag-yield"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Yield (ft³ per bag)
                </label>
                <input
                  id="concrete-bag-yield"
                  type="number"
                  min="0.1"
                  max="2"
                  step="0.025"
                  value={bagYieldCuFt}
                  onChange={(e) =>
                    setBagYieldCuFt(parseFloat(e.target.value) || 0.6)
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="concrete-waste"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Uneven ground buffer (%)
                </label>
                <input
                  id="concrete-waste"
                  type="number"
                  min="0"
                  max="30"
                  step="1"
                  value={wastePercent}
                  onChange={(e) =>
                    setWastePercent(parseFloat(e.target.value) || 0)
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
            </div>
            <p className="mt-2 text-xs text-stone-500">
              A 5% to 10% buffer covers low spots in compacted gravel or post holes dug slightly wider than the auger blade.
            </p>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-5 bg-stone-50 border border-stone-300 rounded p-5 sm:p-6 space-y-5">
          <div>
            <div className="text-xs font-medium text-stone-500">
              Bags to buy ({bagWeightLbs} lb bags at {bagYieldCuFt} ft³ yield)
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-bold text-stone-900 tabular-nums">
                {res.bagsNeeded.toLocaleString()} {res.bagsNeeded === 1 ? 'bag' : 'bags'}
              </span>
              <span className="text-sm text-stone-600 tabular-nums">
                ({res.totalWeightLbs.toLocaleString()} lbs total)
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <div className="text-xs font-medium text-stone-500">
              Total volume (with {wastePercent}% buffer)
            </div>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-stone-900 tabular-nums">
                {res.cubicYards.toFixed(2)} cubic yards
              </span>
              <span className="text-xs text-stone-600 tabular-nums">
                ({res.volumeWithWasteCuFt.toFixed(1)} ft³ / {res.cubicMeters.toFixed(2)} m³)
              </span>
            </div>
          </div>

          {/* Ready-mix vs bags note */}
          <div className="p-3.5 bg-white border border-stone-200 rounded space-y-1">
            <div className="text-xs font-semibold text-stone-900">
              {res.readyMixRecommended
                ? '▲ Ready-mix truck or towable mixer recommended'
                : '● Bagged concrete is practical for this size'}
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              {res.readyMixReason}
            </p>
          </div>

          <div className="pt-2 border-t border-stone-200 space-y-1.5 text-xs text-stone-700">
            <div className="flex justify-between">
              <span>Exact geometric volume:</span>
              <span className="font-medium tabular-nums">
                {res.volumeCuFt.toFixed(1)} ft³ ({(res.volumeCuFt / 27).toFixed(2)} yd³)
              </span>
            </div>
            <div className="flex justify-between">
              <span>Volume with {wastePercent}% subgrade buffer:</span>
              <span className="font-medium tabular-nums">
                {res.volumeWithWasteCuFt.toFixed(1)} ft³
              </span>
            </div>
          </div>
        </div>
      </section>

      <AdSpot label="AD SPOT — Between calculator and explainer" />

      {/* Explainer Section */}
      <article className="prose-stone max-w-3xl space-y-8 text-stone-800 leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            How to measure a slab, footing, or post hole
          </h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Measure inside the wood forms, not outside:</strong> Once your 2×4 or 2×6 form boards are staked level, measure the inside length and inside width in feet.
            </li>
            <li>
              <strong>Check the real depth across the middle of the sub-base:</strong> Pull a tight string line across the top of your forms and measure down to the compacted gravel in three or four spots. A "4-inch slab" (using 2×4 forms, which are actually 3.5 inches tall) often dips to 4.25 inches in the center.
            </li>
            <li>
              <strong>Split L-shaped patios or step landings into boxes:</strong> Measure the main patio rectangle first, then measure the step extension or walkway as a second rectangle, and add the cubic feet together.
            </li>
            <li>
              <strong>For post holes, measure the actual dug diameter:</strong> A 10-inch hand auger or clamshell digger in rocky soil often widens out to 11 or 12 inches as you lever rocks out. Use the true average diameter and the depth of the concrete collar (below frost line).
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            The math in plain words (with a 10×10 slab example)
          </h2>
          <p className="text-sm sm:text-base">
            Concrete volume is always <strong>Length × Width × Thickness</strong>, all converted into feet. Because slab thickness is measured in inches, divide the inches by 12 first (so 4 inches becomes 0.333 feet, and 6 inches becomes 0.5 feet). That gives you <strong>cubic feet</strong>. Since ready-mix plants sell concrete by the <strong>cubic yard</strong>—a block measuring 3 ft × 3 ft × 3 ft—divide your cubic feet by <strong>27</strong> to get cubic yards. To find how many bags to buy, divide your cubic feet by the yield printed on the bag (0.60 cubic feet for a standard 80 lb bag, or 0.45 cubic feet for a 60 lb bag).
          </p>
          <div className="p-4 bg-stone-100 border border-stone-200 rounded text-sm space-y-1.5">
            <div className="font-semibold text-stone-900">Worked example: How many bags of concrete for a 10×10 slab (4 inches thick)?</div>
            <p>
              Multiply 10 ft × 10 ft × (4 ÷ 12 ft) to get <strong>33.33 cubic feet</strong>. Adding a 5% buffer for uneven gravel brings it to <strong>35.0 cubic feet</strong>. Divide 35 by 27 to get <strong>1.30 cubic yards</strong>. If you are buying standard <strong>80 lb bags</strong> (0.60 ft³ yield each), divide 35.0 by 0.60 = 58.3, which rounds up to <strong>59 bags</strong> (or <strong>78 bags</strong> if you prefer lighter 60 lb bags).
            </p>
          </div>
        </section>

        <AdSpot label="AD SPOT — Between explainer sections" />

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            What changes the answer (and when ready-mix beats bags)
          </h2>
          <p className="text-sm sm:text-base">
            Standard bagged concrete yields are remarkably consistent across major US brands (check the bag or manufacturer technical sheet for high-early-strength or lightweight mixes):
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>80 lb bag:</strong> yields <strong>0.60 cubic feet</strong> (takes 45 bags to make 1 cubic yard).
            </li>
            <li>
              <strong>60 lb bag:</strong> yields <strong>0.45 cubic feet</strong> (takes 60 bags to make 1 cubic yard).
            </li>
            <li>
              <strong>50 lb bag:</strong> yields <strong>0.375 cubic feet</strong> (takes 72 bags to make 1 cubic yard).
            </li>
            <li>
              <strong>When to skip bags and order ready-mix:</strong> Once a slab passes <strong>1.25 to 1.5 cubic yards (55 to 70 bags of 80 lb mix)</strong>, lifting, slicing open, mixing, and dumping two-plus tons of dry powder in a wheelbarrow or small barrel mixer becomes a race against the clock. In warm weather, the first corner you poured can start stiffening before the last batch is mixed, causing a weak seam ("cold joint"). For jobs over 1.5 yards, call a local volumetric mobile mixer (which mixes exact yardage on-site with no short-load penalty) or a ready-mix truck.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            Common mistakes before you buy
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Overloading your pickup bed or SUV at the store:</strong> Thirty 80 lb bags weigh 2,400 lbs—well over the 1,500 lb payload rating of most half-ton pickups and far beyond an SUV's suspension limit. Make two trips, rent the store's flatbed trailer, or have the pallet delivered.
            </li>
            <li>
              <strong>Adding too much water to make it flow easier:</strong> Pouring extra garden-hose water into a mixing tub makes soupy concrete that is easy to push around, but it drastically weakens the cured psi strength and causes the top surface to flake and dust after one winter.
            </li>
            <li>
              <strong>Running one bag short mid-pour:</strong> Always toss 2 or 3 extra bags onto your cart. You can return unopened dry bags on your next trip with a receipt, whereas running out with 2 square feet of slab left open ruins your afternoon.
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
                How many 80 lb bags of concrete are on a full pallet?
              </h3>
              <p className="text-stone-700 mt-1">
                A full pallet at most big-box stores holds <strong>42 bags of 80 lb concrete</strong> (3,360 lbs total, yielding 25.2 cubic feet or 0.93 cubic yards), or <strong>56 bags of 60 lb concrete</strong>.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">
                Do I subtract the wood 4×4 post volume from a post hole calculation?
              </h3>
              <p className="text-stone-700 mt-1">
                In theory a 4×4 post (3.5"×3.5") displaces about 0.25 cubic feet in a 30-inch-deep hole, which is less than half a bag. In practice, post holes bell out slightly at the bottom, so leaving the post displacement in your calculation keeps you from coming up short on the last post.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">
                How thick should a backyard shed slab or driveway pad be?
              </h3>
              <p className="text-stone-700 mt-1">
                A standard walkway, patio, or light garden shed slab is poured <strong>4 inches thick</strong> over compacted gravel. A driveway pad, boat parking pad, or hot tub slab should be at least <strong>5 to 6 inches thick</strong> with rebar or wire mesh reinforcement.
              </p>
            </div>
          </div>
        </section>
      </article>

      <WhatYouNeedList
        title="What you'll need for mixing and finishing concrete"
        items={[
          {
            name: '1. Straight 2×4 board for screeding & an old stiff push broom',
            tier: 'Free / On-hand first',
            whyItMatters:
              'A straight 2×4 sawed a foot wider than your forms strikes the wet concrete level ("screeding"), and a damp push broom pulled lightly across the surface creates a non-slip sidewalk texture.',
          },
          {
            name: '2. Heavy-duty plastic concrete mixing tub & masonry hoe',
            tier: 'Hand-mixing staple',
            whyItMatters:
              'For 1 to 15 bags, a low-sided black poly mortar tub and a garden/masonry hoe are much easier on your back than tipping a deep wheelbarrow.',
            affiliateUrl: 'https://www.amazon.com/s?k=heavy+duty+concrete+mixing+tub+and+mortar+hoe',
          },
          {
            name: '3. Magnesium hand float & stainless steel concrete edger',
            tier: 'Finishing & chip prevention',
            whyItMatters:
              'A magnesium float brings cream to the top after screeding without sealing bleed water in, and a curved edger rounds the perimeter against the forms so the slab edges never chip.',
            affiliateUrl: 'https://www.amazon.com/s?k=magnesium+concrete+hand+float+and+edger+set',
          },
          {
            name: '4. 4-foot box beam level & nitrile-coated work gloves',
            tier: 'Form setup & protection',
            whyItMatters:
              'Sets a slight 1/8-inch-per-foot drainage slope away from your house foundation, while coated gloves protect your hands from alkaline cement burn.',
            affiliateUrl: 'https://www.amazon.com/s?k=48+inch+box+level+masonry',
          },
        ]}
      />
    </div>
  );
}

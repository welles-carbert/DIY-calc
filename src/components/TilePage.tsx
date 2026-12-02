import React, { useState } from 'react';
import {
  calculateTile,
  getDefaultWasteForPattern,
  TileInput,
  TileLayoutPattern,
  UnitSystem,
} from '../utils/calculators';
import { AdSpot, WhatYouNeedList } from './SharedBlocks';

export function TilePage() {
  const [unit, setUnit] = useState<UnitSystem>('imperial');
  const [surfaceType, setSurfaceType] = useState<'floor' | 'wall'>('floor');
  const [areaLength, setAreaLength] = useState<number>(10);
  const [areaWidth, setAreaWidth] = useState<number>(12);
  const [tileLength, setTileLength] = useState<number>(24);
  const [tileWidth, setTileWidth] = useState<number>(12);
  const [layoutPattern, setLayoutPattern] = useState<TileLayoutPattern>('straight');
  const [wastePercent, setWastePercent] = useState<number>(10);
  const [boxSizeSqFt, setBoxSizeSqFt] = useState<number>(15);

  const handleUnitSwitch = (newUnit: UnitSystem) => {
    if (newUnit === unit) return;
    if (newUnit === 'metric') {
      setAreaLength(Number((areaLength * 0.3048).toFixed(2)));
      setAreaWidth(Number((areaWidth * 0.3048).toFixed(2)));
      setTileLength(Number((tileLength * 2.54).toFixed(0)));
      setTileWidth(Number((tileWidth * 2.54).toFixed(0)));
    } else {
      setAreaLength(Number((areaLength / 0.3048).toFixed(1)));
      setAreaWidth(Number((areaWidth / 0.3048).toFixed(1)));
      setTileLength(Number((tileLength / 2.54).toFixed(1)));
      setTileWidth(Number((tileWidth / 2.54).toFixed(1)));
    }
    setUnit(newUnit);
  };

  const handlePatternChange = (pattern: TileLayoutPattern) => {
    setLayoutPattern(pattern);
    setWastePercent(getDefaultWasteForPattern(pattern));
  };

  const applyTilePreset = (tL: number, tW: number, sType: 'floor' | 'wall') => {
    setSurfaceType(sType);
    if (unit === 'imperial') {
      setTileLength(tL);
      setTileWidth(tW);
    } else {
      setTileLength(Math.round(tL * 2.54));
      setTileWidth(Math.round(tW * 2.54));
    }
  };

  const input: TileInput = {
    unit,
    surfaceType,
    areaLength,
    areaWidth,
    tileLength,
    tileWidth,
    layoutPattern,
    wastePercent,
    boxSizeSqFt,
  };

  const res = calculateTile(input);
  const lenLabel = unit === 'imperial' ? 'ft' : 'm';
  const tileUnitLabel = unit === 'imperial' ? 'inches' : 'cm';

  return (
    <div className="space-y-8">
      <header className="border-b border-stone-200 pb-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
              Tile Calculator with Waste &amp; Box Count
            </h1>
            <p className="mt-1.5 text-sm text-stone-600 max-w-2xl">
              Calculate square footage, total tiles, and boxes to buy for floor or wall tile, with an automatic waste buffer that adjusts for diagonal or herringbone cuts.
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
          <span>Common tile sizes:</span>
          <button
            type="button"
            onClick={() => applyTilePreset(24, 12, 'floor')}
            className="underline hover:text-stone-900"
          >
            12×24" Floor Tile
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => applyTilePreset(12, 12, 'floor')}
            className="underline hover:text-stone-900"
          >
            12×12" Square Tile
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => applyTilePreset(6, 3, 'wall')}
            className="underline hover:text-stone-900"
          >
            3×6" Subway Wall Tile
          </button>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => applyTilePreset(36, 6, 'floor')}
            className="underline hover:text-stone-900"
          >
            6×36" Wood-Look Plank
          </button>
        </div>
      </header>

      <section
        aria-label="Tile quantity calculator"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Inputs */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded p-5 sm:p-6 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-semibold text-stone-900">
                1. Surface area ({lenLabel})
              </h2>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setSurfaceType('floor')}
                  className={`px-2.5 py-1 rounded border ${
                    surfaceType === 'floor'
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-700 border-stone-300'
                  }`}
                >
                  Floor
                </button>
                <button
                  type="button"
                  onClick={() => setSurfaceType('wall')}
                  className={`px-2.5 py-1 rounded border ${
                    surfaceType === 'wall'
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-700 border-stone-300'
                  }`}
                >
                  Wall / Backsplash
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="tile-area-length"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  {surfaceType === 'floor' ? 'Floor length' : 'Wall length / width'} ({lenLabel})
                </label>
                <input
                  id="tile-area-length"
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={areaLength}
                  onChange={(e) => setAreaLength(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="tile-area-width"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  {surfaceType === 'floor' ? 'Floor width' : 'Wall height'} ({lenLabel})
                </label>
                <input
                  id="tile-area-width"
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={areaWidth}
                  onChange={(e) => setAreaWidth(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <h2 className="text-base font-semibold text-stone-900 mb-3">
              2. Single tile size ({tileUnitLabel})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="tile-length"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Tile length ({tileUnitLabel})
                </label>
                <input
                  id="tile-length"
                  type="number"
                  min="1"
                  step="0.5"
                  value={tileLength}
                  onChange={(e) => setTileLength(parseFloat(e.target.value) || 1)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="tile-width"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Tile width ({tileUnitLabel})
                </label>
                <input
                  id="tile-width"
                  type="number"
                  min="1"
                  step="0.5"
                  value={tileWidth}
                  onChange={(e) => setTileWidth(parseFloat(e.target.value) || 1)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <h2 className="text-base font-semibold text-stone-900 mb-3">
              3. Layout pattern, waste allowance &amp; box coverage (editable)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="tile-pattern"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Layout pattern
                </label>
                <select
                  id="tile-pattern"
                  value={layoutPattern}
                  onChange={(e) =>
                    handlePatternChange(e.target.value as TileLayoutPattern)
                  }
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded bg-white focus:outline-none focus:border-amber-700"
                >
                  <option value="straight">Straight grid (10% waste)</option>
                  <option value="brick">Running bond / offset (12% waste)</option>
                  <option value="diagonal">Diagonal 45° (15% waste)</option>
                  <option value="herringbone">Herringbone (18% waste)</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="tile-waste"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Waste allowance (%)
                </label>
                <input
                  id="tile-waste"
                  type="number"
                  min="0"
                  max="50"
                  step="1"
                  value={wastePercent}
                  onChange={(e) => setWastePercent(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label
                  htmlFor="tile-box-size"
                  className="block text-xs font-medium text-stone-700 mb-1"
                >
                  Box coverage (sq ft per box)
                </label>
                <input
                  id="tile-box-size"
                  type="number"
                  min="1"
                  max="100"
                  step="0.5"
                  value={boxSizeSqFt}
                  onChange={(e) => setBoxSizeSqFt(parseFloat(e.target.value) || 15)}
                  className="w-full px-3 py-2 text-sm border border-stone-300 rounded focus:outline-none focus:border-amber-700 tabular-nums"
                />
              </div>
            </div>
            <p className="mt-2 text-xs text-stone-500">
              Look at the side of the tile carton in the aisle for "Coverage: XX.X sq ft per box" and enter that number above.
            </p>
          </div>
        </div>

        {/* Right: Results */}
        <div className="lg:col-span-5 bg-stone-50 border border-stone-300 rounded p-5 sm:p-6 space-y-5">
          <div>
            <div className="text-xs font-medium text-stone-500">
              Total tile to buy (including {wastePercent}% waste)
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-bold text-stone-900 tabular-nums">
                {res.boxesToBuy} {res.boxesToBuy === 1 ? 'box' : 'boxes'}
              </span>
              <span className="text-sm text-stone-600 tabular-nums">
                ({res.totalAreaWithWasteSqFt.toFixed(1)} sq ft / {res.totalAreaWithWasteSqM.toFixed(1)} m²)
              </span>
            </div>
            <p className="mt-1.5 text-xs text-stone-600">
              At {boxSizeSqFt} sq ft per box, {res.boxesToBuy} {res.boxesToBuy === 1 ? 'box gives' : 'boxes give'} you{' '}
              <strong className="tabular-nums">{(res.boxesToBuy * boxSizeSqFt).toFixed(1)} sq ft</strong> total so you aren't short on perimeter cuts.
            </p>
          </div>

          <div className="pt-4 border-t border-stone-200">
            <div className="text-xs font-medium text-stone-500">
              Individual tile count
            </div>
            <div className="mt-1 text-2xl font-bold text-stone-900 tabular-nums">
              {res.tilesToBuy.toLocaleString()} {res.tilesToBuy === 1 ? 'tile' : 'tiles'}
            </div>
            <p className="mt-0.5 text-xs text-stone-600">
              Each tile covers <span className="tabular-nums">{res.singleTileAreaSqFt.toFixed(2)} sq ft</span> (~{res.tilesPerBoxApprox} tiles per box).
            </p>
          </div>

          <div className="pt-4 border-t border-stone-200 space-y-2 text-xs text-stone-700">
            <div className="flex justify-between">
              <span>Net measured {surfaceType} area:</span>
              <span className="font-medium tabular-nums">
                {res.baseAreaSqFt.toFixed(1)} sq ft ({res.baseAreaSqM.toFixed(1)} m²)
              </span>
            </div>
            <div className="flex justify-between">
              <span>Plus {wastePercent}% cut &amp; breakage buffer ({layoutPattern}):</span>
              <span className="font-medium tabular-nums">
                +{res.wasteAreaSqFt.toFixed(1)} sq ft
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-stone-200 text-sm font-semibold text-stone-900">
              <span>Total area with waste:</span>
              <span className="tabular-nums">
                {res.totalAreaWithWasteSqFt.toFixed(1)} sq ft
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
            How to measure a floor or wall for tile
          </h2>
          <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Measure the widest length and width:</strong> Pull your tape across the floor (or across the kitchen backsplash from end to end) and round up to the nearest half-foot. Do not try to shave inches off around toilet flanges or pedestals.
            </li>
            <li>
              <strong>Split L-shaped bathrooms or kitchen islands into rectangles:</strong> Never guess an L-shaped floor as one big square minus a guess. Draw a line on paper splitting the floor into Rectangle A (say, the main vanity run) and Rectangle B (the alcove by the tub), calculate the square footage of each, and add them together.
            </li>
            <li>
              <strong>Keep vanities and cabinets in the count if tiling underneath:</strong> If you are replacing a vanity later, tile wall-to-wall now. If cabinets are staying put permanently, measure only the exposed floor plus 2 inches under the toe-kick.
            </li>
            <li>
              <strong>Check the box coverage printed on the side of the carton:</strong> Tile is sold by the box (or by the piece for decorative bullnose trim). A box of 12×24 porcelain floor tile usually holds 7 or 8 tiles (roughly 14 to 16 sq ft), whereas a box of 3×6 ceramic subway tile often covers 10 to 12.5 sq ft.
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            The math in plain words (with a 10×12 floor example)
          </h2>
          <p className="text-sm sm:text-base">
            Multiply your room length by your room width to get the raw square footage. Multiply that number by your waste allowance (for example, multiply by <strong>1.10</strong> for a 10% straight-lay buffer, or <strong>1.15</strong> for a 15% diagonal buffer). To find the individual tile count, divide your total square footage (including waste) by the square footage of a single tile (tile length in inches times tile width in inches, divided by 144). To find how many boxes to lift onto your flatbed cart, divide total square footage by the box coverage printed on the label and round up to the next whole box.
          </p>
          <div className="p-4 bg-stone-100 border border-stone-200 rounded text-sm space-y-1.5">
            <div className="font-semibold text-stone-900">Worked example: Tiling a 10×12 ft kitchen with 12×24" porcelain tile</div>
            <p>
              A 10 ft by 12 ft floor is <strong>120 sq ft</strong>. Adding 10% for straight perimeter cuts adds 12 sq ft, bringing your target to <strong>132 sq ft</strong>. Each 12×24" tile covers exactly <strong>2 sq ft</strong> (288 sq in ÷ 144), so you need <strong>66 tiles</strong>. If the store carton covers 15 sq ft per box, 132 ÷ 15 = 8.8 boxes—so you buy <strong>9 boxes</strong> (135 sq ft total).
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
              <strong>Diagonal and herringbone layouts:</strong> When you turn tile 45 degrees or weave a herringbone pattern, every single tile that touches a wall must be miter-cut, and the off-cut triangle frequently has the factory glazed edge on the wrong side to reuse. Industry standards (such as the Tile Council of North America guidelines and manufacturer calculators) recommend <strong>10% waste for straight grid</strong>, <strong>12% to 15% for running bond or diagonal</strong>, and <strong>15% to 20% for herringbone or complex rooms with many jogs</strong>.
            </li>
            <li>
              <strong>Large-format tile (24×24" or 24×48"):</strong> Big tiles cover ground quickly, but one cracked corner during an L-cut around a doorway costs you 4 to 8 square feet at once. Bump waste to at least 15% when laying large-format porcelain in a tight room.
            </li>
            <li>
              <strong>Actual vs. nominal tile dimensions:</strong> A "12×24" tile often measures 11-3/4" by 23-5/8" so it fits a modular grid with a grout joint. Always check the carton label or manufacturer specification sheet for exact coverage per box.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-stone-900">
            Common mistakes before you buy
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base">
            <li>
              <strong>Not checking dye lot and caliber numbers on every box:</strong> Porcelain and ceramic tiles are fired in batches ("dye lots" or "shade runs"). Two boxes of the same SKU from different pallets can vary slightly in color and by 1/16 inch in size. Check that every box on your cart shares the exact same Lot/Shade stamp before leaving the store.
            </li>
            <li>
              <strong>Returning your last spare tiles immediately:</strong> Keep 3 to 5 leftover tiles under the house or in the garage closet. If a heavy pan cracks a tile three years from now, that dye lot will be long gone.
            </li>
            <li>
              <strong>Forgetting bullnose or edge trim pieces:</strong> Wall tile and shower niches need finished edges—either matching bullnose tiles or metal profile strips (usually sold in 8-foot lengths).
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
                Does grout line width change how many tiles I need?
              </h3>
              <p className="text-stone-700 mt-1">
                Barely—and you should never reduce your tile order because of grout joints. Most nominal tile sizes already account for a standard 1/8" or 3/16" joint, and subtracting grout thickness risks leaving you one tile short on the final row.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">
                How much thinset mortar do I need for my tile?
              </h3>
              <p className="text-stone-700 mt-1">
                A standard 50-pound bag of thinset mortar covers roughly <strong>75 to 90 sq ft</strong> using a 1/4"×1/4" notch trowel (for small wall tile), or only <strong>40 to 50 sq ft</strong> using a 1/2"×1/2" trowel with back-buttering for 12×24 floor tiles. Check the bag's coverage chart for your trowel notch size.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-stone-900">
                Can I open boxes in the store parking lot to check for broken corners?
              </h3>
              <p className="text-stone-700 mt-1">
                Yes, and pros do it every day. Give each box a gentle shake before loading it; if you hear loose ceramic clinking inside, swap it right at the shelf for an intact box from the same dye lot.
              </p>
            </div>
          </div>
        </section>
      </article>

      <WhatYouNeedList
        title="What you'll need for laying tile"
        items={[
          {
            name: '1. Cardboard templates & a carpenter’s pencil',
            tier: 'Free / On-hand first',
            whyItMatters:
              'Use flattened tile carton cardboard to trace tricky cuts around toilet flanges, door casings, and vents before scoring a real porcelain tile.',
          },
          {
            name: '2. Notched trowel (1/4"×3/8" for walls or 1/2"×1/2" for large floor tile)',
            tier: 'Essential setting tool',
            whyItMatters:
              'The notch depth meters out an even bed of thinset mortar so tiles seat flat without hollow spots underneath.',
            affiliateUrl: 'https://www.amazon.com/s?k=stainless+steel+notched+tile+trowel',
          },
          {
            name: '3. Tile spacers & anti-lippage leveling clips (1/8" or 1/16")',
            tier: 'Alignment & flatness',
            whyItMatters:
              'Hard plastic spacers keep grout lines straight, and wedge/clip leveling systems keep large 12×24 tiles from having raised edges ("lippage").',
            affiliateUrl: 'https://www.amazon.com/s?k=tile+spacers+and+leveling+system+clips',
          },
          {
            name: '4. Manual score-and-snap tile cutter & rubber grout float',
            tier: 'Cutting & grouting',
            whyItMatters:
              'A 24-inch manual rail cutter makes straight perimeter cuts in seconds without water spray or dust; a dense rubber float packs grout cleanly into joints.',
            affiliateUrl: 'https://www.amazon.com/s?k=24+inch+manual+tile+cutter+and+grout+float',
          },
        ]}
      />
    </div>
  );
}

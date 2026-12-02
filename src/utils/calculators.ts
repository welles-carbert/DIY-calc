/**
 * Pure calculation logic for DIY Project Calculators (Paint, Tile, Concrete, Fence).
 * Supports both Imperial (ft/in) and Metric (m/cm) units with editable product defaults.
 */

export type UnitSystem = 'imperial' | 'metric';

export interface PaintInput {
  unit: UnitSystem;
  roomLength: number; // ft or m
  roomWidth: number; // ft or m
  wallHeight: number; // ft or m
  includeCeiling: boolean;
  doorsCount: number;
  windowsCount: number;
  doorAreaEach: number; // sq ft (default 21) or sq m (default 1.95)
  windowAreaEach: number; // sq ft (default 15) or sq m (default 1.4)
  coats: number;
  includePrimer: boolean;
  primerCoats: number;
  paintCoveragePerGal: number; // sq ft per gallon (default 350)
  primerCoveragePerGal: number; // sq ft per gallon (default 300)
}

export interface PaintResult {
  wallAreaSqFt: number;
  ceilingAreaSqFt: number;
  deductionsSqFt: number;
  netPaintableAreaSqFt: number;
  netPaintableAreaSqM: number;
  totalPaintAreaSqFt: number;
  exactPaintGallons: number;
  exactPaintLiters: number;
  recommendedGallonsToBuy: number;
  recommendedQuartsToBuy: number;
  totalPaintGallonsEquivalent: number;
  primerNeeded: boolean;
  exactPrimerGallons: number;
  primerGallonsToBuy: number;
  primerQuartsToBuy: number;
}

/**
 * Rounds exact gallons up the way paint is actually sold in hardware stores:
 * - Each quarter-gallon increment is 1 quart.
 * - If 3 or 4 quarts are needed beyond whole gallons, buying an extra 1-gallon can
 *   is standard/cheaper than buying 3+ separate quart cans.
 */
export function roundPaintContainers(exactGallons: number): {
  gallons: number;
  quarts: number;
  totalGallonsEquivalent: number;
} {
  if (exactGallons <= 0) {
    return { gallons: 0, quarts: 0, totalGallonsEquivalent: 0 };
  }
  const totalQuarts = Math.ceil(exactGallons * 4);
  let gallons = Math.floor(totalQuarts / 4);
  let quarts = totalQuarts % 4;
  // In hardware stores, 3 quarts costs more than 1 gallon; round 3 quarts up to 1 gallon
  if (quarts >= 3) {
    gallons += 1;
    quarts = 0;
  }
  return {
    gallons,
    quarts,
    totalGallonsEquivalent: gallons + quarts * 0.25,
  };
}

export function calculatePaint(input: PaintInput): PaintResult {
  const SQM_TO_SQFT = 10.7639104;
  const GAL_TO_LITER = 3.78541;

  const length = Math.max(0, input.roomLength);
  const width = Math.max(0, input.roomWidth);
  const height = Math.max(0, input.wallHeight);

  const perimeter = 2 * (length + width);
  const rawWallArea = perimeter * height;
  const rawCeilingArea = input.includeCeiling ? length * width : 0;
  const rawDeductions =
    Math.max(0, input.doorsCount) * Math.max(0, input.doorAreaEach) +
    Math.max(0, input.windowsCount) * Math.max(0, input.windowAreaEach);

  const wallAreaSqFt =
    input.unit === 'imperial' ? rawWallArea : rawWallArea * SQM_TO_SQFT;
  const ceilingAreaSqFt =
    input.unit === 'imperial' ? rawCeilingArea : rawCeilingArea * SQM_TO_SQFT;
  const deductionsSqFt =
    input.unit === 'imperial' ? rawDeductions : rawDeductions * SQM_TO_SQFT;

  const netWallAreaSqFt = Math.max(0, wallAreaSqFt - deductionsSqFt);
  const netPaintableAreaSqFt = netWallAreaSqFt + ceilingAreaSqFt;
  const netPaintableAreaSqM = netPaintableAreaSqFt / SQM_TO_SQFT;

  const coats = Math.max(1, input.coats);
  const coverage = Math.max(50, input.paintCoveragePerGal);
  const totalPaintAreaSqFt = netPaintableAreaSqFt * coats;
  const exactPaintGallons = totalPaintAreaSqFt / coverage;
  const exactPaintLiters = exactPaintGallons * GAL_TO_LITER;

  const paintContainers = roundPaintContainers(exactPaintGallons);

  let exactPrimerGallons = 0;
  let primerGallonsToBuy = 0;
  let primerQuartsToBuy = 0;

  if (input.includePrimer && netPaintableAreaSqFt > 0) {
    const pCoats = Math.max(1, input.primerCoats);
    const pCoverage = Math.max(50, input.primerCoveragePerGal);
    exactPrimerGallons = (netPaintableAreaSqFt * pCoats) / pCoverage;
    const primerContainers = roundPaintContainers(exactPrimerGallons);
    primerGallonsToBuy = primerContainers.gallons;
    primerQuartsToBuy = primerContainers.quarts;
  }

  return {
    wallAreaSqFt,
    ceilingAreaSqFt,
    deductionsSqFt,
    netPaintableAreaSqFt,
    netPaintableAreaSqM,
    totalPaintAreaSqFt,
    exactPaintGallons,
    exactPaintLiters,
    recommendedGallonsToBuy: paintContainers.gallons,
    recommendedQuartsToBuy: paintContainers.quarts,
    totalPaintGallonsEquivalent: paintContainers.totalGallonsEquivalent,
    primerNeeded: input.includePrimer,
    exactPrimerGallons,
    primerGallonsToBuy,
    primerQuartsToBuy,
  };
}

export type TileLayoutPattern = 'straight' | 'brick' | 'diagonal' | 'herringbone';

export interface TileInput {
  unit: UnitSystem;
  surfaceType: 'floor' | 'wall';
  areaLength: number; // ft or m
  areaWidth: number; // ft or m
  tileLength: number; // inches (imperial) or cm (metric)
  tileWidth: number; // inches (imperial) or cm (metric)
  layoutPattern: TileLayoutPattern;
  wastePercent: number; // editable waste percentage (e.g. 10, 12, 15, 18)
  boxSizeSqFt: number; // sq ft per box (editable, default 15)
}

export interface TileResult {
  baseAreaSqFt: number;
  baseAreaSqM: number;
  wasteAreaSqFt: number;
  totalAreaWithWasteSqFt: number;
  totalAreaWithWasteSqM: number;
  singleTileAreaSqFt: number;
  tilesNeededExact: number;
  tilesToBuy: number;
  boxesToBuy: number;
  tilesPerBoxApprox: number;
}

export function getDefaultWasteForPattern(pattern: TileLayoutPattern): number {
  switch (pattern) {
    case 'straight':
      return 10;
    case 'brick':
      return 12;
    case 'diagonal':
      return 15;
    case 'herringbone':
      return 18;
  }
}

export function calculateTile(input: TileInput): TileResult {
  const SQM_TO_SQFT = 10.7639104;

  const length = Math.max(0, input.areaLength);
  const width = Math.max(0, input.areaWidth);
  const rawArea = length * width;

  const baseAreaSqFt =
    input.unit === 'imperial' ? rawArea : rawArea * SQM_TO_SQFT;
  const baseAreaSqM = baseAreaSqFt / SQM_TO_SQFT;

  const wastePct = Math.max(0, input.wastePercent);
  const wasteAreaSqFt = baseAreaSqFt * (wastePct / 100);
  const totalAreaWithWasteSqFt = baseAreaSqFt + wasteAreaSqFt;
  const totalAreaWithWasteSqM = totalAreaWithWasteSqFt / SQM_TO_SQFT;

  // Tile size in sq ft
  let singleTileAreaSqFt = 1;
  if (input.unit === 'imperial') {
    const tL = Math.max(0.5, input.tileLength); // inches
    const tW = Math.max(0.5, input.tileWidth); // inches
    singleTileAreaSqFt = (tL * tW) / 144;
  } else {
    const tL = Math.max(1, input.tileLength); // cm
    const tW = Math.max(1, input.tileWidth); // cm
    const singleTileSqM = (tL * tW) / 10000;
    singleTileAreaSqFt = singleTileSqM * SQM_TO_SQFT;
  }

  const tilesNeededExact =
    singleTileAreaSqFt > 0 ? totalAreaWithWasteSqFt / singleTileAreaSqFt : 0;
  const tilesToBuy = Math.ceil(tilesNeededExact);

  const boxSizeSqFt = Math.max(1, input.boxSizeSqFt);
  const boxesToBuy = Math.ceil(totalAreaWithWasteSqFt / boxSizeSqFt);
  const tilesPerBoxApprox = Math.max(1, Math.round(boxSizeSqFt / singleTileAreaSqFt));

  return {
    baseAreaSqFt,
    baseAreaSqM,
    wasteAreaSqFt,
    totalAreaWithWasteSqFt,
    totalAreaWithWasteSqM,
    singleTileAreaSqFt,
    tilesNeededExact,
    tilesToBuy,
    boxesToBuy,
    tilesPerBoxApprox,
  };
}

export type ConcreteShape = 'slab' | 'footing' | 'post-holes';

export interface ConcreteInput {
  unit: UnitSystem;
  shape: ConcreteShape;
  length: number; // ft or m (for slab/footing)
  width: number; // ft or m (for slab/footing)
  thicknessOrDepth: number; // inches (imperial) or cm (metric) for slab/footing, or hole depth in inches/cm
  holeDiameter: number; // inches (imperial) or cm (metric) for post holes
  holeCount: number; // number of post holes
  bagWeightLbs: number; // 80, 60, or 50 lb bag
  bagYieldCuFt: number; // editable yield in cubic feet (e.g., 0.60 for 80lb, 0.45 for 60lb, 0.375 for 50lb)
  wastePercent: number; // default 5% or 10% for uneven subgrade
}

export interface ConcreteResult {
  volumeCuFt: number;
  volumeWithWasteCuFt: number;
  cubicYards: number;
  cubicMeters: number;
  bagsNeeded: number;
  totalWeightLbs: number;
  readyMixRecommended: boolean;
  readyMixReason: string;
}

export function getDefaultBagYieldCuFt(weightLbs: number): number {
  if (weightLbs === 60) return 0.45;
  if (weightLbs === 50) return 0.375;
  return 0.6; // 80 lb standard yield
}

export function calculateConcrete(input: ConcreteInput): ConcreteResult {
  const CUM_TO_CUFT = 35.3146667;

  let volumeCuFt = 0;

  if (input.shape === 'slab' || input.shape === 'footing') {
    const l = Math.max(0, input.length);
    const w = Math.max(0, input.width);
    const d = Math.max(0, input.thicknessOrDepth);

    if (input.unit === 'imperial') {
      // l, w in feet; d in inches
      volumeCuFt = l * w * (d / 12);
    } else {
      // l, w in meters; d in cm
      const volCuM = l * w * (d / 100);
      volumeCuFt = volCuM * CUM_TO_CUFT;
    }
  } else {
    // post-holes (cylinder volume = pi * r^2 * depth * count)
    const diam = Math.max(0, input.holeDiameter);
    const depth = Math.max(0, input.thicknessOrDepth);
    const count = Math.max(1, input.holeCount);

    if (input.unit === 'imperial') {
      // diam and depth in inches
      const radiusFt = diam / 2 / 12;
      const depthFt = depth / 12;
      volumeCuFt = Math.PI * radiusFt * radiusFt * depthFt * count;
    } else {
      // diam and depth in cm
      const radiusM = diam / 2 / 100;
      const depthM = depth / 100;
      const volCuM = Math.PI * radiusM * radiusM * depthM * count;
      volumeCuFt = volCuM * CUM_TO_CUFT;
    }
  }

  const wasteMultiplier = 1 + Math.max(0, input.wastePercent) / 100;
  const volumeWithWasteCuFt = volumeCuFt * wasteMultiplier;
  const cubicYards = volumeWithWasteCuFt / 27;
  const cubicMeters = volumeWithWasteCuFt / CUM_TO_CUFT;

  const bagYield = Math.max(0.1, input.bagYieldCuFt);
  const bagsNeeded = Math.ceil(volumeWithWasteCuFt / bagYield);
  const totalWeightLbs = bagsNeeded * input.bagWeightLbs;

  const readyMixRecommended = cubicYards >= 1.5 || bagsNeeded >= 65;
  const readyMixReason = readyMixRecommended
    ? `At ${cubicYards.toFixed(2)} cubic yards (${bagsNeeded} bags / ${totalWeightLbs.toLocaleString()} lbs to haul and mix by hand), ordering a short-load ready-mix truck or renting a towable mixer usually saves a full day of backbreaking labor and prevents cold joints before the slab sets.`
    : `At ${cubicYards.toFixed(2)} cubic yards (${bagsNeeded} bags), mixing bagged concrete in a wheelbarrow, mixing tub, or small rental mixer is practical and avoids ready-mix minimum load fees (most plants charge a short-load fee under 3 to 4 yards).`;

  return {
    volumeCuFt,
    volumeWithWasteCuFt,
    cubicYards,
    cubicMeters,
    bagsNeeded,
    totalWeightLbs,
    readyMixRecommended,
    readyMixReason,
  };
}

export interface FenceInput {
  unit: UnitSystem;
  totalLength: number; // ft or m
  postSpacing: number; // ft (default 8) or m (default 2.4)
  fenceHeight: number; // ft (4, 6, 8) or m (1.2, 1.8, 2.4)
  gateCount: number;
  gateWidthTotal: number; // ft (default 4 per gate) or m (default 1.2 per gate)
  picketWidth: number; // inches (default 5.5) or cm (default 14)
  picketGap: number; // inches (default 0 for privacy, 0.5 for spaced) or cm
  railsPerBayOverride?: number; // optional manual override for rails per bay
}

export interface FenceResult {
  netFenceLengthFt: number;
  netFenceLengthM: number;
  baysCount: number;
  linePosts: number;
  gatePostsBonus: number;
  totalPosts: number;
  railsPerBay: number;
  totalRails: number;
  picketsNeeded: number;
  concreteBagsForPosts: number;
}

export function getRecommendedRailsPerBay(heightFt: number): number {
  if (heightFt <= 4.5) return 2;
  if (heightFt <= 6.5) return 3;
  return 4;
}

export function calculateFence(input: FenceInput): FenceResult {
  const M_TO_FT = 3.2808399;

  const rawTotalLength = Math.max(0, input.totalLength);
  const gateCount = Math.max(0, Math.round(input.gateCount));
  const rawGateWidthEach = Math.max(0, input.gateWidthTotal);

  const totalLengthFt =
    input.unit === 'imperial' ? rawTotalLength : rawTotalLength * M_TO_FT;
  const gateWidthEachFt =
    input.unit === 'imperial' ? rawGateWidthEach : rawGateWidthEach * M_TO_FT;
  const totalGateOpeningFt = gateCount * gateWidthEachFt;

  const netFenceLengthFt = Math.max(0, totalLengthFt - totalGateOpeningFt);
  const netFenceLengthM = netFenceLengthFt / M_TO_FT;

  const postSpacingFt =
    input.unit === 'imperial'
      ? Math.max(2, input.postSpacing)
      : Math.max(0.6, input.postSpacing) * M_TO_FT;

  const baysCount =
    netFenceLengthFt > 0 ? Math.ceil(netFenceLengthFt / postSpacingFt) : 0;

  // Standard continuous run requires bays + 1 posts, plus 1 extra terminal post per gate opening interrupt
  const linePosts = baysCount > 0 ? baysCount + 1 : 0;
  const gatePostsBonus = gateCount;
  const totalPosts = linePosts + gatePostsBonus;

  const heightFt =
    input.unit === 'imperial' ? input.fenceHeight : input.fenceHeight * M_TO_FT;
  const railsPerBay =
    input.railsPerBayOverride && input.railsPerBayOverride > 0
      ? input.railsPerBayOverride
      : getRecommendedRailsPerBay(heightFt);

  const totalRails = baysCount * railsPerBay;

  // Picket calculation along net fence length (plus gate frame coverage if wood pickets go across gates)
  // Homeowners typically cover the gates with matching pickets too, so we calculate pickets for totalLengthFt
  const picketCoverageLengthInches = totalLengthFt * 12;
  const picketWidthIn =
    input.unit === 'imperial'
      ? Math.max(1, input.picketWidth)
      : Math.max(2.5, input.picketWidth) / 2.54;
  const picketGapIn =
    input.unit === 'imperial'
      ? Math.max(0, input.picketGap)
      : Math.max(0, input.picketGap) / 2.54;

  const effectivePicketSpanIn = picketWidthIn + picketGapIn;
  const picketsNeeded =
    picketCoverageLengthInches > 0
      ? Math.ceil(picketCoverageLengthInches / effectivePicketSpanIn)
      : 0;

  // Rule of thumb: 1.5 to 2 bags (80lb) per fence post hole
  const concreteBagsForPosts = totalPosts * 2;

  return {
    netFenceLengthFt,
    netFenceLengthM,
    baysCount,
    linePosts,
    gatePostsBonus,
    totalPosts,
    railsPerBay,
    totalRails,
    picketsNeeded,
    concreteBagsForPosts,
  };
}

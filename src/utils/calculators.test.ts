import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePaint,
  roundPaintContainers,
  calculateTile,
  calculateConcrete,
  calculateFence,
} from './calculators';

test('Paint calculator: 12x12 room with 8ft walls, ceiling, 1 door, 2 windows, 2 coats', () => {
  const res = calculatePaint({
    unit: 'imperial',
    roomLength: 12,
    roomWidth: 12,
    wallHeight: 8,
    includeCeiling: true,
    doorsCount: 1,
    windowsCount: 2,
    doorAreaEach: 21,
    windowAreaEach: 15,
    coats: 2,
    includePrimer: true,
    primerCoats: 1,
    paintCoveragePerGal: 350,
    primerCoveragePerGal: 300,
  });

  // Perimeter = 48ft * 8ft = 384 sq ft walls
  assert.equal(res.wallAreaSqFt, 384);
  // Deductions = 21 + 30 = 51 sq ft -> net walls = 333 sq ft
  assert.equal(res.deductionsSqFt, 51);
  // Ceiling = 144 sq ft -> net paintable = 333 + 144 = 477 sq ft
  assert.equal(res.netPaintableAreaSqFt, 477);
  // 2 coats = 954 sq ft / 350 = 2.7257 gallons -> rounds to 3 gallons, 0 quarts
  assert.equal(res.recommendedGallonsToBuy, 3);
  assert.equal(res.recommendedQuartsToBuy, 0);
  // Primer: 477 / 300 = 1.59 gallons -> 1.59 * 4 = 6.36 -> 7 quarts = 1 gal + 3 qts -> rounds to 2 gallons
  assert.equal(res.primerGallonsToBuy, 2);
  assert.equal(res.primerQuartsToBuy, 0);
});

test('roundPaintContainers rounds 1.2 gallons to 1 gallon and 1 quart', () => {
  const containers = roundPaintContainers(1.2);
  assert.equal(containers.gallons, 1);
  assert.equal(containers.quarts, 1);
});

test('Tile calculator: 10x12 floor with 12x24 tiles, 10% waste, 15 sq ft box', () => {
  const res = calculateTile({
    unit: 'imperial',
    surfaceType: 'floor',
    areaLength: 10,
    areaWidth: 12,
    tileLength: 24,
    tileWidth: 12,
    layoutPattern: 'straight',
    wastePercent: 10,
    boxSizeSqFt: 15,
  });

  assert.equal(res.baseAreaSqFt, 120);
  assert.equal(res.totalAreaWithWasteSqFt, 132);
  assert.equal(res.singleTileAreaSqFt, 2);
  assert.equal(res.tilesToBuy, 66);
  // 132 / 15 = 8.8 -> 9 boxes
  assert.equal(res.boxesToBuy, 9);
});

test('Concrete calculator: 10x10 slab at 4 inches thick with 80lb bags (0.60 cu ft yield)', () => {
  const res = calculateConcrete({
    unit: 'imperial',
    shape: 'slab',
    length: 10,
    width: 10,
    thicknessOrDepth: 4,
    holeDiameter: 10,
    holeCount: 1,
    bagWeightLbs: 80,
    bagYieldCuFt: 0.6,
    wastePercent: 5,
  });

  // 10 * 10 * (4/12) = 33.333 cu ft
  assert.ok(Math.abs(res.volumeCuFt - 33.333) < 0.01);
  // With 5% waste = 35 cu ft -> 35 / 27 = 1.296 cu yd
  assert.ok(Math.abs(res.cubicYards - 1.296) < 0.01);
  // 35 / 0.6 = 58.33 -> 59 bags
  assert.equal(res.bagsNeeded, 59);
  assert.equal(res.readyMixRecommended, false);
});

test('Fence calculator: 100 ft fence, 8 ft spacing, 6 ft height, 1 gate (4 ft)', () => {
  const res = calculateFence({
    unit: 'imperial',
    totalLength: 100,
    postSpacing: 8,
    fenceHeight: 6,
    gateCount: 1,
    gateWidthTotal: 4,
    picketWidth: 5.5,
    picketGap: 0,
  });

  // 100 - 4 = 96 ft net fence length / 8 ft spacing = 12 bays
  assert.equal(res.netFenceLengthFt, 96);
  assert.equal(res.baysCount, 12);
  // 12 bays + 1 end post + 1 extra gate interrupt post = 14 posts
  assert.equal(res.totalPosts, 14);
  // 6 ft height = 3 rails per bay -> 36 rails
  assert.equal(res.railsPerBay, 3);
  assert.equal(res.totalRails, 36);
  // 100 ft * 12 = 1200 inches / 5.5 = 218.18 -> 219 pickets
  assert.equal(res.picketsNeeded, 219);
});

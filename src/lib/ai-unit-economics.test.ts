import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { simulateUnitEconomics } from './ai-unit-economics.ts';

describe('simulateUnitEconomics', () => {
  it('collapses into negative gross margin under per-seat pricing with frontier-only routing', () => {
    const res = simulateUnitEconomics({
      pricing: 'per-seat',
      routing: 'frontier-all',
      seats: 8,
      monthlyUnits: 15000,
      whaleSurgePct: 15,
    });
    assert.equal(res.revenueBrl, 1200);
    assert.equal(res.negativeMargin, true);
    assert.ok(res.grossMarginPct < -100);
  });

  it('recovers healthy positive margin when pairing hybrid pricing with tiered routing', () => {
    const res = simulateUnitEconomics({
      pricing: 'hybrid-unit',
      routing: 'tiered-routing',
      seats: 8,
      monthlyUnits: 15000,
      whaleSurgePct: 15,
    });
    assert.equal(res.effectiveUnits, 17250);
    assert.equal(res.negativeMargin, false);
    assert.ok(res.grossMarginPct > 55, `expected healthy margin > 55%, got ${res.grossMarginPct}%`);
  });

  it('still loses money per overage unit if hybrid pricing stays on frontier-only routing', () => {
    const res = simulateUnitEconomics({
      pricing: 'hybrid-unit',
      routing: 'frontier-all',
      seats: 8,
      monthlyUnits: 30000,
      whaleSurgePct: 0,
    });
    assert.equal(res.negativeMargin, true);
  });
});

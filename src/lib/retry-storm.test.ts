import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { simulateRetryStorm } from './retry-storm.ts';

describe('simulateRetryStorm', () => {
  it('amplifies load across layers and collapses goodput under naive retries during degradation', () => {
    const res = simulateRetryStorm({
      policy: 'naive-retries',
      userRps: 450,
      layers: 3,
      retriesPerLayer: 2,
      baseCapacityRps: 500,
      degradationPct: 35,
    });
    assert.ok(res.amplificationFactor > 3, `expected amplification > 3, got ${res.amplificationFactor}`);
    assert.ok(res.offeredLoadRps > res.effectiveCapacityRps * 2);
    assert.equal(res.collapsing, true);
    assert.ok(res.goodputRps < res.effectiveCapacityRps * 0.45);
  });

  it('drops goodput to zero when a binary circuit breaker trips on partial degradation', () => {
    const res = simulateRetryStorm({
      policy: 'binary-cb',
      userRps: 450,
      layers: 3,
      retriesPerLayer: 2,
      baseCapacityRps: 500,
      degradationPct: 35,
    });
    assert.equal(res.circuitOpen, true);
    assert.equal(res.goodputRps, 0);
    assert.equal(res.droppedLocalRps, 450);
  });

  it('preserves almost all healthy capacity under adaptive throttling + edge retry budget', () => {
    const res = simulateRetryStorm({
      policy: 'adaptive-budget',
      userRps: 450,
      layers: 3,
      retriesPerLayer: 2,
      baseCapacityRps: 500,
      degradationPct: 35,
    });
    assert.equal(res.collapsing, false);
    assert.equal(res.circuitOpen, false);
    assert.ok(res.goodputRps >= Math.floor(res.effectiveCapacityRps * 0.95));
    assert.ok(res.droppedLocalRps > 0);
  });

  it('delivers 100% goodput with no throttling when backend has spare capacity', () => {
    const res = simulateRetryStorm({
      policy: 'naive-retries',
      userRps: 200,
      layers: 3,
      retriesPerLayer: 2,
      baseCapacityRps: 500,
      degradationPct: 0,
    });
    assert.equal(res.amplificationFactor, 1);
    assert.equal(res.goodputRps, 200);
    assert.equal(res.collapsing, false);
  });
});

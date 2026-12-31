import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { simulateNodeFailure } from './consistent-hash.ts';

describe('simulateNodeFailure', () => {
  it('moves roughly (N-1)/N of keys under naive modulo hashing', () => {
    const res = simulateNodeFailure({ strategy: 'modulo', nodes: 5, vnodes: 64, keys: 1200 });
    assert.ok(res.movedPct > 65, `expected high churn for modulo, got ${res.movedPct}%`);
    assert.equal(res.survivors.length, 4);
  });

  it('concentrates orphaned keys onto a single neighbor when ring has 1 point per node', () => {
    const res = simulateNodeFailure({ strategy: 'ring-single', nodes: 6, vnodes: 1, keys: 1200 });
    assert.equal(res.survivorsAbsorbingOrphans, 1);
    assert.ok(res.movedPct < 45);
  });

  it('spreads orphaned keys across survivors and cuts imbalance with virtual nodes', () => {
    const single = simulateNodeFailure({ strategy: 'ring-single', nodes: 6, vnodes: 1, keys: 1200 });
    const virtual = simulateNodeFailure({ strategy: 'ring-vnodes', nodes: 6, vnodes: 64, keys: 1200 });
    assert.ok(virtual.survivorsAbsorbingOrphans > 2);
    assert.ok(virtual.imbalanceRatio < single.imbalanceRatio);
    assert.ok(Math.abs(virtual.movedPct - virtual.idealMovedPct) < 8);
  });

  it('keeps rendezvous hashing close to ideal 1/N churn with uniform load', () => {
    const res = simulateNodeFailure({ strategy: 'rendezvous', nodes: 5, vnodes: 64, keys: 1200 });
    assert.ok(Math.abs(res.movedPct - res.idealMovedPct) < 5);
    assert.ok(res.imbalanceRatio < 1.2);
    assert.equal(res.survivors.reduce((s, n) => s + n.keys, 0), 1200);
  });
});

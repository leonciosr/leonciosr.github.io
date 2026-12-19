import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { simulateFanOut, tailHitProbability, type FanOutParams } from './tail-fanout.ts';

/** Cenário do artigo: 80 páginas/s, dependência com p50 = 25 ms e p99 = 320 ms. */
const article: FanOutParams = {
  rps: 80,
  fanOut: 12,
  p50Ms: 25,
  p99Ms: 320,
  hedgeMode: 'off',
  capacityCallsPerSec: 1500,
};

/** Capacidade folgada para isolar o efeito do leque do efeito da fila. */
const roomy = { ...article, capacityCallsPerSec: 100_000 };

describe('tailHitProbability', () => {
  it('follows 1 - (1 - q)^N cleanly from single call to wide fan-out', () => {
    assert.ok(Math.abs(tailHitProbability(1, 0.01) - 0.01) < 1e-6);
    assert.ok(Math.abs(tailHitProbability(10, 0.01) - (1 - Math.pow(0.99, 10))) < 1e-6);
    assert.ok(Math.abs(tailHitProbability(50, 0.01) - (1 - Math.pow(0.99, 50))) < 1e-6);
  });
});

describe('simulateFanOut: page waits for the slowest of N calls', () => {
  it('equals the dependency percentiles with a single call', () => {
    const one = simulateFanOut({ ...roomy, fanOut: 1 });
    assert.ok(Math.abs(one.effectiveP50Ms - 25) <= 1, `p50 ${one.effectiveP50Ms}`);
    assert.ok(Math.abs(one.effectiveP99Ms - 320) <= 1, `p99 ${one.effectiveP99Ms}`);
  });

  it('never shows a page p99 below the dependency p99 when N >= 1', () => {
    for (let n = 1; n <= 40; n++) {
      const r = simulateFanOut({ ...article, fanOut: n });
      assert.ok(r.effectiveP99Ms >= 320, `N=${n}: page p99 ${r.effectiveP99Ms} < dependency p99 320`);
    }
  });

  it('grows monotonically with the number of parallel calls', () => {
    let prev = simulateFanOut({ ...roomy, fanOut: 1 });
    for (let n = 2; n <= 40; n++) {
      const r = simulateFanOut({ ...roomy, fanOut: n });
      assert.ok(r.effectiveP50Ms >= prev.effectiveP50Ms, `p50 fell at N=${n}`);
      assert.ok(r.effectiveP99Ms >= prev.effectiveP99Ms, `p99 fell at N=${n}`);
      prev = r;
    }
  });

  it('maps the page median to the dependency p94 with 12 calls (0.5^(1/12))', () => {
    // A mediana da página com 12 chamadas é o p94 da dependência, acima do p50 de 25 ms
    // e abaixo do p99 de 320 ms: a tabela do artigo, no simulador.
    const r = simulateFanOut({ ...roomy, fanOut: 12 });
    assert.ok(r.effectiveP50Ms > 100 && r.effectiveP50Ms < 320, `p50 ${r.effectiveP50Ms}`);
  });
});

describe('simulateFanOut: hedging', () => {
  it('cuts the tail with p95 hedging only by paying a recorded ~5% extra load, without saturating', () => {
    const base = simulateFanOut(article);
    const smart = simulateFanOut({ ...article, hedgeMode: 'smart-p95' });

    assert.equal(base.extraLoadPct, 0);
    assert.equal(smart.extraLoadPct, 5);
    assert.ok(smart.downstreamCallsPerSec > base.downstreamCallsPerSec);
    assert.equal(smart.saturated, false);
    assert.ok(smart.effectiveP99Ms < base.effectiveP99Ms);
  });

  it('never makes the tail worse while the dependency has room', () => {
    for (const n of [1, 4, 12, 40]) {
      const off = simulateFanOut({ ...roomy, fanOut: n });
      for (const mode of ['smart-p95', 'naive-immediate'] as const) {
        const h = simulateFanOut({ ...roomy, fanOut: n, hedgeMode: mode });
        assert.ok(h.effectiveP99Ms <= off.effectiveP99Ms, `${mode} N=${n}`);
        assert.ok(h.extraLoadPct > 0, `${mode} N=${n} improved the tail for free`);
      }
    }
  });

  it('doubles downstream traffic and collapses latency under naive immediate hedging near capacity', () => {
    const common = { ...article, rps: 100, fanOut: 10, capacityCallsPerSec: 1400 };
    const smart = simulateFanOut({ ...common, hedgeMode: 'smart-p95' });
    const naive = simulateFanOut({ ...common, hedgeMode: 'naive-immediate' });

    assert.equal(naive.extraLoadPct, 100);
    assert.equal(naive.downstreamCallsPerSec, 2000);
    assert.equal(smart.saturated, false);
    assert.equal(naive.saturated, true);
    assert.ok(naive.effectiveP99Ms > smart.effectiveP99Ms * 2);
  });
});

describe("simulateFanOut: Little's law per boundary", () => {
  it('counts calls in flight with call time, not page time', () => {
    // Mesma taxa de chamadas (960/s) com leques diferentes: o tempo da página muda muito,
    // o de cada chamada não; as chamadas em voo na dependência têm de ficar iguais.
    const wide = simulateFanOut({ ...roomy, rps: 80, fanOut: 12 });
    const narrow = simulateFanOut({ ...roomy, rps: 960, fanOut: 1 });
    assert.equal(wide.downstreamCallsPerSec, narrow.downstreamCallsPerSec);
    assert.ok(wide.effectiveP50Ms > narrow.effectiveP50Ms * 3);
    assert.equal(wide.inFlightCalls, narrow.inFlightCalls);
  });

  it('computes L = lambda * W separately for calls and for pages', () => {
    const r = simulateFanOut(article);
    assert.equal(r.inFlightCalls, Math.round((r.downstreamCallsPerSec * r.meanCallMs) / 1000));
    assert.equal(r.inFlightPages, Math.round((article.rps * r.meanPageMs) / 1000));
    assert.ok(r.meanPageMs > r.meanCallMs, 'the page waits for the slowest call');
  });
});

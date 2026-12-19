import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DEFAULT_POOL_CONFIG,
  advancePool,
  effectiveWorkBudget,
  initialPoolState,
  meanLatency,
  type PoolConfig,
} from './concurrency-pool.ts';

function runSteps(config: PoolConfig, steps: number) {
  let state = initialPoolState(config);
  for (let i = 0; i < steps; i++) {
    state = advancePool(state, config);
  }
  return state;
}

test('abaixo da capacidade do banco, os três modos entregam tudo no prazo sem desperdício', () => {
  // Cada consulta leva 2 passos; com dbCapacity=4, a vazão sustentável é 2 req/passo.
  for (const mode of ['unbounded', 'queue_only', 'backpressure'] as const) {
    const state = runSteps({ ...DEFAULT_POOL_CONFIG, mode, arrivalRate: 2, dbCapacity: 4 }, 30);
    assert.equal(state.stats.timedOut, 0, `modo ${mode} não deveria ter timeout`);
    assert.equal(state.stats.wastedWork, 0, `modo ${mode} não deveria desperdiçar trabalho`);
    assert.equal(state.stats.shed, 0, `modo ${mode} não deveria rejeitar`);
    assert.ok(state.stats.succeeded >= 55);
  }
});

test('contenção reduz o orçamento efetivo quando consultas ativas passam da capacidade', () => {
  assert.equal(effectiveWorkBudget(4, 4), 4);
  assert.ok(effectiveWorkBudget(16, 4) < 4);
  assert.ok(effectiveWorkBudget(40, 4) >= 1);
});

test('sob sobrecarga (3x a vazão sustentável), sem teto colapsa goodput e gera trabalho desperdiçado', () => {
  const unbounded = runSteps(
    { mode: 'unbounded', arrivalRate: 6, dbCapacity: 4, timeoutSteps: 5, maxQueue: 6 },
    40,
  );
  assert.ok(unbounded.stats.maxInFlight > 20);
  assert.ok(unbounded.stats.wastedWork > 0);
  assert.ok(unbounded.stats.timedOut > unbounded.stats.succeeded);
});

test('semáforo com fila infinita protege o banco da contenção, mas sob sobrecarga contínua estoura o prazo na fila', () => {
  const queueOnly = runSteps(
    { mode: 'queue_only', arrivalRate: 6, dbCapacity: 4, timeoutSteps: 5, maxQueue: 6 },
    40,
  );
  assert.equal(queueOnly.stats.maxInFlight, 4);
  assert.ok(queueOnly.stats.maxQueueLen > 40);
  // Depois que a fila enche, o banco gasta slots com pedidos que já esperaram demais.
  assert.ok(queueOnly.stats.wastedWork > 0);
});

test('backpressure com fila curta e load shedding mantém vazão útil alta, zero trabalho desperdiçado e latência baixa', () => {
  const base = { arrivalRate: 6, dbCapacity: 4, timeoutSteps: 5, maxQueue: 4 };
  const unbounded = runSteps({ ...base, mode: 'unbounded' }, 40);
  const queueOnly = runSteps({ ...base, mode: 'queue_only' }, 40);
  const bp = runSteps({ ...base, mode: 'backpressure' }, 40);

  assert.equal(bp.stats.maxInFlight, 4);
  assert.ok(bp.stats.maxQueueLen <= 4);
  assert.equal(bp.stats.wastedWork, 0);
  assert.ok(bp.stats.shed > 0);
  // Entrega muito mais respostas válidas no prazo do que os outros dois modos sob surto contínuo.
  assert.ok(bp.stats.succeeded > unbounded.stats.succeeded * 2);
  assert.ok(bp.stats.succeeded > queueOnly.stats.succeeded * 2);
  assert.ok(meanLatency(bp.stats) <= base.timeoutSteps);
});

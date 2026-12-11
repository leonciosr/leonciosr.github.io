import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_CONFIG, advance, initialState, triggerLevel, type BufferConfig } from './id-buffer.ts';

/** Gerador determinístico (mulberry32) para o teste não depender da sorte. */
function seeded(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function run(config: BufferConfig, steps: number, seed = 42) {
  const random = seeded(seed);
  let state = initialState(config);
  const delivered: number[] = [];
  for (let i = 0; i < steps; i++) {
    state = advance(state, config, random);
    for (const pod of state.pods) if (pod.kind === 'got') delivered.push(pod.id);
  }
  return { state, delivered };
}

test('retirada atômica: nenhum ID vai para dois pods', () => {
  const { state, delivered } = run({ ...DEFAULT_CONFIG, pods: 8, demand: 1 }, 300);
  assert.equal(state.stats.duplicates, 0);
  assert.equal(new Set(delivered).size, delivered.length);
  assert.ok(delivered.length > 100);
});

test('ler e depois remover: com concorrência, o mesmo ID vai para mais de um pod', () => {
  const { state, delivered } = run({ ...DEFAULT_CONFIG, pods: 8, demand: 1, atomic: false }, 300);
  assert.ok(state.stats.duplicates > 0);
  assert.ok(new Set(delivered).size < delivered.length);
  // Cada duplicata remove um item a mais da lista: um ID que ninguém recebeu.
  assert.ok(state.stats.lost > 0);
});

test('retirada atômica não perde IDs', () => {
  assert.equal(run({ ...DEFAULT_CONFIG, pods: 8, demand: 1 }, 300).state.stats.lost, 0);
});

test('ler e depois remover com um só pod não duplica: o problema é a concorrência', () => {
  const { state } = run({ ...DEFAULT_CONFIG, pods: 1, demand: 1, atomic: false }, 300);
  assert.equal(state.stats.duplicates, 0);
});

test('recarga dispara no gatilho e completa a lista até a capacidade', () => {
  const config: BufferConfig = { ...DEFAULT_CONFIG, pods: 1, demand: 1, refillSteps: 2 };
  const random = seeded(1);
  let state = initialState(config);
  const trigger = triggerLevel(config);
  assert.equal(trigger, 12);
  for (let i = 0; i < 50 && state.buffer.length > trigger; i++) state = advance(state, config, random);
  assert.equal(state.refillLeft, 2);
  state = advance(state, config, random);
  state = advance(state, config, random);
  assert.equal(state.refillLeft, null);
  assert.equal(state.buffer.length, config.capacity);
  assert.equal(state.stats.refills, 1);
});

test('gatilho abaixo de vazão × tempo de recarga deixa pods sem ID; acima, não falta', () => {
  // 3 IDs por passo × 4 passos de recarga = 12 IDs consumidos enquanto a recarga não chega.
  const base: BufferConfig = { ...DEFAULT_CONFIG, pods: 3, demand: 1, refillSteps: 4 };
  const low = run({ ...base, thresholdPct: 10 }, 200).state.stats.misses;
  const high = run({ ...base, thresholdPct: 90 }, 200).state.stats.misses;
  assert.ok(low > 0);
  assert.equal(high, 0);
});

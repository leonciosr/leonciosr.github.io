import assert from 'node:assert/strict';
import { test } from 'node:test';
import { relatedPosts, type Relatable } from './related.ts';

const post = (id: string, tags: string[], date: string): Relatable => ({
  id,
  data: { tags, date: new Date(date) },
});

const current = post('atual', ['System Design', 'Arquitetura'], '2026-03-01');

test('não inclui o próprio post', () => {
  const result = relatedPosts(current, [current, post('a', ['Vida'], '2026-01-01')]);
  assert.deepEqual(result.map((p) => p.id), ['a']);
});

test('prioriza quem compartilha mais tags, ignorando caixa', () => {
  const all = [
    post('uma-tag', ['system design'], '2026-02-01'),
    post('duas-tags', ['SYSTEM DESIGN', 'arquitetura'], '2026-01-01'),
    post('nenhuma', ['Vida'], '2026-02-15'),
  ];
  assert.deepEqual(relatedPosts(current, all).map((p) => p.id), ['duas-tags', 'uma-tag', 'nenhuma']);
});

test('empate de tags: o mais recente primeiro', () => {
  const all = [
    post('antigo', ['Vida'], '2025-01-01'),
    post('novo', ['Vida'], '2026-02-01'),
  ];
  assert.deepEqual(relatedPosts(current, all).map((p) => p.id), ['novo', 'antigo']);
});

test('respeita o limite e devolve vazio quando não há outros posts', () => {
  const all = [post('a', ['Vida'], '2026-01-01'), post('b', ['Vida'], '2026-01-02')];
  assert.equal(relatedPosts(current, all, 1).length, 1);
  assert.deepEqual(relatedPosts(current, [current]), []);
});

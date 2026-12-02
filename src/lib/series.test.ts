import assert from 'node:assert/strict';
import { test } from 'node:test';
import { positionOf, progress, resolveItems, seriesProblems, type SeriesItem } from './series.ts';

const items: SeriesItem[] = [
  { title: 'Um', level: 'S', slug: 'um' },
  { title: 'Dois', level: 'S+', slug: 'dois' },
  { title: 'Três', level: 'Staff' },
  { title: 'Quatro', level: 'Staff', slug: 'quatro' },
];

test('resolveItems marca publicados e monta o link só deles', () => {
  const resolved = resolveItems(items, new Set(['um', 'quatro']));
  assert.deepEqual(
    resolved.map((r) => [r.number, r.published, r.href]),
    [
      [1, true, '/blog/um/'],
      [2, false, undefined],
      [3, false, undefined],
      [4, true, '/blog/quatro/'],
    ],
  );
});

test('progress conta publicados sobre o total do roteiro', () => {
  assert.deepEqual(progress(resolveItems(items, new Set(['um']))), { published: 1, total: 4 });
});

test('positionOf: anterior é o publicado mais próximo, próximo é o seguinte do roteiro', () => {
  const resolved = resolveItems(items, new Set(['um', 'quatro']));
  const last = positionOf(resolved, 'quatro');
  assert.equal(last?.prev?.slug, 'um'); // pula os não publicados
  assert.equal(last?.next, undefined);
  assert.equal(last?.number, 4);

  const first = positionOf(resolved, 'um');
  assert.equal(first?.prev, undefined);
  assert.equal(first?.next?.title, 'Dois'); // próximo em breve também aparece
  assert.equal(first?.next?.published, false);
});

test('positionOf devolve undefined para post fora do roteiro', () => {
  assert.equal(positionOf(resolveItems(items, new Set()), 'outro'), undefined);
});

test('seriesProblems detecta referências quebradas nos dois sentidos', () => {
  const series = [{ id: 's', data: { items } }];
  const ok = [
    { id: 'um', data: { series: { id: 's' } } },
    { id: 'dois', data: { series: { id: 's' } } },
    { id: 'quatro', data: {} },
  ];
  assert.deepEqual(seriesProblems(series, ok), []);

  const broken = [
    { id: 'um', data: { series: { id: 's' } } },
    { id: 'dois', data: {} },
    { id: 'quatro', data: {} },
    { id: 'solto', data: { series: { id: 's' } } }, // não está no roteiro
    { id: 'fantasma', data: { series: { id: 'nao-existe' } } },
  ];
  const problems = seriesProblems(series, broken);
  assert.equal(problems.length, 2);
  assert.match(problems.join('\n'), /solto.*não está no roteiro/);
  assert.match(problems.join('\n'), /fantasma.*não existe/);
});

test('seriesProblems detecta item do roteiro sem post', () => {
  const series = [{ id: 's', data: { items } }];
  const problems = seriesProblems(series, [{ id: 'um', data: {} }]);
  assert.match(problems.join('\n'), /"dois", que não existe/);
});

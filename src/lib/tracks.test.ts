import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveTrackSteps, trackProblems, trackProgress } from './tracks.ts';

describe('resolveTrackSteps and trackProgress', () => {
  it('resolves available and upcoming steps and aggregates progress across linked series', () => {
    const steps = [
      { title: 'Capacidade', unlocks: 'Evita quedas por fila e pool.', seriesId: 'capacidade' },
      { title: 'Escala e Resiliência', unlocks: 'Protege bordas e dependências.' },
      { title: 'Observabilidade', unlocks: 'Acha causa raiz sem falir.', seriesId: 'observabilidade' },
    ];
    const seriesById = new Map([
      ['capacidade', { progress: { published: 2, total: 6 } }],
      ['observabilidade', { progress: { published: 1, total: 6 } }],
    ]);

    const resolved = resolveTrackSteps(steps, seriesById);

    assert.equal(resolved.length, 3);
    assert.deepEqual(resolved[0], {
      ...steps[0],
      number: 1,
      available: true,
      href: '/series/capacidade/',
      progress: { published: 2, total: 6 },
    });
    assert.deepEqual(resolved[1], {
      ...steps[1],
      number: 2,
      available: false,
      href: undefined,
      progress: undefined,
    });
    assert.equal(resolved[2].number, 3);
    assert.equal(resolved[2].href, '/series/observabilidade/');

    assert.deepEqual(trackProgress(resolved), {
      availableSeries: 2,
      totalSeries: 3,
      publishedArticles: 3,
      totalArticles: 12,
    });
  });
});

describe('trackProblems', () => {
  it('reports broken seriesId references and accepts omitted or existing ids', () => {
    const tracks = [
      {
        id: 'trilha-1',
        data: {
          steps: [
            { title: 'Ok', unlocks: '...', seriesId: 'sistema' },
            { title: 'Sem slug ainda', unlocks: '...' },
            { title: 'Quebrada', unlocks: '...', seriesId: 'inexistente' },
          ],
        },
      },
    ];

    const problems = trackProblems(tracks, new Set(['sistema']));
    assert.deepEqual(problems, [
      'A trilha "trilha-1" referencia a série "inexistente", que não existe.',
    ]);
    assert.deepEqual(trackProblems([tracks[0]], new Set(['sistema', 'inexistente'])), []);
  });
});

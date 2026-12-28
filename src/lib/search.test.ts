import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSearchText, searchItems, type SearchItem } from './search.ts';

const sample: SearchItem[] = [
  {
    kind: 'trilha',
    title: 'Engenharia e Arquitetura na Era da IA (2027)',
    description: 'Fluxo de engenharia, qualidade e sistemas probabilísticos.',
    tags: [],
    href: '/trilhas/engenharia-e-arquitetura-era-ia/',
    meta: '4 séries',
  },
  {
    kind: 'serie',
    title: 'Engenharia de Qualidade e Verificação na Era da IA',
    description: 'Oráculos isolados, mutação, propriedades e simulação determinística.',
    tags: [],
    href: '/series/engenharia-de-qualidade-na-era-da-ia/',
    meta: '6 artigos',
  },
  {
    kind: 'serie',
    title: 'Bancos de Dados para Quem Decide',
    description: 'SQL ou NoSQL sem moda.',
    tags: [],
    href: '/series/bancos-de-dados/',
    meta: '18 artigos',
  },
  {
    kind: 'artigo',
    title: 'Simulação determinística para sistemas concorrentes',
    description: 'Eliminando testes intermitentes com testing/synctest.',
    tags: ['Qualidade', 'Concorrência', 'Go'],
    href: '/blog/simulacao-deterministica-para-sistemas-concorrentes/',
    meta: 'Engenharia de Qualidade e Verificação na Era da IA',
  },
  {
    kind: 'artigo',
    title: 'A armadilha da tautologia: oráculo isolado e teste de mutação',
    description: 'Por que cobertura de linhas morreu com agentes de IA.',
    tags: ['Qualidade', 'Testes', 'IA'],
    href: '/blog/armadilha-da-tautologia-oraculo-e-teste-de-mutacao/',
    meta: 'Engenharia de Qualidade e Verificação na Era da IA',
  },
  {
    kind: 'artigo',
    title: 'Singularidade do software e a crise da verificação',
    description: 'O ensaio de Boris Cherny e o novo papel de QA.',
    tags: ['IA', 'Qualidade', 'Testes'],
    href: '/blog/singularidade-do-software-e-a-crise-da-verificacao/',
    meta: 'Engenharia de Qualidade e Verificação na Era da IA',
  },
];

test('normalizeSearchText strips accents, case, and punctuation while keeping +', () => {
  assert.equal(normalizeSearchText('Simulação Determinística — Staff+!'), 'simulacao deterministica staff+');
  assert.equal(normalizeSearchText('   Série   de   Qualidade '), 'serie de qualidade');
});

test('searchItems matches ignoring accents and casing', () => {
  const results = searchItems(sample, 'simulacao concorrencia');
  assert.equal(results.length, 1);
  assert.equal(results[0].href, '/blog/simulacao-deterministica-para-sistemas-concorrentes/');
});

test('searchItems enforces AND semantics across title, tags, meta, and description', () => {
  const results = searchItems(sample, 'mutacao qualidade');
  assert.equal(results.length, 2);
  assert.equal(results[0].href, '/blog/armadilha-da-tautologia-oraculo-e-teste-de-mutacao/');
  assert.equal(results[1].kind, 'serie');
});

test('searchItems ranks title matches above description and breaks broad topic ties with track/series first', () => {
  const byTitle = searchItems(sample, 'singularidade');
  assert.equal(byTitle[0].href, '/blog/singularidade-do-software-e-a-crise-da-verificacao/');

  const byTopic = searchItems(sample, 'engenharia');
  assert.equal(byTopic[0].kind, 'trilha');
  assert.equal(byTopic[1].kind, 'serie');
});

test('searchItems filters by kind and returns curated default selection when query is empty', () => {
  const onlySeries = searchItems(sample, 'qualidade', 'serie');
  assert.equal(onlySeries.length, 1);
  assert.equal(onlySeries[0].href, '/series/engenharia-de-qualidade-na-era-da-ia/');

  const defaults = searchItems(sample, '   ', 'all');
  assert.equal(defaults.length, sample.length);
  assert.equal(defaults[0].kind, 'trilha');
  assert.equal(defaults[1].kind, 'serie');
  assert.equal(defaults[3].kind, 'artigo');
});

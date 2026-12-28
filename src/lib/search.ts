/**
 * Lógica pura da busca estática do site (sem dependência de DOM).
 * Usada pelo modal de busca no cliente e coberta por testes unitários em search.test.ts.
 */
export type SearchKind = 'trilha' | 'serie' | 'artigo';
export type SearchFilter = 'all' | SearchKind;

export interface SearchItem {
  kind: SearchKind;
  title: string;
  description: string;
  tags: string[];
  href: string;
  meta?: string;
}

const KIND_TIE_BONUS: Record<SearchKind, number> = {
  trilha: 4,
  serie: 3,
  artigo: 0,
};

/** Normaliza texto para comparação tolerante a acentos, caixa e pontuação (preservando '+'). */
export function normalizeSearchText(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9+]+/g, ' ')
    .trim();
}

function defaultSelection(items: SearchItem[], filter: SearchFilter, limit: number): SearchItem[] {
  if (filter !== 'all') {
    return items.filter((item) => item.kind === filter).slice(0, limit);
  }
  const trilhas = items.filter((item) => item.kind === 'trilha').slice(0, 3);
  const series = items.filter((item) => item.kind === 'serie').slice(0, 5);
  const artigos = items.filter((item) => item.kind === 'artigo').slice(0, 8);
  return [...trilhas, ...series, ...artigos].slice(0, limit);
}

function scoreItem(item: SearchItem, normalizedQuery: string, tokens: string[]): number {
  const title = normalizeSearchText(item.title);
  const description = normalizeSearchText(item.description);
  const meta = normalizeSearchText(item.meta ?? '');
  const tags = item.tags.map(normalizeSearchText);
  const tagsJoined = tags.join(' ');
  const combined = `${title} ${tagsJoined} ${meta} ${description}`;

  // Semântica AND: todos os termos digitados precisam aparecer em algum campo.
  for (const token of tokens) {
    if (!combined.includes(token)) return -1;
  }

  let score = KIND_TIE_BONUS[item.kind];

  if (title.startsWith(normalizedQuery)) {
    score += 40;
  } else if (title.includes(normalizedQuery)) {
    score += 24;
  }

  const titleWords = title ? title.split(' ') : [];

  for (const token of tokens) {
    if (titleWords.includes(token)) {
      score += 28;
    } else if (title.includes(token)) {
      score += 18;
    }

    if (tags.some((tag) => tag === token || tag.split(' ').includes(token))) {
      score += 14;
    } else if (tagsJoined.includes(token)) {
      score += 10;
    }

    if (meta && meta.includes(token)) {
      score += 10;
    }

    if (description.includes(token)) {
      score += 6;
    }
  }

  return score;
}

/** Filtra e ordena trilhas, séries e artigos por relevância. */
export function searchItems(
  items: SearchItem[],
  query: string,
  filter: SearchFilter = 'all',
  limit = 20,
): SearchItem[] {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) {
    return defaultSelection(items, filter, limit);
  }

  const tokens = [...new Set(normalizedQuery.split(' ').filter(Boolean))];
  const scored: { item: SearchItem; score: number; index: number }[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (filter !== 'all' && item.kind !== filter) continue;
    const score = scoreItem(item, normalizedQuery, tokens);
    if (score >= 0) {
      scored.push({ item, score, index: i });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.index - b.index);
  return scored.slice(0, limit).map((entry) => entry.item);
}

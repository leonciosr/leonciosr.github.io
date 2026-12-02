export type Level = 'S' | 'S+' | 'Staff';

/** Nome do nível exibido ao leitor. */
export const levelLabel: Record<Level, string> = { S: 'Sênior', 'S+': 'Sênior+', Staff: 'Staff' };

export interface SeriesItem {
  title: string;
  level: Level;
  summary?: string;
  /** id do post (nome do arquivo em src/content/blog) quando o artigo existe. */
  slug?: string;
}

export interface ResolvedItem extends SeriesItem {
  /** Posição no roteiro, começando em 1. */
  number: number;
  published: boolean;
  href?: string;
}

/** Cruza o roteiro da série com os posts publicados. */
export function resolveItems(items: SeriesItem[], publishedIds: Set<string>): ResolvedItem[] {
  return items.map((item, index) => {
    const published = item.slug !== undefined && publishedIds.has(item.slug);
    return {
      ...item,
      number: index + 1,
      published,
      href: published ? `/blog/${item.slug}/` : undefined,
    };
  });
}

export function progress(items: ResolvedItem[]): { published: number; total: number } {
  return { published: items.filter((item) => item.published).length, total: items.length };
}

export interface Position {
  number: number;
  total: number;
  level: Level;
  /** Artigo publicado mais próximo antes deste. */
  prev?: ResolvedItem;
  /** Próximo artigo do roteiro, publicado ou não. */
  next?: ResolvedItem;
}

/** Posição de um post dentro da série; undefined se o roteiro não o lista. */
export function positionOf(items: ResolvedItem[], postId: string): Position | undefined {
  const index = items.findIndex((item) => item.slug === postId);
  if (index === -1) return undefined;
  const prev = items
    .slice(0, index)
    .reverse()
    .find((item) => item.published);
  return {
    number: items[index].number,
    total: items.length,
    level: items[index].level,
    prev,
    next: items[index + 1],
  };
}

/** Problemas de consistência entre posts e séries; vazio quando está tudo certo. */
export function seriesProblems(
  series: { id: string; data: { items: SeriesItem[] } }[],
  posts: { id: string; data: { series?: { id: string } } }[],
): string[] {
  const byId = new Map(series.map((s) => [s.id, s]));
  const problems: string[] = [];

  for (const post of posts) {
    const seriesId = post.data.series?.id;
    if (!seriesId) continue;
    const found = byId.get(seriesId);
    if (!found) {
      problems.push(`O post "${post.id}" aponta para a série "${seriesId}", que não existe.`);
    } else if (!found.data.items.some((item) => item.slug === post.id)) {
      problems.push(`O post "${post.id}" não está no roteiro da série "${seriesId}".`);
    }
  }

  const postIds = new Set(posts.map((post) => post.id));
  for (const s of series) {
    for (const item of s.data.items) {
      if (item.slug && !postIds.has(item.slug)) {
        problems.push(`A série "${s.id}" lista o post "${item.slug}", que não existe.`);
      }
    }
  }
  return problems;
}

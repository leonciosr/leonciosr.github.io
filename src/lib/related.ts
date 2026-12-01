export interface Relatable {
  id: string;
  data: { tags: string[]; date: Date };
}

/**
 * Posts relacionados: os que mais compartilham tags com `current` (empate: mais recente primeiro).
 * Se faltar, completa com os mais recentes. Nunca inclui o próprio post.
 */
export function relatedPosts<T extends Relatable>(current: T, all: T[], limit = 3): T[] {
  const tags = new Set(current.data.tags.map((tag) => tag.toLowerCase()));
  const shared = (post: T) => post.data.tags.filter((tag) => tags.has(tag.toLowerCase())).length;

  return all
    .filter((post) => post.id !== current.id)
    .sort(
      (a, b) =>
        shared(b) - shared(a) || b.data.date.valueOf() - a.data.date.valueOf(),
    )
    .slice(0, limit);
}

import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
export type Project = CollectionEntry<'projects'>;

const visible = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.PROD ? !data.draft : true;

const byDateDesc = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog', visible)).sort(byDateDesc);
}

export async function getProjects(): Promise<Project[]> {
  return (await getCollection('projects', visible)).sort(byDateDesc);
}

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Minutos de leitura a ~200 palavras por minuto, no mínimo 1. */
export function readingTime(body: string | undefined): number {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

const dateFormat = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatDate = (date: Date): string => dateFormat.format(date);

/** Tags de posts e projetos, com a contagem de cada uma. */
export function collectTags(items: { data: { tags: string[] } }[]) {
  const map = new Map<string, { label: string; count: number }>();
  for (const { data } of items) {
    for (const label of data.tags) {
      const slug = slugify(label);
      const current = map.get(slug);
      map.set(slug, { label: current?.label ?? label, count: (current?.count ?? 0) + 1 });
    }
  }
  return [...map.entries()]
    .map(([slug, v]) => ({ slug, ...v }))
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'pt-BR'));
}

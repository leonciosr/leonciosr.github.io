import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import {
  positionOf,
  progress,
  resolveItems,
  seriesProblems,
  type Position,
  type ResolvedItem,
} from './series';
import {
  resolveTrackSteps,
  trackProblems,
  trackProgress,
  type ResolvedTrackStep,
} from './tracks';

export type Post = CollectionEntry<'blog'>;
export type Series = CollectionEntry<'series'>;
export type Track = CollectionEntry<'trilhas'>;

const visible = ({ data }: { data: { draft: boolean } }) =>
  import.meta.env.PROD ? !data.draft : true;

const byDateDesc = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.valueOf() - a.data.date.valueOf();

let consistency: Promise<void> | undefined;

/** Falha o build se posts e séries se referenciarem de forma quebrada. */
function ensureSeriesConsistent(): Promise<void> {
  consistency ??= (async () => {
    const [series, posts] = await Promise.all([getCollection('series'), getCollection('blog')]);
    const problems = seriesProblems(series, posts);
    if (problems.length > 0) throw new Error(`Séries inconsistentes:\n- ${problems.join('\n- ')}`);
  })();
  return consistency;
}

export async function getPosts(): Promise<Post[]> {
  await ensureSeriesConsistent();
  return (await getCollection('blog', visible)).sort(byDateDesc);
}

export interface SeriesView {
  series: Series;
  items: ResolvedItem[];
  progress: { published: number; total: number };
}

/** Séries visíveis, com o roteiro cruzado com os posts publicados. */
export async function getSeriesViews(): Promise<SeriesView[]> {
  await ensureSeriesConsistent();
  const publishedIds = new Set((await getPosts()).map((post) => post.id));
  const all = await getCollection('series', visible);
  return all
    .map((series) => {
      const items = resolveItems(series.data.items, publishedIds);
      return { series, items, progress: progress(items) };
    })
    .sort((a, b) => a.series.data.title.localeCompare(b.series.data.title, 'pt-BR'));
}

export interface PostSeries {
  view: SeriesView;
  position: Position;
}

let trackConsistency: Promise<void> | undefined;

/** Falha o build se uma trilha apontar para uma série inexistente. */
function ensureTracksConsistent(): Promise<void> {
  trackConsistency ??= (async () => {
    const [tracks, series] = await Promise.all([getCollection('trilhas'), getCollection('series')]);
    const problems = trackProblems(tracks, new Set(series.map((s) => s.id)));
    if (problems.length > 0) throw new Error(`Trilhas inconsistentes:\n- ${problems.join('\n- ')}`);
  })();
  return trackConsistency;
}

export interface TrackView {
  track: Track;
  steps: ResolvedTrackStep[];
  progress: ReturnType<typeof trackProgress>;
  firstCover?: ImageMetadata;
}

/** Trilhas visíveis, cruzando suas etapas com as séries visíveis e ordenadas por `order`. */
export async function getTrackViews(): Promise<TrackView[]> {
  await ensureTracksConsistent();
  const [tracks, seriesViews] = await Promise.all([
    getCollection('trilhas', visible),
    getSeriesViews(),
  ]);
  const seriesById = new Map(seriesViews.map((v) => [v.series.id, v]));

  return tracks
    .sort((a, b) => a.data.order - b.data.order)
    .map((track) => {
      const steps = resolveTrackSteps(track.data.steps, seriesById);
      const firstSeriesCover = steps
        .map((step) => (step.seriesId ? seriesById.get(step.seriesId)?.series.data.cover : undefined))
        .find(Boolean);
      return {
        track,
        steps,
        progress: trackProgress(steps),
        firstCover: track.data.cover ?? firstSeriesCover,
      };
    });
}

/** A série do post e a posição dele no roteiro, se ele pertencer a uma série visível. */
export async function getPostSeries(post: Post): Promise<PostSeries | undefined> {
  const seriesId = post.data.series?.id;
  if (!seriesId) return undefined;
  const view = (await getSeriesViews()).find((v) => v.series.id === seriesId);
  const position = view && positionOf(view.items, post.id);
  return view && position ? { view, position } : undefined;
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

const monthsShort = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

/** Data curta para cartões, ex.: "1 dez 2026". */
export const formatDateShort = (date: Date): string =>
  `${date.getUTCDate()} ${monthsShort[date.getUTCMonth()]} ${date.getUTCFullYear()}`;

const monthYearFormat = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Mês e ano por extenso, ex.: "dezembro de 2026". */
export const formatMonthYear = (date: Date): string => monthYearFormat.format(date);

/** Mês e ano curtos para cartões, ex.: "dez 2026". */
export const formatMonthYearShort = (date: Date): string =>
  `${monthsShort[date.getUTCMonth()]} ${date.getUTCFullYear()}`;

/** Tags dos posts, com a contagem de cada uma. */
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

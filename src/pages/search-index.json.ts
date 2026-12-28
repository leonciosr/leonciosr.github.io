import type { APIRoute } from 'astro';
import { getPosts, getSeriesViews, getTrackViews } from '../lib/content';
import type { SearchItem } from '../lib/search';

export const GET: APIRoute = async () => {
  const [tracks, seriesViews, posts] = await Promise.all([
    getTrackViews(),
    getSeriesViews(),
    getPosts(),
  ]);

  const seriesTitleById = new Map(seriesViews.map((view) => [view.series.id, view.series.data.title]));

  const items: SearchItem[] = [
    ...tracks.map((view) => {
      const count = view.steps.length;
      return {
        kind: 'trilha' as const,
        title: view.track.data.title,
        description: view.track.data.description,
        tags: [],
        href: `/trilhas/${view.track.id}/`,
        meta: count === 1 ? '1 série' : `${count} séries`,
      };
    }),
    ...seriesViews.map((view) => {
      const count = view.progress.published;
      return {
        kind: 'serie' as const,
        title: view.series.data.title,
        description: view.series.data.description,
        tags: [],
        href: `/series/${view.series.id}/`,
        meta: count === 1 ? '1 artigo' : `${count} artigos`,
      };
    }),
    ...posts.map((post) => {
      const seriesTitle = post.data.series ? seriesTitleById.get(post.data.series.id) : undefined;
      return {
        kind: 'artigo' as const,
        title: post.data.title,
        description: post.data.description,
        tags: post.data.tags,
        href: `/blog/${post.id}/`,
        ...(seriesTitle ? { meta: seriesTitle } : {}),
      };
    }),
  ];

  return new Response(JSON.stringify(items), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};

import { SITE } from '../data/site';
import { getSeriesViews, getTrackViews } from './content';

type NavItem = { label: string; href: string; requires?: 'series' | 'trilhas' };

/** Itens do menu. "Trilhas" e "Séries" só aparecem quando existe ao menos um item visível. */
export async function getNav(): Promise<NavItem[]> {
  const [seriesViews, trackViews] = await Promise.all([getSeriesViews(), getTrackViews()]);
  const hasSeries = seriesViews.length > 0;
  const hasTracks = trackViews.length > 0;
  return (SITE.nav as readonly NavItem[]).filter((item) => {
    if (item.requires === 'series') return hasSeries;
    if (item.requires === 'trilhas') return hasTracks;
    return true;
  });
}

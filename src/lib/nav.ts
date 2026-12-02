import { SITE } from '../data/site';
import { getSeriesViews } from './content';

type NavItem = { label: string; href: string; requires?: 'series' };

/** Itens do menu. "Séries" só aparece quando existe ao menos uma série visível. */
export async function getNav(): Promise<NavItem[]> {
  const hasSeries = (await getSeriesViews()).length > 0;
  return (SITE.nav as readonly NavItem[]).filter((item) => item.requires !== 'series' || hasSeries);
}

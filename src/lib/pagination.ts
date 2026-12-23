/** Lógica pura de paginação do blog (sem dependências do Astro). */

export const BLOG_FIRST_PAGE_SIZE = 10; // 1 destaque + 3 linhas completas de 3 cartões
export const BLOG_PAGE_SIZE = 12; // 4 linhas completas de 3 cartões

export type PageRangeItem = number | 'ellipsis';

export interface PaginationResult<T> {
  items: T[];
  page: number;
  totalPages: number;
  totalItems: number;
  prevPage?: number;
  nextPage?: number;
  pageNumbers: PageRangeItem[];
}

export function totalPagesFor(
  totalItems: number,
  pageSize: number = BLOG_PAGE_SIZE,
  firstPageSize: number = BLOG_FIRST_PAGE_SIZE,
): number {
  if (totalItems <= 0) return 1;
  if (totalItems <= firstPageSize) return 1;
  return 1 + Math.ceil((totalItems - firstPageSize) / pageSize);
}

export function pageRange(current: number, total: number): PageRangeItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const clamped = Math.max(1, Math.min(current, total));
  const pages = new Set<number>([1, total, clamped, clamped - 1, clamped + 1]);
  if (clamped <= 3) {
    pages.add(2);
    pages.add(3);
  }
  if (clamped >= total - 2) {
    pages.add(total - 1);
    pages.add(total - 2);
  }

  const sorted = [...pages].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const result: PageRangeItem[] = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      result.push('ellipsis');
    }
    result.push(sorted[i]);
  }
  return result;
}

export function paginate<T>(
  allItems: readonly T[],
  page: number,
  pageSize: number = BLOG_PAGE_SIZE,
  firstPageSize: number = BLOG_FIRST_PAGE_SIZE,
): PaginationResult<T> {
  const totalItems = allItems.length;
  const totalPages = totalPagesFor(totalItems, pageSize, firstPageSize);
  const safePage = Math.max(1, Math.min(Math.floor(page) || 1, totalPages));

  const start = safePage === 1 ? 0 : firstPageSize + (safePage - 2) * pageSize;
  const size = safePage === 1 ? firstPageSize : pageSize;
  const items = allItems.slice(start, start + size);

  return {
    items,
    page: safePage,
    totalPages,
    totalItems,
    prevPage: safePage > 1 ? safePage - 1 : undefined,
    nextPage: safePage < totalPages ? safePage + 1 : undefined,
    pageNumbers: pageRange(safePage, totalPages),
  };
}

export function blogPageHref(page: number): string {
  return page <= 1 ? '/blog/' : `/blog/pagina/${page}/`;
}

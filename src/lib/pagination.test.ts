import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { blogPageHref, pageRange, paginate, totalPagesFor } from './pagination.ts';

describe('totalPagesFor', () => {
  it('handles empty list and lists fitting on the first page', () => {
    assert.equal(totalPagesFor(0), 1);
    assert.equal(totalPagesFor(1), 1);
    assert.equal(totalPagesFor(10), 1);
  });

  it('uses firstPageSize for page 1 and pageSize for subsequent pages', () => {
    assert.equal(totalPagesFor(11), 2);
    assert.equal(totalPagesFor(22), 2);
    assert.equal(totalPagesFor(23), 3);
  });
});

describe('paginate', () => {
  const items = Array.from({ length: 25 }, (_, i) => i + 1);

  it('returns first 10 items on page 1 with nextPage=2 and no prevPage', () => {
    const res = paginate(items, 1);
    assert.deepEqual(res.items, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    assert.equal(res.page, 1);
    assert.equal(res.totalPages, 3);
    assert.equal(res.prevPage, undefined);
    assert.equal(res.nextPage, 2);
  });

  it('returns next 12 items on page 2 and remaining 3 on page 3', () => {
    const p2 = paginate(items, 2);
    assert.equal(p2.items.length, 12);
    assert.equal(p2.items[0], 11);
    assert.equal(p2.items[11], 22);
    assert.equal(p2.prevPage, 1);
    assert.equal(p2.nextPage, 3);

    const p3 = paginate(items, 3);
    assert.deepEqual(p3.items, [23, 24, 25]);
    assert.equal(p3.prevPage, 2);
    assert.equal(p3.nextPage, undefined);
  });

  it('handles empty input cleanly', () => {
    const res = paginate([], 1);
    assert.deepEqual(res.items, []);
    assert.equal(res.totalPages, 1);
    assert.equal(res.prevPage, undefined);
    assert.equal(res.nextPage, undefined);
  });
});

describe('pageRange', () => {
  it('returns all pages when total <= 7', () => {
    assert.deepEqual(pageRange(1, 5), [1, 2, 3, 4, 5]);
    assert.deepEqual(pageRange(4, 7), [1, 2, 3, 4, 5, 6, 7]);
  });

  it('compacts long ranges with ellipsis markers', () => {
    assert.deepEqual(pageRange(1, 20), [1, 2, 3, 'ellipsis', 20]);
    assert.deepEqual(pageRange(10, 20), [1, 'ellipsis', 9, 10, 11, 'ellipsis', 20]);
    assert.deepEqual(pageRange(20, 20), [1, 'ellipsis', 18, 19, 20]);
  });
});

describe('blogPageHref', () => {
  it('maps page 1 to /blog/ and subsequent pages to /blog/pagina/N/', () => {
    assert.equal(blogPageHref(1), '/blog/');
    assert.equal(blogPageHref(2), '/blog/pagina/2/');
    assert.equal(blogPageHref(12), '/blog/pagina/12/');
  });
});

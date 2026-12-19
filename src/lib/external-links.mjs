// @ts-check

const DEFAULT_SITE_ORIGIN = 'https://leonciosr.github.io';

/**
 * Checks whether a URL string points to an external HTTP(S) origin.
 * @param {unknown} href
 * @param {string} [siteOrigin]
 * @returns {boolean}
 */
export function isExternalHref(href, siteOrigin = DEFAULT_SITE_ORIGIN) {
  if (typeof href !== 'string') return false;
  const trimmed = href.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    return false;
  }
  try {
    return new URL(trimmed).origin !== siteOrigin;
  } catch {
    return false;
  }
}

/**
 * Merges `noopener` and `noreferrer` into an existing `rel` value without duplicates.
 * @param {unknown} existingRel
 * @returns {string}
 */
export function mergeRel(existingRel) {
  const tokens = Array.isArray(existingRel)
    ? existingRel.map(String)
    : typeof existingRel === 'string'
      ? existingRel.split(/\s+/).filter(Boolean)
      : [];

  for (const required of ['noopener', 'noreferrer']) {
    if (!tokens.includes(required)) {
      tokens.push(required);
    }
  }
  return tokens.join(' ');
}

/**
 * Visits a Sätteri MDX JSX `<a>` element and marks external links to open in a new tab.
 * @param {Readonly<import('satteri').MdxJsxFlowElementHast | import('satteri').MdxJsxTextElementHast>} node
 * @param {import('satteri').HastVisitorContext} ctx
 * @param {string} siteOrigin
 */
function visitMdxAnchor(node, ctx, siteOrigin) {
  let hrefValue;
  let relValue;

  for (const attr of node.attributes) {
    if (attr.type !== 'mdxJsxAttribute' || typeof attr.value !== 'string') continue;
    if (attr.name === 'href') hrefValue = attr.value;
    if (attr.name === 'rel') relValue = attr.value;
  }

  if (!isExternalHref(hrefValue, siteOrigin)) return;

  ctx.setAttribute(node, 'target', '_blank');
  ctx.setAttribute(node, 'rel', mergeRel(relValue));
}

/**
 * Sätteri HAST plugin that configures external HTTP(S) links to open in a new tab.
 * @param {{ siteOrigin?: string }} [options]
 * @returns {import('satteri').HastPluginDefinition}
 */
export default function externalLinksPlugin(options = {}) {
  const siteOrigin = options.siteOrigin ?? DEFAULT_SITE_ORIGIN;
  return {
    name: 'external-links',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        const href = node.properties?.href;
        if (!isExternalHref(href, siteOrigin)) return;
        ctx.setProperty(node, 'target', '_blank');
        ctx.setProperty(node, 'rel', mergeRel(node.properties?.rel));
      },
    },
    mdxJsxTextElement: {
      filter: ['a'],
      visit(node, ctx) {
        visitMdxAnchor(node, ctx, siteOrigin);
      },
    },
    mdxJsxFlowElement: {
      filter: ['a'],
      visit(node, ctx) {
        visitMdxAnchor(node, ctx, siteOrigin);
      },
    },
  };
}

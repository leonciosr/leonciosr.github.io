import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { markdownToHtml } from 'satteri';
import externalLinksPlugin, { isExternalHref, mergeRel } from './external-links.mjs';

describe('isExternalHref', () => {
  it('detects http and https links outside the site origin as external', () => {
    assert.equal(isExternalHref('https://martinfowler.com/articles/harness-engineering.html'), true);
    assert.equal(isExternalHref('http://example.com/docs'), true);
    assert.equal(isExternalHref('https://leonciosr.github.io.evil.com/phishing'), true);
  });

  it('keeps relative, anchor, and same-origin links internal', () => {
    assert.equal(isExternalHref('/blog/concorrencia-sem-teto-e-backpressure/'), false);
    assert.equal(isExternalHref('#para-aprofundar'), false);
    assert.equal(isExternalHref('https://leonciosr.github.io/blog/foo/'), false);
    assert.equal(isExternalHref('mailto:contato@example.com'), false);
    assert.equal(isExternalHref(undefined), false);
  });
});

describe('mergeRel', () => {
  it('appends noopener and noreferrer without duplicating tokens', () => {
    assert.equal(mergeRel(undefined), 'noopener noreferrer');
    assert.equal(mergeRel('nofollow noopener'), 'nofollow noopener noreferrer');
    assert.equal(mergeRel(['me']), 'me noopener noreferrer');
  });
});

describe('externalLinksPlugin with Sätteri markdownToHtml', () => {
  it('adds target="_blank" and rel="noopener noreferrer" only to external links', async () => {
    const markdown = [
      '- [Paper](https://arxiv.org/abs/2506.07962)',
      '- [Série](/series/observabilidade-plataforma-e-operacao/)',
      '- [Post](https://leonciosr.github.io/blog/teste/)',
      '- [Seção](#para-aprofundar)',
    ].join('\n');

    const { html } = await markdownToHtml(markdown, {
      hastPlugins: [externalLinksPlugin()],
    });

    assert.match(
      html,
      /<a href="https:\/\/arxiv\.org\/abs\/2506\.07962" target="_blank" rel="noopener noreferrer">Paper<\/a>/
    );
    assert.match(
      html,
      /<a href="\/series\/observabilidade-plataforma-e-operacao\/">Série<\/a>/
    );
    assert.match(
      html,
      /<a href="https:\/\/leonciosr\.github\.io\/blog\/teste\/">Post<\/a>/
    );
    assert.match(
      html,
      /<a href="#para-aprofundar">Seção<\/a>/
    );
  });
});

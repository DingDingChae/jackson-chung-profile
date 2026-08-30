import { describe, expect, it } from 'vitest';
import { documentationArticles, documentationArticleBySlug, findDocumentationArticle } from '../src/docsContent';

describe('offline documentation catalog', () => {
  it('imports the real Markdown articles with stable titles and slugs', () => {
    expect(documentationArticles.length).toBeGreaterThan(20);
    expect(documentationArticles.every((article) => article.slug && article.title && article.rawBody.includes('# '))).toBe(true);
    expect(findDocumentationArticle('core/offline-docs')?.title).toBe('Offline documentation');
    expect(findDocumentationArticle('navigation/search-and-regex')?.rawBody).toContain('Search and regular expressions');
    expect(documentationArticleBySlug.size).toBe(documentationArticles.length);
  });

  it('resolves relative article links to catalog slugs and ignores external links', () => {
    const article = findDocumentationArticle('core/offline-docs');
    expect(article?.internalLinkTargets).toEqual(expect.arrayContaining(['publication/release', 'core/status']));
    expect(article?.internalLinkTargets.every((target) => documentationArticleBySlug.has(target))).toBe(true);
    expect(documentationArticles.flatMap((item) => item.internalLinkTargets).some((target) => target.includes('http'))).toBe(false);
  });

  it('keeps every linked article target addressable', () => {
    for (const article of documentationArticles) {
      for (const target of article.internalLinkTargets) {
        expect(documentationArticleBySlug.has(target), `${article.slug} links to missing ${target}`).toBe(true);
      }
    }
  });
});

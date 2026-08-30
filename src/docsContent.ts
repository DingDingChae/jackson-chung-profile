export type DocumentationArticle = {
  slug: string;
  title: string;
  rawBody: string;
  internalLinkTargets: string[];
};

type RawMarkdownModules = Record<string, string>;

const rawMarkdownModules = import.meta.glob('../docs/**/*.md', {
  eager: true,
  import: 'default',
  query: '?raw',
}) as RawMarkdownModules;

function normalizeSegments(parts: string[]): string[] {
  const result: string[] = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      result.pop();
    } else {
      result.push(part);
    }
  }
  return result;
}

function slugForPath(modulePath: string): string {
  const docsRelativePath = modulePath.replace(/^\.\.\/docs\//, '').replace(/\.md$/, '');
  return docsRelativePath === 'README' ? '' : docsRelativePath;
}

function targetSlug(modulePath: string, target: string): string | null {
  const withoutFragment = target.split('#', 1)[0].split('?', 1)[0];
  if (!withoutFragment || /^(?:[a-z]+:)?\/\//i.test(withoutFragment) || withoutFragment.startsWith('/')) {
    return null;
  }
  const moduleRelative = modulePath.replace(/^\.\.\/docs\//, '').split('/');
  moduleRelative.pop();
  const resolved = normalizeSegments([...moduleRelative, ...withoutFragment.split('/')]).join('/');
  return resolved.replace(/\.md$/, '') || null;
}

function parseArticle(modulePath: string, rawBody: string): DocumentationArticle | null {
  const slug = slugForPath(modulePath);
  if (!slug || modulePath.endsWith('/README.md')) return null;
  const titleMatch = rawBody.match(/^#\s+(.+?)\s*$/m);
  if (!titleMatch) throw new Error(`Documentation article has no H1 title: ${modulePath}`);
  const internalLinkTargets = [...rawBody.matchAll(/\]\(([^)]+)\)/g)]
    .map((match) => targetSlug(modulePath, match[1]))
    .filter((target): target is string => Boolean(target));
  return { slug, title: titleMatch[1], rawBody, internalLinkTargets: [...new Set(internalLinkTargets)] };
}

export const documentationArticles: DocumentationArticle[] = Object.entries(rawMarkdownModules)
  .map(([modulePath, rawBody]) => parseArticle(modulePath, rawBody))
  .filter((article): article is DocumentationArticle => Boolean(article))
  .sort((left, right) => left.slug.localeCompare(right.slug));

export const documentationArticleBySlug = new Map(
  documentationArticles.map((article) => [article.slug, article]),
);

export function findDocumentationArticle(slug: string): DocumentationArticle | undefined {
  return documentationArticleBySlug.get(slug);
}

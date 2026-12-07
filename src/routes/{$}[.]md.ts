import { createFileRoute } from '@tanstack/react-router';
import { parseDocSplat } from '@/lib/i18n';
import { docsLlms, source } from '@/lib/source';

async function serveMarkdownBySplat(splat: string, pathname: string): Promise<Response> {
  const builtIn = await docsLlms.serve(pathname);
  if (builtIn) return builtIn;

  const cleaned = splat.replace(/\/?index$/i, '');
  const { locale, slugs } = parseDocSplat(cleaned);
  const page = source.getPage(slugs, locale);
  if (!page) return new Response('Not Found', { status: 404 });

  const content = await docsLlms.page(page);
  return new Response(content, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
}

export const Route = createFileRoute('/{$}.md')({
  server: {
    handlers: {
      GET: async ({ params, request }) =>
        serveMarkdownBySplat(params._splat ?? '', new URL(request.url).pathname),
    },
  },
});

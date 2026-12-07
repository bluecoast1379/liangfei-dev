import { createFileRoute } from '@tanstack/react-router';
import { parseDocSplat } from '@/lib/i18n';
import { docsLlms, source } from '@/lib/source';

export const Route = createFileRoute('/{$}.txt')({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const pathname = new URL(request.url).pathname;
        const builtIn = await docsLlms.serve(pathname);
        if (builtIn) return builtIn;

        const cleaned = (params._splat ?? '').replace(/\/?index$/i, '');
        const { locale, slugs } = parseDocSplat(cleaned);
        const page = source.getPage(slugs, locale);
        if (!page) return new Response('Not Found', { status: 404 });

        const content = await docsLlms.page(page);
        return new Response(content, {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=300',
          },
        });
      },
    },
  },
});

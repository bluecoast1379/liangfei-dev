import { createFileRoute, Outlet, useRouterState } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { deserializePageTree } from 'fumadocs-core/source/client';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { useMemo } from 'react';
import { ACTIVE_LANGUAGES, type AppLocale, getLocaleFromPathname } from '@/lib/i18n';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';

export const Route = createFileRoute('/_docs')({
  component: DocsShellLayout,
  loader: () => loadPageTrees(),
  staleTime: Infinity,
});

const loadPageTrees = createServerFn({
  method: 'GET',
}).handler(async () => {
  const entries = await Promise.all(
    ACTIVE_LANGUAGES.map(async (lang) => [
      lang,
      await source.serializePageTree(source.getPageTree(lang)),
    ]),
  );

  return {
    trees: Object.fromEntries(entries) as Record<
      AppLocale,
      Awaited<ReturnType<typeof source.serializePageTree>>
    >,
  };
});

function DocsShellLayout() {
  const { trees } = Route.useLoaderData();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const locale = getLocaleFromPathname(pathname);
  const options = baseOptions(locale);
  const tree = useMemo(() => deserializePageTree(trees[locale]), [trees, locale]);

  return (
    <DocsLayout
      {...options}
      nav={{ ...options.nav, mode: 'top' }}
      tabMode="sidebar"
      tree={tree}
    >
      <Outlet />
    </DocsLayout>
  );
}

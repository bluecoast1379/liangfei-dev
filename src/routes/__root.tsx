import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  useRouterState,
} from '@tanstack/react-router';
import { RootProvider } from 'fumadocs-ui/provider/tanstack';
import { getLocaleFromPathname, i18nUI } from '@/lib/i18n';
import { siteMetadata } from '@/lib/shared';
import appCss from '@/styles/app.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: siteMetadata.zh.title },
      { name: 'description', content: siteMetadata.zh.description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'liangfei.dev' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      {
        rel: 'icon',
        type: 'image/svg+xml',
        href: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23111111'/%3E%3Ctext x='14' y='44' font-family='Georgia,serif' font-style='italic' font-weight='700' font-size='34' fill='%23ffffff'%3EL.%3C/text%3E%3C/svg%3E",
      },
    ],
  }),
  component: RootComponent,
});

function RootComponent() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const locale = getLocaleFromPathname(pathname);

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="flex flex-col min-h-screen antialiased">
        <RootProvider i18n={i18nUI.provider(locale)}>
          <Outlet />
        </RootProvider>
        <Scripts />
      </body>
    </html>
  );
}

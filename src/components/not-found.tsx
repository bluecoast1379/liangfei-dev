import { useRouterState } from '@tanstack/react-router';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import { DefaultNotFound } from 'fumadocs-ui/layouts/home/not-found';
import { getLocaleFromPathname } from '@/lib/i18n';
import { baseOptions } from '@/lib/layout.shared';

export function NotFound() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const locale = getLocaleFromPathname(pathname);

  return (
    <HomeLayout {...baseOptions(locale)}>
      <DefaultNotFound />
    </HomeLayout>
  );
}

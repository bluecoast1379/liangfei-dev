import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { type AppLocale, getLocaleHomeUrl } from './i18n';
import { appName, gitConfig } from './shared';

export function baseOptions(locale: AppLocale): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="font-serif italic text-[17px] font-semibold tracking-tight">
          {appName}
        </span>
      ),
      url: getLocaleHomeUrl(locale),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    themeSwitch: {
      enabled: true,
      mode: 'light-dark-system',
    },
    i18n: true,
  };
}

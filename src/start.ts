import { createCsrfMiddleware, createMiddleware, createStart } from '@tanstack/react-start';
import { redirect } from '@tanstack/react-router';
import { isMarkdownPreferred } from 'fumadocs-core/negotiation';

const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === 'serverFn',
});

const llmMiddleware = createMiddleware().server(({ next, request }) => {
  const url = new URL(request.url);
  const { pathname } = url;

  const isReserved =
    pathname.startsWith('/api/') ||
    pathname.startsWith('/assets/') ||
    pathname === '/llms.txt' ||
    pathname === '/llms-full.txt' ||
    /\.[a-z0-9]+$/i.test(pathname);

  if (!isReserved && isMarkdownPreferred(request)) {
    url.pathname = pathname === '/' ? '/index.md' : `${pathname.replace(/\/$/, '')}.md`;
    throw redirect({ href: url.href, headers: { Vary: 'Accept' } });
  }

  return next();
});

export const startInstance = createStart(() => {
  return {
    requestMiddleware: [csrfMiddleware, llmMiddleware],
  };
});

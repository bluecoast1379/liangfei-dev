import { createServerFn } from '@tanstack/react-start';
import { notFound, redirect } from '@tanstack/react-router';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/notebook/page';
import { Suspense, use } from 'react';
import { useMDXComponents } from '@/components/mdx';
import { PageMetaBar } from '@/components/page-meta';
import { type AppLocale, parseDocSplat } from '@/lib/i18n';
import { gitConfig } from '@/lib/shared';
import { docs, source } from '@/lib/source';

export interface LoadedDocData {
  locale: AppLocale;
  path: string;
  title: string;
  description?: string;
  markdownUrl: string;
  status?: 'verified' | 'experimental' | 'deprecated';
  verifiedAt?: string;
  toolVersion?: string;
  tools?: string[];
  full?: boolean;
}

export const loadDocBySplat = createServerFn({
  method: 'GET',
})
  .validator((splat: string) => splat)
  .handler(async ({ data: splat }): Promise<LoadedDocData> => {
    const parsed = parseDocSplat(splat);
    if (parsed.redirectTo) {
      throw redirect({ href: parsed.redirectTo, statusCode: 308 });
    }

    const page = source.getPage(parsed.slugs, parsed.locale);
    if (!page) throw notFound();

    const markdownUrl = page.url === '/' ? '/index.md' : `${page.url}.md`;

    return {
      locale: parsed.locale,
      path: page.path,
      title: page.data.title,
      description: page.data.description,
      markdownUrl,
      status: page.data.status,
      verifiedAt: page.data.verifiedAt,
      toolVersion: page.data.toolVersion,
      tools: page.data.tools,
      full: page.data.full,
    };
  });

function DocContent({ data }: { data: LoadedDocData }) {
  const page = docs.getPage(data.path);
  if (!page) throw new Error(`Unknown document: ${data.path}`);

  const { toc } = use(page.load());
  const MDX = page.body;
  const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${encodeURI(data.path)}`;

  return (
    <DocsPage toc={toc} full={data.full}>
      <DocsTitle>{page.title}</DocsTitle>
      <DocsDescription>{page.description}</DocsDescription>
      <PageMetaBar
        locale={data.locale}
        status={data.status}
        verifiedAt={data.verifiedAt}
        toolVersion={data.toolVersion}
        tools={data.tools}
      />
      <div className="flex flex-row flex-wrap gap-2 items-center border-b pb-5 mb-2">
        <MarkdownCopyButton markdownUrl={data.markdownUrl} />
        <ViewOptionsPopover markdownUrl={data.markdownUrl} githubUrl={githubUrl} />
      </div>
      <DocsBody>
        <MDX components={useMDXComponents()} />
      </DocsBody>
    </DocsPage>
  );
}

export function DocPageView({ data }: { data: LoadedDocData }) {
  return (
    <Suspense>
      <DocContent data={data} />
    </Suspense>
  );
}

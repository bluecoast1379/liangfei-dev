import { createFileRoute } from '@tanstack/react-router';
import { DocPageView, loadDocBySplat } from '@/components/docs-view';
import { appName, siteMetadata } from '@/lib/shared';
import { docs } from '@/lib/source';

export const Route = createFileRoute('/_docs/$')({
  component: CatchAllDocPage,
  loader: async ({ params }) => {
    const data = await loadDocBySplat({ data: params._splat ?? '' });
    await docs.getPage(data.path)?.preload();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} — ${appName}` },
          {
            name: 'description',
            content:
              loaderData.description ??
              (loaderData.locale === 'en'
                ? siteMetadata.en.description
                : siteMetadata.zh.description),
          },
          { property: 'og:title', content: `${loaderData.title} — ${appName}` },
          {
            property: 'og:description',
            content:
              loaderData.description ??
              (loaderData.locale === 'en'
                ? siteMetadata.en.description
                : siteMetadata.zh.description),
          },
        ]
      : [],
  }),
});

function CatchAllDocPage() {
  const data = Route.useLoaderData();
  return <DocPageView data={data} />;
}

import { llms, loader } from 'fumadocs-core/source';
import { pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';
import { z } from 'zod';
import { i18n } from './i18n';
import { resolveIcon } from './icons';
import { docsRoute } from './shared';

export const docFrontmatterSchema = pageSchema.extend({
  kind: z.enum(['guide', 'tip', 'prompt', 'skill', 'workflow', 'comparison', 'about']).optional(),
  tools: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  status: z.enum(['verified', 'experimental', 'deprecated']).optional(),
  verifiedAt: z.string().optional(),
  toolVersion: z.string().optional(),
});

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: docFrontmatterSchema,
  },
});

export const source = loader({
  source: docs.toFumadocsSource(),
  baseUrl: docsRoute,
  i18n,
  icon: resolveIcon,
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});

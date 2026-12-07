import { createFileRoute } from '@tanstack/react-router';
import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';

// Fumadocs 16 uses the built-in multilingual tokenizer by default,
// supporting Chinese (Simplified/Traditional), English, Japanese, and Korean
// with automatic per-locale filtering and zero external search SaaS.
const server = createFromSource(source);

export const Route = createFileRoute('/api/search')({
  server: {
    handlers: {
      GET: async ({ request }) => server.GET(request),
    },
  },
});

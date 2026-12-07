# liangfei.dev

> 梁飞的开源 AI 实战手册、可安装 Skills 与多 Agent 工作流知识库。  
> Liang Fei's open-source AI field manual covering prompting patterns, reusable skills, and workflows for **Claude Code**, **Codex**, **Antigravity**, **Grok Bot**, and more.

- **Website**: [https://liangfei.dev](https://liangfei.dev) (`/` 简体中文 · `/en` English)
- **AI / Agent Index**: [`/llms.txt`](https://liangfei.dev/llms.txt) · [`/llms-full.txt`](https://liangfei.dev/llms-full.txt) · append `.md` to any page URL for raw Markdown
- **License**: [MIT](LICENSE)

---

## Repository Layout

```text
liangfei-dev/
├── content/docs/          # Single source of truth: bilingual MDX knowledge base
│   ├── index(.en).mdx     # Introduction (served directly at / and /en)
│   ├── about(.en).mdx     # Profile & open-source project index
│   ├── prompts/           # Prompting contracts & anti-patterns
│   ├── skills/            # Skill authoring guides & catalog
│   ├── agents/            # Routing + Claude Code / Codex / Antigravity / Grok Bot
│   ├── workflows/         # End-to-end delivery & publishing loops
│   └── notes/             # Fast-lane atomic tips (TIL)
├── skills/                # Directly reusable SKILL.md modules (standard structure)
├── src/                   # Fumadocs 16 + TanStack Start app (Cloudflare Workers)
├── scripts/               # Secret scanner & frontmatter/content validator
└── wrangler.jsonc         # Cloudflare Workers deployment config (no hardcoded account IDs)
```

## Local Development

Requires **Node.js 22+** and **pnpm 10+**.

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000` (Simplified Chinese) or `http://localhost:3000/en` (English).

## Verification Gates

Run all checks locally before pushing:

```bash
pnpm run check
```

This executes:
1. `pnpm run check:secrets` — blocks leaked keys, phone numbers, hardcoded Cloudflare account IDs, and local absolute paths.
2. `pnpm run check:content` — validates MDX frontmatter, `verifiedAt` dates, and `meta.json` references.
3. `pnpm run typecheck` — strict TypeScript check (`tsc --noEmit`).
4. `pnpm run build` — full TanStack Start + Cloudflare Vite production build.

## Deploying to Cloudflare Workers

This repository intentionally omits personal Cloudflare `account_id` values so it can stay safely open-source.

1. **GitHub / Cloudflare Workers Builds (Recommended)**: Connect this repository in Cloudflare Dashboard → **Workers & Pages** → **Create** → build command `pnpm run build`, deploy command `npx wrangler deploy`, then bind custom domain `liangfei.dev`.
2. **CLI Deploy**:
   ```bash
   npx wrangler login
   pnpm run check:deploy
   pnpm run deploy
   ```

## Adding More Languages (`zh-TW`, `ja`, `ko`, ...)

UI translations and dynamic routing for Traditional Chinese (`zh-TW`), Japanese (`ja`), and Korean (`ko`) are already pre-wired in `src/lib/i18n.ts`:

1. Add `'zh-TW'`, `'ja'`, or `'ko'` to `ACTIVE_LANGUAGES` in `src/lib/i18n.ts`.
2. Add sibling `<page>.zh-TW.mdx`, `<page>.ja.mdx`, or `<page>.ko.mdx` files under `content/docs/`.
3. Untranslated pages automatically fall back to the default locale instead of returning 404.

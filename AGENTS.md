# AGENTS.md — `liangfei-dev`

Open-source bilingual AI practical playbook built with **Fumadocs 16 + TanStack Start + Cloudflare Workers** (MIT licensed).

## Commands

```bash
pnpm dev             # Local dev server (http://localhost:3000)
pnpm run check       # Secret scan + content check + tsc + Vite build
pnpm run check:deploy # Build + wrangler deploy --dry-run
pnpm run deploy      # Build + deploy to Cloudflare Workers
```

## Content & Multilingual Conventions

- All docs live under `content/docs/` using dot-locale files:
  - `<slug>.mdx` = Simplified Chinese (`zh`, default locale at `/`)
  - `<slug>.en.mdx` = English (`en`, served at `/en/...`)
  - `meta.json` / `meta.en.json` = localized sidebar ordering & group titles
- **Adding Traditional Chinese (`zh-TW`), Japanese (`ja`), or Korean (`ko`)**:
  1. Add the locale code to `ACTIVE_LANGUAGES` in `src/lib/i18n.ts` (UI dictionaries and routing are already pre-wired).
  2. Add sibling `<slug>.<locale>.mdx` and `meta.<locale>.json` files as translations are written (untranslated pages fall back gracefully to `zh`).
- Reusable agent skills live at `skills/<skill-name>/SKILL.md`.

## Hard Guardrails

1. **Public repo — zero private data**: Never commit `.env*`, `.dev.vars*`, API keys, personal phone numbers, personal emails, hardcoded Cloudflare `account_id`, or local `/Users/...` paths.
2. **Verify installed types before changing framework config**: Check `node_modules/*/dist/*.d.ts` rather than guessing APIs.
3. **Never ship unverified changes**: Run `pnpm run check` before committing.

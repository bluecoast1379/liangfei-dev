---
name: publish-ai-tip
description: Capture a practical AI tip, prompt, skill, or agent workflow from the current session into liangfei-dev as sanitized bilingual (zh/en) MDX docs and verify with secret, content, type, and build gates. Use when the user asks to record, publish, or update an AI trick in liangfei-dev. Do not use for unrelated coding tasks.
---

# Publish AI Tip to `liangfei-dev`

Turn a real-world discovery into a verified, bilingual entry in under 3 minutes.

## Workflow

1. **Choose the right lane**:
   - Quick bite-sized tip or gotcha → append to `content/docs/notes/index.mdx` and `content/docs/notes/index.en.mdx`.
   - Deep tool-specific tip → update or add a page under `content/docs/agents/`.
   - Reusable prompt template → add under `content/docs/prompts/`.
   - Portable agent skill → add `skills/<skill-name>/SKILL.md` AND document it under `content/docs/skills/`.
   - End-to-end delivery playbook → add under `content/docs/workflows/`.

2. **Write with high signal (both `zh` and `en`)**:
   - Every new page uses dot-locale pairing: `<slug>.mdx` (Simplified Chinese default) and `<slug>.en.mdx` (English).
   - If additional locales (`zh-TW`, `ja`, `ko`) are active in `src/lib/i18n.ts`, generate their sibling `.<locale>.mdx` files too.
   - Include standard frontmatter:
     ```yaml
     ---
     title: "Short concrete title"
     description: "One-line actionable summary"
     kind: tip # guide | tip | prompt | skill | workflow | comparison | about
     tools: ["claude-code"] # claude-code | codex | antigravity | grok-bot | prompts | skills | mcp
     tags: ["context"]
     status: verified # verified | experimental | deprecated
     verifiedAt: "YYYY-MM-DD"
     toolVersion: "Optional version note"
     ---
     ```
   - Structure the body around **Problem / When → Exact Action or Config → Anti-pattern / Boundary**.
   - If you created a new file, register its slug in the folder's `meta.json` and `meta.en.json`.

3. **Sanitize strictly before verification**:
   - Never include API keys, private tokens, personal phone numbers, personal emails, Cloudflare `account_id`, internal company domains, or local `/Users/...` absolute paths.

4. **Run mandatory gates**:
   ```bash
   pnpm run check
   ```
   Do not consider the entry ready until secret scan, content check, TypeScript typecheck, and Vite production build all pass with exit code `0`.

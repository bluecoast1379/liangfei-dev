import type { AppLocale } from '@/lib/i18n';

export interface PageMetaProps {
  locale: AppLocale;
  status?: 'verified' | 'experimental' | 'deprecated';
  verifiedAt?: string;
  toolVersion?: string;
  tools?: string[];
}

const TOOL_LABELS: Record<string, string> = {
  'claude-code': 'Claude Code',
  codex: 'Codex',
  antigravity: 'Antigravity',
  'grok-bot': 'Grok Bot',
  prompts: 'Prompts',
  skills: 'Skills',
  mcp: 'MCP',
};

const STATUS_CONFIG = {
  verified: {
    zh: '已实测',
    en: 'Verified',
    dotClass: 'bg-emerald-500',
  },
  experimental: {
    zh: '实验中',
    en: 'Experimental',
    dotClass: 'bg-amber-500',
  },
  deprecated: {
    zh: '已过时',
    en: 'Deprecated',
    dotClass: 'bg-rose-500',
  },
} as const;

export function PageMetaBar({
  locale,
  status,
  verifiedAt,
  toolVersion,
  tools,
}: PageMetaProps) {
  if (!status && !verifiedAt && !toolVersion && (!tools || tools.length === 0)) {
    return null;
  }

  const statusInfo = status ? STATUS_CONFIG[status] : undefined;
  const statusLabel = statusInfo ? (locale === 'en' ? statusInfo.en : statusInfo.zh) : undefined;

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-fd-muted-foreground -mt-2 mb-1">
      {statusInfo && statusLabel && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-secondary/50 px-2.5 py-0.5 font-medium text-fd-foreground">
          <span className={`size-1.5 rounded-full ${statusInfo.dotClass}`} />
          {statusLabel}
          {verifiedAt ? ` · ${verifiedAt}` : ''}
        </span>
      )}
      {!statusInfo && verifiedAt && (
        <span className="inline-flex items-center rounded-full border border-fd-border bg-fd-secondary/50 px-2.5 py-0.5">
          {verifiedAt}
        </span>
      )}
      {toolVersion && (
        <span className="inline-flex items-center rounded-full border border-fd-border px-2.5 py-0.5 font-mono">
          {toolVersion}
        </span>
      )}
      {tools?.map((tool) => (
        <span
          key={tool}
          className="inline-flex items-center rounded-full border border-fd-border bg-fd-card px-2.5 py-0.5"
        >
          {TOOL_LABELS[tool] ?? tool}
        </span>
      ))}
    </div>
  );
}

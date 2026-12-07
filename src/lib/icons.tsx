import {
  BookOpen,
  Bot,
  Compass,
  Cpu,
  FileText,
  GitBranch,
  Layers,
  MessageSquareCode,
  Rocket,
  Scale,
  Sparkles,
  Terminal,
  UserRound,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';
import { createElement, type ReactNode } from 'react';

const ICON_MAP = {
  BookOpen,
  Bot,
  Compass,
  Cpu,
  FileText,
  GitBranch,
  Layers,
  MessageSquareCode,
  Rocket,
  Scale,
  Sparkles,
  Terminal,
  UserRound,
  Workflow,
  Wrench,
  Zap,
} as const;

export function resolveIcon(icon?: string): ReactNode {
  if (!icon) return undefined;
  const Icon = ICON_MAP[icon as keyof typeof ICON_MAP];
  if (!Icon) return undefined;
  return createElement(Icon);
}

export const appName = 'liangfei.dev';
export const siteUrl = 'https://liangfei.dev';
export const docsRoute = '/';

export const siteMetadata = {
  zh: {
    title: 'liangfei.dev — AI 实战手册、Skills 与 Agent 工作流',
    description:
      '梁飞的开源 AI 使用技巧知识库：覆盖提示词工程、可安装 Skills，以及 Claude Code、Codex、Antigravity、Grok Bot 等 Agent 实战经验。',
  },
  en: {
    title: 'liangfei.dev — AI Practical Playbook, Skills & Agent Workflows',
    description:
      "Liang Fei's open-source AI field manual covering prompting patterns, reusable skills, and workflows for Claude Code, Codex, Antigravity, Grok Bot, and more.",
  },
} as const;

export const gitConfig = {
  user: 'bluecoast1379',
  repo: 'liangfei-dev',
  branch: 'main',
} as const;

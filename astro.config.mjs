// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const group = (label, dir, pages) => ({ label, items: pages.map((p) => `${dir}/${p}`) });

export default defineConfig({
  site: 'https://docs.arrowsterr.com',
  // Pages for features that left the app. Old links still land somewhere useful.
  redirects: {
    '/ai-visibility/sources': '/ai-visibility/prompts/',
    '/organic-research/rank-tracking': '/ai-visibility/analytics/',
  },
  integrations: [
    starlight({
      title: 'Arrowsterr Docs',
      description: 'Arrowsterr help center: track how ChatGPT, Claude, Gemini, Perplexity and Google AI talk about your brand, research keywords, and plan, write and publish content.',
      logo: { light: './src/assets/logo-light.svg', dark: './src/assets/logo-dark.svg', replacesTitle: true },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      social: [{ icon: 'external', label: 'Arrowsterr app', href: 'https://app.arrowsterr.com' }],
      head: [
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: 'link', attrs: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap' } },
      ],
      sidebar: [
        { label: 'Get started', items: ['index', ...['add-your-brand', 'first-prompts', 'read-your-results', 'connect-your-site', 'the-interface'].map((p) => `get-started/${p}`)] },
        group('AI Visibility', 'ai-visibility', ['prompts', 'analytics', 'competitors', 'ai-shopping', 'visitor-identification', 'alerts']),
        group('SEO Research', 'organic-research', ['research']),
        group('Content', 'content', ['content-plan', 'agentic-writer', 'import-drafts', 'publishing', 'brand-voice']),
        group('Zippie', 'zippie', ['zippie', 'knowledge', 'skills', 'automations']),
        group('Reports', 'reports', ['reports']),
        group('Workspace', 'workspace', ['plans-and-billing', 'team-and-roles']),
        { label: 'Integrations', collapsed: true, items: [{ autogenerate: { directory: 'integrations' } }] },
        { label: 'Recipes', collapsed: true, items: [{ autogenerate: { directory: 'recipes' } }] },
        group('Developers', 'developers', ['mcp', 'api']),
        { label: 'API reference', collapsed: true, items: [{ autogenerate: { directory: 'api-reference' } }] },
        { label: 'Reference', collapsed: true, items: [{ autogenerate: { directory: 'reference' } }] },
      ],
    }),
  ],
});

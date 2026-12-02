// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { sections } from './src/sections.mjs';

// LaTeX shortcuts available in every page.
// Note: inside $...$ a dollar sign can't be escaped, so use \sample
// instead of writing \xleftarrow{\$} by hand.
const macros = {
  '\\sample': '\\xleftarrow{\\$}',
  '\\F': '\\mathbb{F}',
  '\\Z': '\\mathbb{Z}',
  '\\N': '\\mathbb{N}',
  '\\Q': '\\mathbb{Q}',
  '\\R': '\\mathbb{R}',
  '\\G': '\\mathbb{G}',
  '\\negl': '\\mathsf{negl}',
};

// While the site lives at https://omibo.github.io/omibo.xyz/ it needs `base`.
// When you switch to the omibo.xyz domain: set `site` to 'https://omibo.xyz',
// delete the `base` line, and add public/CNAME containing `omibo.xyz`.
export default defineConfig({
  site: 'https://omibo.github.io',
  base: '/omibo.xyz',

  // Astro 7 defaults to the Sätteri Markdown engine, which does not run
  // remark/rehype plugins. The Unified processor keeps the standard
  // remark-math + rehype-katex pipeline for LaTeX ($...$ and $$...$$).
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { macros }]],
    }),
  },

  integrations: [
    starlight({
      title: 'omibo.xyz',
      description: 'Notes on cryptography, abstract algebra, and formal verification.',
      logo: { src: './src/assets/logo.svg', replacesTitle: false },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/omibo/omibo.xyz' },
      ],
      editLink: { baseUrl: 'https://github.com/omibo/omibo.xyz/edit/main/' },
      head: [
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Source+Serif+4:opsz,wght@8..60,400;8..60,500&display=swap',
          },
        },
      ],
      customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
      components: {
        // Section tabs in the top bar (desktop).
        SocialIcons: './src/components/overrides/SocialIcons.astro',
        // Section switcher at the top of the sidebar (mobile only).
        Sidebar: './src/components/overrides/Sidebar.astro',
        // Page title + description as a subtitle.
        PageTitle: './src/components/overrides/PageTitle.astro',
      },
      plugins: [
        // Each section ("topic") gets its own sidebar.
        starlightSidebarTopics(sections, { exclude: ['/'] }),
      ],
    }),
  ],
});

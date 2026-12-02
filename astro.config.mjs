// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightSidebarTopics from 'starlight-sidebar-topics';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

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
      rehypePlugins: [rehypeKatex],
    }),
  },

  integrations: [
    starlight({
      title: 'omibo.xyz',
      description: 'Notes on cryptography and formal verification.',
      logo: { src: './src/assets/logo.svg', replacesTitle: false },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/omibo/omibo.xyz' },
      ],
      editLink: { baseUrl: 'https://github.com/omibo/omibo.xyz/edit/main/' },
      customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
      plugins: [
        // Each top-level section ("topic") gets its own sidebar.
        // To add a section later: add a folder under src/content/docs/
        // and one more entry here.
        starlightSidebarTopics(
          [
            {
              label: 'Cryptography',
              link: '/cryptography/',
              icon: 'open-book',
              items: [
                'cryptography',
                {
                  label: 'Foundations',
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'cryptography/foundations' } }],
                },
                {
                  label: 'Signatures',
                  collapsed: true,
                  items: [
                    'cryptography/signatures/schnorr',
                    {
                      label: 'Aggregate signatures',
                      collapsed: true,
                      items: [{ autogenerate: { directory: 'cryptography/signatures/aggregate' } }],
                    },
                  ],
                },
              ],
            },
            {
              label: 'Formal Verification',
              link: '/formal-verification/',
              icon: 'approve-check',
              items: [
                'formal-verification',
                {
                  label: 'Lean 4 basics',
                  collapsed: true,
                  items: [{ autogenerate: { directory: 'formal-verification/lean-basics' } }],
                },
              ],
            },
          ],
          { exclude: ['/'] },
        ),
      ],
    }),
  ],
});

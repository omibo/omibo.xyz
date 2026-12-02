# omibo.xyz

Notes on cryptography and formal verification, built with
[Astro](https://astro.build) + [Starlight](https://starlight.astro.build).

Live at **https://omibo.github.io/omibo.xyz/** (later: https://omibo.xyz).
Every push to `main` rebuilds and redeploys the site through GitHub Actions.

## Run it locally

```bash
npm install      # once
npm run dev      # http://localhost:4321/omibo.xyz/ — live reload while you write
npm run build    # optional: the same build GitHub runs
```

## Where things live

```
src/content/docs/
├─ index.mdx                    home page
├─ cryptography/                section 1
│  ├─ index.md                  section overview
│  ├─ foundations/              collapsible group
│  └─ signatures/
│     ├─ schnorr.mdx
│     └─ aggregate/             nested collapsible group
└─ formal-verification/         section 2
   └─ lean-basics/
public/diagrams/                Excalidraw exports (SVG)
src/components/Figure.astro     <Figure> for diagrams
astro.config.mjs                sections, sidebar groups, site settings
```

## Writing a lesson

Create a `.md` file (or `.mdx` if you need components) in the right folder:

```md
---
title: Pedersen commitments
description: Perfectly hiding, computationally binding.
sidebar:
  order: 3          # optional: position within its group
---

Inline math $C = g^m h^r$ and display math:

$$
\Pr[\mathcal{A} \text{ wins}] \le \mathsf{negl}(\lambda)
$$

:::note[Definition]
Callouts: note, tip, caution, danger.
:::
```

Pages in an `autogenerate` folder appear in the sidebar automatically.
New **groups** (a new folder that should get its own dropdown with a nice
label) and new **sections** are added in `astro.config.mjs`.

### Links between lessons

While the site lives under `/omibo.xyz/`, write internal links as **relative**
paths, e.g. from `signatures/schnorr` to `foundations/discrete-log`:
`[discrete log](../../foundations/discrete-log/)`.

## Excalidraw diagrams

1. Draw in [excalidraw.com](https://excalidraw.com) (or the VS Code extension).
2. Export → **SVG**, turn on **Embed scene**, turn off **Background**.
3. Save it in `public/diagrams/`, e.g. `public/diagrams/pedersen.svg`.
4. In an `.mdx` lesson:

   ```mdx
   import Figure from '@/components/Figure.astro';

   <Figure src="/diagrams/pedersen.svg" alt="…" caption="…" width="560px" />
   ```

Because the scene is embedded, you can drag the SVG back into Excalidraw to
edit it later — one file is both the picture and the source.

## Moving to omibo.xyz

1. In `astro.config.mjs`: set `site: 'https://omibo.xyz'` and delete `base`.
2. Add `public/CNAME` containing `omibo.xyz`.
3. Point the domain's DNS at GitHub Pages and set it under
   Settings → Pages → Custom domain.

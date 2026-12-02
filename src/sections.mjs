// The site's top-level sections. This one list drives both the sidebar
// (via starlight-sidebar-topics) and the section tabs in the top bar.
//
// To add a section: create src/content/docs/<slug>/index.md, then add an
// entry here. To add a collapsible group inside a section: create a folder
// and add an item like
//   { label: 'Name', collapsed: true, items: [{ autogenerate: { directory: '<slug>/<folder>' } }] }
//
// `link` is written WITHOUT the /omibo.xyz base; the tabs add it themselves.

export const sections = [
  {
    label: 'Cryptography',
    link: '/cryptography/',
    items: [
      'cryptography',
      {
        label: 'Foundations',
        collapsed: true,
        items: [{ autogenerate: { directory: 'cryptography/foundations' } }],
      },
      {
        label: 'Commitments',
        collapsed: true,
        items: [{ autogenerate: { directory: 'cryptography/commitments' } }],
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
    label: 'Abstract Algebra',
    link: '/abstract-algebra/',
    items: [
      'abstract-algebra',
      {
        label: 'Structures',
        collapsed: true,
        items: [{ autogenerate: { directory: 'abstract-algebra/structures' } }],
      },
    ],
  },
  {
    label: 'Formal Verification',
    link: '/formal-verification/',
    items: [
      'formal-verification',
      {
        label: 'Lean 4 basics',
        collapsed: true,
        items: [{ autogenerate: { directory: 'formal-verification/lean-basics' } }],
      },
      {
        label: 'Verified cryptography',
        collapsed: true,
        items: [{ autogenerate: { directory: 'formal-verification/verified-crypto' } }],
      },
    ],
  },
];

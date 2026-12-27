// The site's top-level sections. This one list drives both the sidebar
// (via starlight-sidebar-topics) and the section tabs in the top bar.
//
// To add a section: create src/content/docs/<slug>/index.md, then add an
// entry here. To add a collapsible group inside a section: create a folder
// and add an item with group('Name', '<slug>/<folder>').
//
// `link` is written WITHOUT the /omibo.xyz base; the tabs add it themselves.

const group = (label, directory) => ({
  label,
  collapsed: true,
  items: [{ autogenerate: { directory } }],
});

export const sections = [
  {
    label: 'Abstract Algebra',
    link: '/abstract-algebra/',
    items: [
      'abstract-algebra',
      group('Preliminaries', 'abstract-algebra/preliminaries'),
      group('Group', 'abstract-algebra/group'),
      group('Ring', 'abstract-algebra/ring'),
      group('Integral Domain', 'abstract-algebra/integral-domain'),
      group('Field', 'abstract-algebra/field'),
      group('Vector Space', 'abstract-algebra/vector-space'),
      'abstract-algebra/references',
    ],
  },
  {
    label: 'Cryptography',
    link: '/cryptography/',
    items: [
      'cryptography',
      group('Signature Schemes', 'cryptography/signature-schemes'),
      group('SNARKs', 'cryptography/snarks'),
      group('PCSs', 'cryptography/pcs'),
      group('zkVMs', 'cryptography/zkvms'),
    ],
  },
  {
    label: 'Formal Verification',
    link: '/formal-verification/',
    items: [
      'formal-verification',
      group('Lean 4 basics', 'formal-verification/lean-basics'),
      group('Verified cryptography', 'formal-verification/verified-crypto'),
    ],
  },
];

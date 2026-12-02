---
title: Tactics
description: Building proofs step by step instead of writing proof terms by hand.
sidebar:
  order: 2
---

A `by` block switches from writing a term to giving **tactics**, each of
which transforms the current goal.

```lean
example (p q : Prop) (hp : p) (hq : q) : q ∧ p := by
  constructor   -- split the goal into `q` and `p`
  · exact hq
  · exact hp
```

## Common tactics

| Tactic | What it does |
|---|---|
| `intro h` | move a hypothesis from the goal into context |
| `exact t` | close the goal with term `t` |
| `rw [h]` | rewrite the goal using equation `h` |
| `simp` | simplify with the simp lemma set |
| `omega` | decide linear arithmetic over $\N$ and $\Z$ |

:::caution[TODO]
Add: `apply`, `cases`, `induction`, and reading the goal view in VS Code.
:::

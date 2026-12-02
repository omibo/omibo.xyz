---
title: Types and terms
description: Propositions as types, proofs as terms.
sidebar:
  order: 1
---

In Lean, a proof of a proposition $P$ is a term whose type is $P$.

```lean
-- A proof term written by hand
example (p q : Prop) (hp : p) (hq : q) : p ∧ q := ⟨hp, hq⟩

-- The same idea, with a tactic doing the work
theorem add_comm' (a b : ℕ) : a + b = b + a := by
  omega
```

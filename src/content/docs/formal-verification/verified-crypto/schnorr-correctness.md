---
title: Schnorr correctness
description: Proving in Lean that honest Schnorr signatures always verify.
sidebar:
  order: 1
---

**Statement.** For the [Schnorr protocol](../../../cryptography/signatures/schnorr/),
if $s = r + c\,x$ then $g^{s} = R \cdot X^{c}$ where $R = g^{r}$ and $X = g^{x}$.

```lean
theorem schnorr_correct {G : Type*} [Monoid G]
    (g : G) (x r c : ℕ) :
    g ^ (r + c * x) = g ^ r * (g ^ x) ^ c := by
  rw [pow_add, ← pow_mul, mul_comm x c]
```

## How the proof works

1. `pow_add` splits $g^{r + cx}$ into $g^{r} \cdot g^{cx}$.
2. `← pow_mul` turns $(g^{x})^{c}$ into $g^{xc}$.
3. `mul_comm x c` makes both exponents $cx$, and the goal closes.

:::caution[TODO]
State it over `ZMod q` exponents, and move on to special soundness.
:::

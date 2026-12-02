---
title: Discrete logarithm
description: The hardness assumption behind Schnorr signatures.
sidebar:
  order: 2
---

Given $g$ and $X = g^{x}$, the **discrete logarithm problem** asks for $x$.

:::note[Assumption (DL)]
For every efficient adversary $\mathcal{A}$,

$$
\Pr\left[\, x \xleftarrow{\$} \mathbb{Z}_q;\ x' \leftarrow \mathcal{A}(g, g^{x}) \;:\; x' = x \,\right] \le \mathsf{negl}(\lambda).
$$
:::

Easy in $(\mathbb{Z}_q, +)$, believed hard in well-chosen elliptic-curve groups.

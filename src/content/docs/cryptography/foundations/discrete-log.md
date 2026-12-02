---
title: Discrete logarithm
description: The hardness assumption behind Schnorr signatures and Pedersen commitments.
sidebar:
  order: 2
---

Given $g$ and $X = g^{x}$, the **discrete logarithm problem** asks for $x$.

:::note[Definition (DL assumption)]
For every efficient adversary $\mathcal{A}$,

$$
\Pr\left[\, x \sample \Z_q;\ x' \leftarrow \mathcal{A}(g, g^{x}) \;:\; x' = x \,\right] \le \negl(\lambda).
$$
:::

Easy in $(\Z_q, +)$, believed hard in well-chosen elliptic-curve groups.

:::caution[TODO]
Add CDH and DDH, and how they relate to DL.
:::

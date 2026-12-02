---
title: Hash functions
description: Collision resistance, preimage resistance, and the random oracle model.
sidebar:
  order: 3
---

A hash function maps arbitrary-length input to a fixed-length digest:
$H : \{0,1\}^{*} \to \{0,1\}^{n}$.

:::note[Definition (Collision resistance)]
For every efficient $\mathcal{A}$,

$$
\Pr\left[\, (m, m') \leftarrow \mathcal{A}(1^{\lambda}) \;:\; m \ne m' \,\wedge\, H(m) = H(m') \,\right] \le \negl(\lambda).
$$
:::

## Properties

- **Preimage resistance** — given $y$, hard to find $m$ with $H(m) = y$.
- **Second-preimage resistance** — given $m$, hard to find $m' \ne m$ with $H(m') = H(m)$.
- **Collision resistance** — hard to find any $m \ne m'$ with $H(m) = H(m')$.

:::caution[TODO]
Add: the random oracle model, and where Fiat–Shamir relies on it.
:::

## References

- *Add references here.*

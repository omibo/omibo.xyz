---
title: Pedersen commitments
description: Perfectly hiding, computationally binding commitments to elements of Z_q.
sidebar:
  order: 1
---

A commitment lets you fix a value now and reveal it later, without the value
leaking in between and without being able to change it.

## Setup

Two generators $g, h \in \G$ such that nobody knows $\log_g h$.

:::note[Definition (Pedersen commitment)]
To commit to $m \in \Z_q$, sample $r \sample \Z_q$ and output

$$
C = g^{m} h^{r}.
$$

To open, reveal $(m, r)$; the verifier checks $C \stackrel{?}{=} g^{m} h^{r}$.
:::

## Properties

:::tip[Theorem]
Pedersen commitments are **perfectly hiding** and **computationally binding**
under the [discrete log](../../foundations/discrete-log/) assumption.
:::

- **Homomorphic:** $C(m_1, r_1) \cdot C(m_2, r_2) = C(m_1 + m_2,\ r_1 + r_2)$.

:::caution[TODO]
Write out the binding proof: two openings of the same $C$ give $\log_g h$.
:::

## References

- *Add references here.*

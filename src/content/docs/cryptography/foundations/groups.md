---
title: Groups
description: The cyclic groups used throughout these notes.
sidebar:
  order: 1
---

A **group** $(\mathbb{G}, \cdot)$ is a set with an associative operation, an
identity element $1$, and an inverse for every element.

A group is **cyclic** if a single element $g$ generates it:

$$
\mathbb{G} = \langle g \rangle = \{\, g^0, g^1, \dots, g^{q-1} \,\}.
$$

When $|\mathbb{G}| = q$ is prime, every element except $1$ is a generator, and
exponents live naturally in $\mathbb{Z}_q$:

$$
g^{a} \cdot g^{b} = g^{(a + b) \bmod q}.
$$

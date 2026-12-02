---
title: Field
description: A set where you can add, subtract, multiply, and divide by anything nonzero.
sidebar:
  order: 2
---

:::note[Definition (Field)]
A **field** is a triple $(F, +, \cdot)$ such that

1. $(F, +)$ is an abelian [group](../group/) with identity $0$.
2. $(F \setminus \{0\}, \cdot)$ is an abelian group with identity $1 \ne 0$.
3. **Distributivity:** $a \cdot (b + c) = a \cdot b + a \cdot c$ for all $a, b, c \in F$.
:::

## Examples

- $\Q$, $\R$, $\mathbb{C}$ — infinite fields.
- $\F_p = \Z_p$ for a prime $p$ — the prime field with $p$ elements.
- $\F_{2^k}$ — binary fields, built as $\F_2[X] / (f(X))$ for an irreducible $f$ of degree $k$.

## Non-examples

- $\Z$ — $2$ has no multiplicative inverse.
- $\Z_6$ — $2 \cdot 3 = 0$, so $2$ has no inverse (zero divisors).

## Basic facts

:::tip[Theorem]
Every finite field has $p^{k}$ elements for some prime $p$ and $k \ge 1$, and for
each such $p^{k}$ there is exactly one field up to isomorphism, written $\F_{p^k}$.
:::

- The **characteristic** of $F$ is the smallest $n > 0$ with $\underbrace{1 + \cdots + 1}_{n} = 0$ (or $0$ if none). For $\F_{p^k}$ it is $p$.

:::caution[TODO]
Add: extension fields, the multiplicative group $\F_q^{*}$ is cyclic, irreducible polynomials.
:::

## In cryptography

Elliptic curves are defined over $\F_p$; many proof systems work over large
prime fields or binary fields $\F_{2^k}$.

---
title: Group
description: A set with one associative operation, an identity, and inverses.
sidebar:
  order: 1
---

:::note[Definition (Group)]
A **group** is a pair $(G, \cdot)$ of a set $G$ and a binary operation
$\cdot : G \times G \to G$ such that

1. **Associativity:** $(a \cdot b) \cdot c = a \cdot (b \cdot c)$ for all $a, b, c \in G$.
2. **Identity:** there is $e \in G$ with $e \cdot a = a \cdot e = a$ for all $a \in G$.
3. **Inverses:** for every $a \in G$ there is $a^{-1} \in G$ with $a \cdot a^{-1} = a^{-1} \cdot a = e$.

The group is **abelian** (commutative) if also $a \cdot b = b \cdot a$ for all $a, b$.
:::

## Examples

- $(\Z, +)$ — identity $0$, inverse $-a$. Abelian, infinite.
- $(\Z_n, +)$ — integers mod $n$. Abelian, order $n$.
- $(\Z_p^{*}, \cdot)$ — nonzero integers mod a prime $p$. Abelian, order $p - 1$.

## Non-examples

- $(\N, +)$ — no inverses.
- $(\Z, \cdot)$ — $2$ has no multiplicative inverse in $\Z$.

## Basic facts

:::tip[Theorem (Lagrange)]
If $H$ is a subgroup of a finite group $G$, then $|H|$ divides $|G|$.
:::

:::caution[TODO]
Add: subgroups, cyclic groups and generators, order of an element, proof of Lagrange.
:::

## In cryptography

Discrete-log-based schemes work in a cyclic group $\G$ of prime order — see
[Groups in cryptography](../../../cryptography/foundations/groups/).

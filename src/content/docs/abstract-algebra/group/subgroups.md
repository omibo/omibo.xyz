---
title: Subgroups
description: Smaller groups inside a group, and quick ways to recognize them.
sidebar:
  order: 2
---

## Motivation

Some groups contain smaller groups. The even integers sit inside $\Z$: adding
two even integers gives an even integer, $0$ is even, and the negative of an
even integer is even. So the even integers form a group of their own, under the
same addition.

These smaller groups are worth studying for two reasons. They reveal the
structure of the larger group, and they let us work in the part of it that has
the properties we need. In cryptography, for example, one often works in a
prime-order subgroup of a larger group.

Not every subset qualifies. The odd integers do not form a group under addition,
since $1 + 1 = 2$ is not odd.

## Definition

:::note[Definition (Subgroup)]
Let $G$ be a [group](../definition/). A subset $H \subseteq G$ is a **subgroup**
of $G$, written $H \le G$, if $H$ is itself a group under the operation of $G$.
:::

The operation must be the same one. For example, $\Z_n = \{0, \dots, n-1\}$ is a
subset of $\Z$ but not a subgroup of it, because $\Z_n$ uses addition modulo $n$.

## Trivial and proper subgroups

Every group $G$ has two subgroups that come for free: $\{e\}$ and $G$ itself.
The following terms set them apart from the more informative ones.

:::note[Definition (Trivial and proper subgroups)]
Let $H$ be a subgroup of $G$.

- $H$ is the **trivial subgroup** if $H = \{e\}$. Otherwise it is
  **nontrivial**.
- $H$ is a **proper subgroup**, written $H < G$, if $H \ne G$.
:::

For example, the even integers are a proper, nontrivial subgroup of $\Z$.

## Subgroup tests

To show that $H$ is a subgroup, we could check every group axiom again. This is
more work than necessary. Associativity holds automatically, because it holds
for all elements of $G$. The tests below reduce the rest to one or two
conditions.

In each test $H$ must be **nonempty**. The usual way to check this is to show
that $e \in H$.

:::tip[Theorem (One-step subgroup test)]
Let $G$ be a group and $H$ a nonempty subset of $G$. If $ab^{-1} \in H$ for all
$a, b \in H$, then $H$ is a subgroup of $G$.

In additive notation, the condition is $a - b \in H$ for all $a, b \in H$.
:::

This single condition contains everything. Taking $a = b$ gives the identity,
taking $a = e$ gives inverses, and closure follows from
$ab = a(b^{-1})^{-1}$.

**Example.** Let $H = \{\, 2k \mid k \in \Z \,\} \subseteq \Z$. It is nonempty,
since $0 \in H$. For $2k, 2m \in H$ we have $2k - 2m = 2(k - m) \in H$. So $H$
is a subgroup of $\Z$.

Sometimes it is easier to check closure and inverses separately.

:::tip[Theorem (Two-step subgroup test)]
Let $G$ be a group and $H$ a nonempty subset of $G$. Then $H$ is a subgroup of
$G$ if both of the following hold:

1. **Closure:** $ab \in H$ for all $a, b \in H$.
2. **Inverses:** $a^{-1} \in H$ for all $a \in H$.
:::

For a finite subset, even the inverses are automatic. The powers
$a, a^2, a^3, \dots$ all stay in $H$, so they must eventually repeat. By
cancellation, some positive power of $a$ equals $e$, and the power just before
it is $a^{-1}$.

:::tip[Theorem (Finite subgroup test)]
Let $G$ be a group and $H$ a nonempty **finite** subset of $G$. If $ab \in H$
for all $a, b \in H$, then $H$ is a subgroup of $G$.
:::

:::danger[Finiteness is required]
The positive integers are a nonempty subset of $\Z$ and closed under addition,
but they are not a subgroup: they contain neither $0$ nor any inverses.
:::

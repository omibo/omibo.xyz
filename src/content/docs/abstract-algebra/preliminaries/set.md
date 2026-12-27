---
title: Set
description: Collections of elements, and the notation used to describe them.
sidebar:
  order: 1
---

## Motivation

Every structure in abstract algebra starts with a collection of objects:
numbers, matrices, points on a curve. To state a rule about all of them at
once, we first need a precise way to say which objects belong to the
collection and which do not.

## Definition

:::note[Definition (Set)]
A **set** is a collection of distinct elements. The order in which the elements
are listed does not matter.
:::

For example, $\{1, 2, 3\}$ and $\{3, 1, 2\}$ are the same set.

:::note[Definition (Membership)]
If $a$ is an element of the set $A$, we write $a \in A$. If it is not, we write
$a \notin A$.
:::

For example, $2 \in \{1, 2, 3\}$ and $5 \notin \{1, 2, 3\}$.

## Notation

There are two common ways to write a set.

- **Listing the elements:** $A = \{0, 2, 4, 6, 8\}$.
- **Set-builder notation**, which gives the condition an element must satisfy:
  $$
  A = \{\, x \in \Z \mid 0 \le x < 10 \text{ and } x \text{ is even} \,\}.
  $$
  The bar $\mid$ is read "such that". Some texts write a colon instead.

These sets appear often enough to have their own symbols:

| Symbol | Set |
|---|---|
| $\N$ | natural numbers |
| $\Z$ | integers |
| $\Q$ | rational numbers |
| $\R$ | real numbers |

The number of elements in a finite set $A$ is written $\lvert A \rvert$. For
example, $\lvert \{0, 2, 4, 6, 8\} \rvert = 5$.

## Subsets

:::note[Definition (Subset)]
A set $A$ is a **subset** of a set $B$, written $A \subseteq B$, if every
element of $A$ is also an element of $B$:

$$
A \subseteq B \iff \text{for all } x,\ x \in A \text{ implies } x \in B.
$$

If $A \subseteq B$ and $A \ne B$, then $A$ is a **proper subset** of $B$,
written $A \subsetneq B$.
:::

For example, $\N \subsetneq \Z \subsetneq \Q \subsetneq \R$.

Two sets are **equal** when they have the same elements. Equivalently,

$$
A = B \iff A \subseteq B \text{ and } B \subseteq A.
$$

This is the usual way to prove that two sets are equal: show each inclusion
separately.

:::danger[Elements and subsets are different]
The symbol $\in$ relates an element to a set, and $\subseteq$ relates a set to
a set. So $1 \in \{1, 2\}$ and $\{1\} \subseteq \{1, 2\}$ are true, but
$\{1\} \in \{1, 2\}$ is false.
:::

## The empty set

:::note[Definition (Empty set)]
The **empty set**, written $\emptyset$ or $\{\}$, is the set with no elements.
:::

The empty set is a subset of every set: it has no element that could violate
the definition of a subset.

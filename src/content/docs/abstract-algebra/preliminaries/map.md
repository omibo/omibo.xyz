---
title: Map
description: Functions between sets, and when they are one-to-one, onto, or both.
sidebar:
  order: 2
---

## Motivation

A [set](../set/) on its own is static. Maps let us relate one set to another.
They serve two purposes in algebra:

- **Operations are maps.** Addition takes a pair of integers and returns an
  integer.
- **Comparisons are maps.** To claim that two structures are "the same", we need
  a map that matches their elements perfectly. The properties below make
  "perfectly" precise.

## Definition

:::note[Definition (Map, function)]
Let $A$ and $B$ be sets. A **map**, or **function**, $f : A \to B$ is a rule
that assigns to each element $a \in A$ exactly one element $f(a) \in B$.

- $A$ is the **domain** of $f$.
- $B$ is the **codomain** of $f$.
- $f(A) = \{\, f(a) \mid a \in A \,\} \subseteq B$ is the **image** of $f$.
:::

We write $a \mapsto f(a)$ to describe the rule. For example, $f : \Z \to \Z$
with $x \mapsto 2x$ sends $3$ to $6$. Its codomain is $\Z$, but its image is
only the even integers.

Every input must have an output, and only one. But two inputs may share an
output, and some elements of $B$ may never be reached. The next two definitions
rule out these two cases.

## One-to-one

:::note[Definition (One-to-one, injective)]
A map $f : A \to B$ is **one-to-one**, or **injective**, if distinct inputs have
distinct outputs. That is, for all $a_1, a_2 \in A$,

$$
f(a_1) = f(a_2) \implies a_1 = a_2.
$$
:::

An injective map loses no information: the output determines the input.

## Onto

:::note[Definition (Onto, surjective)]
A map $f : A \to B$ is **onto**, or **surjective**, if every element of $B$ is
the output of some input. That is, for every $b \in B$ there exists $a \in A$
with $f(a) = b$. Equivalently, $f(A) = B$.
:::

A surjective map misses nothing in the codomain.

## Bijection

:::note[Definition (Bijection)]
A map $f : A \to B$ is a **bijection** if it is both one-to-one and onto.
Equivalently, for every $b \in B$ there is exactly one $a \in A$ with
$f(a) = b$.
:::

A bijection pairs the elements of $A$ and $B$ with none left over, so it can be
reversed: the **inverse map** $f^{-1} : B \to A$ sends each $b$ to the unique
$a$ with $f(a) = b$. In particular, if $A$ and $B$ are finite and there is a
bijection between them, then $\lvert A \rvert = \lvert B \rvert$.

## Examples

| Map | One-to-one | Onto |
|---|---|---|
| $\Z \to \Z,\ x \mapsto x + 1$ | yes | yes |
| $\Z \to \Z,\ x \mapsto 2x$ | yes | no: $1$ is never reached |
| $\R \to \{\, y \in \R \mid y \ge 0 \,\},\ x \mapsto x^2$ | no: $f(-1) = f(1)$ | yes |
| $\R \to \R,\ x \mapsto x^2$ | no: $f(-1) = f(1)$ | no: $-1$ is never reached |

The last two rows use the same rule. Whether a map is onto depends on its
codomain, not only on its formula.

---
title: Definition and Main Theorems
description: What a group is, why its axioms are the right ones, and what follows from them.
sidebar:
  order: 1
---

## Motivation

What is the minimum we need in order to solve an equation? Take $3 + x = 7$
over the integers and write out every step:

$$
\begin{aligned}
3 + x &= 7 \\
(-3) + (3 + x) &= (-3) + 7 && \text{$3$ has an inverse, $-3$} \\
((-3) + 3) + x &= 4 && \text{associativity} \\
0 + x &= 4 && \text{inverses cancel to $0$} \\
x &= 4 && \text{$0$ is the identity}
\end{aligned}
$$

We used four things:

1. **Closure:** adding two integers gives an integer.
2. **Associativity:** we may regroup the terms.
3. **Identity:** there is an element, $0$, that changes nothing.
4. **Inverses:** every element can be undone.

Nothing here depends on the elements being integers or on the operation being
addition. A **group** is any set with an operation that has these four
properties, so in any group the equation $a \cdot x = b$ can be solved the same
way.

## Definition

:::note[Definition (Binary operation)]
A **binary operation** on a set $G$ is a [map](../../preliminaries/map/)
$\cdot : G \times G \to G$, where $G \times G$ is the set of ordered pairs of
elements of $G$. We write $a \cdot b$ for the image of $(a, b)$.
:::

Closure is built into this definition, because the codomain is $G$.

:::note[Definition (Group)]
A **group** $(G, \cdot)$ is a set $G$ with a binary operation $\cdot$ on $G$
such that:

1. **Associativity:** $(a \cdot b) \cdot c = a \cdot (b \cdot c)$ for all
   $a, b, c \in G$.
2. **Identity:** there exists $e \in G$ such that $e \cdot a = a \cdot e = a$
   for all $a \in G$.
3. **Inverse:** for each $a \in G$ there exists $b \in G$ such that
   $a \cdot b = b \cdot a = e$.
:::

The order of the operands matters: in general, $a \cdot b \ne b \cdot a$.

:::note[Definition (Abelian group)]
A group $G$ is **abelian**, or **commutative**, if $a \cdot b = b \cdot a$ for
all $a, b \in G$.
:::

**Examples**

- $(\Z, +)$ is an abelian group with identity $0$.
- $\Z_n = \{0, 1, \dots, n-1\}$ with addition modulo $n$ is an abelian group.
- The nonzero real numbers with multiplication form an abelian group with
  identity $1$.
- The invertible $2 \times 2$ real matrices with matrix multiplication form a
  group that is not abelian.

**Non-examples**

- $(\Z, \cdot)$ is not a group: $2$ has no multiplicative inverse in $\Z$.
- $(\Z, -)$ is not a group: subtraction is not associative.

## Additive and multiplicative notation

The same definition is written in two styles. The choice changes only the
symbols, not the mathematics.

| | Multiplicative | Additive |
|---|---|---|
| Operation | $a \cdot b$ or $ab$ | $a + b$ |
| Identity | $e$ or $1$ | $0$ |
| Inverse of $a$ | $a^{-1}$ | $-a$ |
| $a$ combined with itself $n$ times | $a^n$ | $na$ |
| Combining with an inverse | $ab^{-1}$ | $a - b$ |

Here $n$ is a positive integer. We extend the notation to all integers by
setting $a^0 = e$ and $a^{-n} = (a^{-1})^n$. The usual laws
$a^i a^j = a^{i+j}$ and $(a^i)^j = a^{ij}$ then hold for all $i, j \in \Z$.

Additive notation is normally reserved for abelian groups. Multiplicative
notation is used for groups in general, and in the theorems below.

:::danger[Notation is only notation]
In additive notation, $na$ means $a + a + \dots + a$. It is not a product of two
group elements: $n$ is an integer and need not belong to $G$. Likewise, $a^n$ in
a multiplicative group need not involve multiplication of numbers.
:::

## Main theorems

The definition says that an identity and inverses exist. It does not say that
there is only one of each. The first two theorems settle this, and so justify
writing *the* identity $e$ and *the* inverse $a^{-1}$.

:::tip[Theorem (Uniqueness of the identity)]
A group $G$ has exactly one identity element.
:::

:::tip[Theorem (Uniqueness of inverses)]
Let $G$ be a group. Each $a \in G$ has exactly one inverse in $G$.
:::

Next, we want to simplify equations by removing a common factor from both
sides, as we do with numbers.

:::tip[Theorem (Cancellation)]
Let $G$ be a group and $a, b, c \in G$.

- **Left cancellation:** if $ab = ac$, then $b = c$.
- **Right cancellation:** if $ba = ca$, then $b = c$.
:::

The common factor must be on the same side. In a non-abelian group, $ab = ca$
need not imply $b = c$.

Finally, how do we undo two operations performed one after the other? You put
on your socks and then your shoes. To undo this, you take off your shoes first
and then your socks. The order reverses.

:::tip[Theorem (Socks-Shoes)]
Let $G$ be a group. For all $a, b \in G$,

$$
(ab)^{-1} = b^{-1} a^{-1}.
$$
:::

## Order

Two different quantities are called "order". One measures the size of the whole
group. The other measures how many times an element must be combined with itself
before it returns to the identity.

:::note[Definition (Order of a group)]
The **order** of a group $G$, written $\lvert G \rvert$, is the number of
elements in $G$. If $G$ has infinitely many elements, it has **infinite order**.
:::

:::note[Definition (Order of an element)]
Let $G$ be a group and $a \in G$. The **order** of $a$, written
$\lvert a \rvert$, is the smallest positive integer $n$ such that $a^n = e$. If
no such integer exists, $a$ has **infinite order**.
:::

In additive notation, the condition $a^n = e$ becomes $na = 0$.

**Example.** The group $\Z_6$ has order $6$. In it, the element $2$ has order
$3$, because $2 \ne 0$, $2 + 2 = 4 \ne 0$, and $2 + 2 + 2 = 6 \equiv 0 \pmod 6$.
In $\Z$, every element except $0$ has infinite order.

In every group, the identity is the only element of order $1$.

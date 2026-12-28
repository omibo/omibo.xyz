---
title: Properties of Integers
description: Division with remainder, and the greatest common divisor.
sidebar:
  order: 2
---

## Motivation

Many proofs about groups come down to facts about integers. When we ask whether
two powers of an element are equal, or how large a subgroup is, the answer
usually involves dividing one integer by another and looking at the remainder.
This section collects the facts we will need later.

## Well-ordering principle

:::note[Axiom (Well-ordering principle)]
Every nonempty set of positive integers contains a smallest element.
:::

We take this principle as given and do not prove it (do not know if it can be proven).
The principle is useful because it turns "there is at least one" into "there is
a smallest one". Both proofs below use it this way.

## Division

:::note[Definition (Divides)]
Let $a, b \in \Z$. We say that $b$ **divides** $a$, written $b \mid a$, if there
exists $k \in \Z$ such that $a = bk$. In that case, $b$ is a **divisor** of $a$.
:::

When $b$ does not divide $a$, something is left over. The next theorem says that
this remainder always exists, is smaller than $b$, and is unique.

:::tip[Theorem (Division algorithm)]
Let $a, b \in \Z$ with $b > 0$. There exist unique integers $q$ and $r$ such that

$$
a = bq + r \qquad \text{and} \qquad 0 \le r < b.
$$
:::

We call $q$ the **quotient** and $r$ the **remainder**. For example, for
$a = 17$ and $b = 5$ we have $17 = 5 \cdot 3 + 2$. For $a = -17$ we have
$-17 = 5 \cdot (-4) + 3$, since the remainder cannot be negative.

<details>
<summary>Proof</summary>

**Existence.** Consider the set

$$
S = \{\, a - bq \mid q \in \Z \text{ and } a - bq \ge 0 \,\}.
$$

If $0 \in S$, then $a = bq$ for some $q$, and we can take $r = 0$.

Now suppose $0 \notin S$, so that $S$ contains only positive integers. It is
nonempty: if $a \ge 0$, take $q = 0$ to get $a \in S$. If $a < 0$, take $q = a$
to get $a - ba = a(1 - b) \in S$, which is nonnegative because $a < 0$ and
$1 - b \le 0$.

By the well-ordering principle, $S$ has a smallest element $r = a - bq$. We
claim that $r < b$. Suppose instead that $r \ge b$. Then

$$
r - b = a - bq - b = a - b(q + 1) \ge 0,
$$

so $r - b \in S$. But $r - b < r$, which contradicts the choice of $r$ as the
smallest element. Hence $0 < r < b$.

**Uniqueness.** Suppose $a = bq + r = bq' + r'$ with $0 \le r < b$ and
$0 \le r' < b$. Then

$$
b(q' - q) = r - r',
$$

so $b$ divides $r - r'$. But $-b < r - r' < b$, and the only multiple of $b$ in
this range is $0$. Therefore $r = r'$. It follows that $b(q' - q) = 0$, and since
$b \ne 0$, also $q = q'$. $\blacksquare$

</details>

## Greatest common divisor

:::note[Definition (Greatest common divisor)]
Let $a, b \in \Z$, not both zero. The **greatest common divisor** of $a$ and $b$,
written $\gcd(a, b)$, is the largest integer that divides both $a$ and $b$. If
$\gcd(a, b) = 1$, then $a$ and $b$ are **relatively prime**, or **coprime**.
:::

For example, $\gcd(12, 18) = 6$, and $8$ and $15$ are relatively prime.

The definition describes the gcd through divisors. In proofs, it is often more
useful to write it as a combination of $a$ and $b$ themselves. The next theorem,
also known as **Bézout's identity**, says that this is always possible.

:::tip[Theorem (GCD as a linear combination)]
Let $a, b \in \Z$, not both zero. There exist $s, t \in \Z$ such that

$$
\gcd(a, b) = as + bt.
$$

Moreover, $\gcd(a, b)$ is the smallest positive integer of this form.
:::

For example, $\gcd(12, 18) = 6 = 12 \cdot (-1) + 18 \cdot 1$. The integers $s$
and $t$ are not unique: $6 = 12 \cdot 2 + 18 \cdot (-1)$ as well.

<details>
<summary>Proof</summary>

Consider the set of all positive linear combinations of $a$ and $b$:

$$
S = \{\, am + bn \mid m, n \in \Z \text{ and } am + bn > 0 \,\}.
$$

It is nonempty, because $a \cdot a + b \cdot b > 0$ when $a$ and $b$ are not both
zero. By the well-ordering principle, $S$ has a smallest element
$d = as + bt$. We show that $d = \gcd(a, b)$.

**$d$ divides both $a$ and $b$.** By the division algorithm, $a = dq + r$ with
$0 \le r < d$. Then

$$
r = a - dq = a - (as + bt)q = a(1 - sq) + b(-tq),
$$

so $r$ is also a linear combination of $a$ and $b$. If $r > 0$, then $r \in S$
and $r < d$, which contradicts the choice of $d$ as the smallest element. So
$r = 0$, and $d$ divides $a$. The same argument with $b$ in place of $a$ shows
that $d$ divides $b$.

**$d$ is the largest common divisor.** Let $d'$ be any positive common divisor of
$a$ and $b$, and write $a = d'h$ and $b = d'k$. Then

$$
d = as + bt = d'(hs + kt),
$$

so $d'$ divides $d$. Since both are positive, $d' \le d$. $\blacksquare$

</details>

The last step of the proof shows slightly more than we asked for: every common
divisor of $a$ and $b$ divides $\gcd(a, b)$.

The case $\gcd(a, b) = 1$ appears most often. Since $1$ is the smallest positive
integer, the theorem gives a simple test: $a$ and $b$ are relatively prime if and
only if $as + bt = 1$ for some $s, t \in \Z$.

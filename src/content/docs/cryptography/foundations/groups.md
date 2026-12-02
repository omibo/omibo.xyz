---
title: Groups in cryptography
description: Which groups we actually compute in, and why.
sidebar:
  order: 1
---

The definition of a group lives in
[Abstract Algebra → Group](../../../abstract-algebra/structures/group/). This
page is about the groups cryptographers pick.

## What we want from a group

- Prime order $q$, so every non-identity element generates $\G$.
- Fast group operation and compact element encoding.
- A [discrete log](../discrete-log/) problem that is hard.

## Common choices

| Group | Elements | Notes |
|---|---|---|
| $\Z_p^{*}$ subgroup | integers mod $p$ | large $p$ (≥ 2048 bits) needed |
| Elliptic curve $E(\F_p)$ | points $(x, y)$ | ~256-bit keys for 128-bit security |

:::caution[TODO]
Add: why $\Z_p^*$ itself is a bad choice (Pohlig–Hellman), and cofactors on curves.
:::

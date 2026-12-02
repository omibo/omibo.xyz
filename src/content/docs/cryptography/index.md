---
title: Cryptography
description: Primitives and protocols, built up from the algebra underneath them.
sidebar:
  label: Overview
---

These notes start from the assumptions everything rests on and work up to
the protocols built on top of them.

- **Foundations** — the groups we compute in, hardness assumptions, hash functions.
- **Commitments** — binding a value now, revealing it later.
- **Signatures** — Schnorr first, then signatures that aggregate.

For the underlying definitions (groups, fields, …) see
[Abstract Algebra](../abstract-algebra/).

## Notation

| | |
|---|---|
| $\G = \langle g \rangle$ | a cyclic group of prime order $q$ with generator $g$ |
| $x \sample \Z_q$ | sample $x$ uniformly at random from $\Z_q$ |
| $\lambda$ | the security parameter |
| $\negl(\lambda)$ | a negligible function of $\lambda$ |

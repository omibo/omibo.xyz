---
title: Cryptography
description: Primitives and protocols, built up from the algebra underneath them.
sidebar:
  label: Overview
---

- **Signature Schemes**
- **SNARKs** — [Spartan](snarks/spartan/)
- **PCSs** — [Ligerito](pcs/ligerito/)
- **zkVMs** — [Magnetar](zkvms/magnetar/)

For the underlying definitions (groups, fields, …) see
[Abstract Algebra](../abstract-algebra/).

## Notation

| | |
|---|---|
| $\G = \langle g \rangle$ | a cyclic group of prime order $q$ with generator $g$ |
| $x \sample \Z_q$ | sample $x$ uniformly at random from $\Z_q$ |
| $\lambda$ | the security parameter |
| $\negl(\lambda)$ | a negligible function of $\lambda$ |

---
title: Cryptography
description: Overview of the cryptography notes.
sidebar:
  label: Overview
---

These notes build up from the algebra that modern cryptography runs on to the
protocols built on top of it.

- **Foundations** — groups, the discrete logarithm problem, and the assumptions
  everything else relies on.
- **Signatures** — Schnorr signatures first, then signatures that aggregate.

Throughout, $\mathbb{G}$ is a cyclic group of prime order $q$ with generator
$g$, and $x \xleftarrow{\$} \mathbb{Z}_q$ means "sample $x$ uniformly from
$\mathbb{Z}_q$".

---
title: BLS
description: Short signatures that aggregate, using a pairing.
---

BLS signatures use a bilinear pairing
$e : \mathbb{G}_1 \times \mathbb{G}_2 \to \mathbb{G}_T$.

| | |
|---|---|
| Key | $sk = x,\ pk = g_2^{x}$ |
| Sign | $\sigma = H(m)^{x}$ |
| Verify | $e(\sigma, g_2) \stackrel{?}{=} e(H(m), pk)$ |

Signatures on the same message aggregate by multiplication:
$\sigma = \prod_i \sigma_i$.

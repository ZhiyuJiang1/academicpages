---
title: "Isometrization of Tensor Network States via Gauge Propagation"
collection: publications
category: preprints
permalink: /publication/2026-06-22-isometrization-of-tensor-network-states/
excerpt: 'Zhiyu Jiang and Hiroshi Ueda'
date: 2026-06-22
venue: 'arXiv'
paperurl: 'https://arxiv.org/abs/2606.22816'
arxiv: '2606.22816'
bibkey: Jiang2026Isometrization
---

We introduce a gauge-propagation approach for approximately converting generic tensor-network states into an isometric tensor-network state form with a prescribed orthogonality center. In one dimension, this propagation is exact because the non-isometric factor produced by a QR or singular-value decomposition is supported on a single virtual bond. In higher-dimensional networks, however, a local step can have several outgoing directions, and the residual factor is generally not separable into independent single-bond contributions. We address this local obstruction by approximating a local tensor, or a contracted local cluster, by structured terms consisting of an isometric factor multiplied by a tensor product of output-leg factors. The isometric factor is retained at the current site or cluster, while the output-leg factors are absorbed into neighboring tensors along the propagation directions. This construction provides a local truncation criterion for gauge propagation and a practical route to refinement by increasing the number of retained terms or enlarging the local cluster. Benchmarks on random tensors and on the loop-gas tensor representation of the Kitaev spin liquid show that this refinement reduces both local residuals and accumulated propagation errors. For the loop-gas tensor, retaining two structured terms reproduces the local tensor to numerical precision. Finite-network calculations on the honeycomb lattice further demonstrate that larger local clusters systematically improve the accuracy of inward gauge propagation.

<figure class="paper-figure">
  <img src="{{ '/images/gauge-propagation.png' | relative_url }}" alt="Gauge propagation toward the highlighted central tensor on a chain and a square lattice." width="1560" height="855" loading="lazy">
  <figcaption>Gauge propagation along a chain (a) and across a square lattice (b). Arrows point toward the orthogonality center, shown in blue. <a href="https://arxiv.org/pdf/2606.22816v2#page=3">Jiang and Ueda, Fig. 1</a>.</figcaption>
</figure>

---
permalink: /
title: "About me"
excerpt: "About me"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<div class="profile-hero">
  <div class="profile-hero__name">Zhiyu Jiang</div>
  <div class="profile-hero__role">Specially Appointed Researcher · QIQB, The University of Osaka</div>
  <div class="profile-hero__fields">Theoretical Condensed Matter Physics · Computational Physics</div>
</div>

I am currently a Specially Appointed Researcher in the group of [Prof. Hiroshi Ueda](https://researchmap.jp/hiroshi_ueda) at the Center for Quantum Information and Quantum Biology (QIQB), The University of Osaka. Within Prof. Ueda's project, ["Quantum-classical fusion mediated by tensor network"](https://www.jst.go.jp/kisoken/crest/project/1111119/1111119_2024.html), I study how tensor-network methods can advance our understanding of quantum many-body phenomena and contribute to the development of quantum computation and quantum algorithms.

My research interests are in theoretical condensed matter physics, with particular emphasis on open quantum systems, non-Hermitian physics, quantum walks, tensor networks, and topological phases. In my previous work, conducted in collaboration with my doctoral advisor, [Prof. Hideaki Obuse](https://researchmap.jp/hideaki.obuse), I investigated the topological properties of non-Hermitian systems and their simulation through non-unitary quantum walks.

Based in Toyonaka, Osaka, Japan, and originally from Shenyang, China, I work in English, Chinese, and Japanese, and I welcome academic communication across disciplines and international research communities.

## Research Interests

<div class="research-topics">
  <section>
    <img src="{{ '/images/tensor-network.webp' | relative_url }}" alt="A square lattice of connected tensors, each with one open physical index." width="1600" height="880" loading="lazy" decoding="async">
    <h3>Tensor Networks</h3>
    <p>Tensor networks describe quantum many-body states by encoding entanglement in the links between tensors.</p>
  </section>
  <section>
    <img src="{{ '/images/boundary-spectra.webp' | relative_url }}" alt="Complex energy levels of a two-dimensional lattice. Open boundaries give a horizontal line on the real axis. Periodic boundaries give a broad elliptical ring." width="1600" height="880" loading="lazy" decoding="async">
    <h3>Non-Hermitian Systems</h3>
    <p>In non-Hermitian systems, complex energies can describe how waves oscillate, grow, or decay.</p>
  </section>
  <section>
    <img src="{{ '/images/topology.webp' | relative_url }}" alt="A blue ring and an orange ring linked once to form a Hopf link." width="1600" height="880" loading="lazy" decoding="async">
    <h3>Topological Physics</h3>
    <p>Topological phases of matter are defined by global features of quantum states that are stable against small local changes.</p>
  </section>
  <section>
    <img src="{{ '/images/quantum-walk-3d.webp' | relative_url }}" alt="Position probabilities after 56 steps. Blue bars show the two peaks of a quantum walk. The orange surface shows a classical random walk peaking at the starting point." width="1600" height="880" loading="lazy" decoding="async">
    <h3>Quantum Walks</h3>
    <p>In a quantum walk, interference between different paths shapes how a particle spreads through space.</p>
  </section>
</div>

## Latest News

<div class="profile-card profile-card--soft">
  <div class="profile-news">
    {% for item in site.data.news.items limit:3 %}
      <div class="profile-news__item">
        <div class="profile-news__date">{{ item.date }}</div>
        <div class="profile-news__text">{{ item.text }}</div>
      </div>
    {% endfor %}
  </div>
  <a class="profile-card__footer-link" href="{{ '/news/' | relative_url }}">View all news →</a>
</div>

## Contact

<div class="profile-card">
  <div class="profile-contact-grid">
    <div>
      <div class="profile-label">Email</div>
      <div><a href="mailto:jiang.zhiyu.qiqb@osaka-u.ac.jp">jiang.zhiyu.qiqb@osaka-u.ac.jp</a></div>
    </div>
    <div>
      <div class="profile-label">Address</div>
      <div>Toyonaka Co-Creation Building 707<br>
      1-2 Machikaneyama-cho<br>
      Toyonaka, Osaka 560-0053, Japan</div>
    </div>
  </div>
</div>

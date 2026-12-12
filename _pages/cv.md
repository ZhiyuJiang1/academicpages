---
layout: archive
title: "Curriculum Vitae"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

Theoretical condensed matter physics and computational physics

## Research Experience

<div class="cv-stack">
  <div class="cv-item">
    <div class="cv-item__title">Specially Appointed Researcher</div>
    <div>Center for Quantum Information and Quantum Biology, The University of Osaka</div>
    <div class="cv-item__meta">Jul 2025 – Present</div>
  </div>
  <div class="cv-item">
    <div class="cv-item__title">Academic Researcher</div>
    <div>Faculty of Engineering, Hokkaido University</div>
    <div class="cv-item__meta">May – Jun 2025</div>
  </div>
  <div class="cv-item">
    <div class="cv-item__title">Research Student</div>
    <div>Faculty of Engineering, Hokkaido University</div>
    <div class="cv-item__meta">Oct 2021 – Mar 2022</div>
  </div>
</div>

## Education

<div class="cv-stack">
  <div class="cv-item">
    <div class="cv-item__title">Ph.D. in Engineering (Applied Physics)</div>
    <div>Graduate School of Engineering, Hokkaido University</div>
    <div class="cv-item__meta">Apr 2022 – Mar 2025</div>
  </div>
  <div class="cv-item">
    <div class="cv-item__title">Master of Science in Theoretical Physics</div>
    <div>School of Physics, Dalian University of Technology</div>
    <div class="cv-item__meta">Sep 2018 – Jun 2021</div>
  </div>
  <div class="cv-item">
    <div class="cv-item__title">Bachelor of Science in Applied Physics</div>
    <div>College of Science, Northeastern University (Shenyang)</div>
    <div class="cv-item__meta">Oct 2014 – Jun 2018</div>
  </div>
</div>

## Awards and Scholarships

<div class="cv-stack">
  <div class="cv-item">
    <div class="cv-item__title">Third Prize in Poster Presentation at QuIST-VIII Conference</div>
    <div>QuIST-VIII Organizing Committee</div>
    <div class="cv-item__meta">Aug 2024</div>
  </div>
  <div class="cv-item">
    <div class="cv-item__title">Hokkaido University EXEX Doctoral Fellowship</div>
    <div>Hokkaido University</div>
    <div class="cv-item__meta">Apr 2024 – Mar 2025</div>
  </div>
  <div class="cv-item">
    <div class="cv-item__title">Hokkaido University DX Doctoral Fellowship</div>
    <div>Hokkaido University</div>
    <div class="cv-item__meta">Apr 2022 – Mar 2024</div>
  </div>
</div>

## Languages

English (TOEIC), Chinese, and Japanese (JLPT N2)

## Publications

<div class="cv-section-title">Preprints</div>
<ul class="cv-list">
{% assign preprints = site.publications | where: 'category', 'preprints' | sort: 'date' | reverse %}
{% for post in preprints %}
  {% include archive-single-cv.html %}
{% endfor %}
</ul>

<div class="cv-section-title">Journal Articles</div>
<ul class="cv-list">
{% assign journal_articles = site.publications | where: 'category', 'manuscripts' | sort: 'date' | reverse %}
{% for post in journal_articles %}
  {% include archive-single-cv.html %}
{% endfor %}
</ul>

## Talks

<ul class="cv-list">{% for post in site.talks reversed %}
  {% include archive-single-talk-cv.html %}
{% endfor %}</ul>

## Teaching

<ul class="cv-list">{% for post in site.teaching reversed %}
  {% include archive-single-cv.html %}
{% endfor %}</ul>

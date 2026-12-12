---
layout: archive
title: "Awards"
permalink: /awards/
author_profile: true
---

<div class="records">
  {% for post in site.awards %}
    <article class="record">
      <h2><a href="{{ post.url | relative_url }}">{{ post.title }}</a></h2>
      <p>{{ post.excerpt | replace: " - ", " – " }}</p>
    </article>
  {% endfor %}
</div>

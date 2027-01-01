---
layout: base.njk
title: All Topics
description: All pages on The Joy of Health
---

## All Topics

<ul>
{% for post in collections.topics %}
  <li>
    <a href="{{ post.url | url }}">{{ post.data.title }}</a>{% if post.data.description %} — {{ post.data.description }}{% endif %}
  </li>
{% endfor %}
</ul>

---
layout: page
title: Eventos
permalink: /eventos/
description: Escuelas, talleres y otras actividades del colectivo.
nav: true
nav_order: 1
---

{% comment %}
Each event is a file in the _eventos folder. To add one, copy an existing file and change its contents.
Events are shown from newest to oldest, using start_date.
{% endcomment %}

{% assign sorted_events = site.eventos | sort: "start_date" | reverse %}

<div class="projects eventos">
  <div class="row">
    {% for project in sorted_events %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>

---
layout: page
permalink: /projects/
title: projects
description: apps and side projects I have designed and built for fun.
nav: true
nav_order: 3
# keep the last lines clear of the fixed footer (config footer_fixed: true)
# and pin the feedback note to the bottom of the viewport
_styles: >-
  .post { display: flex; flex-direction: column;
    min-height: calc(100vh - 110px); }

  .post article { flex: 1 0 auto; display: flex; flex-direction: column;
    padding-bottom: 60px; }

  .post article .feedback { margin-top: auto; }

  .launch-btn { display: inline-block; font-size: 0.45em; font-weight: 600;
    line-height: 1; padding: 0.45em 1.1em; margin-left: 0.35em;
    vertical-align: middle; border-radius: 999px;
    border: 1.5px solid var(--global-theme-color);
    color: var(--global-theme-color); background: transparent;
    transition: background 0.2s ease, color 0.2s ease; }

  .launch-btn:hover, .launch-btn:focus { background: var(--global-theme-color);
    color: var(--global-bg-color); text-decoration: none; }
---

### <i class="fa-solid fa-hourglass-half"></i> Life in weeks · [Launch]({{ '/apps/life-weeks/' | relative_url }}){: .launch-btn}

See your life as a river: how far it has flowed, how far it may still run, and
why the years feel faster as we age. Runs entirely in your browser.

### <i class="fa-solid fa-chess-knight"></i> Chess · [Launch]({{ '/apps/chess/' | relative_url }}){: .launch-btn}

A playable chess demo with two player and vs AI modes, full rules, and a built in
search engine.

### <i class="fa-solid fa-calculator"></i> Calculator with a memory · [Launch]({{ '/apps/calculator-with-a-memory/' | relative_url }}){: .launch-btn}

A personalised maths calculator that keeps a running memory of every sum.

### <i class="fa-solid fa-spell-check"></i> Word trainer · [Launch]({{ '/apps/word-trainer/' | relative_url }}){: .launch-btn}

A vocabulary trainer with flip cards, quizzes, and a word bank that grows.

### <i class="fa-solid fa-feather"></i> Gratitude journal · [Launch]({{ '/apps/gratitude-journal/' | relative_url }}){: .launch-btn}

One good line a day, with streaks and stars to keep the habit going.

### <i class="fa-solid fa-list-check"></i> Family chore chart · [Launch]({{ '/apps/family-chore-chart/' | relative_url }}){: .launch-btn}

A shared weekly chore chart the whole family can tick off together.

### <i class="fa-solid fa-dungeon"></i> Maze game · [Launch]({{ '/apps/maze-game/' | relative_url }}){: .launch-btn}

Reach the flag, then direct an AI agent to redesign the maze and play it again.

Found a bug, or have an idea to make one of these better? Email me at
[nickchin@panoptic.ai](mailto:nickchin@panoptic.ai) with any feedback.
{: .feedback}

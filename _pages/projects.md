---
layout: page
permalink: /projects/
title: projects
description: An illustrated primer on my camera-based vital-sign research, plus apps and side projects I have built for fun.
nav: true
nav_order: 3
# keep the last lines clear of the fixed footer (config footer_fixed: true)
_styles: >-
  .project-media { aspect-ratio: 16 / 10; overflow: hidden; border-bottom: 1px solid
  color-mix(in srgb, var(--global-text-color) 12%, transparent); }

  .projects-grid { display: grid; gap: 1.25rem;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); margin-bottom: 3rem; }

  .project-card { display: flex; flex-direction: column; position: relative;
  overflow: hidden; border-radius: 10px;
  border: 1px solid color-mix(in srgb, var(--global-text-color) 14%, transparent);
  background: color-mix(in srgb, var(--global-text-color) 4%, var(--global-bg-color));
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease; }

  .project-card:hover, .project-card:focus-within { transform: translateY(-3px);
  border-color: color-mix(in srgb, var(--global-theme-color) 55%, transparent);
  box-shadow: 0 12px 28px -14px rgba(0, 0, 0, 0.45); }

  .project-card:focus-within { outline: none; }

  .project-shot { display: block; width: 100%; height: 100%; object-fit: cover;
  object-position: top center; background: #f5f2ee; }

  .project-body { display: flex; flex-direction: column; flex: 1; gap: 0.35rem;
  padding: 0.9rem 1rem 1rem; }

  .project-tag { font-size: 0.72rem; font-weight: 600; letter-spacing: 0.06em;
  text-transform: uppercase; color: var(--global-theme-color); }

  .project-title { margin: 0; font-size: 1.1rem; font-weight: 600; line-height: 1.3; }

  .project-title a { color: inherit; }

  .project-title a::after { content: ""; position: absolute; inset: 0; }

  .project-title a:focus-visible { outline: 2px solid var(--global-theme-color);
  outline-offset: -4px; border-radius: 10px; }

  .project-desc { margin: 0; font-size: 0.92rem; line-height: 1.45;
  color: var(--global-text-color-light); }

  .project-open { margin-top: auto; padding-top: 0.5rem; font-size: 0.85rem;
  font-weight: 600; color: var(--global-theme-color); position: relative;
  z-index: 1; }

  .project-open:hover, .project-open:focus-visible { text-decoration: none; }

  .project-card.featured { grid-column: 1 / -1; display: grid; gap: 0;
  grid-template-columns: 1fr; }

  .project-card.featured .project-media { aspect-ratio: 3 / 1; height: auto;
  border-right: 0; border-bottom: 1px solid
  color-mix(in srgb, var(--global-text-color) 12%, transparent); }

  .project-card.featured .project-body { padding: 1.25rem 1.5rem 1.4rem; gap: 0.4rem; }

  .project-card.featured .project-title { font-size: 1.5rem; }

  .project-card.featured .project-desc { font-size: 1rem; max-width: 46rem; }

  .project-card.featured .project-open { padding-top: 0.35rem; }

  .projects-note { font-size: 0.85rem; color: var(--global-text-color-light); }

  @media (max-width: 640px) {

  .project-card.featured { grid-template-columns: 1fr; }

  .project-card.featured .project-media { aspect-ratio: 16 / 10; height: auto;
  border-right: 0; border-bottom: 1px solid
  color-mix(in srgb, var(--global-text-color) 12%, transparent); }

  .project-card.featured .project-body { padding: 1rem; }

  .project-card.featured .project-title { font-size: 1.1rem; }

  }

  @media (prefers-reduced-motion: reduce) {

  .project-card, .project-card:hover { transform: none; transition: none; }

  }
---

<div class="projects-grid">
  <article class="project-card featured">
    <div class="project-media">
      <img
        class="project-shot"
        src="{{ '/assets/img/projects/camera-vital-signs.webp' | relative_url }}"
        fetchpriority="high"
        decoding="async"
        style="object-position: center"
        alt="Illustration of a camera lens facing a profile, with a glowing waveform travelling from the cheek to the lens"
        width="1200"
        height="676"
      >
    </div>
    <div class="project-body">
      <span class="project-tag">Illustrated primer</span>
      <h3 class="project-title">
        <a href="{{ '/notes/camera-vital-signs/' | relative_url }}">Camera-based vital sign monitoring</a>
      </h3>
      <p class="project-desc">
        How an ordinary camera reads a pulse from your face. Remote photoplethysmography
        (rPPG) in one page: the signal, the pipeline, what it can measure and what breaks it.
      </p>
      <a class="project-open" href="{{ '/notes/camera-vital-signs/' | relative_url }}">Read the primer →</a>
    </div>
  </article>

  <article class="project-card">
    <div class="project-media">
      <img
        class="project-shot"
        src="{{ '/assets/img/projects/risk-workbench.webp' | relative_url }}"
        alt="The risk file workbench with a risk table for an infusion pump and the hazard chain for the first row"
        width="900"
        height="562"
        loading="lazy"
      >
    </div>
    <div class="project-body">
      <span class="project-tag">MedTech quality</span>
      <h3 class="project-title">
        <a href="{{ '/apps/risk-workbench/' | relative_url }}">Risk file workbench</a>
      </h3>
      <p class="project-desc">
        Draft a risk table in the shape ISO 14971 asks for: hazard, sequence of events, hazardous
        situation, harm, control measures and residual risk on a matrix, with CSV and Markdown export.
      </p>
      <a class="project-open" href="{{ '/apps/risk-workbench/' | relative_url }}">Open app →</a>
    </div>
  </article>

  <article class="project-card">
    <div class="project-media">
      <img
        class="project-shot"
        src="{{ '/assets/img/projects/agent-sandbox.webp' | relative_url }}"
        alt="The agent sandbox with a seven step pipeline, a run summary and an event log"
        width="900"
        height="562"
        loading="lazy"
      >
    </div>
    <div class="project-body">
      <span class="project-tag">Agent engineering</span>
      <h3 class="project-title">
        <a href="{{ '/apps/agent-sandbox/' | relative_url }}">Agent sandbox</a>
      </h3>
      <p class="project-desc">
        Wire a pipeline for a language model, break a step on purpose, and watch retries, repair
        loops, budgets and policy gates handle it. Simulated model, real control flow.
      </p>
      <a class="project-open" href="{{ '/apps/agent-sandbox/' | relative_url }}">Open app →</a>
    </div>
  </article>

  <article class="project-card">
    <div class="project-media">
      <img
        class="project-shot"
        src="{{ '/assets/img/projects/life-weeks.webp' | relative_url }}"
        alt="The Kuala Lumpur skyline at dusk in Life in weeks, with a lantern boat on the river and a row of week statistics below"
        width="900"
        height="600"
        loading="lazy"
      >
    </div>
    <div class="project-body">
      <span class="project-tag">Data visualisation</span>
      <h3 class="project-title">
        <a href="{{ '/apps/life-weeks/' | relative_url }}">Life in weeks</a>
      </h3>
      <p class="project-desc">
        Every day is a gift, which is why they call it the present. Count the weeks you have already opened
        and the ones still waiting, on a river through Kuala Lumpur. Enter a year and read your own.
      </p>
      <a class="project-open" href="{{ '/apps/life-weeks/' | relative_url }}">Open app →</a>
    </div>
  </article>

  <article class="project-card">
    <div class="project-media">
  <img
        class="project-shot"
        src="{{ '/assets/img/projects/chess.webp' | relative_url }}"
      style="object-position: center"
        alt="The chess board at the start of a game against the AI"
        width="900"
        height="814"
        loading="lazy"
      >
    </div>
    <div class="project-body">
      <span class="project-tag">Game engine</span>
      <h3 class="project-title"><a href="{{ '/apps/chess/' | relative_url }}">Chess</a></h3>
      <p class="project-desc">Full chess rules, shaded pieces and a move list, in two player and vs engine modes.</p>
      <a class="project-open" href="{{ '/apps/chess/' | relative_url }}">Open app →</a>
    </div>
  </article>

  <article class="project-card">
    <div class="project-media">
  <img
        class="project-shot"
        src="{{ '/assets/img/projects/maze-game.webp' | relative_url }}"
        alt="The Lantern Maze: a dark board with raised blue walls, glowing lanterns, a waving exit flag and a player carrying a light"
        width="900"
        height="600"
        loading="lazy"
      >
    </div>
    <div class="project-body">
      <span class="project-tag">Game</span>
      <h3 class="project-title"><a href="{{ '/apps/maze-game/' | relative_url }}">Lantern Maze</a></h3>
      <p class="project-desc">
        A new maze on every visit. Carry your light to the flag, collect three lanterns, and share the maze code.
      </p>
      <a class="project-open" href="{{ '/apps/maze-game/' | relative_url }}">Open app →</a>
    </div>
  </article>

  <article class="project-card">
    <div class="project-media">
  <img
        class="project-shot"
        src="{{ '/assets/img/projects/calculator-with-a-memory.webp' | relative_url }}"
        alt="The calculator with its number pad, display and mascot"
        width="456"
        height="766"
        loading="lazy"
      >
    </div>
    <div class="project-body">
      <span class="project-tag">Teaching tool</span>
      <h3 class="project-title">
        <a href="{{ '/apps/calculator-with-a-memory/' | relative_url }}">Calculator with a memory</a>
      </h3>
      <p class="project-desc">
        A friendly pocket calculator where every answer lands in a page-only memory you can
        reuse, remove or clear.
      </p>
      <a class="project-open" href="{{ '/apps/calculator-with-a-memory/' | relative_url }}">Open app →</a>
    </div>
  </article>

  <article class="project-card">
    <div class="project-media">
  <img
        class="project-shot"
        src="{{ '/assets/img/projects/word-trainer.webp' | relative_url }}"
        alt="A flip card showing the word paragraph"
        width="456"
        height="766"
        loading="lazy"
      >
    </div>
    <div class="project-body">
      <span class="project-tag">Learning</span>
      <h3 class="project-title">
        <a href="{{ '/apps/word-trainer/' | relative_url }}">Word trainer</a>
      </h3>
      <p class="project-desc">Flip cards that ask know it or not yet, a shuffled quiz with typed recall, and a word bank that grows while the page is open.</p>
      <a class="project-open" href="{{ '/apps/word-trainer/' | relative_url }}">Open app →</a>
    </div>
  </article>

  <article class="project-card">
    <div class="project-media">
  <img
        class="project-shot"
        src="{{ '/assets/img/projects/gratitude-journal.webp' | relative_url }}"
        alt="The gratitude journal write box, garden and calendar"
        width="456"
        height="766"
        loading="lazy"
      >
    </div>
    <div class="project-body">
      <span class="project-tag">Habit design</span>
      <h3 class="project-title">
        <a href="{{ '/apps/gratitude-journal/' | relative_url }}">Gratitude journal</a>
      </h3>
      <p class="project-desc">One good line a day, a garden of sprouts and gentle streaks to keep the habit going.</p>
      <a class="project-open" href="{{ '/apps/gratitude-journal/' | relative_url }}">Open app →</a>
    </div>
  </article>

  <article class="project-card">
    <div class="project-media">
  <img
        class="project-shot"
        src="{{ '/assets/img/projects/family-chore-chart.webp' | relative_url }}"
        alt="The weekly chore board with a day column for each weekday"
        width="900"
        height="609"
        loading="lazy"
      >
    </div>
    <div class="project-body">
      <span class="project-tag">Shared tool</span>
      <h3 class="project-title">
        <a href="{{ '/apps/family-chore-chart/' | relative_url }}">Family chore chart</a>
      </h3>
      <p class="project-desc">A weekly chore board the whole family ticks off together: tap a chore when it is done, untick mistakes, start a fresh week.</p>
      <a class="project-open" href="{{ '/apps/family-chore-chart/' | relative_url }}">Open app →</a>
    </div>
  </article>
</div>

<p class="projects-note">
  The nine apps are single-page web apps built with HTML, CSS and JavaScript. Each runs
  entirely in your browser, with no account and no server.
</p>

Found a bug, or have an idea to make one of these better? Email me at
[nickchin@panoptic.ai](mailto:nickchin@panoptic.ai) with any feedback.
{: .feedback}

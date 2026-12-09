# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.2.0] - 2026-12-10

### Added

- Two browser apps under `apps/`: `risk-workbench` (ISO 14971 style risk tables with a risk matrix and CSV and Markdown export) and `agent-sandbox` (a simulated language model pipeline with retries, repair loops, budgets and policy gates)
- An illustrated primer on camera-based vital sign monitoring at `notes/camera-vital-signs/`
- An "At a glance" credentials table on the About page

### Changed

- Projects page rebuilt as screenshot cards, with the primer as the featured card
- Four publications marked as selected on the About page, with role annotations

## [1.1.0] - 2026-12-04

### Added

- Projects page with seven single-page web apps hosted under `apps/`

### Changed

- About page refinements

## [1.0.0] - 2026-11-04

First personalized release of the al-folio v1.x starter — Nick Chin's personal academic site.

### Added

- Personal site identity and feature configuration in `_config.yml`
- Personal profile data: `_data/coauthors.yml`, `_data/socials.yml`, `_data/venues.yml`
- Personal bibliography in `_bibliography/papers.bib` (verified author orders)
- Personalized `_pages/about.md` and `_pages/cv.md`
- Project skills index (`.agents/skills/README.md`)

### Changed

- GitHub Actions workflows (`deploy`, `axe`, `broken-links-site`, `lighthouse-badger`, `copilot-setup-steps`, `upgrade-check`) adapted for this site
- `update-citations.yml`: cron schedule disabled until a repo `PAT` secret and Google Scholar ID are configured (re-enable notes inline)
- `requirements.txt`: pin `rendercv[full]==2.6.*` (2.7+ removed `cv.yml` fields the CV pipeline uses; migration note inline)
- `.gitignore`: exclude personal working files (`nick-profile.md`) and personal-assistant managed dirs (`.ai/`, `.memory/`, `.prds/`, `.tmp/`, `.reports/`, `.openchamber/`, `.opencode/`, `.zcode/`)

### Removed

- All al-folio demo content: blog posts, news, projects, teachings, books, and the dropdown/profiles/repositories/plugins pages
- `_data/repositories.yml` and demo assets, including large media (profile photos, tutorial video, sample audio, PDFs, notebooks)

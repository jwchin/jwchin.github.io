# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/).

## [1.4.1] - 2026-12-19

### Added

- Publications page: five patents that have a public record, one granted US patent and four published applications, listed by title and inventor with no patent numbers

### Changed

- Publications page: the intro paragraph is removed and the page description reads "Publications by Nick CHIN on camera-based health monitoring, remote photoplethysmography (rPPG), infrared thermal screening and clinical validation, newest first and searchable." A single line reads "20+ publications, including peer-reviewed papers and patents."
- About page: the Research row reads "20+ publications, including peer-reviewed papers and patents."

## [1.4.0] - 2026-12-19

### Added

- Publications page: two papers from the IEEE-EMBS International Conference on Biomedical and Health Informatics (BHI 2026), MPDR-rPPG and Remote Heart Rate Monitoring Using a Surveillance Camera, with initials for co-authors whose full names are not yet published
- Agent skill `review-mode`, which marks changed copy in red on the local preview for review before a commit

### Changed

- About page: publication and patent counts are stated as "20+" and "several applications pending", without clearance or patent numbers; the subject count reads "thousands of subjects in total"; heart-rate variability is no longer described as still research; blood oxygen and blood pressure are; citations read "560+"; the teaching section states more than 100 undergraduate students taught; supervision is described as undergraduate research assistants and master's and PhD-level researchers

## [1.3.1] - 2026-12-17

### Fixed

- About page: blood oxygen, blood pressure and heart-rate variability are now described as research that aims at medical grade; the FDA clearances are tied to pulse rate and breathing rate, as the FDA record lists them
- Primer: the step list now matches the five steps in Figure 2, the blood oxygen paper is named, the flicker explanation is corrected, and research-stage readings no longer carry the green pill
- Projects page: the Lantern Maze card says "flag", as the app does

### Changed

- About page: "20 peer-reviewed publications" plus patents and thesis replaces "20+", the clinical decision support pill is removed, federated learning is marked as planned, and the unverified startup advisor line is deleted
- App footers read "made by Nick"
- Page descriptions for the Projects and Publications pages are rewritten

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

First personalized release of the al-folio v1.x starter: Nick Chin's personal academic site.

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

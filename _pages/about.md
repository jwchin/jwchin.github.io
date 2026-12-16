---
layout: about
title: about
permalink: /
subtitle: Health AI researcher · Co-Founder & CTO, PanopticAI

profile:
  align: right
  image: # prof_pic.jpg: add a photo to assets/img/ and set the name here
  image_circular: false # crops the image to make it circular
  more_info: >

selected_papers: true # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: false # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 5 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

<!-- one stylesheet for both publication lists: the full record and the selected papers below -->

<link rel="stylesheet" href="{{ '/assets/publications.css' | relative_url }}">

I build contactless vital-sign sensing that aims at medical grade. Heart rate and breathing rate, read from an ordinary camera, are FDA-cleared. Heart-rate variability, blood oxygen and blood pressure are still research. I am Co-Founder & CTO of [PanopticAI](https://panoptic.ai/), a Hong Kong startup developing camera-based monitoring software as a medical device.

My research sits where computer vision meets clinical measurement. The question that runs through it is practical: can a camera be trusted the way a ward monitor is trusted? Answering it has taken me from deep-learning models to two FDA 510(k) clearances for pulse rate and breathing rate, and into emergency departments. I enjoy working across the academic and clinical worlds, and I stay involved through PhD co-supervision and clinical collaboration.

## Research, funding and teaching at a glance

| Area        | Evidence                                                                                                                                                                                             |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Research    | 20 peer-reviewed publications, 9 as first or co-first author, plus one granted US patent, three applications pending and a PhD thesis. h-index 12 and 560 citations (Google Scholar, December 2026). |
| Funding     | Principal Investigator of an HK$19M ITC RAISe+ scheme (PanopticAI with HKUST). Proposal author and technical lead for about HK$8.7M across 15+ awards.                                               |
| Translation | Two FDA 510(k) Class II clearances (K240890, K260066). One granted US patent (12,555,407) and three applications pending.                                                                            |
| Clinical    | 5 clinical-trial datasets across five sites in Hong Kong and Singapore, and 2 clearance datasets with over 2,000 subjects. Partnerships with clinicians at HKU and CUHK.                             |
| Teaching    | Former part-time Lecturer at HKUST (2022 to 2024). Overall teaching rating 4.2 out of 5.                                                                                                             |
| Mentorship  | Co-supervisor of a PhD student at DT4Health, King's College London (KCL). 15+ researchers and trainees supervised at PanopticAI.                                                                     |

## Research

Three threads, one goal: physiological signals you can trust, without touching the patient.

### Camera vital signs

Remote photoplethysmography (rPPG) reads the pulse from tiny colour changes in facial video. My work strengthens the signal where it is weakest: facial surface orientation, image enhancement in low light, exposure control, and robust heart-rate variability from facial recordings. The same pipeline extends from pulse rate towards blood oxygen and blood pressure. Both are still research topics, not cleared readings.

### Thermal screening

My PhD thesis, _Online Decision Analytics with Deep Learning: Non-Invasive Fever Screening_, built infrared thermography models for body temperature screening in moving crowds and in varying ambient temperatures, at ranges up to 10 metres.

### Clinical validation

A model that works in a lab is not yet a device. I have co-authored emergency department studies that compare camera-based measurements with manual ones, and a clinical validation of rPPG-enabled pulse rate monitoring software in cardiovascular disease patients.

### The next two to three years

Over the next two to three years I want camera-based vital signs to move from single readings towards continuous monitoring that clinicians can act on: making rPPG more reliable across skin tones, lighting and movement, extending it from pulse rate towards blood pressure, and testing it in more hospitals together with clinicians. In parallel I want to explore how partners could train such models together through federated learning, so that no personally identifiable information (PII) ever leaves the hospital, and how the regulatory path for this kind of software can be made clearer.

<div style="margin:14px 0 4px;display:flex;flex-wrap:wrap;gap:8px">
  <span style="border:1px solid rgba(128,128,128,.5);border-radius:999px;padding:4px 14px;font-size:.8rem;font-weight:700;color:inherit">Remote photoplethysmography (rPPG)</span>
  <span style="border:1px solid rgba(128,128,128,.5);border-radius:999px;padding:4px 14px;font-size:.8rem;font-weight:700;color:inherit">Contactless physiological monitoring</span>
  <span style="border:1px solid rgba(128,128,128,.5);border-radius:999px;padding:4px 14px;font-size:.8rem;font-weight:700;color:inherit">Clinical validation</span>
  <span style="border:1px solid rgba(128,128,128,.5);border-radius:999px;padding:4px 14px;font-size:.8rem;font-weight:700;color:inherit">Federated learning (planned)</span>
    <span style="border:1px solid rgba(128,128,128,.5);border-radius:999px;padding:4px 14px;font-size:.8rem;font-weight:700;color:inherit">Medical device regulatory science</span>
</div>

Start with the [publications]({{ '/publications/' | relative_url }}) page, where four papers are marked as selected.

## Teaching and mentorship

I taught two undergraduate courses at HKUST over five semesters, as a part-time Lecturer from 2022 to 2024:

- **IEDA2100S Computing in Industrial Applications**: industrial automation with electro-pneumatic systems. I redesigned the curriculum and the labs.
- **IEDA3130 Ergonomics and Safety Management**: teaching rating 4.56 out of 5 in Fall 2023, against an overall rating of 4.2.

Earlier, as a teaching assistant during my PhD (2016 to 2021), I supported both courses and received two Teaching Assistant Excellence Awards (2016, 2017).

At PanopticAI I lead an 8-person research team and have supervised more than 15 researchers and postgraduate trainees. Mentees have gone on to first-author papers at WACV 2025, ICMI 2025 and BSPC 2025, and the 2026 Bioengineering Best Paper Award. I am co-supervising a PhD student at King's College London (KCL) from October 2026.

## Recognition

- Two FDA 510(k) Class II clearances (2024, 2026), with the software among the first registered as Software as a Medical Device in Hong Kong (2025).
- Bioengineering Best Paper Award (2026) and Forbes Asia 100 to Watch (2023 to 2024).
- Four invited talks, including the HKSTP and HKMA Biomedical Technologies Talk Series (2024), the AAMI Exchange in Cleveland (2019) and an EMSD keynote (2018).

## Education

All degrees from The Hong Kong University of Science and Technology (HKUST).

| Degree | Field and notes                                                                                                                      |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Ph.D.  | Industrial Engineering & Logistics Management. Thesis: _Online Decision Analytics with Deep Learning: Non-Invasive Fever Screening_. |
| M.Sc.  | Telecommunication.                                                                                                                   |
| B.Eng. | Electronic Engineering (Information & Communications). Sungkyunkwan University (summer exchange).                                    |

## Explore further

- [Publications]({{ '/publications/' | relative_url }}): the full record, searchable.
- [Projects]({{ '/projects/' | relative_url }}): apps I build for fun.

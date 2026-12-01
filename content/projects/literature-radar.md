---
title: "Literature Radar"
weight: 1
period: "2026"
role: "Project creator"
status: "Open-source research software"
summary: "A local-first workspace for tracking economics journals, screening papers and keeping reading lists by research field."
---

I created Literature Radar to prepare education-economics literature digests for a research mentor. Its September 2026 version, then called EduEcon Radar, held 199 unique paper records and 198 recorded human screening decisions.

The local application follows journals through Crossref, deduplicates records by DOI and retrieves available abstracts. Readers can request a Chinese translation or an AI screening suggestion, then record their own assessment. A paper can appear in more than one research field, with separate decisions, notes and reading lists in each. Selected records export to RIS, CSV or Markdown.

I developed the workspace with Python, Streamlit and SQLite using AI-assisted coding. The public demo lets visitors review four example papers and try the export workflow in a temporary session.

[Try the demo](https://literature-radar.streamlit.app/) · [Source code and local setup](https://github.com/bowenwang2007/literature-radar)

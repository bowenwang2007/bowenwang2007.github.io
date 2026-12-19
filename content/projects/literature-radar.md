---
title: "Literature Radar"
weight: 1
period: "2026"
role: "Project creator"
group: "software"
layoutKind: "radar"
status: "Open-source research software"
overview: "Literature Radar is an open-source tool I developed to follow economics journals. It matches research questions in English or Chinese against titles and abstracts, including papers I read months earlier."
screens:
  - key: overview
    label: "Today’s radar"
    alt: "The Chinese reading queue puts the Project STAR paper first for a question about class size."
  - key: reader
    label: "Reading view"
    alt: "The reading view puts an abstract and translation alongside the reader’s own notes and decision."
summary: "An open-source tool I developed to track 88 journals, review papers in English and Chinese and export reading lists."
visitor: "The full online demo also lets you write notes and record a decision. It uses a temporary session. Live journal searches and optional AI tools run locally."
---

## Following a question across journals

A question about teacher turnover can lead to papers in labor economics as well as education journals. I wanted to follow both fields without losing a paper the moment I changed my search terms.

Literature Radar retrieves records by journal and date, then ranks them for reading. It shows which part of the title or abstract matched a question in English or Chinese. You can still browse everything by publication date. The catalog covers 88 journals across the economics of education, labor economics, behavioral economics and political economy.

## What changed in v1.1.0

The earlier version showed a week of additions. If I returned after ten days, it was easy to miss three days of reading. The new version keeps separate records of the last successful search and the last reading session.

- **Since your last visit.** Newly indexed papers, older work that has just appeared in the results, and papers with newly available abstracts are flagged separately.
- **Revisit earlier work.** Change the question to find relevant papers among previous readings and saved items. Search by author, title, DOI or your own notes.
- **Keep decisions by field.** The same paper can be useful for one project and peripheral to another. Each field has its own decisions, notes, reading list and progress.

## From search to a reading list

The local application uses Python, Streamlit and SQLite. Crossref supplies journal records. OpenAlex and Crossref help fill gaps in abstracts. Optional DeepSeek translation and screening suggestions are kept separate from the reader’s decisions. Reading lists export to RIS, CSV or Markdown.

I began with EduEcon Radar, which I used to prepare education-economics reading digests for a mentor. In a December 2026 test, tracking *Labour Economics* over 30 days returned 32 papers. A search for “教师流动” surfaced a title containing “teacher turnover.” A separate recovery test retained 133 distinct DOIs and the saved reading decisions after an interrupted search.

[Read the test notes](https://github.com/bowenwang2007/literature-radar/blob/main/docs/design.md) · [Run locally](https://github.com/bowenwang2007/literature-radar/blob/main/docs/local.md) · [Release notes](https://github.com/bowenwang2007/literature-radar/blob/main/docs/releases.md)

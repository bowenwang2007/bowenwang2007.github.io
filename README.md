# Bowen Wang — academic website

Personal academic website, built with Hugo and deployed through the existing GitHub Pages workflow.

## Development

Run `hugo server` from the repository root. Build with `hugo --gc --minify`.
The GitHub Actions workflow uses Hugo 0.164.0.

## Content

English pages live at the root and Chinese pages under `/zh/`. Edit the paired Markdown files in `content/` and the interface text in `i18n/`. The downloadable CV is `static/cv.pdf`. The Chinese project report is `static/papers/literature-radar.pdf`.

The Literature Radar preview uses four public citations in `data/samples.json`. Bookmarks last for the browser tab session. RIS export runs in the browser. The project version, public demo and repository links are in `hugo.toml`.

Hugo generates the responsive sea-mist illustration, CSS and JavaScript from `assets/`. Source Sans 3 and STIX Two Text are served locally with their licenses in `static/fonts/`.

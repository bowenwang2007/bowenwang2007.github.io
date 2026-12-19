# Bowen Wang — academic website

Personal academic website, built with Hugo and deployed through the existing GitHub Pages workflow.

## Development

Run `hugo server` from the repository root. Build with `hugo --gc --minify`.
The GitHub Actions workflow uses Hugo 0.164.0.

## Content

English pages live at the root and Chinese pages under `/zh/`. Edit the paired Markdown files in `content/` and the interface text in `i18n/`. The downloadable CV is `static/cv.pdf`. The Chinese project report is `static/papers/literature-radar.pdf`.

The Literature Radar preview uses four public citations in `data/samples.json`. Bookmarks last for the browser tab session. RIS export runs in the browser. The project version, public demo and repository links are in `hugo.toml`.

Hugo compiles CSS and JavaScript from `assets/`. The original sea-mist masthead places the localized name, affiliation and email beside the portrait. A centered navigation bar sits above the single reading column. On mobile, Home, Research and Projects stay visible alongside the language switch and the More menu. The language switch preserves the selected project filter and the expanded paper preview. Source Sans 3 and STIX Two Text are served locally with their licenses in `static/fonts/`.

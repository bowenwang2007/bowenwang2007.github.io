# Bowen Wang — academic website

Personal academic website, built with Hugo and deployed through the existing GitHub Pages workflow.

## Development

Run `hugo server` from the repository root. Build with `hugo --gc --minify`.
The GitHub Actions workflow uses Hugo 0.164.0.

## Content

The website summarises the December 2026 CV and includes the Literature Radar research tool. The downloadable CV is the supplied PDF at `static/cv.pdf`. Hugo copies it to the published site.

The visual direction follows the recovered EduEcon Radar brief: cool sea-mist gradients, readable type, restrained borders, and generous spacing. Original Radar CSS values were not available; this is a new implementation of that direction.

The layout follows the reference structure of Xiaoyang Ye’s academic homepage: a profile masthead with circular portrait, horizontal navigation, and a centered single reading column. Content and sea-mist styling remain specific to Bowen Wang.

# Nabat marketing site

Static site built from the "Website: new brand" Figma section. No dependencies.

    node build.mjs                      # writes docs/**/index.html
    python3 -m http.server -d docs      # preview on http://localhost:8000

- `build.mjs`: page templates
- `src/content.mjs`, `src/insights.json`, `src/legal/`: copy
- `docs/assets/site.css`, `docs/assets/site.js`: styles and behaviour
- `docs/` is what GitHub Pages serves

## Adding a video

Put an MP4 in `docs/assets/video/` under one of these names and run `node build.mjs`. Until a file exists, the page shows the still from the design.

`hero-protect` `hero-restore` `hero-cultivate` `card-sustain` `card-comply` `manifesto` `film` (About and Careers loop) `action-protect` `action-restore` `action-cultivate` `action-sustain` `action-comply`

The three clips in "The intelligence behind NabatOS" are `ai-map`, `ai-idea` and `ai-work`; they play in that order and repeat.

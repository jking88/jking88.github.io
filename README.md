# Personal Website

Plain HTML, CSS, and JavaScript. No build step, no dependencies.

## Run locally

The site uses ES modules, so it must be served over HTTP (opening `index.html` directly won't work).

```sh
python3 serve.py
```

Then open http://localhost:8000. `serve.py` is a plain static server with caching turned off, so changes appear on a normal refresh.

## Edit content

All text, jobs, skills, and links live in [data/content.js](data/content.js). Replace the `TODO` placeholders there.

## Structure

- `css/tokens.css` – colors (green palette), spacing, type scale
- `css/base.css` – reset, layout helpers, scroll-reveal
- `css/components.css` – nav, hero, timeline, skills, footer
- `js/render.js` – builds the page from `data/content.js`
- `js/reveal.js` – scroll animations and active nav link

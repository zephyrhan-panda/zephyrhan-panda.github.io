# Fang Han

Personal website: https://zephyrhan-panda.github.io/

Mathematical Tarot, research and industrial experience. A static site using HTML, CSS, JavaScript and SVG; no build step is required.

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/.

## Editing and publishing

- `index.html`: content and links.
- `style.css`: typography, layout and responsive styles.
- `site.mjs`: artwork viewer and the Cassini-oval study.
- `navigation.mjs`: fixed section navigation.
- `portfolio.mjs` and `cleaning/`: interactive cleaning demonstration.
- `scripts/generate_cassini.py`: reproduce the cover SVG and favicon with Python's standard library.

GitHub Pages publishes the root of `main`. `.nojekyll` keeps the static files unchanged.

## Cover mathematics

The cover is an original family of Cassini ovals: curves whose product of distances to two fixed centres is constant. As the parameter changes, two loops meet at a lemniscate and merge into one loop.

The artwork fills the first screen. Soft local white fades keep the fixed navigation and name readable without a blank vertical strip.

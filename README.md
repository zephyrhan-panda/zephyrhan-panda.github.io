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
- `site.mjs`: artwork viewer and the linear-system study.
- `navigation.mjs`: fixed section navigation.
- `portfolio.mjs` and `cleaning/`: interactive cleaning demonstration.
- `scripts/generate_linear_flow.py`: reproduce the cover SVG and favicon with Python's standard library.

GitHub Pages publishes the root of `main`. `.nojekyll` keeps the static files unchanged.

## Cover mathematics

The curves are trajectories of `x′ = Ax`, with `A = [[0.3, -2.5], [0.5, -0.7]]`.
The eigenvalues are `-0.2 ± i`. The solution functions form a two-dimensional linear space; the individual curved trajectories are not vector subspaces of the plane.

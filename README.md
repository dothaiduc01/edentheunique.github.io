# Eden — PR & Communications Portfolio

Static GitHub Pages portfolio. No framework or build dependencies are required for the deployed site.

- `index.html`: full English portfolio, with accessible expandable case studies.
- `style.css`: responsive layout and motion.
- `script.js`: navigation, scroll progress, reveal animations, image gallery.
- `assets/`: optimized project images selected from Eden's original portfolio.
- `generate.py`: generates the HTML and structured source content (`portfolio-data.json`).

Run `python generate.py` after editing the portfolio data inside the generator, or edit the HTML directly for small content updates. Serve the root folder to preview (for example, `python -m http.server 8000`).

The site intentionally omits birth date, street address, telephone number and private contact data. Campaign outcomes are scoped to their projects and are not claimed as individual results.

GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root). The project site URL is shown by GitHub after Pages is enabled.

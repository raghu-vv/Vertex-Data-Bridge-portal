# Vertex Data Bridge website

Static site for **vertexdatabridge.com**, hosted on GitHub Pages from the `docs/` folder.

- Edit pages in `src/pages/*.html` (each starts with a one-line JSON header: path, nav, title, description).
- Shared header and footer, emails and WhatsApp number live in `build.mjs`.
- Styles: `src/assets/css/site.css` (direction C, "Engineering night").
- Build: `node build.mjs` writes `docs/`. Commit `docs/`; GitHub Pages serves it as is.
- Preview: `python -m http.server 8471 --directory docs`, then open http://localhost:8471
- DNS: see `DNS-SETUP-GODADDY.md`.
- `mockups/directions.html` holds the three visual directions we chose from.

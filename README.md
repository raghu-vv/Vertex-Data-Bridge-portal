# Vertex Data Bridge website

Static site for **vertexdatabridge.com**, hosted on GitHub Pages from the `docs/` folder.

- Edit pages in `src/pages/*.html` (each starts with a one-line JSON header: path, nav, title, description).
- Shared header and footer, emails and WhatsApp number live in `build.mjs`.
- Styles: `src/assets/css/site.css` (P2 "Enterprise Bright").
- Build: `node build.mjs` writes `docs/`. Commit `docs/`; GitHub Pages serves it as is.
- Preview: `python -m http.server 8471 --directory docs`, then open http://localhost:8471
- DNS: see `DNS-SETUP-GODADDY.md`.
- `mockups/` and `prototypes/` hold the earlier design options (P2 was chosen). Prototypes preview: `python -m http.server 8472 --directory prototypes`.
- Contact on the site is only staffing@vertexdatabridge.com (set in `build.mjs`).

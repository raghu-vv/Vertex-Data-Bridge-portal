# Vertex Data Bridge website

Static site for **vertexdatabridge.com**, hosted on GitHub Pages from the `docs/` folder.

- Edit pages in `src/pages/*.html` (each starts with a one-line JSON header: path, nav, title, description).
- Shared header, footer, contact email and links live in `build.mjs`.
- Styles: `src/assets/css/site.css` (P2 "Enterprise Bright").
- Build: `node build.mjs` writes `docs/`. Commit `docs/`; GitHub Pages serves it as is.
- Preview: `python -m http.server 8471 --directory docs`, then open http://localhost:8471
- DNS: see `DNS-SETUP-GODADDY.md`.
- `mockups/` and `prototypes/` hold the earlier design options (P2 was chosen). Prototypes preview: `python -m http.server 8472 --directory prototypes`.
- Email routing (set in `build.mjs`): recruitment and job seeking go to staffing@, everything else to contact@. The Contact Us form opens the visitor's email app; set `FORM_ENDPOINT` (e.g. Formspree) to send it directly instead.
- Tag `v1-p2` is the earlier version (with About and Careers pages).

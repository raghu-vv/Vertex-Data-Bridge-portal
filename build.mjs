// Tiny static build: wraps each src/pages/*.html body in the shared layout and writes docs/.
// Run: node build.mjs   (no dependencies)
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const SRC = join(root, "src"), OUT = join(root, "docs");
const SITE = "https://vertexdatabridge.com";

// Email routing: recruitment and job seeking go to staffing@, everything else to contact@.
const STAFFING = "staffing@vertexdatabridge.com";
const CONTACT = "contact@vertexdatabridge.com";
// Optional: a form service endpoint (e.g. Formspree "https://formspree.io/f/xxxx").
// Empty means the contact form opens the visitor's email app with the message filled in.
const FORM_ENDPOINT = "";

const JOBS = "https://jobs.vertexdatabridge.com";
// Staffing Advisor (VDB Talent Platform) is still in beta and jobs.vertexdatabridge.com isn't live.
// Set to true once it is, and the "Launching soon" card on Products becomes a real link.
const ADVISOR_LIVE = false;
// Shown on the Products page: a "Launching soon" card now, a link card once live.
const ADVISOR_TEXT = `<h3 style="margin-top:4px;font-size:22px">Staffing Advisor</h3><p class="accent">Talent matching</p><p>Employers post requirements; job seekers find openings matched to their skills.</p>`;
const ADVISOR_CARD = ADVISOR_LIVE
  ? `<a class="card" href="${JOBS}" rel="noopener"><p class="k">Vertex Data Bridge</p>${ADVISOR_TEXT}<span class="more">jobs.vertexdatabridge.com ↗</span></a>`
  : `<div class="card soon-card"><p class="k">Vertex Data Bridge <span class="soon">LAUNCHING SOON</span></p>${ADVISOR_TEXT}</div>`;
const VV = "https://www.venture-vertex.com";
const VARC = "https://varc.live";
const INFERPULSE = "https://inferpulse.live";
const SAFETYSIGNAL = "https://safetysignal.ai";

// Short content hashes, added to asset links so browsers fetch fresh CSS/JS after every change.
const ver = (f) => createHash("sha1").update(readFileSync(join(SRC, "assets", f))).digest("hex").slice(0, 8);
const VER = { css: ver("css/site.css"), js: ver("js/site.js") };

// [key, url, label] in the order the owner asked for.
const NAV = [
  ["home", "/", "Home"],
  ["products", "/products/", "Products"],
  ["delivery", "/delivery/", "Delivery"],
  ["staffing", "/staffing/", "Staffing Services"],
  ["company", "/company/", "Company"],
  ["contact", "/contact/", "Contact Us"],
];
const link = (p) => ([k, h, l]) => `<a href="${h}"${k === p.nav ? ' aria-current="page"' : ""}>${l}</a>`;

const head = (p) => `<!doctype html>
<html lang="en-GB" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<link rel="canonical" href="${SITE}${p.path}">
<meta name="theme-color" content="#14244F">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Vertex Data Bridge">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${SITE}${p.path}">
<meta property="og:image" content="${SITE}/assets/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/assets/img/favicon.png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Noto+Sans:wght@400;600&display=swap">
<link rel="stylesheet" href="/assets/css/site.css?v=${VER.css}">
<script>document.documentElement.className="js"</script>
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Vertex Data Bridge","url":"${SITE}","logo":"${SITE}/assets/img/icon-192.png","slogan":"Bridging Data with Intelligence","email":"${CONTACT}","address":{"@type":"PostalAddress","addressLocality":"Bengaluru","addressRegion":"Karnataka","addressCountry":"IN"}}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head"><div class="wrap">
  <a class="logo" href="/" aria-label="Vertex Data Bridge, home"><img src="/assets/img/vdb-mark.png" alt="" width="44" height="31"><span>VERTEX<small>DATA BRIDGE</small></span></a>
  <button class="burger" aria-expanded="false" aria-controls="topnav">Menu</button>
  <nav class="topnav" id="topnav" aria-label="Main">
    ${NAV.map(link(p)).join("\n    ")}
  </nav>
</div></header>
<main id="main">
`;

const foot = () => `
</main>
<footer class="site-foot"><div class="wrap">
  <span>© 2026 Vertex Data Bridge · MSME (Udyam) registered · Bengaluru, India</span>
  <span>General: <a href="mailto:${CONTACT}">${CONTACT}</a> · Staffing &amp; jobs: <a href="mailto:${STAFFING}">${STAFFING}</a></span>
</div></footer>
<script src="/assets/js/site.js?v=${VER.js}" defer></script>
</body>
</html>
`;

// Tokens usable inside page bodies.
//   {{STAFF:Subject}} / {{ASK:Subject}}  -> mailto links to staffing@ / contact@ with that subject
//   {{STAFFING}} {{CONTACT}}             -> the two addresses
const mailto = (to, subj) => `mailto:${to}?subject=${encodeURIComponent(subj)}`;
const fill = (s) => s
  .replace(/\{\{STAFF:([^}]+)\}\}/g, (_, subj) => mailto(STAFFING, subj))
  .replace(/\{\{ASK:([^}]+)\}\}/g, (_, subj) => mailto(CONTACT, subj))
  .replaceAll("{{STAFFING}}", STAFFING)
  .replaceAll("{{CONTACT}}", CONTACT)
  .replaceAll("{{FORM_ENDPOINT}}", FORM_ENDPOINT)
  .replaceAll("{{ADVISOR_CARD}}", ADVISOR_CARD)
  .replaceAll("{{JOBS}}", JOBS)
  .replaceAll("{{VV}}", VV)
  .replaceAll("{{VARC}}", VARC)
  .replaceAll("{{INFERPULSE}}", INFERPULSE)
  .replaceAll("{{SAFETYSIGNAL}}", SAFETYSIGNAL);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(SRC, "assets"), join(OUT, "assets"), { recursive: true });
for (const f of ["CNAME", ".nojekyll", "robots.txt"]) cpSync(join(SRC, f), join(OUT, f));

const urls = [];
for (const file of readdirSync(join(SRC, "pages")).filter((f) => f.endsWith(".html"))) {
  const raw = readFileSync(join(SRC, "pages", file), "utf8");
  const m = raw.match(/^<!--(\{.*?\})-->\s*/s);
  if (!m) throw new Error(`${file}: missing front matter`);
  const p = JSON.parse(m[1]);
  const html = fill(head(p) + raw.slice(m[0].length) + foot(p));
  if (/\{\{/.test(html)) throw new Error(`${file}: unfilled token`);
  const dest = p.path === "/" ? join(OUT, "index.html")
    : p.path === "/404.html" ? join(OUT, "404.html")
    : join(OUT, p.path, "index.html");
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  if (!p.noindex) urls.push(p.path);
  console.log("built", p.path);
}
writeFileSync(join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.sort().map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}\n</urlset>\n`);

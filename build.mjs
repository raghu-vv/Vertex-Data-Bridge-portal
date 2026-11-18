// Tiny static build: wraps each src/pages/*.html body in the shared layout and writes docs/.
// Run: node build.mjs   (no dependencies)
import { readFileSync, writeFileSync, mkdirSync, cpSync, rmSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const SRC = join(root, "src"), OUT = join(root, "docs");
const SITE = "https://vertexdatabridge.com";
const MAIL = { staffing: "staffing@vertexdatabridge.com", raghu: "raghu@vertexdatabridge.com" };
const WA = "https://wa.me/919845985737";

const NAV = [
  ["talent", "/talent/", "Talent &amp; Staffing"],
  ["careers", "/careers/", "Careers"],
  ["services", "/services/", "Services"],
  ["products", "/products/", "Products"],
  ["campus", "/campus/", "Campus"],
  ["about", "/about/", "About"],
];

const head = (p) => `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<link rel="canonical" href="${SITE}${p.path}">
<meta name="theme-color" content="#0B1029">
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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;600&family=Montserrat:wght@600;700&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Vertex Data Bridge","url":"${SITE}","logo":"${SITE}/assets/img/icon-192.png","slogan":"Bridging Data with Intelligence","email":"${MAIL.staffing}","address":{"@type":"PostalAddress","addressLocality":"Bengaluru","addressRegion":"Karnataka","addressCountry":"IN"}}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
  <div class="wrap">
    <a class="brand" href="/" aria-label="Vertex Data Bridge, home">
      <img src="/assets/img/vdb-mark-light.png" alt="" width="40" height="28">
      <span>VERTEX<small>DATA BRIDGE</small></span>
    </a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="nav">Menu</button>
    <nav class="nav" id="nav" aria-label="Main">
      ${NAV.map(([k, h, l]) => `<a href="${h}"${k === p.nav ? ' aria-current="page"' : ""}>${l}</a>`).join("\n      ")}
      <a class="btn btn-gold" href="/contact/">Contact</a>
    </nav>
  </div>
</header>
<main id="main">
`;

const foot = `</main>
<footer class="site-foot">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="brand" href="/" aria-label="Vertex Data Bridge, home"><img src="/assets/img/vdb-mark-light.png" alt="" width="40" height="28"><span>VERTEX<small>DATA BRIDGE</small></span></a>
        <p style="margin-top:16px">Bridging Data with Intelligence.<br>Talent, delivery and products from Bengaluru.</p>
      </div>
      <div><h4>Hire</h4><ul><li><a href="/talent/">Talent &amp; Staffing</a></li><li><a href="/services/">Services</a></li><li><a href="/products/">Products &amp; Platforms</a></li></ul></div>
      <div><h4>Work with us</h4><ul><li><a href="/careers/">Open positions</a></li><li><a href="/campus/">Campus &amp; Internships</a></li><li><a href="/about/">About</a></li></ul></div>
      <div><h4>Contact</h4><ul><li><a href="mailto:${MAIL.staffing}">${MAIL.staffing}</a></li><li><a href="${WA}" rel="noopener">WhatsApp +91 98459 85737</a></li><li>ClayWorks, JP Nagar, Bengaluru</li></ul></div>
    </div>
    <div class="foot-base"><span>© 2026 Vertex Data Bridge · MSME (Udyam) registered · Bengaluru, India</span><span>India channel partner of <a href="https://www.venture-vertex.com" rel="noopener">Venture Vertex LLC</a>, Dallas</span></div>
  </div>
</footer>
<script src="/assets/js/site.js" defer></script>
</body>
</html>
`;

// Tokens usable inside page bodies.
const fill = (s) => s
  .replaceAll("{{MAIL_STAFFING}}", MAIL.staffing)
  .replaceAll("{{MAIL_RAGHU}}", MAIL.raghu)
  .replaceAll("{{WA}}", WA);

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
  const body = fill(raw.slice(m[0].length));
  const html = head(p) + body + foot;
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

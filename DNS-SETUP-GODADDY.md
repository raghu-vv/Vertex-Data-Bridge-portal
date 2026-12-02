# Point vertexdatabridge.com at GitHub Pages (GoDaddy DNS)

You make these changes yourself in GoDaddy. Allow about 20 minutes, then up to a few hours for DNS to spread.

**Golden rule: don't touch the MX or TXT records.** They carry your @vertexdatabridge.com email (staffing@, raghu@) and domain verifications. Change only the rows listed below.

---

## Before you start (once the GitHub repo exists)

1. The site is pushed to GitHub and **Settings → Pages** is set to *Deploy from a branch*, branch `main`, folder `/docs`.
2. In **Settings → Pages → Custom domain**, type `vertexdatabridge.com` and save. (The `docs/CNAME` file already contains this.)
3. Optional but recommended: in your GitHub account go to **Settings → Pages → Add a domain** and verify `vertexdatabridge.com`. GitHub then gives you one TXT record to **add** (don't replace any existing TXT). This stops anyone else claiming the domain on GitHub.
4. The repo is `raghu-vv/Vertex-Data-Bridge-portal`, so the GitHub username below is `raghu-vv`.

## Step 1: take a screenshot of the current DNS

GoDaddy → **My Products** → next to vertexdatabridge.com click **DNS** (or *Manage DNS*). Take a screenshot of the full record list so you can put anything back.

## Step 2: remove GoDaddy's parking / forwarding

- If **Forwarding** (domain or subdomain forwarding) is on for vertexdatabridge.com, delete it. It overrides the records below.
- If there's an **A** record for `@` pointing to a GoDaddy "Parked" address, or a website builder is attached, you'll edit or delete it in Step 3.

## Step 3: apex A records (`@`)

There must be exactly these four **A** records for `@`, and no other A record for `@`:

| Type | Name | Value | TTL |
|---|---|---|---|
| A | @ | 185.199.108.153 | 1 hour |
| A | @ | 185.199.109.153 | 1 hour |
| A | @ | 185.199.110.153 | 1 hour |
| A | @ | 185.199.111.153 | 1 hour |

- Edit the existing `@` A record (pencil icon) to the first value, then **Add New Record** three times for the rest.
- Optional (IPv6): add four **AAAA** records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

## Step 4: `www` CNAME

| Type | Name | Value | TTL |
|---|---|---|---|
| CNAME | www | `raghu-vv.github.io` | 1 hour |

GoDaddy usually already has `www` → `@`. Edit it to `raghu-vv.github.io` (no `https://`, no repo name, and no trailing path). GitHub will redirect `www` to the apex automatically.

## Step 5: leave these alone

- **MX** records (email routing, e.g. Google Workspace, Microsoft 365 or GoDaddy email). **Don't edit or delete them.**
- **TXT** records (SPF `v=spf1 …`, DKIM, DMARC `_dmarc`, Google/Microsoft verification). **Don't edit or delete them.** Only *add* GitHub's verification TXT if you did step 3 above.
- **CNAME** records other than `www` (e.g. `autodiscover`, `email`, `_domainconnect`). Leave them.
- **NS** and **SOA**. Leave them.

## Step 6: later, the jobs subdomain

The Staffing Advisor is hosted on GitHub Pages too, from its own public site repo, with Supabase behind it. Its full checklist is in the VDB Talent Platform project (`staffing-app/app/docs/DEPLOY.md`). When that checklist reaches the DNS step, add:

| Type | Name | Value | TTL |
|---|---|---|---|
| CNAME | jobs | `raghu-vv.github.io` | 1 hour |

- No `https://`, no repo name, and no trailing path. The value is the GitHub account that owns the Advisor's site repo (`raghu-vv` in DEPLOY.md). If that changes, use `<that-account>.github.io`.
- In the Advisor's site repo → **Settings → Pages**, set the custom domain to `jobs.vertexdatabridge.com` and tick **Enforce HTTPS** once it's offered.
- Like step 4, this adds a record only. MX and TXT stay as they are.
- Then switch the website's button on: in `build.mjs` set `ADVISOR_LIVE = true`, run `node build.mjs`, and commit. "Launching soon" becomes an "Open Staffing Advisor" link.

## Step 7: check and switch on HTTPS

1. Wait 15–60 minutes. Check at <https://dnschecker.org> (type A, `vertexdatabridge.com`): you should see the four 185.199.x.153 addresses.
2. GitHub → repo **Settings → Pages**: the custom domain check should turn green. Tick **Enforce HTTPS** (it may take up to an hour after DNS resolves before the box is clickable).
3. Open `https://vertexdatabridge.com` and `https://www.vertexdatabridge.com`. Both should show the site.
4. **Send a test email** to staffing@vertexdatabridge.com from another account and reply from it. If it arrives, the MX records are intact.

## If something goes wrong

- *Site shows GoDaddy parking page:* forwarding is still on, or an old `@` A record is left. Recheck Steps 2–3.
- *GitHub says "Domain's DNS record could not be retrieved":* wait longer; DNS spreads slowly.
- *Email stops:* restore the MX/TXT rows from your Step 1 screenshot.

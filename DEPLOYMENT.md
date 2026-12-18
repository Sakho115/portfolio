# SAKHO115 — Vercel Production Deployment Guide

This guide documents the verified procedure to deploy **SAKHO115** from GitHub to Vercel safely with clean SPA routing, valid SEO metadata, and working email correspondence dispatch.

---

## 1. Repository & Build Configuration

Vercel reads the checked-in `vercel.json` and `package.json`:

- **Framework Preset**: `Vite`
- **Install Command**: `npm install` (or default)
- **Build Command**: `npm run build` (`tsc && vite build`)
- **Output Directory**: `dist`
- **Node.js Runtime**: Node `20.x` (verified locally on `v20.20.2`)

### Routing & Static Assets (`vercel.json`)

`vercel.json` is preconfigured to:
1. Rewrite SPA application paths (`/`, `/human`, `/skeleton`, `/story`, `/skeleton/observatory`, `/contact`, `/choose-world`, `/intro`) to `/index.html` cleanly on direct visit or browser refresh.
2. Preserve direct file access to `/assets/*`, `/api/*`, `/sitemap.xml`, `/robots.txt`, and `/favicon.ico`.
3. Serve immutable `Cache-Control` headers for `/assets/*` alongside standard security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).

---

## 2. Environment Variables (Vercel Dashboard)

Configure these in **Vercel Project Settings -> Environment Variables** before your production build:

### A. Canonical Site URL (Required for Production SEO)

| Variable | Scope | Value | Purpose |
| :--- | :--- | :--- | :--- |
| `VITE_SITE_URL` | Production (and Preview if desired) | `https://your-production-domain.com` *(no trailing slash)* | Replaces `https://YOUR_DOMAIN` inside `dist/sitemap.xml` and `dist/robots.txt` at build time, enables `<link rel="canonical">`, and populates absolute `og:url` / `og:image` tags & JSON-LD URLs. |

> **Important**: Never leave `YOUR_DOMAIN` in live production sitemaps. Trigger a redeploy whenever you add or update `VITE_SITE_URL`, because Vite bakes `VITE_*` variables during `npm run build`.

### B. Correspondence Email Delivery (Choose Option 1 or Option 2)

Without email credentials configured, the Correspondence forms **honestly** report `"Email Delivery Endpoint Pending Configuration"` instead of faking delivery.

- **Option 1 — Built-in Vercel Serverless `/api/contact` (Recommended)**:
  - Set `CONTACT_TO_EMAIL` = destination inbox email (e.g. your email address)
  - Set `CONTACT_FROM_EMAIL` = verified sender address matching your email provider
  - Set either **`BREVO_API_KEY`** (Brevo Transactional Email API key) **or** **`RESEND_API_KEY`** (Resend API key) as **Secret / Production** environment variables (never prefixed with `VITE_`).
- **Option 2 — External Form Endpoint**:
  - Set `VITE_CONTACT_ENDPOINT` = external HTTPS endpoint (e.g. Formspree / Web3Forms endpoint).
- **Optional fallback link**:
  - Set `VITE_CONTACT_EMAIL` if you want an unconfigured form fallback to offer an `Open Mail Client` `mailto:` link populated with a valid public email address.

---

## 3. GitHub Connection & Deployment Steps

1. Initialize or verify Git tracking cleanly, commit code, and push to GitHub (confirm no `.env` or secret files exist in Git history).
2. In the **Vercel Dashboard**, choose **Add New -> Project** and import your GitHub repository.
3. Confirm Framework = **Vite**, Build Command = `npm run build`, Output Directory = `dist`.
4. Add `VITE_SITE_URL` and your email provider environment variables from Step 2.
5. Click **Deploy**.
6. Attach your custom domain under **Settings -> Domains** once HTTPS provisioning completes; ensure `VITE_SITE_URL` matches your primary canonical domain (`https://...`) and trigger a final production redeploy so `sitemap.xml` and `robots.txt` stamp cleanly.

---

## 4. Post-Deployment Verification Checklist

Run against your live Vercel URL (`https://your-domain/`):

- [ ] `https://your-domain/` renders Entrance Landing cleanly
- [ ] `https://your-domain/human` works on direct navigation & browser refresh (no 404)
- [ ] `https://your-domain/skeleton` works on direct navigation & refresh
- [ ] `https://your-domain/skeleton/observatory` renders WebGL Neural Cosmos & GLB references cleanly
- [ ] `https://your-domain/story` loads cleanly on direct navigation
- [ ] `https://your-domain/robots.txt` shows `Allow: /` and `Sitemap: https://your-domain/sitemap.xml`
- [ ] `https://your-domain/sitemap.xml` lists all 6 public routes with `https://your-domain/...`
- [ ] Open Graph / Social Card metadata returns valid tags (`og:image` `200 OK` on `/assets/generated/transformation-split.jpg`)
- [ ] Correspondence form (`Human World` & `Convergence`) delivers a test email to `CONTACT_TO_EMAIL` with `200 OK` from `/api/contact`

---

## 5. Rollback Procedure

If any issue surfaces after promoting a deployment:
1. Open **Vercel Dashboard -> Deployments**.
2. Locate the previous verified production deployment.
3. Click **`...` -> Instant Rollback** (or **Promote to Production**).
4. Traffic shifts back immediately at the edge with zero rebuild wait.

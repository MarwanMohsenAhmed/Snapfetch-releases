# SnapFetch Official Website

Static, zero-dependency publishable website for **SnapFetch** (Android offline-first media player, resumable downloader, and hardware video compressor).

## What's Included
- `index.html`, `styles.css`, `app.js` — responsive landing page with live GitHub Releases `latest.json` lookup (graceful fallback to `v1.0.0-build.34`), Light / Dark / AMOLED theme toggle, English / Arabic (RTL) toggle, interactive app preview, 12-platform supported sites directory, installation & SHA-256 verification guide, filterable changelog, and FAQ accordion.
- `assets/snapfetch-logo.png` — official SnapFetch brand icon.
- `404.html`, `robots.txt`, `.nojekyll` — ready for static hosting.

## Quick Publish Options

### 1. GitHub Pages
1. Create a repository (or add a `docs/` folder or `gh-pages` branch in `Snapfetch-releases`).
2. Upload all files from this folder to the root of that branch/folder.
3. Go to **Settings → Pages → Build and deployment** and select the branch/folder.

### 2. Cloudflare Pages / Netlify / Vercel
- Drag and drop this extracted folder into **Netlify Drop** or **Cloudflare Pages Direct Upload**, or connect the repo with build command empty and publish directory `.`.

## Automatic Release Updates
`app.js` automatically fetches:
`https://github.com/MarwanMohsenAhmed/Snapfetch-releases/releases/latest/download/latest.json`
with a fallback to the GitHub Releases API and a pinned `v1.0.0-build.34` default, so new CI builds appear on the download button automatically.

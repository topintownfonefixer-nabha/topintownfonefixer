TOP IN TOWN FONEFIXER — Deployment Package (v10.26.12)
======================================================
Domain: https://topintownfonefixer.in/
Location: Nabha, District Patiala, Punjab (147201)
Helpline: +91-8847483009
Firebase RTDB: https://fonefixer-332211-default-rtdb.asia-southeast1.firebasedatabase.app

Active Production Files:
- index.html               : Main Marketplace PWA (v10.26.12) — Customer, Shopkeeper, Rider & Admin Portals
- p.html                   : Unified Partner Onboarding & Admin KYC Vault (synced to same RTDB)
- sw.js                    : Service Worker (cache key: fonefixer-v10.26.12; network-first HTML, Firebase bypass)
- manifest.json            : Web App Manifest for Android/iOS standalone installation
- robots.txt               : Search engine crawl rules + sitemap pointer
- sitemap.xml              : Canonical XML sitemap for https://topintownfonefixer.in/
- CNAME                    : Custom domain pointer (topintownfonefixer.in)
- favicon.ico / icons/     : Brand circular favicon, apple-touch-icon & maskable PWA icons

Post-Deploy Checklist:
1. Verify index.html and p.html both point to https://fonefixer-332211-default-rtdb.asia-southeast1.firebasedatabase.app (no trailing slash).
2. Confirm GitHub Pages "Enforce HTTPS" is enabled for topintownfonefixer.in.
3. Hard-refresh once (or tap the PWA update banner) to activate cache fonefixer-v10.26.12 and purge old caches.
4. Remove legacy files (index2.html, index3.html, PartnerLogin.html, old README_DEPLOY_v10.12.*).

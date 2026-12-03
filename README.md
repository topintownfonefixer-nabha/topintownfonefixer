# TOP IN TOWN FONEFIXER — Upgraded PWA (v2)

## Key Features
- **Public Customer View (Zero Data Exposure):** 3-step booking flow with Android/iPhone service tiles, Luhn + TAC smart IMEI auto-lookup, Nabha area quick-chips, English/ਪੰਜਾਬੀ/हिंदी switcher, and WhatsApp handoff (`+918847383009`).
- **Private 2-Factor Order Tracker:** Reveals order status and handover photos only when both `Order ID (TIT-XXXX)` and `Registered 10-Digit Mobile` match.
- **PIN-Locked Admin Dashboard (Default PIN: `4821`):** Orders, phone numbers, estimates, part costs, and net profit stay hidden from the DOM until unlocked. Includes stage filters, 1-tap WhatsApp updates, and CSV backup export.
- **Mandatory Geotag Photo & Condition Proof:** Enforces live rear-camera capture with GPS + IST + Order ID + Nabha Landmark watermark and structured condition checklist at Pick-Up and Delivery.

## Deploy to `aravk412-art/topintown-fonefixer`
1. Upload `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`, and `README.md` to the root of your `main` branch.
2. Enable **GitHub Pages** (`Settings -> Pages -> main / (root)`).
3. Change `ADMIN_PIN` inside `index.html` before sharing publicly.

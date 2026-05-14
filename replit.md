# Flourish Landscaping

A multi-page static website for Flourish Landscaping, a Northern Illinois landscaping company that emphasizes communication, reliability, and science-backed premium services at fair prices.

## Pages
- `index.html` — Home with hero, value props, featured services
- `services.html` — Full service catalog (essential + premium/science-backed)
- `deals.html` — Subscription tiers, Flourish Points rewards, sweepstakes, discounts
- `gallery.html` — "Take a Look!" project gallery + experimental control studies
- `about.html` — Mission, values, innovation goals
- `contact.html` — Contact form with photo upload and quick-quote messaging

## Shared Assets
- `styles.css` — Green (#1b4d2e / #2e7d32) + gold (#c9a227) premium color scheme
- `script.js` — Shrinking navbar on scroll, active link highlighting, modal, contact form preview/submit
- `images/` — Folder for uploaded photos (currently empty; cards show styled placeholders)

## Run
Static site served via `python3 -m http.server 5000` ("Start application" workflow).

## Notes
- Contact form is front-end only (shows confirmation message). To actually receive submissions, we'd need a backend or a service like Formspree.
- Image cards display green/gold placeholders until real photos are added to `images/`.

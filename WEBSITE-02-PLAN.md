# TACO DE PARIS — Website 02

## Project goal
Build a completely separate, mobile-first, tourist-friendly website experience for TACO DE PARIS in Málaga. Website 01 at the repository root must remain untouched while both concepts are presented for the restaurant to choose from.

## Design direction
**Urban Editorial / Málaga Street Food**
- Bright, welcoming editorial layout; avoid generic dark-and-gold luxury styling.
- Brand palette: red #E31822, black #101010, yellow #F4C400, off-white #F6F6F4, white #FFFFFF.
- Preserve the original logo artwork and proportions.
- Use the real shop photograph as an authentic location/brand image.
- Do not present stock imagery as actual restaurant food. Any illustrative imagery must be labelled.

## Audience and priorities
1. Tourists and visitors discovering the shop on a phone.
2. Local Málaga customers who already know the food.
3. Spanish, English and French language support.
4. Fast understanding: what the shop serves, prices, opening hours, location and how to order.

## Verified business facts
- Name: TACO DE PARIS
- Tagline: French Tacos · Kebab · Pizzas
- Address: C/ Puerta de Buenaventura, 2, Málaga, Spain
- Map: https://maps.app.goo.gl/JDP1Z9PTPxXP8dSb7
- WhatsApp: +34 622 456 838 — https://wa.me/34622456838
- Hours: every day, 15:00–07:00 (crosses midnight)
- Service: takeaway and delivery; no dine-in
- Delivery area: within 3 km; €10 minimum for delivery only
- Delivery fee: confirm with restaurant; do not invent a fixed fee
- Payment: cash and card; no online payment
- Halal options; do not imply formal certification
- No verified social profiles or current promotions

## Experience requirements
- Thumb-friendly mobile navigation and prominent menu/directions/order actions.
- Clear menu categories, all 65 items and verified prices; descriptions only where supplied.
- Explain French Tacos in plain language for visitors.
- Language selector: ES / EN / FR. Translation must be complete and reviewed before launch.
- Directions link and address visible without hunting.
- Opening hours shown clearly, including overnight schedule.
- WhatsApp order flow with transparent pickup/delivery rules.
- Accessibility: readable contrast, keyboard support, semantic HTML, reduced-motion support.
- Performance: responsive images, minimal JavaScript, no unnecessary libraries.
- SEO: unique metadata, canonical URL, hreflang, sitemap, robots, Restaurant JSON-LD, Open Graph.
- No fake reviews, ratings, offers, popularity claims or automated order tracking.

## Phased delivery
- Phase 0 — repository safety and project blueprint.
- Phase 1 — visual foundation, responsive shell, navigation and language architecture.
- Phase 2 — complete menu experience and all verified menu data.
- Phase 3 — cart and WhatsApp order flow, pickup/delivery validation.
- Phase 4 — tourist information, directions, FAQs and visitor-friendly content.
- Phase 5 — multilingual SEO, structured data and social previews.
- Phase 6 — mobile QA, accessibility, performance and launch checks.

## Repository and deployment
- Website 01 remains at the root.
- Website 02 lives only in `/website-02/`.
- Expected Pages URL: https://alishah1029384756.github.io/taco-de-paris-website/website-02/
- Reuse verified logo and shop photo from the parent `/assets/` folder; do not duplicate large files.
- Final choice by the restaurant happens only after both versions are ready for review.

## Quality gates
Each phase must be checked before moving on. Never claim browser/device testing unless it was actually performed. Verify all links, language coverage, menu prices, order rules, mobile layout, metadata and deployment path before presenting the final candidate.

## Verified technical implementation

This stack record is based on the current Website 02 source tree and implementation files. It describes what is present, not a claim of independent device testing.

- **Languages and web standards:** HTML5, CSS3, and browser-native JavaScript (Vanilla JavaScript).
- **Styling and responsive layout:** custom CSS; CSS media queries; CSS custom properties; no CSS framework detected.
- **JavaScript architecture:** separate `app.js` and `cart.js`; no frontend framework or bundler detected.
- **Browser storage:** `localStorage` for the selected language and cart contents.
- **Browser APIs and capabilities:** DOM events, `MutationObserver`, `window.open`, and `matchMedia` for reduced-motion preference.
- **External resources:** Google Fonts (DM Sans and Oswald); WhatsApp click-to-chat order handoff; Google Maps directions link.
- **SEO and sharing:** canonical URL, Open Graph, Twitter card metadata, Restaurant JSON-LD, `robots.txt`, and XML sitemap.
- **Hosting/deployment:** GitHub Pages static hosting; no server-side backend, database, online payment processor, or paid runtime API is present in this implementation.
- **Development workflow:** Git and GitHub repository; GitHub Actions validation workflow is present at `.github/workflows/validate.yml` (workflow execution status must be checked separately).
- **Dependencies:** no package manifest or installed runtime dependency is present in the Website 02 directory; Google Fonts is an external font resource.
- **Not verified:** browser/device QA, Lighthouse scores, automated end-to-end checkout testing, and real WhatsApp order completion.

Keep this record updated only when a technology is confirmed in the source or deployment configuration. Do not add a framework, database, API, or testing tool unless evidence is found.

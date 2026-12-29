# CleanEco info website handoff (read this; don't scan the repo)
Static marketing site about the CleanEco app. Plain HTML + CSS + a little vanilla JS. No framework, no build, no backend, no login.

## Pages
index.html, features.html, how-it-works.html, waste-guide.html, about.html, faq.html, contact.html, terms.html, privacy.html, 404.html

## Files
css/style.css (variables, reset, layout, components), css/pages.css (page-specific)
js/config.js (businessName CleanEco, whatsappNumber 919999999999, facebookPage, instagramUser, email, phone, serviceAreas[], hours)
js/layout.js (inserts header + footer + floating WhatsApp button on every page, mobile menu, active link, back-to-top)
js/main.js (scroll reveal, FAQ accordion, counters, tabs, contact form -> opens WhatsApp or mailto with the message)
js/data.js (features[], steps[], wasteTypes[] (11: name, binColor, examples, eligibility), faqs[]) so pages render from one place
assets/ (logo.svg, icons as inline SVG, screenshots as placeholders)

## Design
- Clean, modern, trustworthy. Brand green #16a34a, dark #0f172a, light background #f8fafc, accent amber #f59e0b.
- Font: Inter from Google Fonts, system fallback. Big headings, short lines, lots of white space.
- Rounded cards, soft shadows, simple line icons, subtle scroll animations (respect prefers-reduced-motion).
- Mobile-first: works at 360px, 768px, 1440px. Touch targets 44px+.
- Accessible: semantic HTML, one h1 per page, alt text, labels, focus styles, good contrast.
- SEO: unique title and meta description per page, Open Graph tags, favicon, sitemap.xml, robots.txt.
- Social buttons: WhatsApp https://wa.me/<number>?text=..., Messenger https://m.me/<page>, Instagram https://ig.me/m/<user>.
- App screenshots: placeholder frames (phone and laptop mockups drawn with CSS) with captions; real images can replace them later.
- No fake statistics. Use plain statements, or real numbers with a source link.
- Legal: footer links to terms.html and privacy.html on every page; under every WhatsApp/Facebook/Instagram/book button: "By messaging us you agree to our Terms and Privacy Policy" (both linked); every form has an UNTICKED consent checkbox that must be ticked to submit. No analytics, tracking pixels or third-party cookies by default.

## Content
<PASTE THE "Content to write about" SECTION HERE>

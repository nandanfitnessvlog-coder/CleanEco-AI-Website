# CleanEco website

A static site in plain HTML, CSS and JavaScript. There is nothing to build or install.

## Preview

```
npm run dev
```

Open <http://localhost:5050>. Use a server rather than opening files directly, because `404.html` only loads its styles from one.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `features.html` | Features and "Old way vs CleanEco" |
| `how-it-works.html` | Steps for customers, drivers and admins |
| `waste-guide.html` | Searchable waste types |
| `about.html` | Mission, technology, team |
| `faq.html` | Searchable questions |
| `contact.html` | Chat links, message form, map |
| `terms.html`, `privacy.html` | Legal pages |
| `404.html` | Page not found |

## Change contact details: `js/config.js`

| Setting | What to enter |
| --- | --- |
| `whatsappNumber` | Country code and number, digits only: `919999999999` |
| `facebookPage` | Page username only, not the full link |
| `instagramUser` | Username without `@` |
| `email`, `phone`, `hours` | Shown on the Contact page and in the footer |
| `serviceAreas` | A list: `["Area one", "Area two"]` |
| `mapQuery` | City for the Contact page map |
| `legal` | Business name, address, court city, start date and Grievance Officer for the legal pages |

Most empty settings are hidden on the site. Empty `legal` settings show as yellow placeholders.

## Change content: `js/data.js`

| List | Where it appears |
| --- | --- |
| `features` | Home page feature cards |
| `featureGroups`, `comparison` | Features page |
| `steps` | Home page "How it works" |
| `timelines`, `stages`, `mocks` | How It Works page |
| `wasteTypes` | Waste Guide; items with `featured: true` also show on Home |
| `faqs` | FAQ page; the first 4 also show on Home |

Keep each FAQ's `group` exactly as one of: `Booking`, `Location`, `Payments and Fines`, `Drivers`, `Privacy`.

Other text, including the team cards in `about.html`, is in the HTML files. When you edit a legal page, change its "Last updated" date too.

## Before going live

- [ ] Replace the placeholder WhatsApp number and fill in `js/config.js`
- [ ] Replace `https://example.com` in `sitemap.xml` and `robots.txt`
- [ ] Fill in or remove the team cards in `about.html`
- [ ] Check the draft text, bin colours and approval rules
- [ ] Have a lawyer review `terms.html` and `privacy.html`, then delete the comment at the top of each

## Host it

Everything in this folder becomes public, including this file and `SITE_HANDOFF.md`. Leave out anything you don't want published.

### Netlify

1. Log in to Netlify and add a new site.
2. Drag this folder in, or connect a Git repository. Leave the build command empty and set the publish directory to `.`
3. Add your domain in the site's domain settings.

### GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings > Pages**, choose **Deploy from a branch**, then pick `main` and `/ (root)`.
3. Add your domain under **Custom domain**.

Without a custom domain, the address is usually `username.github.io/repository/`. The site works there, but `404.html` loses its styling and its links break, because its paths start with `/`. To fix that, add `/repository` to the start of those paths in `404.html`.

Both hosts show `404.html` for missing pages automatically.

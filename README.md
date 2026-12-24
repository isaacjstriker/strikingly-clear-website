# Clear View Windows — Website

Landing page for **Clear View Windows**, a window washing business in Troy, NY.
Built with plain **HTML, CSS and JavaScript**. No frameworks, no build step.

## Viewing the site

Open `index.html` in a browser. Or, to run a local server:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Folder structure

```
clear-view-windows/
├── index.html          # Home / landing page
├── css/
│   └── styles.css      # All styles (design tokens at the top)
├── js/
│   └── script.js       # Mobile nav, header shadow, footer year, quote form
├── images/
│   └── favicon.svg     # Logo mark / browser tab icon
├── service-areas/      # FUTURE: one page per town (e.g. albany.html)
├── blog/               # FUTURE: blog posts
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # List of pages for search engines
└── README.md
```

## Common edits

| What                         | Where                                                    |
|------------------------------|----------------------------------------------------------|
| Brand colors, fonts, spacing | `css/styles.css` → section 1 "Design Tokens"             |
| Phone, email, domain         | Search all files for `PLACEHOLDER`                       |
| Quote form recipient email   | `js/script.js` → `SETTINGS.quoteEmail`                   |
| Services                     | `index.html` → SERVICES section (copy a `card` block)    |
| Service area towns           | `index.html` → SERVICE AREAS section **and** JSON-LD `areaServed` in `<head>` |
| Hero photo                   | Add `images/hero.jpg`, see comment in `styles.css` section 6 |

## Before going live

- [ ] Replace all `PLACEHOLDER` values (phone, email, domain)
- [ ] Confirm claims such as "Fully Insured" and the streak-free guarantee terms
- [ ] Add `images/og-image.jpg` (1200×630) for social media link previews
- [ ] Set up a Google Business Profile with the same name, phone and area

## Roadmap

1. **Service area pages:** create `service-areas/<town>.html`, then turn the town
   names in the Service Areas section into links and add each page to `sitemap.xml`.
2. **Blog:** `blog/` folder, with social media integration later.
3. **Quote form:** currently opens the visitor's email app (`mailto:`). Can be
   swapped for a form service (Formspree, Netlify Forms) without a custom backend.

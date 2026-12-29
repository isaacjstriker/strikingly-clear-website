# Strikingly Clear Windows — Website

Landing page for **Strikingly Clear Windows**, a window washing business serving the Troy, NY area.
Built with plain **HTML, CSS and JavaScript**. No frameworks, no build step.

## Viewing the site locally

**Option 1: double-click.** Open `index.html` in your browser. This works for this
single-page site.

**Option 2: local server (recommended).** This behaves like the real website, and
you'll need it once there are multiple pages. In Terminal:

```bash
cd ~/github.com/clear-view-windows
python3 -m http.server 8000
```

Then visit <http://localhost:8000>. Press `Ctrl + C` in Terminal to stop the server.
After editing a file, save it and refresh the browser.

**Option 3: VS Code.** Install the "Live Server" extension, right-click `index.html`
and choose **Open with Live Server**. The page refreshes automatically when you save.

## Folder structure

```
clear-view-windows/
├── index.html          # Home / landing page
├── css/
│   └── styles.css      # All styles (design tokens/colors at the top)
├── js/
│   └── script.js       # Mobile nav, header shadow, footer year, quote form
├── media/
│   ├── logo/           # Logo + favicon
│   ├── photos/         # Web-ready photos used on the site
│   └── originals/      # Full-size photo archive (NOT tracked in git)
├── service-areas/      # FUTURE: one page per town (e.g. albany.html)
├── blog/               # FUTURE: blog posts
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # List of pages for search engines
└── README.md
```

## Common edits

| What                         | Where                                                         |
|------------------------------|---------------------------------------------------------------|
| Brand colors, fonts, spacing | `css/styles.css` → section 1 "Design Tokens"                  |
| Phone, email                 | `index.html` → search `CONTACT` (contact section, footer) **and** `telephone` in `<head>`; `js/script.js` → `SETTINGS.contactPhone` / `contactEmail` |
| Domain                       | Search all files for `PLACEHOLDER`                            |
| Winter special offer text    | `index.html` → WINTER OFF-SEASON SPECIAL → `.special-offer`   |
| Business hours               | `index.html` → search `HOURS` (contact section, footer) **and** `openingHoursSpecification` in `<head>` |
| Quote form recipient email   | Web3Forms dashboard (web3forms.com). Access key: `js/script.js` → `SETTINGS.web3formsKey` |
| Hero photo                   | Replace `media/photos/hero_image.jpg` (about 2000×1000, under 300 KB), see `styles.css` section 6 |
| Logo                         | Put the designer's file in `media/logo/` and update the `<img>` in the header |

## Seasonal content

The **Winter Off-Season Special** is a separate section (`#winter-special`) with its own
CSS block (`styles.css` section 8). When the season changes, edit or replace that section
and update the "Winter Special" nav link and the page `<title>`.

## Before going live

- [ ] Replace all `PLACEHOLDER` values (domain, winter offer details, About Us text)
- [ ] Add `media/photos/og-image.jpg` (1200×630) for social media link previews
- [ ] Add the designer's logo
- [ ] Set up a Google Business Profile with the same name, phone, hours and area

## Roadmap

1. **Service area pages:** create `service-areas/<town>.html`, add a town list to the
   Service Area section, update `areaServed` in the structured data, and add each page
   to `sitemap.xml`.
2. **Blog:** `blog/` folder, with social media integration later.
3. **Quote form:** currently opens the visitor's email app (`mailto:`). Can be
   swapped for a form service (Formspree, Netlify Forms) without a custom backend.

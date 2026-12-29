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
| Domain                       | `www.strikinglyclear.com` in `index.html` (`<head>`), `sitemap.xml`, `robots.txt` |
| Search title / description   | `index.html` → META / SEO at the top of `<head>`            |
| Towns served                 | `index.html` → search `SERVICE AREA` (town list, FAQ, `areaServed`) |
| Link preview image           | `media/photos/og-image.jpg` (1200×630)                         |
| Winter special offer text    | `index.html` → WINTER OFF-SEASON SPECIAL → `.special-offer`   |
| Business hours               | `index.html` → search `HOURS` (contact section, footer) **and** `openingHoursSpecification` in `<head>` |
| Quote form recipient email   | Web3Forms dashboard (web3forms.com). Access key: `js/script.js` → `SETTINGS.web3formsKey` |
| Hero photo                   | Replace `media/photos/hero_image.jpg` (about 2000×1000, under 300 KB), see `styles.css` section 6 |
| Logo                         | Put the designer's file in `media/logo/` and update the `<img>` in the header |

## Seasonal content

The **Winter Off-Season Special** is a separate section (`#winter-special`) with its own
CSS block (`styles.css` section 8). When the season changes, edit or replace that section
and update the "Winter Special" nav link and the page `<title>`.

## To-do

### Website
- [ ] Replace all `PLACEHOLDER` values (winter offer details)
- [x] Add `media/photos/og-image.jpg` (1200×630) for social media link previews
- [ ] Add the designer's logo
- [ ] Replace the temporary stock photos with your own photos of your work
      (`hero_image`, `our_methods_1`–`3`, `how_it_works_image`, `why_us_image` in
      `media/photos/`). Only use photos of clients' homes with their permission.
- [ ] Consider keyword-rich section headings, for example:
      "Our Process" → "How Our Window Cleaning Works", and
      "Professional Windows Call for Professional Methods" → "Professional Window Cleaning Methods"
- [ ] Add a testimonials section with real customer reviews (template in `index.html`,
      Why Choose Us section)
- [ ] Add a short accessibility statement with a contact for reporting problems
- [ ] Have someone test the site with a screen reader (VoiceOver on Mac/iPhone)

### Hosting / GitHub
- [ ] Turn on **Enforce HTTPS** (repo Settings → Pages) once GitHub issues the certificate
- [ ] Verify the domain under GitHub account Settings → Pages (TXT record in Cloudflare)
- [ ] Ask GitHub Support to remove cached views and garbage-collect the old commits
      that contained client photos (commit IDs saved during the history rewrite)
- [ ] After GitHub confirms, delete the local backup bundles that still contain the
      old photos
- [ ] GitHub Settings → Emails: turn on "Keep my email addresses private" and
      "Block command line pushes that expose my email"

### Local SEO (outside the website)
- [ ] **Google Business Profile:** set up as a service-area business (address hidden),
      list the same towns as the site, and use the same name, phone and hours.
      This is the biggest factor for Google Maps and "near me" results.
- [ ] **Google Search Console:** add the site and submit
      `https://www.strikinglyclear.com/sitemap.xml`; import it into Bing Webmaster Tools
- [ ] **Reviews:** ask happy customers for Google reviews
- [ ] **Local phone number (optional):** a free Google Voice number with a 518 area code
      that forwards to (802) 565-2118. If you switch, update the phone everywhere
      (see Common edits).

## Roadmap

1. **Service area pages:** create `service-areas/<town>.html` for the towns in the
   Service Area list, turn each town pill into a link to its page, and add each page
   to `sitemap.xml`.
2. **Blog:** `blog/` folder, with social media integration later.

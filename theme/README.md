# Brandweave Framer theme

`brandweave-framer/` is a static export of the Framer "Kontra" agency template, rebranded for Brandweave
(copy, prices, contact details, wordmark taken from the live site backup in `backups/`).

Preview locally from `theme/brandweave-framer`: `python3 -m http.server 8765`, then open
`/unusual-object-276238.framer.app/index.html`.

## Still placeholder (template content, not Brandweave's)
- Client logo marquee, Featured work projects/images, testimonial (Halden), "Recognition & press" table
  (incl. the visible "Sample entries — replace with yours" line)
- Photos/illustrations in `framerusercontent.com/images/`, OG image, favicon
- Footer socials (Framer / Contra / X) and the "Made in Framer" badge
- `/services` page was exported as Framer's not-found page; `/blogs` is a copy of the home page
- Nav label "Studio" (live site uses "About")

## Deployable site (`theme/brandweave-site/`)
Full site build deployed to brandweave.digital: rebranded Framer pages (work, services, studio, blogs, contact, legal)
plus the portal restored from the 2026-11-27 backup (login, signup, reset, account, admin, css, js, assets).
Nav: Work, Services, Blog, Contact, Signup (Signup -> /signup.html). `.htaccess` has no Content-Security-Policy on purpose.
Images and CMS data (work, blog posts) still load from the Framer CDN and are template content.

## SEO and content map (live)
- Real Brandweave content restored at its original URLs: /blog/ (28 posts), /services.html and /services/*.html, /work/ and /work/*.html, /resources/, /privacy-policy/, /service-terms/, /contact.html, portal pages.
- Nav (Work, Services, Blog, Contact, Signup) and all CTAs point to those pages.
- Framer template pages that have no Brandweave content yet (/studio/, /blogs/<post>/, /work/<template case study>/) are `noindex`; /services/, /blogs/, /contact/ and /legal/ 301 to the real pages (see `.htaccess`).
- robots.txt, sitemap.xml (49 URLs), llms.txt and the ahrefs / IndexNow key files restored. Home has Organization JSON-LD, brand favicon and og:image.
- Footer socials are generic placeholders (instagram.com, linkedin.com, behance.net) until real profile URLs are supplied.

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

## Site build (`theme/brandweave-site/`, deployed to brandweave.digital)
The site is the Framer template (Home, Work, Services, Blogs, Contact, Legal, Studio) with Brandweave text and content:
- Services page, Contact, Legal (privacy + terms) and the FAQ/about/process text come from the old site's copy.
- Work (6 case studies) and Blog (27 articles) are real CMS content: `/work/<slug>` and `/blogs/<slug>`. Images were recoloured to the orange palette once (`/media`).
- Old URLs redirect to the new pages (see `.htaccess`), e.g. `/blog/<slug>.html` -> `/blogs/<slug>`, `/work/things.html` -> `/work/things`.
- Nav: Work, Services, Blog, Contact, Signup (Signup -> `/signup.html`, the client portal kept from the old site).
- CMS data lives in `cms/bw/*.framercms` and is read by byte range; `cms/range.php` serves the slices (needs PHP).
- `theme/tools/` holds the build scripts (`build_all.sh`); they expect the template mirror and extracted content outside the repo.

## Still template content
- Studio page (team, address, hours), client logos/marquee, testimonial, awards table, template photos on Home/Studio.
- Footer socials are generic instagram.com / linkedin.com / behance.net until real profile URLs are supplied.
- Case-study "Duration" shows a dash (no duration in the old pages); gallery images repeat the cover and brand imagery.

# Graph Report - brandweave  (2026-11-27)

## Corpus Check
- 51 files · ~624,387 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 56 file(s) not represented in the graph (top: .woff2 38, .css 6, (none) 4)

## Summary
- 599 nodes · 1782 edges · 43 communities (27 shown, 16 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 48 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bdd1dd60`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- hostinger-brandweave.digital-20261127-0735/js/sb.js
- $$
- $$
- brandweave.digital/js/admin.js
- $
- _
- $
- _
- hostinger-brandweave.digital-20261127-0735/js/admin.js
- esc
- brandweave.digital/js/request-wizard.js
- qt
- toast
- Ct
- brandweave.digital/js/sb.js
- brandweave.digital/js/effects.js
- hostinger-brandweave.digital-20261127-0735/js/effects.js
- hostinger-brandweave.digital-20261127-0735/js/brand-share.js
- brandweave.digital/js/brand-share.js
- brandweave.digital/js/auth.js
- Ce
- brandweave.digital/js/consent.js
- brandweave.digital/js/price-editor.js
- hostinger-brandweave.digital-20261127-0735/js/consent.js
- brandweave.digital/js/countries.js
- brandweave.digital/js/reset.js
- Ponytail

## God Nodes (most connected - your core abstractions)
1. `$` - 100 edges
2. `$` - 100 edges
3. `$$` - 80 edges
4. `$$` - 80 edges
5. `_` - 62 edges
6. `_` - 62 edges
7. `esc()` - 48 edges
8. `esc()` - 48 edges
9. `Ct()` - 29 edges
10. `Ct()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `ft()` --indirect_call--> `De()`  [INFERRED]
  backup-2026-11-27/brandweave.digital/js/account.js → backup-2026-11-27/brandweave.digital/js/admin.js
- `qt()` --indirect_call--> `r()`  [INFERRED]
  backup-2026-11-27/brandweave.digital/js/admin.js → backup-2026-11-27/brandweave.digital/js/consent.js
- `Ct()` --indirect_call--> `r()`  [INFERRED]
  backup-2026-11-27/brandweave.digital/js/admin.js → backup-2026-11-27/brandweave.digital/js/consent.js
- `ze()` --indirect_call--> `r()`  [INFERRED]
  backup-2026-11-27/brandweave.digital/js/admin.js → backup-2026-11-27/brandweave.digital/js/consent.js
- `ft()` --indirect_call--> `De()`  [INFERRED]
  backups/hostinger-brandweave.digital-20261127-0735/js/account.js → backups/hostinger-brandweave.digital-20261127-0735/js/admin.js

## Import Cycles
- None detected.

## Communities (43 total, 16 thin omitted)

### Community 0 - "hostinger-brandweave.digital-20261127-0735/js/sb.js"
Cohesion: 0.05
Nodes (51): C(), d, h(), L, n(), o, P(), T (+43 more)

### Community 1 - "$$"
Cohesion: 0.09
Nodes (35): gt(), T, wt(), De(), O(), P(), Ve(), x (+27 more)

### Community 2 - "$$"
Cohesion: 0.09
Nodes (35): gt(), L(), T, wt(), De(), O(), x, $$ (+27 more)

### Community 3 - "brandweave.digital/js/admin.js"
Cohesion: 0.14
Nodes (33): Ae(), B, be(), ee(), f(), fe(), g(), H (+25 more)

### Community 4 - "$"
Cohesion: 0.10
Nodes (33): $, B, Ce(), D, Ee(), G(), H, He() (+25 more)

### Community 5 - "_"
Cohesion: 0.10
Nodes (34): xe(), esc(), safeUrl(), _, answersHtml(), B(), checkFile(), cleanDomain() (+26 more)

### Community 6 - "$"
Cohesion: 0.11
Nodes (31): $, B, bt(), D, Ee(), Fe(), ft(), G() (+23 more)

### Community 7 - "_"
Cohesion: 0.10
Nodes (31): _, checkFile(), cleanDomain(), collectServiceForm(), confirmTerms(), CURRENCIES, CURRENCY_BY_COUNTRY, D (+23 more)

### Community 8 - "hostinger-brandweave.digital-20261127-0735/js/admin.js"
Cohesion: 0.11
Nodes (23): B, be(), H, He(), Ie(), j(), je, M (+15 more)

### Community 9 - "esc"
Cohesion: 0.23
Nodes (20): bt(), Fe(), ft(), ne(), vt(), Ct(), bubbles(), stamp() (+12 more)

### Community 10 - "brandweave.digital/js/request-wizard.js"
Cohesion: 0.17
Nodes (16): cache, card(), num(), packages(), PK, SLUG, usd(), box (+8 more)

### Community 11 - "qt"
Cohesion: 0.27
Nodes (18): Ae(), ee(), f(), fe(), g(), K(), ne(), Oe() (+10 more)

### Community 12 - "toast"
Cohesion: 0.24
Nodes (17): de(), _t(), Y(), yt(), _e(), Et(), kt(), N() (+9 more)

### Community 13 - "Ct"
Cohesion: 0.30
Nodes (17): de(), yt(), Ct(), _e(), Et(), kt(), N(), Pe() (+9 more)

### Community 14 - "brandweave.digital/js/sb.js"
Cohesion: 0.18
Nodes (11): configured, daysLeft(), fmtDate(), isAdmin(), onUser(), ROOT, toDate(), userPhoto() (+3 more)

### Community 15 - "brandweave.digital/js/effects.js"
Cohesion: 0.20
Nodes (11): F(), U(), Et(), I(), it(), mt(), nt(), st() (+3 more)

### Community 16 - "hostinger-brandweave.digital-20261127-0735/js/effects.js"
Cohesion: 0.20
Nodes (11): F(), U(), Et(), I(), it(), mt(), nt(), st() (+3 more)

### Community 17 - "hostinger-brandweave.digital-20261127-0735/js/brand-share.js"
Cohesion: 0.23
Nodes (11): b64url(), copy(), encrypt(), esc(), getShare(), hoursLeft(), makePassword(), openModal() (+3 more)

### Community 18 - "brandweave.digital/js/brand-share.js"
Cohesion: 0.24
Nodes (10): b64url(), copy(), encrypt(), esc(), getShare(), hoursLeft(), makePassword(), openModal() (+2 more)

### Community 19 - "brandweave.digital/js/auth.js"
Cohesion: 0.21
Nodes (11): C(), d, h(), L, n(), o, P(), T (+3 more)

### Community 20 - "Ce"
Cohesion: 0.24
Nodes (12): Ce(), je(), Le(), oe(), vt(), Ye(), bubbles(), stamp() (+4 more)

### Community 21 - "brandweave.digital/js/consent.js"
Cohesion: 0.54
Nodes (7): d(), i(), l(), m(), p(), s(), u()

### Community 22 - "brandweave.digital/js/price-editor.js"
Cohesion: 0.39
Nodes (7): load(), num(), pkgHtml(), root, save(), saveNote(), SERVICES

### Community 23 - "hostinger-brandweave.digital-20261127-0735/js/consent.js"
Cohesion: 0.54
Nodes (7): d(), i(), l(), m(), p(), s(), u()

### Community 26 - "brandweave.digital/js/countries.js"
Cohesion: 0.47
Nodes (5): checkPhone(), COUNTRIES, g, guessCountry(), mountPhone()

### Community 27 - "brandweave.digital/js/reset.js"
Cohesion: 0.50
Nodes (3): a, i(), o()

### Community 30 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

## Knowledge Gaps
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `$` connect `$` to `$$`, `brandweave.digital/js/admin.js`, `_`, `esc`, `brandweave.digital/js/request-wizard.js`, `toast`, `brandweave.digital/js/sb.js`, `brandweave.digital/js/effects.js`, `brandweave.digital/js/countries.js`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Should `hostinger-brandweave.digital-20261127-0735/js/sb.js` be split into smaller, more focused modules?**
  _Cohesion score 0.05191256830601093 - nodes in this community are weakly interconnected._
- **Why does `$` connect `$` to `hostinger-brandweave.digital-20261127-0735/js/sb.js`, `$$`, `_`, `hostinger-brandweave.digital-20261127-0735/js/admin.js`, `qt`, `Ct`, `hostinger-brandweave.digital-20261127-0735/js/effects.js`, `Ce`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.09009009009009009 - nodes in this community are weakly interconnected._
- **Why does `sb()` connect `brandweave.digital/js/request-wizard.js` to `brandweave.digital/js/admin.js`, `$`, `brandweave.digital/js/sb.js`, `brandweave.digital/js/brand-share.js`, `brandweave.digital/js/auth.js`, `brandweave.digital/js/price-editor.js`, `brandweave.digital/js/reset.js`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `$$` be split into smaller, more focused modules?**
  _Cohesion score 0.09009009009009009 - nodes in this community are weakly interconnected._
- **Should `brandweave.digital/js/admin.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13949579831932774 - nodes in this community are weakly interconnected._
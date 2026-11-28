import sys, os, re, html
root = sys.argv[1]
# (old, new) plain text, ordered: specific first. wrap=True -> only match as a whole JS/HTML text node
R = [
 # titles / meta
 ("Kontra — Brands that refuse to blend in", "Web Design, Branding & SEO in Bahrain & GCC | Brandweave"),
 ("Kontra - Creative Agency & Design Studio Framer Template", "Brandweave - Web Design, Branding & SEO Agency in Bahrain & GCC"),
 ("Kontra builds motion-driven brand systems, uniting strategy, identity, web and motion into one evolving brand.",
  "Brandweave builds websites, brands and search visibility for businesses in Bahrain, UAE, Kuwait and Oman. Free domain, email and hosting in year one."),
 # hero
 ("[ Independent brand & motion studio ]", "[ A modern digital agency — human-led, AI-powered ]"),
 ("Web & Motion", "SEO & GEO"),
 ("Lisbon, PT", "Bahrain, GCC"),
 # CTAs
 ("Get an estimate", "Get a free quote"),
 ("Get a custom quote", "Get a free quote"),
 # services (titles)
 ("01 — Brand Strategy", "01 — Website"),
 ("02 — Visual Identity", "02 — Branding"),
 ("03 — Web Design & Dev", "03 — SEO & GEO"),
 ("04 — Motion Systems", "04 — Social Media"),
 ("Brand Strategy", "Website"),
 ("Visual Identity", "Branding"),
 ("Web Design & Dev", "SEO & GEO"),
 ("Motion Systems", "Social Media"),
 # services (descriptions)
 ("Positioning, naming direction and a brand platform your whole team can repeat in one breath.",
  "Fast, modern websites for businesses in Bahrain and the GCC, launched with a free domain, business email and hosting for the first year."),
 ("Logo, type, colour and image language, built as a living system and delivered as a toolkit.",
  "Logos that work in English and Arabic, with brand guidelines and a ready-to-use brand kit."),
 ("Award-ready Framer sites with motion baked in. Your team edits everything after launch.",
  "Be found on Google, and recommended by AI assistants like ChatGPT, Gemini and Perplexity, by customers across the GCC."),
 ("Motion principles, launch films and social kits that make the brand feel alive everywhere.",
  "Static posts and carousels designed for your brand, with captions and a content calendar."),
 # prices
 ("From $4,000", "Starting from $349"),
 ("From $6,500", "Starting from $199"),
 ("From $8,000", "Starting from $179/mo"),
 ("From $5,000", "Starting from $149/mo"),
 # about
 ("Lisbon studio — Est. 2014", "Bahrain studio — serving the GCC"),
 ("Est. 2014 — Lisbon / Remote", "Bahrain — serving the GCC"),
 ("Based in Lisbon, Portugal", "Based in Bahrain, serving the GCC"),
 ("Available for new work — Q1 2027", "Taking 5 new projects each month"),
 ("[ The Kontra team ]", "[ The Brandweave team ]"),
 ("Léa Marchetti", "The Brandweave Team"),
 ("Founder & Creative Director", "Designers & Developers"),
 ("I'm the founder of Kontra.", "We're Brandweave."),
 ("We’re a brand design agency helping ambitious businesses build brands that stand out and mean something.",
  "We’re a digital agency helping ambitious businesses in Bahrain and the GCC build brands, websites and search visibility that stand out and mean something."),
 ("We're a senior team of strategists, designers and motion directors. No handoffs, no juniors hidden behind a pitch deck — the people you meet are the people who do the work.",
  "We're a small, selective team of designers and developers working alongside leading AI models. Every enquiry is read by someone who will actually work on your project."),
 ("Years of practice", "Years of combined experience"),
 ("Brands launched", "Projects completed"),
 ("Return clients", "Designers & developers"),
 # footer
 ("Kontra Creative Co.", "Brandweave"),
 ("Lisbon - Portugal", "Bahrain - GCC"),
 ("hello@kontra.studio", "hello@brandweave.agency"),
 ("38.7223° N, 9.1393° W", "26.2285° N, 50.5860° E"),
 # FAQ
 ("Everything you need to know about working with Kontra. Still curious? A real human replies within one working day.",
  "Everything you need to know about working with Brandweave. Still curious? We reply within two working days."),
 ("What services does Kontra provide?", "What services does Brandweave provide?"),
 ("Brand strategy, visual identity, web design and development in Framer, and motion systems. Hire us for one discipline or the full journey.",
  "Website development, branding, SEO & GEO, social media and a Startup Kit for founders, for businesses in Bahrain, the UAE, Kuwait and Oman. Choose one service or combine them."),
 ("How long does a brand identity take?", "How long does a project take?"),
 ("Most identity projects run six to eight weeks from kick-off to final toolkit. Strategy-only sprints take two to three weeks.",
  "It depends on the package. Our Logo Essentials package is delivered in 5–7 days; websites and larger brand projects take longer. Your fixed-price proposal always includes a clear timeline."),
 ("Identity projects start from $6,500. After a short intro call we send a fixed quote with clear deliverables, so there are no surprise invoices.",
  "Prices are starting from $199 for branding, $349 for websites, $179 per month for SEO & GEO and $149 per month for social media. All prices are in USD, with launch offers for our first 5 customers on each package."),
 ("Yes. Our lean Launch package for pre-seed and seed teams covers naming support, a core identity and launch assets.",
  "Yes. The Startup Kit, starting from $449, brings brand, website, business email and launch content together for students, young entrepreneurs and first-time founders."),
 ("Can we edit the website ourselves?", "Do you work with businesses outside Bahrain?"),
 ("Absolutely. We build in Framer with a tidy CMS, so your team can update pages, projects and articles without touching code.",
  "Yes. We work with businesses in Bahrain, the UAE, Kuwait and Oman and with international clients, with calls and approvals online."),
 # catch-alls
 ("kontra.studio", "brandweave.agency"),
 ("Kontra", "Brandweave"),
 ("Lisbon", "Bahrain"),
]
# exact whole-string chip / stat replacements (JS template literal or HTML text node only)
EXACT = [
 ("Research","Design"),("Positioning","Build"),("Naming","Hosting"),("Platform","Email"),
 ("Toolkit","Brand kit"),
 ("UX","Keywords"),("UI","Google"),("Framer","AI search"),("CMS","Local SEO"),("SEO","GEO"),
 ("Motion Identity","Posts"),("Launch Film","Carousels"),("Social Kit","Captions"),("Guidelines","Calendar"),
 ("12","10"),("140","160"),("86","6"),("%","+"),
]
# process section
EXACT_P = [
 ("1. Discover","1. Discover"),
 ("2. Research & Strategy","2. Define"),
 ("3. Design","3. Design"),
 ("4. Build & Test","4. Build & Test"),
 ("5. Launch & Support","5. Deliver & Support"),
 ("Workshops, interviews and an honest audit. We map the market and find the tension your brand can own.",
  "A free 30-minute call to understand your business, audience, competitors and ambitions."),
 ("Positioning, naming direction and a brand platform distilled into one idea the team can repeat.",
  "We agree on positioning, personality and creative direction, then send a clear scope, timeline and fixed price."),
 ("Two bold routes, one chosen and pushed hard: logo, type, colour, motion and the system that binds them.",
  "We present concepts and develop the full identity or site design, with revision rounds built into every package."),
 ("We craft the site and assets, then test everything on real screens, real shelves and real people.",
  "We build the site and assets, then test everything on real phones, tablets and desktops before anything goes live."),
 ("Guidelines, toolkit and launch assets, plus support so the brand keeps growing after day one.",
  "You receive your guidelines and every file you need, plus ongoing support so your brand keeps growing after launch."),
 ("1 — 2 weeks","Free call"),("2 — 3 weeks","Fixed price"),("3 — 6 weeks","Revisions included"),
 ("6 — 7 weeks","Tested on real devices"),("8 weeks +","Ongoing support"),
 ("Five clear stages, one senior team. You always know what happens next and why.",
  "Five clear stages, one small team. You always know what happens next and why."),
]
counts = {}
def bump(k,n): counts[k]=counts.get(k,0)+n
def esc(t): return t.replace("&","&amp;")
for dp,_,fs in os.walk(root):
    for f in fs:
        if not f.endswith(('.html','.mjs','.js','.json')): continue
        p=os.path.join(dp,f); s=open(p,encoding='utf8').read(); o=s
        is_html=f.endswith('.html')
        for old,new in R+EXACT_P:
            variants=[(old,new)]
            if '&' in old or '&' in new: variants.append((esc(old),esc(new)))
            for a,b in variants:
                n=s.count(a)
                if n: s=s.replace(a,b); bump(old[:50],n)
        for old,new in EXACT:
            pairs=[(f"children:`{old}`",f"children:`{new}`")] if not is_html else [(f">{old}<",f">{new}<")]
            for a,b in pairs:
                n=s.count(a)
                if n: s=s.replace(a,b); bump('EXACT '+old,n)
        if is_html:
            # per-letter animated wordmark K o n t r a
            pat=re.compile(r'((?:<span style="display:inline-block;opacity:0\.001;[^"]*">[A-Za-z]</span>)+)')
            def fix(m):
                spans=re.findall(r'<span style="[^"]*">[A-Za-z]</span>',m.group(1))
                letters=''.join(re.findall(r'>([A-Za-z])</span>',m.group(1)))
                if letters!='Kontra': return m.group(1)
                new='Brandweave'
                out=''.join(re.sub(r'>[A-Za-z]</span>',f'>{ch}</span>',spans[i%len(spans)]) for i,ch in enumerate(new))
                bump('wordmark',1); return out
            s=pat.sub(fix,s)
        if s!=o: open(p,'w',encoding='utf8').write(s)
for k,v in sorted(counts.items()): print(v,k)

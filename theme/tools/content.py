import os,re,glob,sys
root=sys.argv[1]
M=[]
def add(a,b): M.append((a,b))
add('Plan your website','Get found online')
# ---- Services page: hero
add("Four disciplines, one senior team. Hire us for a single sprint or the whole journey from first workshop to launch day.",
    "Websites, branding, SEO & GEO and social media for businesses in Bahrain and the GCC. Choose one service or combine them.")
# ---- slot 1 Development
add("Every strong brand starts with a clear point of view. We run workshops with your team, talk to your customers and audit the market honestly, then distil everything into one idea your brand can own.",
    "We design and build fast, secure, mobile-first websites for businesses in Bahrain, the UAE, Kuwait and Oman. Whether you need a company website, an online store or a bilingual Arabic–English site, every package includes your domain name, a business email address and Hostinger hosting — free for the first year — so you can launch without juggling providers.")
for a,b in [("Stakeholder workshops","Free domain for 1 year"),("Customer and market research","Free business email"),("Positioning and brand idea","Free Hostinger hosting with SSL"),
            ("Naming direction","Mobile-first responsive design"),("Messaging and tone of voice","Arabic and English ready"),("Brand platform document","Basic on-page SEO and schema"),
            ("2–4 weeks","7–10 days"),("New ventures, rebrands, mergers","New businesses, growing companies, online stores"),("Start with strategy","Plan your website")]: add(a,b)
# ---- slot 2 Branding
add("Logo, type, colour and image language, built as a living system your team can actually use.","Logos that work in English and Arabic, with brand guidelines and a ready-to-use brand kit.")
add("We turn the strategy into a visual system that works everywhere, from a favicon to a billboard. Two bold routes, one chosen and pushed hard, then delivered as a toolkit rather than a PDF nobody opens.",
    "Whether you’re launching something new in Bahrain, the UAE, Kuwait or Oman, or your current brand no longer reflects who you are, we create clear, distinctive identities that make your business instantly recognisable. We treat every brand as if it were our own — and every project ends with a ready-to-use brand kit and guidelines.")
for a,b in [("Logo and mark system","Logo suite and icon"),("Typography and colour palette","Colour palette and fonts"),("Art direction and imagery","Social media profile kit"),
            ("Iconography and graphic devices","Business card, letterhead and email signature"),("Brand guidelines","Brand guidelines (PDF)"),("Ready-to-use templates","All file formats (PNG, SVG, PDF)"),
            ("6–8 weeks","5–7 days"),("Launches, repositioning, growing teams","New brands, rebrands, start-ups"),("Build your identity","Build your brand")]: add(a,b)
# ---- slot 3 SEO & GEO
add("Award-ready Framer sites with motion baked in, plus a tidy CMS your team edits after launch.","Be found on Google and recommended by AI assistants like ChatGPT, Gemini and Perplexity.")
add("We design and build fast, accessible websites in Framer. Every page is made from reusable components and styles, so your team can publish updates confidently long after we hand over.",
    "Search has changed. Your customers in the Gulf now ask Google and AI assistants for recommendations, in English and in Arabic. SEO helps you rank in traditional search results; GEO (Generative Engine Optimization) helps AI tools understand, trust and recommend your business. We do both — and report on progress in plain language every month.")
for a,b in [("UX strategy and sitemap","SEO and AI visibility audit"),("Wireframes and UI design","Google Business Profile optimisation"),("Framer build and interactions","On-page SEO and keyword targeting"),
            ("CMS setup and content structure","Schema and structured data"),("SEO and performance basics","AI-friendly content and FAQs"),("Handover training","Monthly ranking report"),
            ("4–8 weeks","Monthly plans"),("Launches, redesigns, campaign sites","Local businesses, growing brands, competitive markets"),("Plan your website","Get found online")]: pass
add("Launches, redesigns, campaign sites","Local businesses, growing brands, competitive markets")
for a,b in [("UX strategy and sitemap","SEO and AI visibility audit"),("Wireframes and UI design","Google Business Profile optimisation"),("Framer build and interactions","On-page SEO and keyword targeting"),
            ("CMS setup and content structure","Schema and structured data"),("SEO and performance basics","AI-friendly content and FAQs"),("Handover training","Monthly ranking report"),("4–8 weeks","Monthly plans")]: add(a,b)
# ---- slot 4 Social Media
add("Motion principles, launch films and social kits that make the brand feel alive on every screen.","Static posts and carousels designed for your brand, with captions and a content calendar.")
add("Motion is often the first thing people notice. We define how your brand moves in plain rules, then build the films, templates and UI specs that keep every screen consistent.",
    "Great social media starts with great design. Every month we create on-brand static posts and carousels for your business in Bahrain or across the GCC, write the captions and plan your calendar — including key dates such as Ramadan, Eid and national days — so you always have something worth sharing, without the last-minute stress.")
for a,b in [("Motion principles","Monthly content calendar"),("Animated logo","Branded post templates"),("Launch film","Static posts and carousels"),("Social and ad templates","Captions and hashtags"),
            ("UI motion specs","Profile and highlight covers"),("After Effects and Framer libraries","Monthly performance insights"),("3–6 weeks","Monthly plans"),
            ("Product launches, campaigns, app brands","Small businesses, growing brands, seasonal campaigns"),("Bring it to life","Plan your content")]: add(a,b)
# ---- ways to work together
add("Hire us for one focused sprint, the full journey or ongoing support after launch.","Choose a one-time package, a startup bundle or a flexible monthly plan.")
for a,b in [("01 — Sprint","01 — One-time package"),("One focused problem, solved fast.","One project, one fixed price."),
  ("A two to three week engagement for a naming sprint, a positioning reset or a campaign idea. Small team, quick decisions.","Websites, logos and brand identities delivered as clear packages, with launch pricing for our first 5 customers on each package."),
  ("2–3 weeks","Fixed price"),("02 — Full brand","02 — Startup Kit"),("From first workshop to launch day.","Brand, website and launch in one."),
  ("Strategy, identity, website and launch assets delivered by one senior team, with no handoffs in between.","Logo, website, business email and launch posts from one team, for students and first-time founders. Pay 50% to start and 50% at launch."),
  ("8–14 weeks","Starting from $449"),("03 — Partnership","03 — Monthly plan"),("Ongoing support after launch.","Ongoing support, month to month."),
  ("A monthly retainer for teams that need regular design, motion and web updates without hiring in-house.","SEO & GEO and social media plans with no long contracts. Change or stop whenever your needs change.")]: add(a,b)
# ---- Legal page (text from the old privacy policy and service terms; adapted to what this site actually does)
add("Template placeholder text. Replace every section with your own policies, reviewed by a qualified adviser. This page is not legal advice.",
    "How Brandweave collects and uses your information, and the terms that apply to our website and services.")
add("Updated [date]","Updated 20 November 2026")
add("This policy explains how [Company legal name] (“we”, “us”) collects and uses personal information when you visit this website or get in touch with us.",
    "This policy explains how Brandweave (“we”, “us”), a digital agency based in Bahrain, collects and uses personal information when you visit this website, create a client account or contact us. You can contact us about anything in this policy at hello@brandweave.agency.")
add("We collect the details you choose to share through our contact form, such as your name, email address, company and project information. We may also collect basic analytics data about how the website is used.",
    "When you create a client account we collect your name, country, email address and password (passwords are handled by our authentication provider and stored in hashed form). Inside your account you may add details such as your company name and contact number. If you contact us by form or email, we receive what you send us, such as your name, email address, the services you are interested in and your message. Our hosting provider also keeps standard server logs for security and reliability.")
add("We use your information to reply to enquiries, provide our services and improve this website. We do not sell your personal information. [Add your lawful basis for processing and any third-party processors you use.]",
    "We use your information to run your account, deliver the services you order, reply to enquiries, send service messages such as confirmations and renewal reminders, keep the site secure and improve the website. We do not sell your personal data. We share it only with the service providers that run our site and services: Supabase (database and sign-in), Hostinger (hosting, domain and business email) and Google (fonts and Sign in with Google).")
add("Depending on where you live, you may have the right to access, correct or delete your personal information. To make a request, email [privacy contact email].",
    "Depending on the law that applies to you, you may have the right to access, correct or delete your personal data. To make a request, email hello@brandweave.agency.")
add("By using this website you agree to these terms. If you do not agree, please do not use the site. [Replace this section with terms that reflect your business and jurisdiction.]",
    "These terms apply to this website and to the services Brandweave provides to you. By creating an account, placing an order or approving a quote, you agree to them. If you have signed a separate written agreement or proposal with us, that document takes priority where it differs. Prices are in US dollars; one-time projects are paid 50% upfront and 50% on completion, and monthly plans are billed at the start of each month with no long-term contract.")
add("All content on this website, including text, images and case studies, belongs to [Company legal name] or its clients and may not be reused without permission.",
    "When all fees for a deliverable have been paid, you own the rights in the final deliverables we create for you, such as your finished logo, designs, website pages and text. Third-party material such as fonts, stock images and plugins stays under its own licence. We keep ownership of our own tools, methods and templates, and we will ask you before publishing your project as a case study.")
add("We work hard to keep the information on this site accurate, but it is provided as is. [Add your limitation of liability and governing law.]",
    "We work carefully and professionally, but we cannot promise specific outcomes. This is especially true for SEO, GEO and social media, where rankings, AI recommendations, traffic and engagement depend on factors we do not control. Any timeframes we mention are estimates, not guarantees.")
add("This website may use cookies and similar technologies to understand how visitors use it. [List the cookies and analytics tools your site actually uses.]",
    "This website does not use advertising cookies. If we add analytics, we will ask for your consent first and list the tools here. When you log in to your client account, your session is kept in your browser’s local storage so that you stay signed in until you log out.")
# ---- Contact page
add("Tell us what you're building. We reply within one working day with next steps, a rough timeline and a ballpark.",
    "Tell us what you're building. We reply within two working days with next steps, a clear plan and a quote.")
add("2 slots open — Q1 2027","5 new projects each month")
# ---- Studio page
add("[ click on the image to Know About Lea ]","[ click on the image ]")
add("Toolkits, templates and an editable Framer site, so your team can run the brand without us.","Brand kits, templates and clear guidelines, so your team can run the brand without us.")
def variants(a,b,ext):
    if len(a)<45:
        if ext=='.mjs': return [('`'+a+'`','`'+b+'`')]
        return [('>'+a+'<','>'+b+'<'),('>'+a.replace('&','&amp;')+'<','>'+b.replace('&','&amp;')+'<')]
    out=[(a,b)]
    ea,eb=a.replace('&','&amp;'),b.replace('&','&amp;')
    if (ea,eb)!=(a,b): out.append((ea,eb))
    return out
cnt={}
for p in glob.glob(root+'/**/*',recursive=True):
    if not p.endswith(('.html','.mjs')): continue
    s=open(p,encoding='utf8').read(); o=s
    for a,b in M:
        for x,y in variants(a,b,os.path.splitext(p)[1]):
            n=s.count(x)
            if n: s=s.replace(x,y); cnt[a[:40]]=cnt.get(a[:40],0)+n
    if s!=o: open(p,'w',encoding='utf8').write(s)
print(len(M),'rules;',len(cnt),'matched')
print([k for k in [m[0][:40] for m in M] if k not in cnt])
# ---- word-split headings in the server-rendered HTML (each word is its own span)
SEQ=[(['Web','Design','&amp;','Dev'],['Search','Visibility']),(['Brand','Websites'],['Web','Design','&amp;','Dev']),(['Visual','Branding'],['Visual','Identity']),(['Motion','Systems'],['Content','Creatives'])]
def reseq(s,olds,news):
    sp=r'<span style="[^"]*">'
    pat=r'(?:'+sp+re.escape(olds[0])+r'</span>)'+''.join(r' (?:'+sp+re.escape(w)+r'</span>)' for w in olds[1:])
    def rep(m):
        spans=re.findall(sp+r'[^<]*</span>',m.group(0))
        return ' '.join(re.sub(r'>[^<]*</span>','>'+w+'</span>',spans[min(i,len(spans)-1)]) for i,w in enumerate(news))
    return re.sub(pat,rep,s)
hn=0
for p in glob.glob(root+'/**/*.html',recursive=True):
    s=open(p,encoding='utf8').read(); o=s
    for olds,news in SEQ: s=reseq(s,olds,news)
    if s!=o: open(p,'w',encoding='utf8').write(s); hn+=1
print('heading sequences fixed in',hn,'html files')

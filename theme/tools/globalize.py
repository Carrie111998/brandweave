import os,re,glob,sys,json
root=sys.argv[1]
# 1) sentences: global wording + new service names (longest first)
SENT=[
 ("Web Design, Branding & SEO in Bahrain & GCC | Brandweave","Web Design, Visual Identity & Search Visibility | Brandweave"),
 ("Brandweave - Web Design, Branding & SEO Agency in Bahrain & GCC","Brandweave - Web Design, Visual Identity & Search Visibility Agency"),
 ("Brandweave builds websites, brands and search visibility for businesses in Bahrain, UAE, Kuwait and Oman. Free domain, email and hosting in year one.",
  "Brandweave builds websites, brands and search visibility for ambitious businesses worldwide. Free domain, email and hosting in year one."),
 ("Fast, modern websites for businesses in Bahrain and the GCC, launched with a free domain, business email and hosting for the first year.",
  "Fast, modern websites for growing businesses, launched with a free domain, business email and hosting for the first year."),
 ("Be found on Google, and recommended by AI assistants like ChatGPT, Gemini and Perplexity, by customers across the GCC.",
  "Be found on Google, and recommended by AI assistants like ChatGPT, Gemini and Perplexity, wherever your customers search."),
 ("We’re a digital agency helping ambitious businesses in Bahrain and the GCC build brands, websites and search visibility that stand out and mean something.",
  "We’re a digital agency helping ambitious businesses around the world build brands, websites and search visibility that stand out and mean something."),
 ("Website development, branding, SEO & GEO, social media and a Startup Kit for founders, for businesses in Bahrain, the UAE, Kuwait and Oman. Choose one service or combine them.",
  "Web design & development, visual identity, search visibility, content creatives and a Startup Kit for founders, for businesses anywhere in the world. Choose one service or combine them."),
 ("Do you work with businesses outside Bahrain?","Do you work with clients in other countries?"),
 ("Yes. We work with businesses in Bahrain, the UAE, Kuwait and Oman and with international clients, with calls and approvals online.",
  "Yes. We work with clients worldwide, with calls, reviews and approvals online."),
 ("Prices are starting from $199 for branding, $349 for websites, $179 per month for SEO & GEO and $149 per month for social media.",
  "Prices are starting from $199 for visual identity, $349 for web design & development, $179 per month for search visibility and $149 per month for content creatives."),
 ("Websites, branding, SEO & GEO and social media for businesses in Bahrain and the GCC. Choose one service or combine them.",
  "Web design & development, visual identity, search visibility and content creatives for businesses worldwide. Choose one service or combine them."),
 ("for businesses in Bahrain, the UAE, Kuwait and Oman. Whether","for businesses around the world. Whether"),
 ("Whether you’re launching something new in Bahrain, the UAE, Kuwait or Oman, or your current brand","Whether you’re launching something new or your current brand"),
 ("Your customers in the Gulf now ask Google and AI assistants for recommendations, in English and in Arabic.","Your customers now ask Google and AI assistants for recommendations, in their own language."),
 ("for your business in Bahrain or across the GCC, write the captions and plan your calendar — including key dates such as Ramadan, Eid and national days —",
  "for your business, write the captions and plan your calendar — including the seasonal moments and key dates that matter in your market —"),
 ("Brand identities, websites and search visibility for businesses across Bahrain and the GCC.","Brand identities, websites and search visibility for ambitious businesses worldwide."),
 ("A small, selective team of designers and developers working from Bahrain with businesses across the GCC.","A small, selective team of designers and developers working with businesses worldwide."),
 ("Bahrain, GCC — by appointment","Bahrain — remote worldwide, by appointment"),
 ("Bahrain studio — serving the GCC","Bahrain studio — working worldwide"),
 ("Based in Bahrain, serving the GCC","Based in Bahrain, working worldwide"),
 ("Bahrain — serving the GCC","Bahrain — working worldwide"),
 ("Bahrain - GCC","Bahrain · Worldwide"),
 ("Bahrain, GCC","Worldwide"),
 ("[ Studio address ], Worldwide","[ Studio address ], Bahrain"),
 ("Arabic and English ready","Multilingual ready"),
 ("SEO & GEO and social media plans with no long contracts","Search visibility and content creative plans with no long contracts"),
 ("SEO & GEO for a strategy consultancy","Search visibility for a strategy consultancy"),
 ("New businesses, growing companies, online stores","New businesses, growing companies, online stores"),
]
# 2) service labels: exact text nodes only
LBL=[("01 — Website","01 — Web Design & Dev"),("02 — Branding","02 — Visual Identity"),("03 — SEO & GEO","03 — Search Visibility"),("04 — Social Media","04 — Content Creatives"),
     ("Websites","Web Design & Dev"),("Website","Web Design & Dev"),("Branding","Visual Identity"),("SEO & GEO","Search Visibility"),("Social Media","Content Creatives")]
def esc(t): return t.replace('&','&amp;')
n=0
for p in glob.glob(root+'/**/*',recursive=True):
    if not p.endswith(('.html','.mjs')) or '/account/' in p or '/admin/' in p: continue
    if os.path.basename(p) in ('login.html','signup.html','reset.html','account.html','admin.html','download.html'): continue
    s=open(p,encoding='utf8').read(); o=s
    for a,b in SENT:
        s=s.replace(a,b)
        if '&' in a or '&' in b: s=s.replace(esc(a),esc(b))
    for a,b in LBL:
        if p.endswith('.mjs'):
            s=s.replace('`'+a+'`','`'+b+'`')
        else:
            s=s.replace('>'+a+'<','>'+b+'<').replace('>'+esc(a)+'<','>'+esc(b)+'<')
    if s!=o: open(p,'w',encoding='utf8').write(s); n+=1
print('globalized files',n)

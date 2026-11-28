# Final pass: remove location / country targeting (Bahrain, GCC, Gulf) from all site, portal and data files.
import sys,glob,os
root=sys.argv[1]
R=[
 ('Bahrain studio — working worldwide','Remote studio — working worldwide'),
 ('Based in Bahrain, working worldwide','Working worldwide, remote-first'),
 ('Bahrain — remote worldwide, by appointment','Remote — worldwide, by appointment'),
 ('Bahrain — working worldwide','Working worldwide'),
 ('Bahrain · Worldwide','Worldwide'),
 ('26.2285° N, 50.5860° E','Remote-first · Every time zone'),
 ('Our Bahrain studio is where workshops, critiques and launch days happen. Drop by for a coffee and we will show you around.',
  'Workshops, critiques and launch days all happen online, so we can work with you wherever you are. Book a call and we will walk you through how we work.'),
 ('[ Studio address ], Bahrain','Remote · Worldwide'),
 ('a digital agency based in Bahrain, collects','a digital agency, collects'),
 ('Brandweave is a digital agency based in Bahrain, working with clients worldwide.','Brandweave is a digital agency working with clients worldwide.'),
 (',"address":{"@type":"PostalAddress","addressCountry":"BH"}',''),
 ('>Bahrain</a>','>Worldwide</a>'),
 ('Brandweave · Bahrain &amp; GCC','Brandweave · Worldwide'),('Brandweave · Bahrain & GCC','Brandweave · Worldwide'),
 ('"Several GCC countries"','"Several countries"'),('Bahrain, UAE…','e.g. United States, United Kingdom…'),
 ('e.g. Bahrain bank transfer (BHD)','e.g. Bank transfer (USD)'),
 ('first-time founders in Bahrain and the GCC.','first-time founders.'),
 ('We design and build fast, secure, mobile-first websites for businesses in Bahrain, the UAE, Kuwait and Oman. Whether you need a company website, an online store or a bilingual Arabic–English site,',
  'We design and build fast, secure, mobile-first websites for businesses around the world. Whether you need a company website, an online store or a multilingual site,'),
 ('Whether you’re launching something new in Bahrain, the UAE, Kuwait or Oman, or your current brand','Whether you’re launching something new or your current brand'),
 ('Your customers in the Gulf now ask Google and AI assistants for recommendations, in English and in Arabic.','Your customers now ask Google and AI assistants for recommendations, in their own language.'),
 ('first-time founders in Bahrain and across the GCC.','first-time founders.'),
 ('for your business in Bahrain or across the GCC, write the captions and plan your calendar — including key dates such as Ramadan, Eid and national days —',
  'for your business, write the captions and plan your calendar — including the holidays and key dates that matter in your market —'),
 ('a bilingual Arabic–English site','a multilingual site'),
]
n=0
for p in glob.glob(root+'/**/*',recursive=True):
    if os.path.isdir(p) or not p.endswith(('.html','.mjs','.js','.json','.txt','.xml')): continue
    if '/forms/data' in p or '/cms/bw/' in p: continue
    try: s=open(p,encoding='utf8').read()
    except Exception: continue
    o=s
    for a,b in R: s=s.replace(a,b)
    if s!=o: open(p,'w',encoding='utf8').write(s); n+=1
print('decountry updated',n,'files')

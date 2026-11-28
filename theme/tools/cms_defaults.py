# Build the CMS default content (used until the admin saves their own) from the site's current data.
import sys,os,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from svc_packages import SERVICES,FAQS
root=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
num=lambda s:float(str(s).replace('$','').replace(',','')) if s else ''
IMG={'web-design':'/media/svc-web.webp','visual-identity':'/media/svc-identity.webp','search-visibility':'/media/svc-search.webp','content-creatives':'/media/svc-content.webp','startup-launch-kit':'/media/work-zypher.webp'}
COMMON={'web-design':['Free domain for 1 year','Free business email','Free Hostinger hosting with SSL','Mobile-responsive design','On-page SEO setup'],
 'visual-identity':['Brand consultation','Logo design','Colour palette and fonts','All file formats (PNG, SVG, PDF)'],
 'search-visibility':['Free SEO and AI visibility audit','Keyword research and targeting','On-page optimisation','Regular progress reports'],
 'content-creatives':['Free content calendar','Static post designs every month','Designs for multiple platforms','Captions and hashtags']}
services=[]
for s in SERVICES:
    monthly=s['period']=='/month'
    services.append({'slug':s['slug'],'name':s['name'],'image':IMG[s['slug']],'included':s.get('included') or COMMON[s['slug']],
      'note':s['note'],'faq':[{'q':q,'a':a} for q,a in FAQS[s['slug']]],
      'packages':[{'tag':'Most popular' if p.get('popular') else '','title':p['name'],'subtitle':p['aud'],'line':p['blurb'],
         'price':num(p['price']),'discount':'','ptype':'monthly' if monthly else 'one-time',
         'terms':'Month-to-month · Cancel anytime' if monthly else '100% fixed price · No hidden costs','cta':p['cta'],'features':p['feats']} for p in s['packages']]})
work=json.load(open(here+'/../cmsb/content.json',encoding='utf8'))['work']
D={'version':1,
 'home':{'about_photo':'','logos':[{'name':n,'img':''} for n in ['halden','NORRA/LABS','Pulse','ORBIT RECORDS','ember','FIELDNOTE','Kiln&Co','VELA']],
   'testimonials':[
    {'logo':'/media/client-halden.webp','title':'Quiet confidence in every decision.','message':'We arrived unsure of what we needed and left with a direction that felt obvious in hindsight. Nothing was rushed, and nothing was wasted.','name':'Ines Albarran','company':'Founder, Halden'},
    {'logo':'/media/client-norra.webp','title':'Clarity where we had only noise.','message':'They took a tangle of half-formed ideas and shaped it into something our whole team could rally behind within a single week.','name':'Tobias Wrenfield','company':'Head of Brand, Norra Labs'},
    {'logo':'/media/client-pulse.webp','title':'Patient, sharp and genuinely kind.','message':'Feedback was welcomed rather than tolerated. Each round came back better than we asked for, and always right on time.','name':'Nadia Okonkwo-Reyes','company':'CEO, Pulse Finance'},
    {'logo':'/media/client-orbit.webp','title':'The craft shows in the small things.','message':'Spacing, timing, the way a page settles as it loads — the details nobody asks for are the ones our visitors keep mentioning.','name':'Rafael Montclair','company':'Creative Director, Orbit Records'},
    {'logo':'/media/client-ember.webp','title':'A launch we are still proud of.','message':'Months later the result still feels fresh. It was a rare project where the plan, the people and the outcome all lined up.','name':'Yuki Halvorsen','company':'Marketing Lead, Ember Energy'}],
   'faq':[{'q':'What services does Brandweave provide?','a':'Web design & development, visual identity, search visibility, content creatives and a Startup Launch Kit for founders, for businesses anywhere in the world. Choose one service or combine them.'},
    {'q':'How long does a project take?','a':'It depends on the package. Our Logo Essentials package is delivered in 5–7 days; websites and larger brand projects take longer. Your official quotation always includes a clear timeline.'},
    {'q':'What does a project cost?','a':'Prices start from $199 for visual identity, $349 for web design & development, $179 per month for search visibility and $149 per month for content creatives. All prices are in USD.'},
    {'q':'Do you work with early-stage startups?','a':'Yes. The Startup Launch Kit, starting from $449, brings brand, website, business email and launch content together for students, young entrepreneurs and first-time founders.'},
    {'q':'Do you work with clients in other countries?','a':'Yes. We work with clients worldwide, with calls, reviews and approvals online.'}]},
 'work':[{'slug':w['slug'],'image':'/media/work-'+w['slug']+'.webp','category':w['cat']} for w in work],
 'services':services,
 'footer':{'resources':[{'name':'Blog','url':'/blogs'},{'name':'Website cost guide','url':'/blogs/website-cost-business-budget'},{'name':'Launch checklist','url':'/blogs/start-a-business-digital-launch-checklist'}]}}
os.makedirs(root+'/cms-api',exist_ok=True)
json.dump(D,open(root+'/cms-api/defaults.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print('cms defaults: services',len(services),'work',len(D['work']))

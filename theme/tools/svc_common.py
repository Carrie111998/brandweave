# Service detail sections: common-to-all-packages "What's included", no Timeline/Investment/Ideal for, CTA -> "View all packages"
import sys,glob,re
root=sys.argv[1]
ROWS={ # section: (texts for rows 1..n, row classes to hide, meta class, cta old text, slug)
 'Website - Detail':(['Free domain for 1 year','Free business email','Free Hostinger hosting with SSL','Mobile-first responsive design','Basic on-page SEO and schema','Multilingual ready'],
                     ['Free domain for 1 year','Free business email','Free Hostinger hosting with SSL','Mobile-responsive design','On-page SEO setup'],['framer-9w40ig'],'framer-7bocnu','Plan your website','web-design'),
 'Branding - Detail':(['Logo suite and icon','Colour palette and fonts','Social media profile kit','Business card, letterhead and email signature','Brand guidelines (PDF)','All file formats (PNG, SVG, PDF)'],
                     ['Brand consultation','Logo design','Colour palette and fonts','All file formats (PNG, SVG, PDF)'],['framer-1wlqqfu','framer-68locy'],'framer-1cmh9iy','Build your brand','visual-identity'),
 'SEO & GEO - Detail':(['SEO and AI visibility audit','Google Business Profile optimisation','On-page SEO and keyword targeting','Schema and structured data','AI-friendly content and FAQs','Monthly ranking report'],
                     ['Free SEO and AI visibility audit','Keyword research and targeting','On-page optimisation','Regular progress reports'],['framer-14asvgd','framer-1oyul6j'],'framer-1pnjcil','Get found online','search-visibility'),
 'Social Media - Detail':(['Monthly content calendar','Branded post templates','Static posts and carousels','Captions and hashtags','Profile and highlight covers','Monthly performance insights'],
                     ['Free content calendar','Static post designs every month','Designs for multiple platforms','Captions and hashtags'],['framer-1re1j15','framer-1m7e7fs'],'framer-z1dl6','Plan your content','content-creatives'),
}
# Website rows: order in markup is row5='Multilingual ready', row6='Basic on-page SEO and schema'
ROWS['Website - Detail']=(['Free domain for 1 year','Free business email','Free Hostinger hosting with SSL','Mobile-first responsive design','Multilingual ready','Basic on-page SEO and schema'],)+ROWS['Website - Detail'][1:]
def amp(t): return t.replace('&','&amp;')
hide=[]
pairs=[]
for sec,(old,new,hid,meta,cta,slug) in ROWS.items():
    hide+=hid+[meta]
    for i,n in enumerate(new):
        if old[i]!=n: pairs.append((old[i],n))
    pairs.append((cta,'View all packages'))
pairs.append(('(4 services ↓)','(5 services ↓)'))
css='<style id="bw-svc-common">'+','.join('.'+c for c in hide)+'{display:none!important}</style>'
nf=0
for p in glob.glob(root+'/framerusercontent.com/**/*.mjs',recursive=True)+[root+'/services/index.html']:
    s=open(p,encoding='utf8').read(); o=s
    for a,b in pairs:
        if p.endswith('.mjs'): s=s.replace('`'+a+'`','`'+b+'`')
        else: s=s.replace('>'+amp(a)+'<','>'+amp(b)+'<')
    if p.endswith('.html'):
        if 'bw-svc-common' not in s: s=s.replace('</head>',css+'</head>',1)
        # no-JS hrefs for the CTAs
        for sec,v in ROWS.items():
            i=s.find(f'data-framer-name="{amp(sec)}"'); j=s.find('View all packages',i)
            k=s.rfind('href="/contact"',i,j)
            if i>0 and k>0: s=s[:k]+f'href="/services/{v[5]}"'+s[k+len('href="/contact"'):]
    if s!=o: open(p,'w',encoding='utf8').write(s); nf+=1

print('service common applied to',nf,'files')

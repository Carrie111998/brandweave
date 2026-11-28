import sys,os,re,html,json,shutil
from bs4 import BeautifulSoup
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from svc_packages import SERVICES
root=sys.argv[1]; here=os.path.dirname(os.path.abspath(__file__))
e=html.escape
ARROW='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"><path d="M7 7l10 10M17 8v9H8"/></svg>'
CLIP='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9.2-9.2a3.7 3.7 0 0 1 5.2 5.2l-9.2 9.2a1.8 1.8 0 0 1-2.6-2.6l8.5-8.5"/></svg>'
svc_opts=''.join(f'<option value="{s["slug"]}">{e(s["name"])}</option>' for s in SERVICES)
pk=json.dumps({s['slug']:[p['name']+' — '+p['price']+(s['period'] if s['period']=='/month' else '') for p in s['packages']] for s in SERVICES})
def field(label,inner,req=False,full=False):
    return f'<label class="cf-f{" cf-full" if full else ""}"><span class="cf-l">{label}{" <i>*</i>" if req else ""}</span>{inner}</label>'
FORMS=f'''<div class="cf" id="forms">
 <div class="cf-tabs" role="tablist">
  <button type="button" role="tab" id="tab-question" aria-controls="panel-question" aria-selected="true">Ask a question</button>
  <button type="button" role="tab" id="tab-quote" aria-controls="panel-quote" aria-selected="false">Request a quotation</button>
 </div>
 <form class="cf-form" id="panel-question" role="tabpanel" aria-labelledby="tab-question" data-form="question" novalidate>
  <p class="cf-intro">Have a question before you start? Ask us anything and we’ll reply within two working days.</p>
  <div class="cf-grid">
   {field('Name','<input name="name" autocomplete="name" required maxlength="120">',True)}
   {field('Email','<input name="email" type="email" autocomplete="email" required maxlength="160">',True)}
   {field('Topic','<select name="topic" required><option value="general">General question</option>'+svc_opts+'</select>',True,True)}
   {field('Your question','<textarea name="message" rows="6" required maxlength="5000" placeholder="Type your question…"></textarea>',True,True)}
  </div>
  <input class="cf-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="cf-foot"><p class="cf-msg" role="status" aria-live="polite"></p><button class="bw-btn cf-submit" type="submit"><span>Send question</span><i>{ARROW}</i></button></div>
 </form>
 <form class="cf-form" id="panel-quote" role="tabpanel" aria-labelledby="tab-quote" data-form="quote" novalidate hidden>
  <p class="cf-intro">Tell us about your project and we’ll send you an official digital quotation.</p>
  <div class="cf-grid">
   {field('Name','<input name="name" autocomplete="name" required maxlength="120">',True)}
   {field('Email','<input name="email" type="email" autocomplete="email" required maxlength="160">',True)}
   {field('Company name','<input name="company" autocomplete="organization" maxlength="160">')}
   {field('Country','<select name="country" required data-countries><option value="">Select country</option></select>',True)}
   {field('Service','<select name="service" required data-service><option value="">Select a service</option>'+svc_opts+'</select>',True)}
   {field('Package','<select name="package" required data-package disabled><option value="">Choose a service first</option></select>',True)}
   <div class="cf-extra cf-full" data-extra></div>
   <div class="cf-f cf-full"><span class="cf-l">Supporting documents</span>
    <label class="cf-drop">{CLIP}<span class="cf-drop-t"><b>Attach files</b> or drop them here<br><small>PDF, Word, Excel, PowerPoint, images or ZIP · up to 5 files, 10 MB total</small></span>
     <input type="file" name="files[]" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.png,.jpg,.jpeg,.webp,.zip"></label>
    <ul class="cf-files"></ul></div>
   {field('Project details','<textarea name="message" rows="6" required maxlength="8000" placeholder="Goals, pages or deliverables, deadlines, links you like…"></textarea>',True,True)}
  </div>
  <input class="cf-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
  <div class="cf-foot"><p class="cf-msg" role="status" aria-live="polite"></p><button class="bw-btn cf-submit" type="submit"><span>Submit request</span><i>{ARROW}</i></button></div>
 </form>
 <div class="cf-done" hidden><span class="cf-done-i">✓</span><h3>Thank you!</h3><p data-done-text>We’ve received your message and will reply within two working days.</p><button type="button" class="cf-again">Send another</button></div>
 <script type="application/json" id="cf-packages">{pk}</script>
</div>'''

def strip_appear(el):
    for a in el.find_all(lambda t: t.has_attr('data-framer-appear-id') or re.search(r'opacity:\s*0(\.0+1)?\s*(;|$)',t.get('style',''))):
        st=re.sub(r'(^|;)\s*(opacity|transform|will-change)\s*:[^;]*','',a.get('style','')); a['style']=st.strip(';')

src=open(root+'/contact/index.html',encoding='utf8').read()
soup=BeautifulSoup(src,'lxml')
head=soup.head
for t in head.find_all('script'): t.decompose()
for t in head.find_all('link'):
    if t.get('rel') and ('modulepreload' in t['rel'] or ('preload' in t['rel'] and t.get('as')=='script')): t.decompose()
head.append(soup.new_tag('link',rel='stylesheet',href='/bw-site.css'))
main=soup.find(id='main')
for k in list(main.attrs):
    if k.startswith('data-framer'): del main[k]
for c in main.find_all(attrs={'data-framer-name':re.compile('^Lenis')}): c.decompose()
studio=main.find('div',class_='framer-1e518hy')
if studio: studio.decompose()
left=main.find('div',class_='framer-1ks6g9s'); wrap=left.parent
wrap['class']=wrap.get('class',[])+['bw-cwrap']
left.insert_after(BeautifulSoup(FORMS,'html.parser'))
strip_appear(soup.body)
for t in soup.body.find_all('script'):
    if t.get('type')!='application/json': t.decompose()
for t in soup.find_all(id='__framer-badge-container'): t.decompose()
soup.body.append(soup.new_tag('script',src='/bw-nav.js',defer=''))
soup.body.append(soup.new_tag('script',src='/bw-contact.js',defer=''))
open(root+'/contact/index.html','w',encoding='utf8').write(str(soup))
for f in ('bw-contact.js',): shutil.copy(here+'/'+f,root+'/'+f)
os.makedirs(root+'/forms',exist_ok=True); shutil.copy(here+'/submit.php',root+'/forms/submit.php')
print('contact page built')

/* Brandweave: apply Website CMS content to every page (runs after the page loads) */
(function(){
  var D=null, FR=!!document.querySelector('script[data-framer-bundle],[data-framer-hydrate-v2],#__framer__handoverData');
  var DEF_IMG={'web-design':'/media/svc-web.webp','visual-identity':'/media/svc-identity.webp','search-visibility':'/media/svc-search.webp','content-creatives':'/media/svc-content.webp','startup-launch-kit':'/media/work-zypher.webp'};
  var DEF_FROM={'web-design':'$349','visual-identity':'$199','search-visibility':'$179/mo','content-creatives':'$149/mo','startup-launch-kit':'$449'};
  var SEC={'web-design':'Website - Detail','visual-identity':'Branding - Detail','search-visibility':'SEO & GEO - Detail','content-creatives':'Social Media - Detail','startup-launch-kit':'Startup - Detail'};
  var ARROW='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square"><path d="M7 7l10 10M17 8v9H8"/></svg>';
  var CHECK='<svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg>';
  var PLUS='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2v12M2 8h12"/></svg>';
  function e(t){return String(t==null?'':t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function money(n){if(n===''||n==null||isNaN(n))return '';n=Number(n);return '$'+n.toLocaleString('en-US',{maximumFractionDigits:2})}
  function eff(p){return (p.discount!==''&&p.discount!=null&&!isNaN(p.discount)&&Number(p.discount)>0)?Number(p.discount):Number(p.price)}
  function per(t){return t==='monthly'?'/month':t==='yearly'?'/year':'/one-time'}
  function svc(slug){return (D.services||[]).filter(function(s){return s.slug===slug})[0]}
  function fromPrice(s){var ps=(s.packages||[]).filter(function(p){return !isNaN(eff(p))});if(!ps.length)return '';var m=ps.reduce(function(a,p){return eff(p)<eff(a)?p:a});return money(eff(m))+(m.ptype==='monthly'?'/mo':m.ptype==='yearly'?'/yr':'')}
  function abs(u){return !u?'':(/^https?:/.test(u)?u:'https://brandweave.digital'+u)}
  var css=document.createElement('style');css.textContent=
   '[data-framer-name="Project Card"] [data-framer-name="Year"],[data-framer-name="Project Card"] [data-framer-name="Caption"],a[href^="/work/"] [data-framer-name="Year"],a[href^="/work/"] [data-framer-name="Caption"]{display:none!important}'+
   '.bwlg{overflow:hidden;width:100%;-webkit-mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}.bwlg-t{display:flex;width:max-content;animation:bwlg 38s linear infinite}.bwlg:hover .bwlg-t{animation-play-state:paused}'+
   '.bwlg-i{flex:none;display:grid;place-items:center;width:200px;height:96px;border-left:1px solid rgba(12,12,12,.12);padding:0 22px;box-sizing:border-box}.bwlg-i img{max-width:100%;max-height:44px;object-fit:contain;filter:grayscale(1) contrast(1.1);opacity:.85}'+
   '.bwlg-i span{font:600 22px "Inter Tight",sans-serif;letter-spacing:-.04em;color:#0b0b0b;white-space:nowrap}@keyframes bwlg{to{transform:translateX(-50%)}}'+
   '.bwts{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:64px;align-items:stretch;font-family:"Inter Tight",sans-serif;color:#0b0b0b;width:100%;box-sizing:border-box;padding:0 40px;max-width:1440px;margin:0 auto}@media (max-width:1199px){.bwts{padding:0 24px;gap:40px}}@media (max-width:809px){.bwts{padding:0 16px}}'+
   '.bwts-img{position:relative;border-radius:24px;overflow:hidden;aspect-ratio:560/600;background:#151515}.bwts-img img{width:100%;height:100%;object-fit:cover;display:block;transition:opacity .35s}.bwts-c{position:absolute;left:16px;bottom:16px;background:#151515cc;color:#f4efe8;font:400 13px "Geist Mono",monospace;padding:6px 10px;border-radius:8px}'+
   '.bwts-r{display:flex;flex-direction:column;justify-content:space-between;min-height:100%}.bwts-t{font:400 13px "Geist Mono",monospace;text-transform:uppercase;color:#6b6a66;margin:0 0 22px}.bwts-m{font-size:clamp(24px,2.6vw,40px);line-height:1.15;letter-spacing:-.04em;font-weight:500;margin:0}'+
   '.bwts-f{display:flex;align-items:center;justify-content:space-between;gap:16px;border-top:1px solid rgba(12,12,12,.12);padding-top:18px;margin-top:32px}.bwts-n{font-size:20px;font-weight:600;letter-spacing:-.03em;margin:0}.bwts-co{font:400 12px "Geist Mono",monospace;text-transform:uppercase;color:#6b6a66;margin:4px 0 0}'+
   '.bwts-th{display:flex;gap:8px;flex-wrap:wrap}.bwts-th button{width:52px;height:52px;border-radius:13px;overflow:hidden;border:2px solid transparent;padding:0;cursor:pointer;background:#ddd;opacity:.8;transition:opacity .2s,border-color .2s}.bwts-th button.on{border-color:#ff4d1d;opacity:1}.bwts-th img{width:100%;height:100%;object-fit:cover;display:block}'+
   '@media (max-width:809px){.bwts{grid-template-columns:1fr;gap:22px}.bwts-img{aspect-ratio:1/1;border-radius:18px}.bwts-t{margin-bottom:12px}.bwts-m{font-size:22px}.bwts-f{flex-direction:column;align-items:flex-start;margin-top:22px;gap:14px}.bwts-th{gap:6px}.bwts-th button{width:46px;height:46px;border-radius:11px}}'+
   '.bwfq{border-top:1px solid rgba(12,12,12,.12);font-family:"Inter Tight",sans-serif;width:100%}.bwfq details{border-bottom:1px solid rgba(12,12,12,.12)}.bwfq summary{list-style:none;display:flex;align-items:center;gap:30px;padding:22px 0;cursor:pointer}.bwfq summary::-webkit-details-marker{display:none}'+
   '.bwfq .n{flex:none;width:16px;font:400 13px "Geist Mono",monospace;color:#6b6a66}.bwfq .q{flex:1;font-size:clamp(20px,2.1vw,29px);font-weight:600;letter-spacing:-.045em;line-height:1.15;color:#0b0b0b}.bwfq .i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:8px;border:1px solid rgba(12,12,12,.12)}.bwfq .i svg{transition:transform .25s}'+
   '.bwfq details[open] .i{background:#ff4d1d;border-color:#ff4d1d}.bwfq details[open] .i svg{transform:rotate(45deg)}.bwfq .a{padding:0 64px 26px 46px;margin:0;font-size:17px;line-height:1.55;color:#6b6a66}@media (max-width:809px){.bwfq summary{gap:16px}.bwfq .a{padding:0 0 22px 32px}}'+
   '[data-framer-name="Body"] a{color:#ff4d1d;text-decoration:underline;text-underline-offset:3px}[data-framer-name="Body"] strong{font-weight:600;color:inherit}'+
   '@media (min-width:1101px){.bw-grid[data-n="2"]{grid-template-columns:repeat(2,1fr)!important;max-width:800px}.bw-grid[data-n="1"]{grid-template-columns:1fr!important;max-width:420px}}'+
   'a[href*="/work/"]{cursor:default!important}a[href*="/work/"] *{cursor:default!important}'+'.framer-7n2x9d{width:100%!important}'+'a[data-framer-name="Orange"] p,[data-framer-name="Nav"] a[name="CTA"] p,.bw-pop .bw-btn span,.bwmp .cta span,.bwtg.on{font-weight:700!important;--framer-font-weight:700!important}'+'.framer-1vvsqb7 .framer-yul01h{display:none!important}.framer-1vvsqb7>div:first-child,.framer-1vvsqb7>div:first-child *{pointer-events:none!important;cursor:default!important}.framer-1vvsqb7 img{filter:grayscale(1) brightness(.82) contrast(.92)!important}'+'.framer-8z6aic :is(h1,h2,h3)>span:first-child,.framer-8z6aic :is(h1,h2,h3)>span:first-child *{--framer-text-color:#0b0b0b!important;color:#0b0b0b!important}.framer-8z6aic :is(h1,h2,h3)>span:last-child,.framer-8z6aic :is(h1,h2,h3)>span:last-child *{--framer-text-color:#f4efe8!important;color:#f4efe8!important}'+
   '.bw-price .bw-act{font-size:20px;color:#6b6a66;text-decoration:line-through;padding-bottom:7px;font-weight:500}.bw-pop .bw-price .bw-act{color:#f4efe880}';
  document.head.appendChild(css);
  // ---------- images: swap defaults for CMS images wherever they appear ----------
  var IMGMAP={};
  function buildImgMap(){IMGMAP={};(D.services||[]).forEach(function(s){var d=DEF_IMG[s.slug];if(d&&s.image&&s.image!==d)IMGMAP[d]=s.image});(D.work||[]).forEach(function(w){var d='/media/work-'+w.slug+'.webp';if(w.image&&w.image!==d)IMGMAP[d]=w.image})}
  function swapImgs(root){var keys=Object.keys(IMGMAP);if(!keys.length)return;(root||document).querySelectorAll('img').forEach(function(im){var s=im.getAttribute('src')||'';for(var i=0;i<keys.length;i++){if(s.indexOf(keys[i])>-1&&s.indexOf('bwcms')<0){im.removeAttribute('srcset');im.setAttribute('src',abs(IMGMAP[keys[i]])+(IMGMAP[keys[i]].indexOf('?')>-1?'&':'?')+'bwcms=1');break}}})}
  // ---------- text: "Starting from $349" etc ----------
  function swapPrices(){(D.services||[]).forEach(function(s){var o=DEF_FROM[s.slug],n=fromPrice(s);if(!o||!n||o===n)return;
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),t,re=new RegExp('(Starting from|Starts @)\\s*'+o.replace(/[$/]/g,'\\$&')+'(?![\\d,])','i');
    while((t=w.nextNode())){if(re.test(t.nodeValue))t.nodeValue=t.nodeValue.replace(re,function(m,a){return a+' '+n})}
  });
  // nav dropdown + phone list
  document.querySelectorAll('.bwdd a[href^="/services/"],.bwsub a[href^="/services/"]').forEach(function(a){var s=svc(a.getAttribute('href').split('/').pop());if(!s)return;var f=fromPrice(s);if(!f)return;var p=a.querySelector('.p')||a.querySelector('span:last-child');if(p)p.textContent='Starts @ '+f.replace(/\/(mo|yr)$/,'');var t=a.querySelector('.t')||a.querySelector('span:first-child');if(t&&s.name)t.textContent=s.name})}
  // ---------- service detail sections (/services and each service page) ----------
  function detail(){Object.keys(SEC).forEach(function(slug){var s=svc(slug);if(!s)return;document.querySelectorAll('section[data-framer-name="'+SEC[slug]+'"]').forEach(function(sec){
    if(s.lead){var h6=sec.querySelector('h6');if(h6&&h6.textContent!==s.lead){var sp=h6.querySelector('span')||h6;sp.textContent=s.lead}}
    if(s.body){var ds=sec.querySelector('[data-framer-name="Description"] p');if(ds&&ds.textContent!==s.body)ds.textContent=s.body}
    var inc=s.included||[];var rows=[];for(var k=1;k<=20;k++){var r=sec.querySelector('[data-framer-name="Row '+k+'"]');if(r)rows.push(r)}
    if(!rows.length||sec.__bwinc===JSON.stringify(inc))return;sec.__bwinc=JSON.stringify(inc);
    while(rows.length<inc.length){var c=rows[rows.length-1].cloneNode(true);c.removeAttribute('data-framer-name');c.setAttribute('data-bw-row','');c.style.display='';rows[rows.length-1].parentNode.insertBefore(c,rows[rows.length-1].nextSibling);rows.push(c)}
    var disp=getComputedStyle(rows[0]).display;if(disp==='none')disp='flex';rows.forEach(function(r,i){if(i<inc.length){r.style.setProperty('display',disp,'important');var p=r.querySelectorAll('p');if(p[0])p[0].textContent=String(i+1).padStart(2,'0');if(p[1])p[1].textContent=inc[i]}else{r.style.setProperty('display','none','important')}});
  })})}
  // ---------- packages + FAQ on service pages ----------
  function card(p,s){var pop=!!p.tag;var dsc=p.discount!==''&&p.discount!=null&&Number(p.discount)>0;
    return '<article class="bw-card'+(pop?' bw-pop':'')+'"><div class="bw-top">'+(pop?'<div class="bw-glow"></div>':'')+'<div class="bw-row"><span class="bw-aud">'+e(p.subtitle)+'</span>'+(p.tag?'<span class="bw-badge">'+e(p.tag)+'</span>':'')+'</div>'+
      '<h3 class="bw-name">'+e(p.title)+'</h3><p class="bw-blurb">'+e(p.line)+'</p><div class="bw-price"><span class="bw-amt">'+money(eff(p))+'</span>'+(dsc?'<span class="bw-act">'+money(p.price)+'</span>':'')+'<span class="bw-per">'+per(p.ptype)+'</span></div>'+
      '<a class="bw-btn" href="/contact?service='+encodeURIComponent(s.slug)+'&package='+encodeURIComponent(p.title)+'#quote"><span>'+e(p.cta||'Get started')+'</span><i>'+ARROW+'</i></a><p class="bw-fine">'+e(p.terms||'')+'</p></div>'+
      '<div class="bw-feats"><p class="bw-fh">What’s included</p><ul>'+(p.features||[]).filter(Boolean).map(function(f){var t=/^Free /.test(f)?'<b class="bw-free">Free</b> '+e(f.slice(5)):e(f);return '<li><span class="bw-ck">'+CHECK+'</span><span>'+t+'</span></li>'}).join('')+'</ul></div></article>'}
  function servicePage(){var m=location.pathname.match(/^\/services\/([\w-]+)\/?$/);if(!m)return;var s=svc(m[1]);if(!s)return;
    var g=document.querySelector('.bw-grid');if(g){g.innerHTML=(s.packages||[]).map(function(p){return card(p,s)}).join('');g.setAttribute('data-n',String(Math.min(3,Math.max(1,(s.packages||[]).length))));g.style.removeProperty('grid-template-columns')}
    var n=document.querySelector('.bw-note');if(n&&s.note!=null)n.textContent=s.note;
    var f=document.querySelector('.bw-faq-r');if(f&&s.faq)f.innerHTML=s.faq.map(function(q,i){return '<details class="bw-q"'+(i?'':' open')+'><summary><span class="bw-qn">'+String(i+1).padStart(2,'0')+'</span><span class="bw-qt">'+e(q.q)+'</span><span class="bw-qi">'+PLUS+'</span></summary><div class="bw-qa"><p>'+e(q.a)+'</p></div></details>'}).join('')}
  // ---------- home: logos, testimonials, FAQ, about photo ----------
  function logos(){var L=D.home&&D.home.logos;if(!L||!L.length)return;document.querySelectorAll('[data-framer-name="Logo Ticker"]').forEach(function(t){if(t.__bw)return;t.__bw=1;var host=t.parentElement;
    var items=L.map(function(l){return '<div class="bwlg-i">'+(l.img?'<img src="'+e(abs(l.img))+'" alt="'+e(l.name)+'">':'<span>'+e(l.name)+'</span>')+'</div>'}).join('');
    var w=document.createElement('div');w.className='bwlg';w.innerHTML='<div class="bwlg-t">'+items+items+(L.length<5?items+items:'')+'</div>';t.style.display='none';host.insertBefore(w,t)})}
  function testimonials(){var T=D.home&&D.home.testimonials;if(!T||!T.length)return;document.querySelectorAll('[data-framer-name="Testimonials"]').forEach(function(sec){if(sec.__bw||!sec.querySelector('[data-framer-name="Testimonial Spotlight"]'))return;sec.__bw=1;
    var w=document.createElement('div');w.className='bwts';var cur=0,timer=null;
    w.innerHTML='<div class="bwts-img"><img alt=""><span class="bwts-c"></span></div><div class="bwts-r"><div><p class="bwts-t"></p><p class="bwts-m"></p></div><div class="bwts-f"><div><p class="bwts-n"></p><p class="bwts-co"></p></div><div class="bwts-th">'+T.map(function(t,i){return '<button type="button" aria-label="Show testimonial '+(i+1)+'"><img src="'+e(abs(t.logo))+'" alt=""></button>'}).join('')+'</div></div></div>';
    function show(i){cur=(i+T.length)%T.length;var t=T[cur];w.querySelector('.bwts-img img').src=abs(t.logo);w.querySelector('.bwts-img img').alt=t.company||'';w.querySelector('.bwts-c').textContent=String(cur+1).padStart(2,'0')+' / '+String(T.length).padStart(2,'0');
      w.querySelector('.bwts-t').textContent=t.title||'';w.querySelector('.bwts-m').textContent=t.message||'';w.querySelector('.bwts-n').textContent=t.name||'';w.querySelector('.bwts-co').textContent=t.company||'';
      w.querySelectorAll('.bwts-th button').forEach(function(b,j){b.classList.toggle('on',j===cur)})}
    w.querySelectorAll('.bwts-th button').forEach(function(b,j){b.onclick=function(){show(j);clearInterval(timer);timer=setInterval(function(){show(cur+1)},7000)}});
    [].forEach.call(sec.children,function(c){c.style.display='none'});sec.appendChild(w);(function(){var x0=null,im=w.querySelector('.bwts-img');im.addEventListener('touchstart',function(ev){x0=ev.touches[0].clientX},{passive:true});im.addEventListener('touchend',function(ev){if(x0===null)return;var dx=ev.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>40){show(cur+(dx<0?1:-1));clearInterval(timer);timer=setInterval(function(){show(cur+1)},7000)}},{passive:true})})();show(0);timer=setInterval(function(){show(cur+1)},7000)})}
  function homeFaq(){var F=D.home&&D.home.faq;if(!F||!F.length||!(location.pathname==='/'||location.pathname==='/index.html'))return;var sec=document.querySelector('[data-framer-name="FAQ"]');if(!sec||sec.__bw)return;
    var first=[].filter.call(sec.querySelectorAll('h6'),function(h){return h.getBoundingClientRect().width>0})[0];if(!first)return;var list=first;
    while(list.parentElement&&list.parentElement!==sec&&list.parentElement.querySelectorAll('h6').length<=sec.querySelectorAll('h6').length&&!(list.parentElement.querySelectorAll('h6').length>=2&&list.parentElement.children.length>=2&&list.querySelectorAll('h6').length<2))list=list.parentElement;
    var holder=list.parentElement;if(!holder)return;sec.__bw=1;
    var d=document.createElement('div');d.className='bwfq';d.innerHTML=F.map(function(q,i){return '<details'+(i?'':' open')+'><summary><span class="n">'+String(i+1).padStart(2,'0')+'</span><span class="q">'+e(q.q)+'</span><span class="i">'+PLUS+'</span></summary><p class="a">'+e(q.a)+'</p></details>'}).join('');
    d.addEventListener('toggle',function(ev){if(ev.target.open)d.querySelectorAll('details[open]').forEach(function(x){if(x!==ev.target)x.open=false})},true);
    [].forEach.call(holder.children,function(c){c.style.display='none'});holder.appendChild(d)}
  function aboutPhoto(){var u=D.home&&D.home.about_photo;if(!u)return;document.querySelectorAll('img').forEach(function(im){if((im.getAttribute('src')||'').indexOf('kRNPBVSC0t5bEu7xwcPgNBTjnc')>-1){im.removeAttribute('srcset');im.src=abs(u)}})}
  function hero(){var H=D.home&&D.home.hero;if(!H||!(location.pathname==='/'||location.pathname==='/index.html'))return;
    document.querySelectorAll('h1').forEach(function(h){if(!/Weaving|data-bw-hero/.test(h.textContent+(h.getAttribute('data-bw-hero')!=null?'data-bw-hero':'')))return;var sp=h.querySelector('span.framer-text')||h.firstElementChild;if(!sp)return;
      var key=(H.line1||'')+'|'+(H.line2||'');if(h.__bw===key)return;h.__bw=key;h.setAttribute('data-bw-hero','');
      var w=function(t){return String(t||'').split(/\s+/).filter(Boolean).map(function(x){return '<span style="display:inline-block">'+e(x)+'</span>'}).join(' ')};
      sp.innerHTML=w(H.line1)+(H.line2?'<br>'+w(H.line2):'')});
    if(H.text)document.querySelectorAll('p').forEach(function(p){if(p.__bwh||!/builds websites, brands and search visibility/.test(p.textContent)&&p.getAttribute('data-bw-herotext')==null)return;p.__bwh=1;p.setAttribute('data-bw-herotext','');p.textContent=H.text});
    document.querySelectorAll('[data-framer-name="Hero"] a[name="Button"],[data-framer-name="Hero"] a[data-framer-name="Dark"]').forEach(function(a){if(H.button){var p=a.querySelector('p');if(p&&p.textContent!==H.button)p.textContent=H.button}
      if(H.url){a.setAttribute('href',H.url);if(!a.__bwu){a.__bwu=1;a.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();var u=(D.home.hero||{}).url||'/services';if(/^https?:/.test(u)&&u.indexOf('brandweave.digital')<0)window.open(u,'_blank','noopener');else location.href=u},true)}}})}
  function staticProcess(){if(FR)return;document.querySelectorAll('[data-framer-name="Process"] li').forEach(function(li){var art=li.querySelector('article');if(!art||art.__bw)return;var m=/^\s*(\d)\./.exec(li.textContent);if(!m)return;art.__bw=1;
      var cv=art.querySelector('canvas');if(cv)cv.style.opacity='0';art.style.backgroundImage='url(/media/process-'+m[1]+'.webp)';art.style.backgroundSize='cover';art.style.backgroundPosition='center'})}
  function workCards(){document.querySelectorAll('a[href*="/work/"]').forEach(function(a){if(a.__bwnl)return;a.__bwnl=1;a.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation()},true);var hs=(a.getAttribute('href')||'').split('/work/')[1];if(hs)a.setAttribute('data-bw-work',hs.replace(/\/$/,''));a.removeAttribute('href');a.setAttribute('role','group')})}
  // ---------- work cards: category from CMS ----------
  function work(){(D.work||[]).forEach(function(w){document.querySelectorAll('a[href$="/work/'+w.slug+'"],[data-bw-work="'+w.slug+'"]').forEach(function(a){var tg=a.querySelector('[data-framer-name="Tags"]');if(tg&&w.category){var p=tg.querySelector('p');if(p&&p.textContent!==w.category)p.textContent=w.category}})})}
  // ---------- footer resources ----------
  function footer(){var R=D.footer&&D.footer.resources;if(!R)return;document.querySelectorAll('[data-framer-name="Socials"]').forEach(function(col){var links=col.querySelectorAll('a');if(!links.length)return;var key=JSON.stringify(R);if(col.__bw===key)return;col.__bw=key;
    var box=links[0].closest('[data-framer-component-type="RichTextContainer"]')||links[0].parentElement;var tpl=links[0];var cls=tpl.className;
    var html=R.map(function(r){return '<a class="'+e(cls)+'" href="'+e(r.url)+'" target="_blank" rel="noopener"><span class="framer-text">'+e(r.name)+'</span></a>'}).join('<br>');
    var holderP=box.querySelector('p')||box;holderP.innerHTML=html;[].slice.call(col.querySelectorAll('[data-framer-component-type="RichTextContainer"]')).forEach(function(b){if(b!==box&&b.querySelector('a'))b.style.display='none'})})}
  // ---------- contact form packages ----------
  function contact(){var el=document.getElementById('cf-packages');if(!el||el.__bw)return;el.__bw=1;var pk={};(D.services||[]).forEach(function(s){pk[s.slug]=(s.packages||[]).map(function(p){return p.title+' — '+money(eff(p))+(p.ptype==='monthly'?'/month':p.ptype==='yearly'?'/year':'')})});el.textContent=JSON.stringify(pk);
    var sv=document.querySelector('[data-service]');if(sv){[].forEach.call(sv.options,function(o){var s=svc(o.value);if(s&&s.name)o.textContent=s.name});if(sv.value){var ev=new Event('change');sv.dispatchEvent(ev)}}}
  function apply(){if(!D)return;try{staticProcess();workCards();hero();buildImgMap();swapImgs();swapPrices();detail();servicePage();logos();testimonials();homeFaq();aboutPhoto();work();footer();contact()}catch(err){console.warn('cms',err)}}
  window.__bwcms=function(){return D};
  // wait until Framer/React has hydrated the page before touching the DOM (avoids hydration mismatches)
  function bwHydrated(cb){var m=document.getElementById('main');if(!m||!m.hasAttribute('data-framer-hydrate-v2')){cb();return}
    var t0=Date.now(),hit=0,fib=function(el){for(var k in el){if(k.indexOf('__reactFiber')===0)return true}return false};
    (function chk(){var all=m.querySelectorAll('[data-framer-name]'),ok=all.length>0;
      for(var i=0;i<all.length&&ok;i++){if(!fib(all[i]))ok=false}
      hit=ok?hit+1:0;
      if(hit>=2||Date.now()-t0>8000)requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(cb,60)})});else setTimeout(chk,50)})()}
  var HY=new Promise(function(res){var go=function(){bwHydrated(res)};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()});
  HY.then(function(){staticProcess();workCards()});
  Promise.all([fetch('/cms-api/get.php',{cache:'no-store'}).then(function(r){return r.json()}),HY]).then(function(a){var j=a[0];D=j;apply();setTimeout(apply,900);setTimeout(apply,2500);
    var pend=0;new MutationObserver(function(){if(pend)return;pend=setTimeout(function(){pend=0;workCards();hero();swapImgs();swapPrices();detail();logos();testimonials();homeFaq();work();footer()},250)}).observe(document.body,{childList:true,subtree:true})}).catch(function(){});
})();

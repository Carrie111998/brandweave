/* Brandweave nav: Services +/× toggle with dropdown (desktop) and sliding list (mobile),
   orange Signup button that becomes Dashboard when logged in, plus small page helpers. */
(function(){
  var FR=!!document.querySelector('script[data-framer-bundle],[data-framer-hydrate-v2],#__framer__handoverData');
  var S=[["01","Web Design & Dev","/services/web-design","Starts @ $349"],["02","Visual Identity","/services/visual-identity","Starts @ $199"],["03","Search Visibility","/services/search-visibility","Starts @ $179"],["04","Content Creatives","/services/content-creatives","Starts @ $149"],["05","Startup Launch Kit","/services/startup-launch-kit","Starts @ $449"]];
  var AR='<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><path d="M7 7l10 10M17 8v9H8"/></svg>';
  var PLUS='<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M8 2.5v11M2.5 8h11"/></svg>';
  // ---- login state (Supabase session saved by the portal) ----
  var DASH=null;
  try{var raw=localStorage.getItem('sb-rlcijvatywomigbxizop-auth-token');if(raw){var j=JSON.parse(raw);var exp=j&&(j.expires_at||(j.currentSession&&j.currentSession.expires_at));var em=j&&j.user&&j.user.email;
    if(j&&(j.access_token||j.currentSession)&&(!exp||exp*1000>Date.now()-7*864e5))DASH=(em&&em.toLowerCase()==='admin@brandweave.digital')?'/admin.html':'/account.html';}}catch(e){}
  // restore SVG icon sprites if the page engine removed them (keeps logo mark and button arrows visible)
  function sprites(){var t=document.getElementById('bw-sprites-tpl');if(!t)return;var first=t.content.querySelector('[id]');if(!first||document.querySelector('body #'+CSS.escape(first.id)))return;
    var d=document.getElementById('bw-sprites');if(!d){d=document.createElement('div');d.id='bw-sprites';d.setAttribute('aria-hidden','true');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden;bottom:0;left:0';}
    d.innerHTML=t.innerHTML;document.body.appendChild(d)}
  sprites();new MutationObserver(function(){sprites()}).observe(document.documentElement,{childList:true,subtree:false});setInterval(sprites,1500);
  var css=
  '[data-framer-name="Nav"] a[name="CTA"]{background-color:#ff4d1d!important}'+
  '[data-framer-name="Nav"] a[name="CTA"] [data-framer-name="Icon Tile"]{background-color:#f4efe8!important}'+
  '[data-framer-name="Nav"] a[name="CTA"] p{color:#0b0b0b!important}'+
  '[data-framer-name="Phone Open"] a[href$="signup.html"],[data-framer-name="Phone Open"] a[href$="signup.html"] *,[data-framer-name="Phone Open"] a[data-bw-dash],[data-framer-name="Phone Open"] a[data-bw-dash] *{color:#ff4d1d!important;--framer-text-color:#ff4d1d!important}'+
  '.bwpl{display:inline-grid;place-items:center;width:18px;height:18px;margin-left:6px;vertical-align:-3px;border-radius:5px;transition:transform .25s,background .25s,color .25s;cursor:pointer}'+
  '[data-bw-open] .bwpl,.bwpl.on{transform:rotate(45deg);color:#ff4d1d}'+
  '[data-bw-other] h1,[data-bw-other] h2,[data-bw-other] h3,[data-bw-other] h4,[data-bw-other] h5,[data-bw-other] h6,[data-bw-other] h1 *,[data-bw-other] h2 *,[data-bw-other] h3 *,[data-bw-other] h4 *,[data-bw-other] h5 *,[data-bw-other] h6 *{color:#ff4d1d!important;--framer-text-color:#ff4d1d!important;font-weight:700!important}'+
  '[data-framer-name="Service Index"] [data-bw-five]{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}'+
  '[data-framer-name="Service Index"] [data-bw-five]>*{width:100%!important;flex:none!important;box-sizing:border-box!important;min-width:0!important;max-width:none!important;height:auto!important;align-self:stretch!important;grid-column:auto!important;--border-style:solid!important;--border-color:rgba(12,12,12,.12)!important;--border-top-width:0px!important;--border-left-width:0px!important;--border-right-width:0px!important;--border-bottom-width:1px!important}'+
  '[data-framer-name="Service Index"] [data-bw-five]>:nth-child(odd){--border-right-width:1px!important}[data-framer-name="Service Index"] [data-bw-five]>:nth-child(n+5){--border-bottom-width:0px!important}'+
  '@media (min-width:1200px){[data-framer-name="Service Index"] [data-bw-five]{grid-template-columns:repeat(3,minmax(0,1fr))!important}[data-framer-name="Service Index"] [data-bw-five]>*{--border-right-width:1px!important;--border-bottom-width:0px!important}[data-framer-name="Service Index"] [data-bw-five]>:nth-child(3n){--border-right-width:0px!important}[data-framer-name="Service Index"] [data-bw-five]>:nth-child(-n+3){--border-bottom-width:1px!important}}'+
  '.framer-126rwbz h5{display:flex!important;align-items:center;gap:.32em}.framer-126rwbz h5::before{content:"";flex:none;width:.78em;height:.78em;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cg fill=%27%23FF4D1D%27%3E%3Crect x=%2710.4%27 y=%271%27 width=%273.2%27 height=%2722%27 rx=%271.6%27/%3E%3Crect x=%2710.4%27 y=%271%27 width=%273.2%27 height=%2722%27 rx=%271.6%27 transform=%27rotate(45 12 12)%27/%3E%3Crect x=%2710.4%27 y=%271%27 width=%273.2%27 height=%2722%27 rx=%271.6%27 transform=%27rotate(90 12 12)%27/%3E%3Crect x=%2710.4%27 y=%271%27 width=%273.2%27 height=%2722%27 rx=%271.6%27 transform=%27rotate(135 12 12)%27/%3E%3C/g%3E%3C/svg%3E") center/contain no-repeat}'+
  '@media (max-width:809.98px){.framer-i194np{flex-wrap:nowrap!important;column-gap:18px!important;justify-content:space-between!important}.framer-i194np>*{min-width:0!important;flex:0 1 auto!important}.framer-i194np a,.framer-i194np p{white-space:normal!important}}'+
  '.bwdd{position:fixed;z-index:2147483000;width:380px;padding:8px;background:#151515;border:1px solid #f4efe814;border-radius:14px;box-shadow:0 24px 50px -20px #000a;opacity:0;transform:translateY(-8px);pointer-events:none;transition:opacity .22s,transform .22s;font-family:"Inter Tight",sans-serif}'+
  '.bwdd.on{opacity:1;transform:none;pointer-events:auto}.bwdd a{display:flex;align-items:center;gap:14px;padding:12px;border-radius:9px;color:#f4efe8;text-decoration:none}.bwdd a:hover{background:#f4efe80f}'+
  '.bwdd .n{font:400 12px "Geist Mono",monospace;color:#f4efe873}.bwdd .t{flex:1;font-size:17px;font-weight:600;letter-spacing:-.03em}.bwdd .p{font:400 11px "Geist Mono",monospace;text-transform:uppercase;color:#f4efe88c}'+
  '.bwdd .i{display:grid;place-items:center;width:26px;height:26px;border-radius:6px;background:#ff4d1d;color:#0b0b0b;transition:transform .2s}.bwdd a:hover .i{transform:rotate(-45deg)}'+
  '.bwdd .all{margin-top:4px;border-top:1px solid #f4efe814;border-radius:0 0 9px 9px;font:400 12px "Geist Mono",monospace;text-transform:uppercase;color:#f4efe8b3}'+
  '.bwrow{display:flex;align-items:center;gap:12px}.bwtg{display:grid;place-items:center;width:34px;height:34px;border-radius:9px;border:1px solid #f4efe833;background:transparent;color:#f4efe8;padding:0;cursor:pointer;transition:background .25s,border-color .25s}'+
  '[data-bw-tgbox]{position:relative!important;overflow:visible!important}.bwtg.abs{position:absolute;left:100%;top:50%;margin:-17px 0 0 14px}.bwtg svg{transition:transform .25s}.bwtg.on svg{transform:rotate(45deg)}.bwtg.on{background:#ff4d1d;border-color:#ff4d1d;color:#0b0b0b}'+
  '.bwsub{display:flex;flex-direction:column;gap:0;width:calc(100vw - 56px);max-width:440px;max-height:0;overflow:hidden;opacity:0;transition:max-height .35s ease,opacity .25s ease,margin .35s ease;margin:0}'+
  '.bwsub.on{max-height:400px;opacity:1;margin:6px 0 10px}'+
  '.bwsub a{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 2px;color:#f4efe8;text-decoration:none;font:400 13px "Geist Mono",monospace;text-transform:uppercase;letter-spacing:.02em;border-bottom:1px solid #f4efe814}.bwsub a span:last-child{color:#ff4d1d;white-space:nowrap}'+
  '.bwmp{position:fixed;top:66px;left:10px;right:10px;z-index:2147483000;background:rgba(11,11,11,.86);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-radius:0 0 14px 14px;box-shadow:0 30px 40px -20px rgba(0,0,0,.25);display:none;flex-direction:column;align-items:flex-start;padding:22px 18px 28px;font-family:"Inter Tight",sans-serif;max-height:calc(100vh - 86px);overflow:auto}.bwmp.on{display:flex}'+
  '.bwmp .big{color:#f4efe8;text-decoration:none;font-size:28px;line-height:34px;font-weight:600;letter-spacing:-.04em;padding:1px 0}.bwmp .big.or{color:#ff4d1d}'+
  'body.bwm-open [data-framer-name=Bar]{border-bottom-left-radius:0!important;border-bottom-right-radius:0!important}'+
  'body.bwm-open [data-framer-name="Menu Button"] [data-framer-name=Top],body.bwm-open [data-framer-name="Menu Button"] [data-framer-name=Bottom]{top:calc(50% - 1px)!important;bottom:auto!important;transition:transform .25s}'+
  'body.bwm-open [data-framer-name="Menu Button"] [data-framer-name=Top]{transform:rotate(45deg)!important}body.bwm-open [data-framer-name="Menu Button"] [data-framer-name=Bottom]{transform:rotate(-45deg)!important}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function subHTML(){return S.map(function(s){return '<a href="'+s[2]+'"><span>'+s[1]+'</span><span>'+s[3]+'</span></a>'}).join('')}
  // ---- desktop dropdown ----
  var dd=document.createElement('div');dd.className='bwdd';dd.setAttribute('role','menu');
  dd.innerHTML=S.map(function(s){return '<a role="menuitem" href="'+s[2]+'"><span class="n">'+s[0]+'</span><span class="t">'+s[1]+'</span><span class="p">'+s[3]+'</span><span class="i">'+AR+'</span></a>'}).join('')+'<a class="all" href="/services"><span class="t" style="font:inherit">All services</span><span class="i">'+AR+'</span></a>';
  var hideT=null,cur=null,pinned=false;
  function show(a){clearTimeout(hideT);cur=a;var r=a.getBoundingClientRect();dd.style.left=Math.max(12,Math.min(window.innerWidth-392,r.left+r.width/2-190))+'px';dd.style.top=(r.bottom+22)+'px';dd.classList.add('on');a.setAttribute('data-bw-open','')}
  function hideNow(){dd.classList.remove('on');pinned=false;document.querySelectorAll('[data-bw-open]').forEach(function(x){x.removeAttribute('data-bw-open')})}
  function hide(){if(pinned)return;hideT=setTimeout(hideNow,180)}
  dd.addEventListener('mouseenter',function(){clearTimeout(hideT)});dd.addEventListener('mouseleave',hide);
  document.addEventListener('click',function(e){if(pinned&&!dd.contains(e.target)&&!(e.target.closest&&e.target.closest('.bwpl')))hideNow()});

  // ---- Startup Launch Kit on Framer pages (/services and home) ----
  var KIT={name:'Startup Launch Kit',href:'/services/startup-launch-kit',price:'Starting from $449',
    lead:'Your business, launched properly from day one — brand, website, email and launch content in one package.',
    body:'Starting a business is exciting — and overwhelming. The Startup Launch Kit combines all our services for students, young entrepreneurs and first-time founders: visual identity, web design & development, search visibility and launch content, in one affordable package. We guide you through every step so you can focus on your idea.',
    rows:['Free startup consultation','Free domain, business email & hosting for 1 year','Logo and brand colours','Launch-ready website','Launch social media posts'],img:'https://brandweave.digital/media/work-zypher.webp'};
  function unhide(root){[root].concat([].slice.call(root.querySelectorAll('[style]'))).forEach(function(e){if(e.style){if(parseFloat(e.style.opacity)<0.05)e.style.opacity='';if(/translate|scale/.test(e.style.transform||''))e.style.transform='none'}})}
  function setText(el,t){if(!el)return;var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),n,first=null;while((n=w.nextNode())){if(n.nodeValue.trim()){if(!first){first=n;n.nodeValue=t}else n.nodeValue=''}}}
  function kitServicesPage(){
    if(!/^\/services\/?$/.test(location.pathname))return;
    var src=document.querySelector('section[data-framer-name="Website - Detail"]'),after=document.querySelector('section[data-framer-name="Social Media - Detail"]');
    if(src&&after&&!document.getElementById('startup-launch-kit')){
      var c=src.cloneNode(true);c.id='startup-launch-kit';c.setAttribute('data-framer-name','Startup - Detail');unhide(c);
      var num=c.querySelector('[data-framer-name="Number"]');if(num)setText(num,'[ 05 ] Service');
      var h2=c.querySelector('h2');if(h2){var sp=h2.querySelectorAll(':scope > span');if(sp.length){var words=sp[0].querySelectorAll('span');var st=words.length?words[0].getAttribute('style'):'';sp[0].innerHTML=KIT.name.split(' ').map(function(w){return '<span style="'+(st||'')+'">'+w+'</span>'}).join(' ')}}
      setText(c.querySelector('h6'),KIT.lead);setText(c.querySelector('[data-framer-name="Description"]'),KIT.body);
      for(var k=1;k<=6;k++){var r=c.querySelector('[data-framer-name="Row Text '+k+'"]');if(!r)continue;if(k<=KIT.rows.length)setText(r,KIT.rows[k-1]);else{var row=c.querySelector('[data-framer-name="Row '+k+'"]');if(row)row.parentNode.removeChild(row)}}
      c.querySelectorAll('img').forEach(function(im){im.removeAttribute('srcset');im.src=KIT.img;im.alt=KIT.name});
      c.querySelectorAll('a').forEach(function(a){if(/View all packages/i.test(a.textContent))a.setAttribute('href',KIT.href)});
      after.parentNode.insertBefore(c,after.nextSibling);
    }
    // jump-to card
    var idx=document.querySelector('[data-framer-name="Service Index"]');
    if(idx&&!idx.querySelector('[data-bw-kit]')){
      var cards=[].filter.call(idx.querySelectorAll('a,div'),function(e){return /^\(04\)/.test(e.textContent.trim())&&e.getBoundingClientRect().width>0});
      var card=cards.length?cards[cards.length-1]:null;
      while(card&&card.parentElement&&card.parentElement.children.length<4)card=card.parentElement;
      if(card){var cc=card.cloneNode(true);cc.setAttribute('data-bw-kit','');unhide(cc);
        var tw=document.createTreeWalker(cc,NodeFilter.SHOW_TEXT),n;while((n=tw.nextNode())){var v=n.nodeValue.trim();if(v==='(04)')n.nodeValue='(05)';else if(v==='Content Creatives')n.nodeValue=KIT.name;else if(/^Starting from/i.test(v))n.nodeValue=KIT.price}
        if(cc.tagName==='A')cc.setAttribute('href','#startup-launch-kit');else cc.querySelectorAll('a').forEach(function(a){a.setAttribute('href','#startup-launch-kit')});
        cc.addEventListener('click',function(e){var t=document.getElementById('startup-launch-kit');if(t){e.preventDefault();e.stopPropagation();t.scrollIntoView({behavior:'smooth'})}},true);
        card.parentElement.appendChild(cc);card.parentElement.setAttribute('data-bw-five','');
        var o=cc.cloneNode(true);o.setAttribute('data-bw-kit','other');o.removeAttribute('data-bw-kit');o.setAttribute('data-bw-other','');
        var tw2=document.createTreeWalker(o,NodeFilter.SHOW_TEXT),m2;while((m2=tw2.nextNode())){var v2=m2.nodeValue.trim();if(v2==='(05)')m2.nodeValue='(06)';else if(v2===KIT.name)m2.nodeValue='Your service not listed here?';else if(/^Starting from/i.test(v2))m2.nodeValue='Contact us →'}
        if(o.tagName==='A')o.setAttribute('href','/contact');o.querySelectorAll('a').forEach(function(a){a.setAttribute('href','/contact')});
        o.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();location.href='/contact'},true);
        card.parentElement.appendChild(o)}
    // price on its own line
    if(idx)[].forEach.call(idx.querySelectorAll('p,span'),function(el){if(el.childElementCount||el.__bwbr)return;var m=/^\s*(Starting from)\s+(\$[\d,]+(?:\/mo)?)\s*$/i.exec(el.textContent);if(!m)return;el.__bwbr=1;el.textContent='';el.appendChild(document.createTextNode(m[1]));el.appendChild(document.createElement('br'));el.appendChild(document.createTextNode(m[2]))});
    }
  }
  function kitHome(){
    if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
    document.querySelectorAll('[data-framer-name="Services"] [data-framer-name="List"]').forEach(function(list){
      if(list.querySelector('[data-bw-kit]'))return;var last=list.querySelector('[data-framer-name="Item 4"]');if(!last)return;
      var c=last.cloneNode(true);c.setAttribute('data-bw-kit','');c.removeAttribute('data-framer-name');unhide(c);
      setText(c,KIT.name);c.style.cursor='pointer';
      c.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();location.href=KIT.href},true);
      list.appendChild(c);list.setAttribute('data-bw-five','')});
  }
  function isSvc(a){var h=a.getAttribute('href')||'';return /^(https:\/\/brandweave\.digital)?\/services\/?$/.test(h)||h==='./services'}
  function isSignup(a){return /signup\.html$/.test(a.getAttribute('href')||'')||a.hasAttribute('data-bw-dash')}
  function bind(){
    if(!dd.parentNode)document.body.appendChild(dd);
    var links=document.querySelectorAll('a');
    for(var i=0;i<links.length;i++){var a=links[i];
      // Signup -> Dashboard when logged in (nav + phone menu)
      if(DASH&&isSignup(a)&&a.closest('[data-framer-name="Nav"],.bwmp')){if(a.getAttribute('href')!==DASH){a.setAttribute('href',DASH);a.setAttribute('data-bw-dash','')}
        var lp=a.querySelector('p')||a;var walker=document.createTreeWalker(lp,NodeFilter.SHOW_TEXT);var tn;while((tn=walker.nextNode())){if(/Signup|Sign up/.test(tn.nodeValue))tn.nodeValue=tn.nodeValue.replace(/Sign ?up/,'Dashboard')}}
      if(!isSvc(a))continue;var r=a.getBoundingClientRect();
      // desktop: + beside Services
      if(window.innerWidth>=810&&r.top<140&&r.width>0&&!a.closest('[data-framer-name="Phone Open"]')){
        var tgt=a.querySelector('p')||a;
        if(!tgt.querySelector('.bwpl')){var pl=document.createElement('span');pl.className='bwpl';pl.innerHTML=PLUS;pl.setAttribute('aria-label','Show services');tgt.appendChild(pl)}
        if(!a.__bw){a.__bw=1;a.addEventListener('mouseenter',function(){if(window.innerWidth>=810)show(this)});a.addEventListener('mouseleave',hide);
          a.addEventListener('click',function(ev){if(ev.target.closest&&ev.target.closest('.bwpl')){ev.preventDefault();ev.stopPropagation();if(dd.classList.contains('on')&&pinned){hideNow()}else{show(this);pinned=true}}},true)}
      }
    }
    // mobile (Framer phone menu): + toggle beside Services, list slides open
    if(window.innerWidth<810&&FR){for(var j=0;j<links.length;j++){var b=links[j];if(!isSvc(b)||!b.closest('[data-framer-name="Phone Open"]'))continue;
      var box=b.closest('[data-framer-component-type="RichTextContainer"]')||b;var host=box.parentElement;if(!host||host.querySelector('.bwsub'))continue;
      mountMobile(host,box)}}
  }
  function mountMobile(host,box){
    var tg=document.createElement('button');tg.type='button';tg.className='bwtg';tg.setAttribute('aria-label','Show services');tg.setAttribute('aria-expanded','false');tg.innerHTML=PLUS;
    var anchorEl;
    if(FR){ // never move React-managed nodes: put the toggle inside the text box, absolutely positioned
      box.setAttribute('data-bw-tgbox','');tg.classList.add('abs');box.appendChild(tg);anchorEl=box;
    }else{var row=document.createElement('div');row.className='bwrow';host.insertBefore(row,box);row.appendChild(box);row.appendChild(tg);anchorEl=row}
    var sub=document.createElement('div');sub.className='bwsub';sub.innerHTML=subHTML();
    if(anchorEl.nextSibling)host.insertBefore(sub,anchorEl.nextSibling);else host.appendChild(sub);
    tg.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var on=!sub.classList.contains('on');sub.classList.toggle('on',on);tg.classList.toggle('on',on);tg.setAttribute('aria-expanded',on);tg.setAttribute('aria-label',on?'Hide services':'Show services')});
  }
  // FAQ accordion on service pages: one open at a time
  document.addEventListener('toggle',function(ev){var d=ev.target;if(!d.classList||!d.classList.contains('bw-q')||!d.open)return;var all=document.querySelectorAll('.bw-q[open]');for(var i=0;i<all.length;i++)if(all[i]!==d)all[i].open=false},true);
  // /services detail CTAs "View all packages" -> that service's page
  var SEC={"Website - Detail":0,"Branding - Detail":1,"SEO & GEO - Detail":2,"Social Media - Detail":3,"Startup - Detail":4};
  document.addEventListener('click',function(ev){if(!FR)return;var a=ev.target.closest&&ev.target.closest('a');if(!a||!/View all packages/i.test(a.textContent))return;
    var sec=a.closest('section[data-framer-name]');if(!sec||!(sec.getAttribute('data-framer-name') in SEC))return;ev.preventDefault();ev.stopPropagation();location.href=S[SEC[sec.getAttribute('data-framer-name')]][2]},true);
  // Home services "Explore" -> the open service's own page
  document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a');if(!a||!isSvc(a)||!/^\s*Explore/i.test(a.textContent))return;
    var sec=a.closest('section')||document;var best=null;var tags=sec.querySelectorAll('p,span');
    for(var i=0;i<tags.length;i++){var m=/^\s*0([1-4])\s+[—-]\s+/.exec(tags[i].textContent);if(!m||tags[i].childElementCount)continue;var r=tags[i].getBoundingClientRect();if(r.width&&r.height&&getComputedStyle(tags[i]).visibility!=='hidden'){best=+m[1];break}}
    if(best){ev.preventDefault();ev.stopPropagation();location.href=S[best-1][2]}},true);
  window.addEventListener('scroll',function(){if(dd.classList.contains('on'))hideNow()},{passive:true});
  var pend=0;var mo=new MutationObserver(function(){if(pend)return;pend=setTimeout(function(){pend=0;bind();try{kitServicesPage();kitHome()}catch(e){}setTimeout(bind,350);setTimeout(bind,900)},80)});
  window.__bwbind=bind;function start(){bind();setTimeout(function(){kitServicesPage();kitHome()},1200);mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-framer-name']})}
  // static pages (no Framer runtime): own phone menu
  if(!FR){
    var close=function(){var p=document.querySelector('.bwmp');if(p)p.classList.remove('on');document.body.classList.remove('bwm-open')};
    document.addEventListener('click',function(ev){var m=ev.target.closest&&ev.target.closest('[data-framer-name="Menu Button"]');var p=document.querySelector('.bwmp');
      if(!m){if(p&&p.classList.contains('on')&&!ev.target.closest('.bwmp'))close();return}
      ev.preventDefault();
      if(!p){p=document.createElement('div');p.className='bwmp';
        p.innerHTML='<a class="big" href="/work">Work</a><div class="bwrow"><a class="big" href="/services">Services</a></div><a class="big" href="/blogs">Blog</a><a class="big" href="/contact">Contact</a><a class="big or" href="'+(DASH||'/signup.html')+'">'+(DASH?'Dashboard':'Signup')+'</a>';
        document.body.appendChild(p);
        var row=p.querySelector('.bwrow');var box=row.firstChild;row.parentNode.insertBefore(box,row);row.parentNode.removeChild(row);mountMobile(p,box);
        p.addEventListener('click',function(e){if(e.target.closest('a[href]')&&!e.target.closest('.bwtg'))close()})}
      if(p.classList.contains('on'))close();else{p.classList.add('on');document.body.classList.add('bwm-open')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  }
  // wait until Framer/React has hydrated the page before touching the DOM (avoids hydration mismatches)
  function bwHydrated(cb){var m=document.getElementById('main');if(!m||!m.hasAttribute('data-framer-hydrate-v2')){cb();return}
    var t0=Date.now(),hit=0,fib=function(el){for(var k in el){if(k.indexOf('__reactFiber')===0)return true}return false};
    (function chk(){var all=m.querySelectorAll('[data-framer-name]'),ok=all.length>0;
      for(var i=0;i<all.length&&ok;i++){if(!fib(all[i]))ok=false}
      hit=ok?hit+1:0;
      if(hit>=2||Date.now()-t0>8000)requestAnimationFrame(function(){requestAnimationFrame(function(){setTimeout(cb,60)})});else setTimeout(chk,50)})()}
  var go=function(){bwHydrated(start)};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();

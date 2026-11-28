/* Brandweave: Services dropdown (desktop) + service links in the mobile menu */
(function(){
  var FR=!!document.querySelector('script[data-framer-bundle],[data-framer-hydrate-v2],#__framer__handoverData');
  var S=[["01","Web Design & Dev","/services/web-design","From $349"],["02","Visual Identity","/services/visual-identity","From $199"],["03","Search Visibility","/services/search-visibility","From $179/mo"],["04","Content Creatives","/services/content-creatives","From $149/mo"]];
  var AR='<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><path d="M7 7l10 10M17 8v9H8"/></svg>';
  var css='.bwdd{position:fixed;z-index:2147483000;width:380px;padding:8px;background:#151515;border:1px solid #f4efe814;border-radius:14px;box-shadow:0 24px 50px -20px #000a;opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .2s,transform .2s;font-family:"Inter Tight",sans-serif}'+
  '.bwdd.on{opacity:1;transform:none;pointer-events:auto}.bwdd a{display:flex;align-items:center;gap:14px;padding:12px 12px;border-radius:9px;color:#f4efe8;text-decoration:none}.bwdd a:hover{background:#f4efe80f}'+
  '.bwdd .n{font:400 12px "Geist Mono",monospace;color:#f4efe873}.bwdd .t{flex:1;font-size:17px;font-weight:600;letter-spacing:-.03em}.bwdd .p{font:400 11px "Geist Mono",monospace;text-transform:uppercase;color:#f4efe88c}'+
  '.bwdd .i{display:grid;place-items:center;width:26px;height:26px;border-radius:6px;background:#ff4d1d;color:#0b0b0b;transition:transform .2s}.bwdd a:hover .i{transform:rotate(-45deg)}'+
  '.bwdd .all{margin-top:4px;border-top:1px solid #f4efe814;border-radius:0 0 9px 9px;font:400 12px "Geist Mono",monospace;text-transform:uppercase;color:#f4efe8b3}'+
  '.bwcaret{display:inline-block;margin-left:6px;width:7px;height:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-3px) rotate(45deg);opacity:.7}'+
  '.bwsub{display:flex;flex-direction:column;gap:2px;margin:6px 0 10px;width:calc(100vw - 56px);max-width:440px}.bwsub a{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 2px;color:#f4efe8;text-decoration:none;font:400 13px "Geist Mono",monospace;text-transform:uppercase;letter-spacing:.02em;border-bottom:1px solid #f4efe814}.bwsub a span:last-child{color:#ff4d1d}'+
  '.bwmp{position:fixed;inset:0;z-index:2147483001;background:#0b0b0b;display:none;flex-direction:column;padding:96px 24px 32px;font-family:"Inter Tight",sans-serif;overflow:auto}.bwmp.on{display:flex}.bwmp>a{color:#f4efe8;text-decoration:none;font-size:40px;font-weight:600;letter-spacing:-.05em;padding:8px 0}'+
  '.bwmp .x{position:absolute;top:28px;right:28px;width:44px;height:44px;border-radius:10px;background:#f4efe8;color:#0b0b0b;border:0;font-size:22px}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var dd=document.createElement('div');dd.className='bwdd';dd.setAttribute('role','menu');
  dd.innerHTML=S.map(function(s){return '<a role="menuitem" href="'+s[2]+'"><span class="n">'+s[0]+'</span><span class="t">'+s[1]+'</span><span class="p">'+s[3]+'</span><span class="i">'+AR+'</span></a>'}).join('')+'<a class="all" href="/services"><span class="t" style="font:inherit">All services</span><span class="i">'+AR+'</span></a>';
  var hideT=null,cur=null;
  function show(a){clearTimeout(hideT);cur=a;var r=a.getBoundingClientRect();dd.style.left=Math.max(12,Math.min(window.innerWidth-392,r.left+r.width/2-190))+'px';dd.style.top=(r.bottom+22)+'px';dd.classList.add('on')}
  function hide(){hideT=setTimeout(function(){dd.classList.remove('on')},180)}
  dd.addEventListener('mouseenter',function(){clearTimeout(hideT)});dd.addEventListener('mouseleave',hide);
  function isSvc(a){var h=a.getAttribute('href')||'';return /^(https:\/\/brandweave\.digital)?\/services\/?$/.test(h)||h==='./services'}
  function bind(){
    if(!dd.parentNode)document.body.appendChild(dd);
    var links=document.querySelectorAll('a');
    for(var i=0;i<links.length;i++){var a=links[i];if(a.__bw||!isSvc(a))continue;var r=a.getBoundingClientRect();if(r.top>140||r.width===0)continue;
      a.__bw=1;a.addEventListener('mouseenter',function(){if(window.innerWidth>=810)show(this)});a.addEventListener('mouseleave',hide);
      a.addEventListener('focus',function(){if(window.innerWidth>=810)show(this)});}
    // mobile open menu (Framer nav): add service sub-links under the Services link
    if(window.innerWidth<810&&FR){for(var j=0;j<links.length;j++){var b=links[j];if(!isSvc(b))continue;if(!b.closest('[data-framer-name="Phone Open"]'))continue;
      var box=b.closest('[data-framer-component-type="RichTextContainer"]')||b;var host=box.parentElement;if(!host||host.querySelector('.bwsub'))continue;var sub=document.createElement('div');sub.className='bwsub';
      sub.innerHTML=S.map(function(s){return '<a href="'+s[2]+'"><span>'+s[1]+'</span><span>'+s[3]+'</span></a>'}).join('');
      if(box.nextSibling)host.insertBefore(sub,box.nextSibling);else host.appendChild(sub);}}
  }



  // FAQ accordion on service pages: one open at a time
  document.addEventListener('toggle',function(ev){var d=ev.target;if(!d.classList||!d.classList.contains('bw-q')||!d.open)return;var all=document.querySelectorAll('.bw-q[open]');for(var i=0;i<all.length;i++)if(all[i]!==d)all[i].open=false},true);
  // /services detail CTAs "View all packages" -> that service's page
  var SEC={"Website - Detail":0,"Branding - Detail":1,"SEO & GEO - Detail":2,"Social Media - Detail":3};
  document.addEventListener('click',function(ev){if(!FR)return;var a=ev.target.closest&&ev.target.closest('a');if(!a||!/View all packages/i.test(a.textContent))return;
    var sec=a.closest('section[data-framer-name]');if(!sec||!(sec.getAttribute('data-framer-name') in SEC))return;ev.preventDefault();ev.stopPropagation();location.href=S[SEC[sec.getAttribute('data-framer-name')]][2]},true);
  // Home services "Explore" -> the open service's own page
  document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a');if(!a||!isSvc(a)||!/^\s*Explore/i.test(a.textContent))return;
    var sec=a.closest('section')||document;var best=null;var tags=sec.querySelectorAll('p,span');
    for(var i=0;i<tags.length;i++){var m=/^\s*0([1-4])\s+[—-]\s+/.exec(tags[i].textContent);if(!m||tags[i].childElementCount)continue;var r=tags[i].getBoundingClientRect();if(r.width&&r.height&&getComputedStyle(tags[i]).visibility!=='hidden'){best=+m[1];break}}
    if(best){ev.preventDefault();ev.stopPropagation();location.href=S[best-1][2]}},true);
  window.addEventListener('scroll',function(){if(dd.classList.contains('on')){dd.classList.remove('on')}},{passive:true});
  var pend=0;var mo=new MutationObserver(function(){if(pend)return;pend=setTimeout(function(){pend=0;bind();setTimeout(bind,350);setTimeout(bind,900)},80)});
  window.__bwbind=bind;function start(){bind();mo.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-framer-name']})}
  // static pages (no Framer runtime): own mobile menu
  if(!FR){
    document.addEventListener('click',function(ev){var m=ev.target.closest&&ev.target.closest('[data-framer-name="Menu Button"]');if(!m)return;ev.preventDefault();
      var p=document.querySelector('.bwmp');if(!p){p=document.createElement('div');p.className='bwmp';
        p.innerHTML='<button class="x" aria-label="Close menu">✕</button><a href="/work">Work</a><a href="/services">Services</a><div class="bwsub">'+S.map(function(s){return '<a href="'+s[2]+'"><span>'+s[1]+'</span><span>'+s[3]+'</span></a>'}).join('')+'</div><a href="/blogs">Blog</a><a href="/contact">Contact</a><a href="/signup.html">Signup</a>';
        document.body.appendChild(p);p.querySelector('.x').onclick=function(){p.classList.remove('on')}}
      p.classList.add('on')});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

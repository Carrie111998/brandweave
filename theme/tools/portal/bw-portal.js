/* Brandweave dashboards: current service names, website services grid, CMS links */
(function(){
  var NAMES={'Website Development':'Web Design & Dev','Development':'Web Design & Dev','Branding':'Visual Identity','SEO':'Search Visibility (SEO)','GEO':'Search Visibility (AI search)','SEO & GEO':'Search Visibility','Social Media':'Content Creatives','Startup Kit':'Startup Launch Kit'};
  function rename(root){var w=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT),n;while((n=w.nextNode())){var t=n.nodeValue.trim();if(t&&NAMES[t]&&!(n.parentNode&&/^(SCRIPT|STYLE|OPTION|TEXTAREA)$/.test(n.parentNode.nodeName)))n.nodeValue=n.nodeValue.replace(t,NAMES[t])}
    document.querySelectorAll('option').forEach(function(o){var t=o.textContent.trim();if(NAMES[t])o.textContent=NAMES[t]})}
  function money(n){return '$'+Number(n).toLocaleString('en-US')}
  function from(s){var b=null;(s.packages||[]).forEach(function(p){var v=Number(p.discount)>0?Number(p.discount):Number(p.price);if(!isNaN(v)&&(b===null||v<b.v))b={v:v,t:p.ptype}});return b?money(b.v)+(b.t==='monthly'?'/mo':b.t==='yearly'?'/yr':''):''}
  function abs(u){return /^https?:/.test(u||'')?u:(u||'')}
  var D=null;
  function svcHTML(){return (D.services||[]).map(function(s){return '<a href="/services/'+s.slug+'" target="_blank" rel="noopener"><img src="'+abs(s.image)+'" alt=""><span class="b"><span class="n">'+String(s.name).replace(/</g,'&lt;')+'</span><span class="p">Starting from '+from(s)+'</span><span class="c">View packages ↗</span></span></a>'}).join('')}
  function grid(){if(!D||!/\/account/.test(location.pathname))return;
    var top=document.getElementById('top-services');
    if(top&&!top.classList.contains('bwp-done')){top.classList.add('bwp-done');top.removeAttribute('data-xc');top.innerHTML='<div class="bwp-head"><h2>Start something new</h2><p>Choose a service to see packages and request a quotation.</p></div><div class="bwp-svc">'+svcHTML()+'</div>'}
    var sv=document.getElementById('services');
    if(sv&&!sv.querySelector('.bwp-svc')){var w=document.createElement('div');w.innerHTML='<div class="bwp-head"><h2>All services</h2><p>Choose a service to see packages and request a quotation.</p></div><div class="bwp-svc">'+svcHTML()+'</div>';sv.insertBefore(w,sv.firstChild)}}
  function adminNote(){if(!/\/admin/.test(location.pathname))return;var pr=document.getElementById('prices');if(pr&&!pr.querySelector('.bwp-note')){var n=document.createElement('div');n.className='bwp-note';n.innerHTML='<span>Website services, packages and prices are managed in the Website CMS. This page only affects older portal quotes.</span><a href="/admin/website.html">Open Website CMS →</a>';pr.insertBefore(n,pr.firstChild)}}
  function run(){rename();grid();adminNote()}
  fetch('/cms-api/get.php',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){D=j;run()}).catch(function(){});
  var pend=0;new MutationObserver(function(){if(pend)return;pend=setTimeout(function(){pend=0;run()},200)}).observe(document.documentElement,{childList:true,subtree:true});
  if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
})();

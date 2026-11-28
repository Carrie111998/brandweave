/* Brandweave contact forms: tabs, dependent package list, countries, file list, AJAX submit */
(function(){
  var box=document.getElementById('forms'); if(!box) return;
  var tabs=box.querySelectorAll('[role=tab]'), panels=box.querySelectorAll('.cf-form'), done=box.querySelector('.cf-done');
  function show(id){tabs.forEach(function(t){var on=t.id==='tab-'+id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1});panels.forEach(function(p){p.hidden=p.id!=='panel-'+id});done.hidden=true}
  tabs.forEach(function(t){t.addEventListener('click',function(){show(t.id.slice(4));history.replaceState(null,'','#'+t.id.slice(4))})});
  // countries (full ISO list, names from the browser)
  var CC='AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BR IO BN BG BF BI CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT VA HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI KP KR XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL TG TK TO TT TN TR TM TC TV UG UA AE GB US UM UY UZ VU VE VN VG VI WF EH YE ZM ZW'.split(' ');
  var dn=null;try{dn=new Intl.DisplayNames(['en'],{type:'region'})}catch(e){}
  var list=CC.map(function(c){var n=c;try{n=dn?dn.of(c):c}catch(e){}return [c,n]}).sort(function(a,b){return a[1].localeCompare(b[1])});
  box.querySelectorAll('[data-countries]').forEach(function(s){list.forEach(function(x){var o=document.createElement('option');o.value=x[1];o.textContent=x[1];s.appendChild(o)})});
  // packages per service
  var PK={};try{PK=JSON.parse(document.getElementById('cf-packages').textContent)}catch(e){}
  var sv=box.querySelector('[data-service]'), pk=box.querySelector('[data-package]');
  function fill(){var l=PK[sv.value]||[];pk.innerHTML='';if(!l.length){pk.disabled=true;pk.innerHTML='<option value="">Choose a service first</option>';return}
    pk.disabled=false;pk.insertAdjacentHTML('beforeend','<option value="">Select a package</option>');l.concat(['Not sure yet — help me choose','Custom package']).forEach(function(n){var o=document.createElement('option');o.value=n;o.textContent=n;pk.appendChild(o)})}
  sv.addEventListener('change',fill);
  // prefill from URL (?service=web-design&package=Business#quote)
  var q=new URLSearchParams(location.search);
  if(q.get('service')&&PK[q.get('service')]){sv.value=q.get('service');fill();var want=(q.get('package')||'').toLowerCase();[].forEach.call(pk.options,function(o){if(want&&o.value.toLowerCase().indexOf(want)===0)pk.value=o.value})}
  if(q.get('topic')){var tp=box.querySelector('[name=topic]');[].forEach.call(tp.options,function(o){if(o.value===q.get('topic'))tp.value=o.value})}
  if(location.hash==='#quote'||q.get('service')) show('quote'); else if(location.hash==='#question') show('question');
  // files
  var MAXF=5,MAXB=10*1024*1024, fin=box.querySelector('input[type=file]'), fl=box.querySelector('.cf-files'), drop=box.querySelector('.cf-drop'), picked=[];
  function render(){fl.innerHTML='';picked.forEach(function(f,i){var li=document.createElement('li');li.innerHTML='<span></span><small></small><button type="button" aria-label="Remove file">✕</button>';li.children[0].textContent=f.name;li.children[1].textContent=(f.size/1024/1024).toFixed(2)+' MB';li.children[2].onclick=function(){picked.splice(i,1);render()};fl.appendChild(li)})}
  function add(files){[].forEach.call(files,function(f){if(picked.length<MAXF)picked.push(f)});render()}
  fin.addEventListener('change',function(){add(fin.files);fin.value=''});
  ['dragover','dragenter'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.add('on')})});
  ['dragleave','drop'].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();drop.classList.remove('on')})});
  drop.addEventListener('drop',function(e){add(e.dataTransfer.files)});
  // submit
  panels.forEach(function(f){f.addEventListener('submit',function(ev){ev.preventDefault();var msg=f.querySelector('.cf-msg');msg.textContent='';msg.className='cf-msg';
    var bad=null;f.querySelectorAll('[required]').forEach(function(i){var ok=!i.disabled&&i.value.trim()!==''&&i.checkValidity();i.setAttribute('aria-invalid',ok?'false':'true');if(!ok&&!bad)bad=i});
    if(bad){msg.textContent='Please fill in the highlighted fields.';msg.classList.add('err');bad.focus();return}
    var fd=new FormData(f);fd.set('form',f.dataset.form);fd.delete('files[]');
    if(f.dataset.form==='quote'){var tot=0;picked.forEach(function(x){tot+=x.size;fd.append('files[]',x,x.name)});if(tot>MAXB){msg.textContent='Attachments are over 10 MB in total. Please remove some files.';msg.classList.add('err');return}
      fd.set('service_name',sv.options[sv.selectedIndex].text)}
    else{var tp=f.querySelector('[name=topic]');fd.set('topic_name',tp.options[tp.selectedIndex].text)}
    var btn=f.querySelector('.cf-submit');btn.disabled=true;btn.classList.add('busy');
    fetch('/forms/submit.php',{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){return r.json().catch(function(){return {ok:false}}).then(function(j){if(!r.ok||!j.ok)throw new Error(j.error||'failed');return j})})
    .then(function(){f.reset();picked=[];render();if(f.dataset.form==='quote')fill();panels.forEach(function(p){p.hidden=true});
      done.querySelector('[data-done-text]').textContent=f.dataset.form==='quote'?'We’ve received your request and will send your official quotation within two working days.':'We’ve received your question and will reply within two working days.';done.hidden=false;done.scrollIntoView({behavior:'smooth',block:'center'})})
    .catch(function(err){msg.textContent=(err&&err.message&&err.message!=='failed'?err.message+' ':'')+'If it keeps failing, email us at hello@brandweave.agency.';msg.classList.add('err')})
    .finally(function(){btn.disabled=false;btn.classList.remove('busy')})})});

  box.querySelector('.cf-again').addEventListener('click',function(){var cur=[].filter.call(tabs,function(t){return t.getAttribute('aria-selected')==='true'})[0];show(cur?cur.id.slice(4):'question')});
  box.addEventListener('input',function(e){if(e.target.getAttribute('aria-invalid')==='true'&&e.target.value.trim())e.target.setAttribute('aria-invalid','false')});
})();
/* Service-specific questions + account creation with email code */
(function(){
  var box=document.getElementById('forms'); if(!box) return;
  var CATS=['Accounting & finance','Agency & consulting','Architecture & interiors','Automotive','Beauty & wellness','Café & restaurant','Construction','E-commerce','Education & training','Events','Fashion & apparel','Fitness & sports','Healthcare & clinic','Hotel & travel','Legal services','Logistics','Manufacturing','Marketing & media','Non-profit','Photography','Real estate','Retail shop','Software & SaaS','Startup / tech','Other'];
  var dl=document.createElement('datalist');dl.id='cf-cats';dl.innerHTML=CATS.map(function(c){return '<option value="'+c+'">'}).join('');box.appendChild(dl);
  var CAT={l:'Company category',n:'category',t:'text',list:'cf-cats',ph:'Start typing, e.g. Café & restaurant',req:1};
  var Q={
   'web-design':[CAT,{l:'Domain name',n:'domain',t:'text',ph:'www.yourcompanyname.com'},{l:'Do you already own this domain?',n:'domain_owned',t:'select',o:['Not sure','Yes','No — please register it']},{l:'Current website (if any)',n:'current_site',t:'url',ph:'https://'},{l:'How many pages?',n:'pages',t:'select',o:['1 page','2–5 pages','6–12 pages','13+ pages','Online store']}],
   'visual-identity':[CAT,{l:'Brand name',n:'brand',t:'text',ph:'Your brand name',req:1},{l:'What do you need?',n:'brand_need',t:'select',o:['New brand from scratch','Refresh my existing logo','Full rebrand']},{l:'Brands or styles you like (links)',n:'refs',t:'text',ph:'Links or names'}],
   'search-visibility':[CAT,{l:'Website address',n:'website',t:'url',ph:'https://www.yourcompanyname.com',req:1},{l:'Where are your customers?',n:'locations',t:'text',ph:'Cities or countries you serve'},{l:'Main competitors (optional)',n:'competitors',t:'text',ph:'Names or websites'}],
   'content-creatives':[CAT,{l:'Platforms',n:'platforms',t:'checks',o:['Instagram','Facebook','LinkedIn','X','TikTok']},{l:'Social profile link',n:'social',t:'text',ph:'@yourbrand or profile link'},{l:'Content language(s)',n:'languages',t:'text',ph:'e.g. English'}],
   'startup-launch-kit':[CAT,{l:'Business stage',n:'stage',t:'select',o:['Just an idea','Registering the business','Already trading']},{l:'Preferred domain name',n:'domain',t:'text',ph:'www.yourcompanyname.com'},{l:'Target launch date',n:'launch',t:'date'}]
  };
  var sv=box.querySelector('[data-service]'),ex=box.querySelector('[data-extra]');
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function render(){var f=Q[sv.value]||[];ex.innerHTML=f.length?'<div class="cf-grid">'+f.map(function(q){var id='x_'+q.n,lab='<span class="cf-l">'+esc(q.l)+(q.req?' <i>*</i>':'')+'</span>',inner;
      if(q.t==='select')inner='<select name="'+id+'" data-l="'+esc(q.l)+'">'+q.o.map(function(o){return '<option>'+esc(o)+'</option>'}).join('')+'</select>';
      else if(q.t==='checks')inner='<span class="cf-checks">'+q.o.map(function(o){return '<label class="cf-chk"><input type="checkbox" name="'+id+'" value="'+esc(o)+'" data-l="'+esc(q.l)+'"><span>'+esc(o)+'</span></label>'}).join('')+'</span>';
      else inner='<input name="'+id+'" type="'+q.t+'" data-l="'+esc(q.l)+'"'+(q.list?' list="'+q.list+'" autocomplete="off"':'')+(q.ph?' placeholder="'+esc(q.ph)+'"':'')+(q.req?' required':'')+' maxlength="300">';
      return q.t==='checks'?'<div class="cf-f cf-full">'+lab+inner+'</div>':'<label class="cf-f">'+lab+inner+'</label>'}).join('')+'</div>':''}
  sv.addEventListener('change',render);render();
  // build a readable summary of the extra answers before submit (captures before the main handler)
  var qf=document.getElementById('panel-quote');
  qf.addEventListener('submit',function(){var lines=[],seen={};qf.querySelectorAll('[data-extra] [name^="x_"]').forEach(function(i){var l=i.getAttribute('data-l');if(i.type==='checkbox'){if(!seen[l])seen[l]=[];if(i.checked)seen[l].push(i.value)}else if(i.value.trim())lines.push(l+': '+i.value.trim())});
    Object.keys(seen).forEach(function(k){if(seen[k].length)lines.push(k+': '+seen[k].join(', '))});
    var h=qf.querySelector('input[name=extra]');if(!h){h=document.createElement('input');h.type='hidden';h.name='extra';qf.appendChild(h)}h.value=lines.join('\n')},true);
  // ---- account popup ----
  var SB_URL='https://rlcijvatywomigbxizop.supabase.co',SB_KEY='sb_publishable_UvpwRB4PB2lKuNRnAN3Wkw_lN9VZKIh',client=null;
  function sb(){if(client)return Promise.resolve(client);return import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm').then(function(m){client=m.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});return client})}
  var last={};
  qf.addEventListener('submit',function(){last={email:qf.email.value.trim(),name:qf.name.value.trim(),company:(qf.company&&qf.company.value.trim())||'',country:qf.country.value}},true);
  var pop=document.createElement('div');pop.className='cf-pop';pop.hidden=true;
  pop.innerHTML='<div class="cf-pop-card" role="dialog" aria-modal="true" aria-labelledby="cfp-h"><button type="button" class="cf-pop-x" aria-label="Close">✕</button>'+
   '<span class="cf-done-i">✓</span><h3 id="cfp-h">Request received</h3><p class="cfp-lead">We’ve created your Brandweave account for <b data-em></b> so you can follow your quotation and project status.</p>'+
   '<ol class="cfp-steps"><li class="on">Enter code</li><li>Set password</li><li>Dashboard</li></ol>'+
   '<div data-step="1"><label class="cf-f"><span class="cf-l">6-digit code from your email</span><input inputmode="numeric" maxlength="6" pattern="[0-9]{6}" autocomplete="one-time-code" placeholder="••••••" data-otp class="cfp-otp"></label><button type="button" class="bw-btn cf-submit" data-verify><span>Verify code</span><i>→</i></button><button type="button" class="cfp-link" data-resend>Resend code</button></div>'+
   '<div data-step="2" hidden><label class="cf-f"><span class="cf-l">Create a password</span><input type="password" minlength="8" autocomplete="new-password" data-pw placeholder="At least 8 characters"></label><button type="button" class="bw-btn cf-submit" data-setpw><span>Save password</span><i>→</i></button></div>'+
   '<div data-step="3" hidden><p class="cfp-lead">All set! Visit your dashboard to check the status of your request.</p><a class="bw-btn cf-submit" href="/account.html"><span>Visit dashboard</span><i>→</i></a></div>'+
   '<p class="cf-msg" data-pmsg role="status"></p><p class="cfp-foot">Already have an account? <a href="/login.html">Go to login</a></p></div>';
  document.body.appendChild(pop);
  var pm=pop.querySelector('[data-pmsg]');
  function step(n){pop.querySelectorAll('[data-step]').forEach(function(d){d.hidden=+d.getAttribute('data-step')!==n});pop.querySelectorAll('.cfp-steps li').forEach(function(l,i){l.classList.toggle('on',i<n)});pm.textContent='';pm.className='cf-msg'}
  function msg(t,err){pm.textContent=t;pm.className='cf-msg'+(err?' err':'')}
  function sendCode(){return sb().then(function(c){return c.auth.signInWithOtp({email:last.email,options:{shouldCreateUser:true,data:{full_name:last.name,company:last.company,country:last.country}}})}).then(function(r){if(r.error)throw r.error})}
  pop.querySelector('.cf-pop-x').onclick=function(){pop.hidden=true};
  pop.querySelector('[data-resend]').onclick=function(){msg('Sending…');sendCode().then(function(){msg('A new code is on its way.')}).catch(function(e){msg(e.message||'Could not send the code.',1)})};
  pop.querySelector('[data-verify]').onclick=function(){var code=pop.querySelector('[data-otp]').value.trim();if(!/^\d{6}$/.test(code)){msg('Enter the 6-digit code from your email.',1);return}msg('Checking…');
    sb().then(function(c){return c.auth.verifyOtp({email:last.email,token:code,type:'email'})}).then(function(r){if(r.error)throw r.error;step(2)}).catch(function(e){msg(e.message||'That code didn’t work.',1)})};
  pop.querySelector('[data-setpw]').onclick=function(){var pw=pop.querySelector('[data-pw]').value;if(pw.length<8){msg('Use at least 8 characters.',1);return}msg('Saving…');
    sb().then(function(c){return c.auth.updateUser({password:pw})}).then(function(r){if(r.error)throw r.error;step(3)}).catch(function(e){msg(e.message||'Could not save the password.',1)})};
  // open the popup when the quotation thank-you appears
  var done=box.querySelector('.cf-done');
  new MutationObserver(function(){if(!done.hidden&&last.email&&!qf.__bwacc){qf.__bwacc=1;pop.querySelector('[data-em]').textContent=last.email;step(1);pop.hidden=false;
     sendCode().then(function(){msg('We’ve emailed you a 6-digit code.')}).catch(function(e){msg((e&&e.message)||'Could not send the code. You can sign up from the login page.',1)})}
     if(done.hidden)qf.__bwacc=0}).observe(done,{attributes:true,attributeFilter:['hidden']});
})();

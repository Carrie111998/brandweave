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

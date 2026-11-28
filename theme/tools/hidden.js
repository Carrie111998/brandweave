const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.goto('http://127.0.0.1:8799/services/web-design/',{waitUntil:'load'}); await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>{const sec=document.querySelector('[data-framer-name="Website - Detail"]'); const out=[];
  sec.querySelectorAll('*').forEach(e=>{const s=getComputedStyle(e); if(parseFloat(s.opacity)<0.05 || s.visibility=='hidden' || (s.transform!='none' && s.transform.includes('matrix(1, 0, 0, 1, 0, 1') )) out.push(e.tagName+'.'+(e.className||'').toString().slice(0,40)+' op'+s.opacity+' vis'+s.visibility+' tf'+s.transform.slice(0,40)+' inl:'+(e.getAttribute('style')||'').slice(0,120)+' txt:'+e.textContent.slice(0,30));});
  const img=sec.querySelector('img'); return {n:out.length,out:out.slice(0,15),img:img?[img.src.slice(0,80),img.getBoundingClientRect().width,img.getBoundingClientRect().height,getComputedStyle(img.parentElement).height]:null};});
 console.log(JSON.stringify(r,null,1)); await b.close(); })();

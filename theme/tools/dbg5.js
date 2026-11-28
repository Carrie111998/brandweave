const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 await p.goto('https://brandweave.digital/work',{waitUntil:'load'}); await p.waitForTimeout(2500);
 const out=await p.evaluate(async()=>{
   const m=await import('/framerusercontent.com/sites/Waisn15slKu3koX8ltych/vuWPeZMM8.Dk2M21oE.mjs');
   const r={keys:Object.keys(m)};
   for(const k of Object.keys(m)){ const v=m[k]; r[k]=typeof v==='object'?Object.keys(v||{}).slice(0,12):typeof v; }
   try{ const u=m.a; r.byslug=await u.getRecordIdBySlug('things'); }catch(e){ r.err1=String(e).slice(0,200); }
   try{ const u=m.a; r.slugbyid=await u.getSlugByRecordId('x'); r.byslug2=await u.getRecordIdBySlug('kroma'); r.byslugMissing=await u.getRecordIdBySlug('nope'); }catch(e){ r.err2=String(e).slice(0,200); }
   return r; });
 console.log(JSON.stringify(out)); await b.close(); })();

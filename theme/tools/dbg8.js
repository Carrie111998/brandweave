const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 p.on('console',m=>{ if(m.type()==='error'||m.type()==='warning') console.log('['+m.type()+']',m.text().slice(0,300)); });
 await p.goto('http://localhost:8766/work',{waitUntil:'load'}); await p.waitForTimeout(2500);
 const out=await p.evaluate(async()=>{
   const m=await import('/framerusercontent.com/sites/Waisn15slKu3koX8ltych/vuWPeZMM8.Dk2M21oE.mjs');
   const col=m.t.collectionByLocaleId.default; const proto=Object.getOwnPropertyNames(Object.getPrototypeOf(col));
   const r={proto};
   // find the record pointer for 'things' and try to read the record via public methods
   for(const name of proto){ if(/read|get|fetch|load|record/i.test(name)&&name!=='constructor'){ r['m_'+name]=col[name].length; } }
   return r; });
 console.log(JSON.stringify(out)); await b.close(); })();

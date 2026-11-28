const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage();
 await p.goto('http://localhost:8766/work',{waitUntil:'load'}); await p.waitForTimeout(2500);
 const out=await p.evaluate(async()=>{
   const r={};
   for(const [name,file,slugs] of [['work','vuWPeZMM8.Dk2M21oE.mjs',['things','kroma','grotesks']],['blog','R3dKy605z.B9MMz59C.mjs',['seo-quick-wins-for-small-business','website-cost-bahrain-business-budget']]]){
     const m=await import('/framerusercontent.com/sites/Waisn15slKu3koX8ltych/'+file); const u=m.a; r[name]={};
     for(const s of slugs){ try{ const id=await u.getRecordIdBySlug(s); const back=id?await u.getSlugByRecordId(id):null; r[name][s]=[id,back]; }catch(e){ r[name][s]='ERR '+String(e).slice(0,120);} }
   } return r; });
 console.log(JSON.stringify(out,null,1)); await b.close(); })();

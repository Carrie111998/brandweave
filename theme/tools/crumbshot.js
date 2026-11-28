const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const out=[];
 for(const [s,w] of [['web-design',1440],['visual-identity',1440],['visual-identity',390],['search-visibility',390]]){
 const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto('http://127.0.0.1:8799/services/'+s,{waitUntil:'load'}); await p.waitForTimeout(600);
 const f=`CR_${s}_${w}.png`; await p.screenshot({path:f,clip:{x:0,y:0,width:w,height:w>500?420:330}}); out.push(f); await p.close();}
 await b.close(); console.log(out.join(' ')); })();

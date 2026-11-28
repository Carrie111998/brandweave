const { chromium } = require('playwright');
(async()=>{ const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1200,height:1200}});
 await p.goto('file://'+__dirname+'/tiles.html'); await p.waitForTimeout(2500); await p.evaluate(()=>document.fonts.ready);
 console.log('fonts',await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family).join(',')));
 for(const id of ['halden','norra','orbit','pulse','ember']){ await p.locator('#'+id).screenshot({path:`logo-${id}.png`}); }
 await b.close(); })();

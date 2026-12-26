// Draws previews/day.png from the pictures that tools/check_day.sh wrote to .build/. Needs playwright.
process.chdir(__dirname+'/../.build');
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1470,height:1000},deviceScaleFactor:1.4});
const s=n=>fs.existsSync(n+'.svg')?`<img src="data:image/svg+xml;base64,${fs.readFileSync(n+'.svg','base64')}">`:`<b>${n}</b>`;
await p.setContent(`<style>body{margin:16px;background:#cfd3d6;display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start}img[data-x]{}img{border-radius:24px;}</style>`+['m-morning/large','m-morning/large-later','m-today/large','m-today/large-later','m-today-done/large','m-night/large-dark','m-night-done/large-dark','m-empty/large','m-today/medium','m-today-done/medium','m-night/medium','m-today/small','m-today-done/small'].map(n=>s(n).replace("<img",`<img style="width:${n.includes("medium")?342:n.includes("small")?162:342}px"`)).join(''));
await p.screenshot({path:'../previews/day.png',fullPage:true});await b.close()})()

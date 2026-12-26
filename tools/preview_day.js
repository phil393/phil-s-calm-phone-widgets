// Draws the pictures that tools/check_day.sh wrote to .build/ on one sheet. node tools/preview_day.js [out.png]. Needs playwright.
const path = require("path"), fs = require("fs"), { chromium } = require("playwright");
const B = path.join(__dirname, "../.build"), out = path.resolve(process.argv[2] ?? path.join(__dirname, "../previews/day.png"));
const want = ["today/large", "live/large", "night/large-dark", "today/medium", "live/medium", "today/small", "today/extraLarge"];
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1130, height: 1000 }, deviceScaleFactor: 1.6 });
  await p.setContent(`<style>body{margin:16px;background:#cfd3d6;display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start}img{border-radius:24px}</style>` + want.map(n => {
    const f = path.join(B, n + ".svg"); if (!fs.existsSync(f)) return `<b>${n}</b>`;
    return `<img style="width:${n.endsWith("small") ? 162 : 342}px" src="data:image/svg+xml;base64,${fs.readFileSync(f, "base64")}">`; }).join(""));
  await p.screenshot({ path: out, fullPage: true }); await b.close();
})();

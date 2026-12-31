const { chromium } = require('playwright'); const fs = require('fs');
const dot = 'data:image/png;base64,' + fs.readFileSync('/mnt/project-files/page-chretienne/identite/bulle-bleue.png').toString('base64');
const L = fs.readFileSync(__dirname + '/texte.txt', 'utf8').trim().split('\n');
const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;800&family=JetBrains+Mono:wght@400;700&family=Grandstander:wght@500&display=swap" rel="stylesheet">`;
const CSS = `<style>*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;background:#141414;color:#d6d3ce;font-family:'Inter Tight';position:relative;overflow:hidden}
em{font-family:'Instrument Serif';font-style:italic;font-weight:400;color:#0ea5d9}
.g{color:#e3a51c}
.sig{position:absolute;bottom:94px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:14px;font-family:'JetBrains Mono';font-size:15px;color:#bdbab5}.sig b{color:#fff}
.num{position:absolute;top:96px;left:0;right:0;text-align:center;font-family:'JetBrains Mono';font-size:22px;letter-spacing:8px;color:#18cfec}
.box{position:absolute;left:96px;right:96px;top:170px;bottom:190px;display:flex;flex-direction:column;justify-content:center;text-align:center;font-family:'Grandstander';font-weight:500;line-height:1.36;gap:30px}
</style>`;
const SIG = `<div class="sig"><img src="${dot}" width="22" height="22"><span>Holyfor<b>christ</b></span></div>`;
const page = b => `<!doctype html><html><head>${FONTS}${CSS}</head><body>${b}${SIG}</body></html>`;
const gold = s => s.replace(/Père/g, '<span class="g">Père</span>');
const box = (lines, n, tot) => page(`${n ? `<div class="num">${n} / ${tot}</div>` : ''}<div class="box" id="fit">${lines.map(l => `<div>${gold(l)}</div>`).join('')}</div>`);
const groups = [[0,3],[3,6],[6,10],[10,11],[11,14],[14,18],[18,20],[20,23],[23,26]];
const TOT = groups.length + 1;
const P = {
  fb: () => box([L[2], L[9], L[23], L[24]]),
  c01: () => page(`<div class="num">1 / ${TOT}</div><div class="box" style="font-family:'Inter Tight';gap:0">
<div><em style="font-size:200px;line-height:1">Désolé,</em></div>
<div style="margin-top:6px"><em style="font-size:150px;line-height:1;color:#e3a51c">Père.</em></div>
<div style="margin-top:70px;font-weight:800;font-size:58px;line-height:1.1;letter-spacing:-2px">Une prière à lire<br>jusqu'au bout.</div>
<div style="margin-top:60px;font-family:'JetBrains Mono';font-size:30px;letter-spacing:6px;color:#7d7a75">→</div></div>`),
};
groups.forEach(([a, b], i) => P['c' + String(i + 2).padStart(2, '0')] = () => box(L.slice(a, b), i + 2, TOT));
(async () => { const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
 for (const k of Object.keys(P)) { await p.setContent(P[k](), { waitUntil: 'networkidle' }).catch(()=>{}); await p.evaluate(() => document.fonts.ready);
  const fs2 = await p.evaluate(() => { const b = document.getElementById('fit'); if (!b || b.style.fontFamily) return 0; let s = 58;
    b.style.fontSize = s + 'px'; while (b.scrollHeight > b.clientHeight && s > 24) { s--; b.style.fontSize = s + 'px'; } return s; });
  await p.waitForTimeout(300); await p.screenshot({ path: `${__dirname}/${k}.jpg`, type: 'jpeg', quality: 92 }); console.log(k, fs2); }
 await br.close(); })();

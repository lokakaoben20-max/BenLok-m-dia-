const { chromium } = require('playwright'); const fs = require('fs');
const dot = 'data:image/png;base64,' + fs.readFileSync('/mnt/project-files/page-chretienne/identite/bulle-bleue.png').toString('base64');
const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@200;300;400;500;600;700;800&family=JetBrains+Mono:wght@400;700&family=Grandstander:wght@500&display=swap" rel="stylesheet">`;
const CSS = `<style>*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;background:#141414;color:#d6d3ce;font-family:'Inter Tight';position:relative;overflow:hidden}
em{font-family:'Instrument Serif';font-style:italic;font-weight:400;color:#0ea5d9;letter-spacing:0}
.sig{position:absolute;bottom:94px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:14px;font-family:'JetBrains Mono';font-size:15px;color:#bdbab5}.sig b{color:#fff}
.lab{font-family:'Inter Tight';font-weight:800;font-size:29px;letter-spacing:4px;color:#8a8782;text-transform:uppercase}
.ref{font-family:'JetBrains Mono';font-size:26px;letter-spacing:6px;color:#7d7a75}
.mid{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:0 110px 60px}
</style>`;
const SIG = `<div class="sig"><img src="${dot}" width="22" height="22"><span>Holyfor<b>christ</b></span></div>`;
const page = b => `<!doctype html><html><head>${FONTS}${CSS}</head><body>${b}${SIG}</body></html>`;

// mur background (from mur.js)
function murBg(W,H,seed){let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;
const words=["Pour ma mère","Guéris-moi","Donne-moi la paix","Pour mes examens","Merci Seigneur","Pour mon frère","Garde ma famille","Je Te fais confiance","Pour mon travail","Relève-moi","Pour mon pays","Ne me lâche pas","Pour mon couple","Apprends-moi à pardonner","Merci pour la vie","Pour mes amis"];
let n='';const cols=Math.ceil(W/230)+1,rows=Math.ceil(H/190)+1;let k=0;
for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=i*230+(j%2)*115-60+(r()-.5)*40,y=j*190-40+(r()-.5)*30,w=180+r()*30,h=130+r()*20,rot=(r()-.5)*14,o=.10+r()*.18;const t=words[(k++)%words.length];
n+=`<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${o}"><rect width="${w}" height="${h}" rx="6" fill="#e8e4dc"/><text x="16" y="44" font-family="Instrument Serif" font-style="italic" font-size="24" fill="#1a1a1a">${t}</text><path d="M16 74H${w-24}M16 98H${w-50}" stroke="#1a1a1a" stroke-opacity=".35" stroke-width="2"/></g>`;}
return `<svg style="position:absolute;left:0;top:0" width="${W}" height="${H}"><defs><radialGradient id="v" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#141414" stop-opacity=".97"/><stop offset=".55" stop-color="#141414" stop-opacity=".75"/><stop offset="1" stop-color="#141414" stop-opacity=".2"/></radialGradient></defs><rect width="${W}" height="${H}" fill="#141414"/>${n}<rect width="${W}" height="${H}" fill="url(#v)"/></svg>`;}

const avent = (n, date, sujet, ref, seed, priere) => page(`${murBg(1080,1350,seed)}
<div style="position:absolute;top:84px;left:0;right:0;text-align:center;font-family:'JetBrains Mono';font-size:28px;letter-spacing:12px;color:#18cfec">CALENDRIER DES PRIÈRES</div>
<div style="position:absolute;left:140px;top:170px;width:800px;height:700px;background:#ebe7df;border-radius:6px;transform:rotate(${n%2?1:-1}deg);box-shadow:0 30px 60px #0009;padding:64px 66px;display:flex;flex-direction:column">
<div style="position:absolute;left:384px;top:-14px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#bff6ff,#3fd6f5 45%,#0a8fb8);box-shadow:0 4px 8px #0006"></div>
<div style="display:flex;justify-content:space-between;align-items:baseline;font-family:'JetBrains Mono';font-size:24px;letter-spacing:4px;color:#0e8fbf"><span>JOUR ${n} / 22</span><span>${date}</span></div>
<div style="margin-top:60px;font-family:'Instrument Serif';font-style:italic;font-size:56px;color:#1a1a1a">Aujourd'hui, on prie pour</div>
<div style="margin-top:18px;font-family:'Inter Tight';font-weight:800;font-size:${sujet.length>30?70:84}px;line-height:1.02;letter-spacing:-3px;color:#121212">${sujet}</div>
<div style="margin-top:44px;font-family:'Instrument Serif';font-style:italic;font-size:40px;line-height:1.25;color:#0e8fbf">${priere}</div>
<div style="margin-top:auto;font-family:'JetBrains Mono';font-size:24px;letter-spacing:6px;color:#6f6c66">${ref}</div></div>
<div style="position:absolute;top:960px;left:0;right:0;text-align:center;font-weight:300;font-size:33px;color:#cfccc7">Écris « Amen » ou un prénom en commentaire avec</div>
<div style="position:absolute;top:1020px;left:50%;transform:translateX(-50%);background:#18cfec;border-radius:60px;padding:16px 46px;font-weight:700;font-size:46px;color:#121212;white-space:nowrap">#maprierechallenge</div>`);
const P = {
av03: () => avent(1,'3 DÉC.','les malades.','JACQUES 5 : 15',4101,'Seigneur, touche leur corps<br>et garde leur cœur dans Ta paix.'),
av04: () => avent(2,'4 DÉC.','ceux qui cherchent du&nbsp;travail.','PHILIPPIENS 4 : 19',4102,'Seigneur, ouvre les portes<br>que personne ne peut fermer.'),
av05: () => avent(3,'5 DÉC.','les familles divisées.','PSAUME 133 : 1',4103,'Seigneur, là où on ne se parle plus,<br>ramène la paix à la maison.'),
dec20: () => page(`${murBg(1080,1350,2020)}<div style="position:absolute;inset:0;background:radial-gradient(ellipse 62% 56% at 50% 48%,#141414f2 0,#141414cc 60%,#14141466 100%)"></div>
<div style="position:absolute;top:150px;left:0;right:0;text-align:center;font-family:'JetBrains Mono';font-size:28px;letter-spacing:12px;color:#18cfec">LE MUR DES PRIÈRES</div>
<div style="position:absolute;top:250px;left:90px;right:90px;text-align:center;font-weight:800;font-size:88px;line-height:1.04;letter-spacing:-4px;color:#e6e3de">Cette année,<br><em style="font-size:132px;color:#18cfec;letter-spacing:0">Dieu a répondu.</em></div>
<div style="position:absolute;top:600px;left:150px;right:150px;text-align:center;font-weight:400;font-size:40px;line-height:1.35;color:#cfccc7">Une prière exaucée en 2026 ?<br>Raconte-la en une phrase.</div>
<div style="position:absolute;top:800px;left:0;right:0;text-align:center;font-weight:300;font-size:34px;color:#cfccc7">En commentaire, avec</div>
<div style="position:absolute;top:862px;left:50%;transform:translateX(-50%);background:#18cfec;border-radius:60px;padding:16px 46px;font-weight:700;font-size:46px;color:#121212;white-space:nowrap">#maprierechallenge</div>
<div style="position:absolute;top:1000px;left:0;right:0;text-align:center;font-weight:300;font-size:30px;color:#a8a5a0">Vos réponses seront dans la vidéo du 31 décembre.</div>
<div style="position:absolute;top:1080px;left:0;right:0;text-align:center;font-family:'JetBrains Mono';font-size:24px;letter-spacing:6px;color:#7d7a75">PSAUME 126 : 3</div>`),
};
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
 const only = process.argv[2] ? process.argv[2].split(',') : Object.keys(P);
 for (const k of only) { await p.setContent(P[k](), { waitUntil: 'networkidle' }).catch(()=>{}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: `/tmp/md/dec/${k}.jpg`, type: 'jpeg', quality: 92 }); console.log(k); }
 await b.close(); })();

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

const bilan = (n, lead, acc, tail, ref) => page(`<div style="position:absolute;left:120px;right:100px;top:400px">
<div style="font-family:'JetBrains Mono';font-size:26px;letter-spacing:8px;color:#18cfec">BILAN AVEC DIEU · ${n}/5</div>
<div style="margin-top:90px;font-weight:800;font-size:92px;line-height:1.02;letter-spacing:-4.5px;color:#d6d3ce">${lead} <em style="font-size:112px">${acc}</em>${tail}</div>
<div style="margin-top:80px;height:4px;width:560px;background:#3a3936;border-radius:2px"></div>
<div class="ref" style="margin-top:70px;font-size:24px">${ref}</div></div>`);
const P = {
bil26: () => bilan(1,'Seigneur, cette année,','merci',' pour…','PSAUME 103 : 2'),
bil27: () => bilan(2,'Seigneur,','pardonne‑moi',' pour…','1 JEAN 1 : 9'),
bil28: () => bilan(3,'Cette année, je','laisse',' derrière moi…','PHILIPPIENS 3 : 13'),
bil29: () => bilan(4,'Pour 2027, je Te','confie','…','PROVERBES 16 : 3'),
bil30: () => bilan(5,'Seigneur, en 2027,','aide‑moi',' à…','PSAUME 32 : 8'),
der31: () => page(`<div class="mid" style="font-family:'Grandstander';font-weight:500;font-size:41px;line-height:1.37;color:#d6d3ce;gap:34px;padding:0 96px 60px">
<div>Cher <span style="color:#e3a51c">Dieu</span>,</div>
<div>Merci d'avoir tenu ma main toute cette année, même les jours où je ne Te voyais pas.</div>
<div>Je Te rends ce que je n'ai pas réussi, et je garde ce que Tu m'as appris.</div>
<div>Pour l'année qui vient, je ne Te demande pas de tout savoir. Je Te demande seulement de marcher avec moi.</div>
<div><span style="color:#e3a51c">Amen</span>. 🙏🏾</div></div>`),
};
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
 const only = process.argv[2] ? process.argv[2].split(',') : Object.keys(P);
 for (const k of only) { await p.setContent(P[k](), { waitUntil: 'networkidle' }).catch(()=>{}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: `/tmp/md/dec/${k}.jpg`, type: 'jpeg', quality: 92 }); console.log(k); }
 await b.close(); })();

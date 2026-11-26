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

const P = {
jeu03: () => page(`${murBg(1080,1350,7331)}
<div style="position:absolute;top:84px;left:0;right:0;text-align:center;font-family:'JetBrains Mono';font-size:30px;letter-spacing:12px;color:#18cfec">LE MUR DES PRIÈRES</div>
<div style="position:absolute;left:140px;top:160px;width:800px;height:720px;background:#ebe7df;border-radius:6px;transform:rotate(-1deg);box-shadow:0 30px 60px #0009;padding:70px 66px">
<div style="position:absolute;left:384px;top:-14px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#bff6ff,#3fd6f5 45%,#0a8fb8);box-shadow:0 4px 8px #0006"></div>
<div style="font-family:'Instrument Serif';font-style:italic;font-size:44px;line-height:1.2;color:#1a1a1a">
<div style="color:#0e8fbf">Seigneur,</div>
<div>Tu connais ce prénom<br>mieux que moi.</div>
<div style="margin-top:34px">Là où cette personne est fatiguée,<br>donne-lui Ta force.<br>Là où elle a peur,<br>donne-lui Ta paix.</div>
<div style="margin-top:34px;color:#0e8fbf">Amen.</div></div>
<div style="margin-top:30px;font-family:'Inter Tight';font-weight:700;font-size:40px;color:#0e8fbf">#maprierechallenge</div></div>
<div style="position:absolute;top:960px;left:0;right:0;text-align:center;font-weight:300;font-size:33px;color:#cfccc7">Écris le prénom de quelqu'un pour qui tu pries, avec</div>
<div style="position:absolute;top:1020px;left:50%;transform:translateX(-50%);background:#18cfec;border-radius:60px;padding:16px 46px;font-weight:700;font-size:46px;color:#121212;white-space:nowrap">#maprierechallenge</div>
<div style="position:absolute;top:1132px;left:0;right:0;text-align:center;font-weight:300;font-size:30px;color:#a8a5a0">et toute la page priera avec toi</div>`),

ven04: () => { const me=t=>`<div style="align-self:flex-end;width:704px;background:#2c2c30;border-radius:28px 28px 8px 28px;padding:26px 32px;font-size:35px;line-height:1.3;color:#e2dfda">${t}</div>`;
 const god=t=>`<div style="align-self:flex-start;max-width:704px;background:#0ea5d9;border-radius:28px 28px 28px 8px;padding:26px 32px;font-size:35px;line-height:1.3;color:#fff">${t}</div>`;
 const lab=t=>`<div style="font-family:'JetBrains Mono';font-size:22px;letter-spacing:6px;color:#8a8782;margin-bottom:-4px">${t}</div>`;
 return page(`<div style="position:absolute;left:110px;right:110px;top:270px;display:flex;flex-direction:column;gap:18px;letter-spacing:-.5px">
${lab('MOI')}${me("J'ai l'impression que mes prières ne servent à rien.")}
${lab('DIEU')}${god("Je les ai toutes entendues. Pas une seule ne s'est perdue.")}
${me("Alors pourquoi rien ne change ?")}
${god("Je change d'abord ton cœur. Le reste viendra en son temps. 🤍")}
<div class="ref" style="text-align:center;margin-top:44px;font-size:24px">ECCLÉSIASTE 3 : 11</div></div>`); },

sam05: () => page(`<div style="position:absolute;left:120px;right:80px;top:340px">
<div class="lab">Phrases que Jésus n'a jamais dites</div>
<div style="margin-top:84px;display:flex;flex-direction:column;gap:30px">
${['« Reviens quand tu seras parfait. »','« Ton passé te disqualifie. »','« Je n\'ai pas de temps pour toi. »','« Débrouille-toi seul. »','« Tu es une cause perdue. »'].map(t=>`<div style="font-weight:700;font-size:46px;letter-spacing:-1px;color:#7f7c77;line-height:1.05"><span style="background:linear-gradient(#0ea5d9,#0ea5d9) 0 55%/100% 3px no-repeat">${t}</span></div>`).join('')}
</div>
<div style="margin-top:84px;font-weight:800;font-size:56px;letter-spacing:-2px;line-height:1.12;color:#e4e1dc">Il a dit : « Je suis avec vous<br><em style="font-size:70px">tous les jours</em>, jusqu'à<br>la fin du monde. »</div>
<div class="ref" style="margin-top:30px;font-size:24px">MATTHIEU 28 : 20</div></div>`),
};
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
 const only = process.argv[2] ? process.argv[2].split(',') : Object.keys(P);
 for (const k of only) { await p.setContent(P[k](), { waitUntil: 'networkidle' }).catch(()=>{}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: `/tmp/md/sem5/${k}.jpg`, type: 'jpeg', quality: 92 }); console.log(k); }
 await b.close(); })();

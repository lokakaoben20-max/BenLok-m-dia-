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
av06: () => avent(4,'6 DÉC.',"les enfants.","MARC 10 : 14",4106,"Seigneur, garde leur innocence<br>et prot\u00e8ge chacun de leurs pas."),
av07: () => avent(5,'7 DÉC.',"les \u00e9tudiants.","JACQUES 1 : 5",4107,"Seigneur, donne-leur la sagesse<br>et la paix avant les examens."),
av08: () => avent(6,'8 DÉC.',"ceux qui sont seuls.","PSAUME 68 : 7",4108,"Seigneur, sois leur compagnie<br>l\u00e0 o\u00f9 personne ne vient."),
av09: () => avent(7,'9 DÉC.',"les couples.","ECCL\u00c9SIASTE 4 : 12",4109,"Seigneur, sois le fil<br>qui tient leur amour."),
av10: () => avent(8,'10 DÉC.',"ceux qui ont perdu un proche.","MATTHIEU 5 : 4",4110,"Seigneur, console ceux qui pleurent<br>et porte leur chagrin."),
av11: () => avent(9,'11 DÉC.',"nos pays et nos dirigeants.","1 TIMOTH\u00c9E 2 : 2",4111,"Seigneur, donne la paix<br>l\u00e0 o\u00f9 il y a la guerre."),
av12: () => avent(10,'12 DÉC.',"ceux qui doutent.","MARC 9 : 24",4112,"Seigneur, viens au secours<br>de leur incr\u00e9dulit\u00e9."),
av13: () => avent(11,'13 DÉC.',"les mamans.","PROVERBES 31 : 28",4113,"Seigneur, fortifie celles<br>qui portent tout le monde."),
av14: () => avent(12,'14 DÉC.',"les papas.","PSAUME 103 : 13",4114,"Seigneur, apprends-leur<br>\u00e0 aimer comme Toi."),
av15: () => avent(13,'15 DÉC.',"ceux qui voyagent.","PSAUME 121 : 8",4115,"Seigneur, garde leur d\u00e9part<br>et leur arriv\u00e9e."),
av16: () => avent(14,'16 DÉC.',"ceux qui ont des dettes.","PHILIPPIENS 4 : 6",4116,"Seigneur, ouvre un chemin<br>l\u00e0 o\u00f9 tout semble bloqu\u00e9."),
av17: () => avent(15,'17 DÉC.',"les prisonniers.","H\u00c9BREUX 13 : 3",4117,"Seigneur, visite-les<br>l\u00e0 o\u00f9 personne ne va."),
av18: () => avent(16,'18 DÉC.',"ceux qui souffrent en silence.","PSAUME 34 : 19",4118,"Seigneur, vois les larmes<br>que personne ne voit."),
av19: () => avent(17,'19 DÉC.',"ceux qui servent Dieu.","\u00c9PH\u00c9SIENS 6 : 19",4119,"Seigneur, renouvelle les forces<br>de ceux qui servent."),
av20: () => avent(18,'20 DÉC.',"ceux qui sont loin de chez eux.","PSAUME 146 : 9",4120,"Seigneur, sois leur maison<br>loin de la maison."),
av21: () => avent(19,'21 DÉC.',"les jeunes.","1 TIMOTH\u00c9E 4 : 12",4121,"Seigneur, garde leur c\u0153ur<br>et donne-leur un but."),
av22: () => avent(20,'22 DÉC.',"ceux qui ont faim.","PROVERBES 19 : 17",4122,"Seigneur, que personne<br>n'ait faim ce No\u00ebl."),
av23: () => avent(21,'23 DÉC.',"nos ennemis.","MATTHIEU 5 : 44",4123,"Seigneur, apprends-moi<br>\u00e0 pardonner vraiment."),
av24: () => avent(22,'24 DÉC.',"toi.","PSAUME 139 : 23",4124,"Seigneur, Tu connais son cœur.<br>Prépare-le pour cette fin d'année."),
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

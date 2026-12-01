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

function tree(){let s=1225;const r=()=>(s=(s*16807)%2147483647)/2147483647;
let g='';const cx=540;
const layers=[[150,250,170],[205,345,250],[290,440,330],[380,540,410]];
layers.forEach(([top,bot,hw],i)=>{g+=`<path d="M${cx} ${top} L${cx+hw} ${bot} Q${cx} ${bot+28} ${cx-hw} ${bot} Z" fill="${['#1d4a3f','#1a4339','#173c33','#14352d'][i]}"/>`;});
g+=`<rect x="${cx-26}" y="555" width="52" height="60" rx="6" fill="#4a3426"/>`;
// garlands
[[200,120],[290,200],[385,285],[480,370]].forEach(([y,w])=>{g+=`<path d="M${cx-w} ${y} Q${cx} ${y+46} ${cx+w} ${y-6}" stroke="#e3a51c" stroke-opacity=".55" stroke-width="3" fill="none"/>`;
 for(let k=0;k<=8;k++){const t=k/8,x=(1-t)*(1-t)*(cx-w)+2*(1-t)*t*cx+t*t*(cx+w),yy=(1-t)*(1-t)*y+2*(1-t)*t*(y+46)+t*t*(y-6);const c=k%2?'#18cfec':'#ffd36b';g+=`<circle cx="${x}" cy="${yy}" r="7" fill="${c}"/><circle cx="${x}" cy="${yy}" r="18" fill="${c}" opacity=".18"/>`;}});
// baubles
[[470,250,'#0ea5d9'],[610,330,'#e3a51c'],[430,420,'#e3a51c'],[650,455,'#0ea5d9'],[520,500,'#c9c4bb'],[575,215,'#c9c4bb']].forEach(([x,y,c])=>{g+=`<circle cx="${x}" cy="${y}" r="17" fill="${c}"/><circle cx="${x-5}" cy="${y-6}" r="5" fill="#fff" opacity=".5"/>`;});
// star
let st='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?17:40;st+=`${cx+rr*Math.cos(a)},${148+rr*Math.sin(a)} `;}
g+=`<circle cx="${cx}" cy="148" r="90" fill="#ffd36b" opacity=".12"/><polygon points="${st}" fill="#ffd36b"/>`;
// gifts
[[380,560,90,70,'#0ea5d9','#ffd36b'],[640,570,80,60,'#e3a51c','#ebe7df'],[720,590,60,40,'#ebe7df','#0ea5d9']].forEach(([x,y,w,h,c,rb])=>{g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="${c}"/><rect x="${x+w/2-5}" y="${y}" width="10" height="${h}" fill="${rb}"/><rect x="${x}" y="${y+h/2-5}" width="${w}" height="10" fill="${rb}"/>`;});
// snow dots
for(let k=0;k<70;k++){g+=`<circle cx="${r()*1080}" cy="${r()*650}" r="${1+r()*2.5}" fill="#fff" opacity="${.15+r()*.35}"/>`;}
return `<svg style="position:absolute;left:0;top:10px" width="1080" height="650">${g}</svg>`;}
const P = {
noel25: () => page(`${tree()}
<div style="position:absolute;top:665px;left:0;right:0;text-align:center"><em style="font-size:120px;color:#e3a51c;line-height:1">Joyeux Noël</em></div>
<div style="position:absolute;top:800px;left:120px;right:120px;text-align:center;font-weight:400;font-size:33px;line-height:1.4;color:#a09d98">à tous ceux qui le fêtent.</div>
<div style="position:absolute;top:868px;left:110px;right:110px;text-align:center;font-weight:800;font-size:46px;line-height:1.12;letter-spacing:-1.5px;color:#d6d3ce">Que tu le fêtes ou non, souviens-toi :<br>Il est venu sur la terre<br>pour une seule raison, <em style="font-size:58px">te sauver</em>.</div>
<div style="position:absolute;top:1060px;left:120px;right:120px;text-align:center;font-weight:400;font-size:30px;line-height:1.35;color:#a09d98">« Car Dieu a tant aimé le monde<br>qu'il a donné son Fils unique. »</div><div class="ref" style="position:absolute;top:1155px;left:0;right:0;text-align:center;font-size:22px">JEAN 3 : 16</div>`),
};
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
 const only = process.argv[2] ? process.argv[2].split(',') : Object.keys(P);
 for (const k of only) { await p.setContent(P[k](), { waitUntil: 'networkidle' }).catch(()=>{}); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: `/tmp/md/dec/${k}.jpg`, type: 'jpeg', quality: 92 }); console.log(k); }
 await b.close(); })();

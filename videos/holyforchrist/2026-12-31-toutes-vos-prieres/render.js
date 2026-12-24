// « Toutes vos prières de 2026 » — Holyforchrist, 31 déc. 1080x1920, 30 fps.
const { chromium } = require('playwright'); const fs = require('fs');
const OUT = process.argv[2] || 'frames'; const FPS = 30, DUR = 67;
const dot = 'data:image/png;base64,' + fs.readFileSync('/mnt/project-files/page-chretienne/identite/bulle-bleue.png').toString('base64');

// Example content (to replace with real comments from Ben's screenshots)
const NOTES = ["Pour ma maman", "Guérison", "Réussir mon examen", "Santé, paix, travail", "Mon fils Israël", "Avenir",
  "Sagesse", "Un enfant", "Famille et finances", "Seigneur, fais grâce", "Souviens-Toi de lui", "Merci pour mon travail",
  "Délivrance", "Joanelle, Divin, Prince", "Wesley", "Trésor", "Merci Seigneur", "Amen"];
const TEMOIGNAGES = [
  ["En janvier, on soupçonnait un cancer. Le jour des résultats, tout était négatif. J'ai pleuré de joie au laboratoire.", "Claudine"],
  ["On a beaucoup galéré financièrement à cause de mon traitement, mais Dieu a pourvu.", "Ravaka"],
  ["Merci Seigneur pour le travail que Tu me donnes.", "Guy-Noël"],
  ["Ce n'est pas une prière, c'est une reconnaissance à Dieu pour ce qu'Il a accompli pour moi et ma famille.", "Élisée"],
];

const html = `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;background:#141414;color:#d6d3ce;font-family:'Inter Tight';overflow:hidden;position:relative}
em{font-family:'Instrument Serif';font-style:italic;font-weight:400;color:#0ea5d9}
.l{position:absolute;left:0;right:0;text-align:center;padding:0 100px}
.big{font-weight:800;font-size:92px;line-height:1.08;color:#ecebe8;letter-spacing:-1px}
.en{font-family:'Inter Tight';font-weight:300;font-size:30px;color:#8a8782;margin-top:28px;font-style:italic}
.lab{font-weight:800;font-size:30px;letter-spacing:5px;color:#8a8782;text-transform:uppercase}
.ref{font-family:'JetBrains Mono';font-size:28px;letter-spacing:6px;color:#7d7a75}
.note{position:absolute;width:250px;height:190px;background:#e8e4dc;border-radius:8px;color:#1a1a1a;padding:30px 22px;box-shadow:0 18px 40px rgba(0,0,0,.55)}
.note .w{font-family:'Instrument Serif';font-style:italic;font-size:38px;line-height:1.05}
.note .pin{position:absolute;top:-12px;left:50%;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:#0ea5d9;box-shadow:0 4px 8px rgba(0,0,0,.5)}
.note .ln{position:absolute;left:22px;right:40px;height:2px;background:rgba(26,26,26,.3)}
.card{position:absolute;left:110px;right:110px;top:640px;background:#1d1d1d;border:1px solid #2c2c2c;border-radius:22px;padding:70px 64px 60px}
.card .q{font-family:'Instrument Serif';font-style:italic;font-size:56px;line-height:1.15;color:#ecebe8}
.card .who{font-family:'JetBrains Mono';font-size:28px;letter-spacing:4px;color:#0ea5d9;margin-top:40px}
.ex{position:absolute;top:24px;right:28px;font-family:'JetBrains Mono';font-size:20px;letter-spacing:3px;color:#e3a51c}
.sig{position:absolute;bottom:120px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:16px;font-family:'JetBrains Mono';font-size:22px;color:#bdbab5}.sig b{color:#fff}
#veil{position:absolute;inset:0;background:#141414}
</style></head><body>
<svg id="bg" style="position:absolute;left:0;top:0" width="1080" height="1920"></svg>
<div id="wall"></div><div id="veil"></div><div id="txt"></div>
<div class="sig"><img src="${dot}" width="30" height="30"><span>Holyfor<b>christ</b></span></div>
<script>
const NOTES=${JSON.stringify(NOTES)}, TEM=${JSON.stringify(TEMOIGNAGES)};
let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
// faint background wall (static)
let g='';for(let j=0;j<12;j++)for(let i=0;i<6;i++){const x=i*230+(j%2)*115-60+(r()-.5)*40,y=j*190-40+(r()-.5)*30,rot=(r()-.5)*14,o=.025+r()*.04;
g+='<g transform="translate('+x+' '+y+') rotate('+rot+')" opacity="'+o+'"><rect width="190" height="140" rx="6" fill="#e8e4dc"/></g>';}
document.getElementById('bg').innerHTML=g;
// pinned notes layout (fixed positions, slight rotation)
const P=[];for(let k=0;k<NOTES.length;k++){const c=k%3,row=Math.floor(k/3);P.push({x:70+c*325+(r()-.5)*40,y:300+row*192+(r()-.5)*30,rot:(r()-.5)*10});}
const wall=document.getElementById('wall');
wall.innerHTML=NOTES.map((w,k)=>'<div class="note" id="n'+k+'" style="left:'+P[k].x+'px;top:'+P[k].y+'px"><div class="pin"></div><div class="w">'+w+'</div><div class="ln" style="top:130px"></div><div class="ln" style="top:156px;right:90px"></div></div>').join('');
const cl=(x)=>Math.max(0,Math.min(1,x)), ease=(x)=>{x=cl(x);return x*x*(3-2*x)};
const fade=(t,a,b,d=.6)=>ease((t-a)/d)*(1-ease((t-b+d)/d));
function frame(t){
  // notes pin in between 7s and 27s
  NOTES.forEach((w,k)=>{const t0=7+k*1.05,p=ease((t-t0)/.45);const el=document.getElementById('n'+k);
    el.style.opacity=p;el.style.transform='translateY('+((1-p)*-60)+'px) rotate('+P[k].rot+'deg)';});
  wall.style.opacity=1-ease((t-27)/1.2);
  document.getElementById('veil').style.opacity=1-ease((t-5.6)/1.2);
  let h='';
  const o1=fade(t,0.3,6.2,.8), o1b=fade(t,1.8,6.2,.8);
  if(o1>0)h+='<div class="l" style="top:760px;opacity:'+o1+'"><div class="big">En 2026,</div></div><div class="l" style="top:870px;opacity:'+o1b+'"><div class="big">vous avez <em>prié</em>.</div><div class="en">In 2026, you prayed.</div></div>';
  const oL=fade(t,6.6,27.6,.8);
  if(oL>0)h+='<div class="l" style="top:200px;opacity:'+oL+'"><div class="lab">Le Mur des Prières · 2026</div></div><div class="l" style="top:1560px;opacity:'+fade(t,20,27.6,.8)+'"><div class="big" style="font-size:60px">Et des centaines d\\'« <em>Amen</em> ».</div><div class="en">And hundreds of “Amen”.</div></div>';
  const o2=fade(t,28.2,32.4,.7);
  if(o2>0)h+='<div class="l" style="top:820px;opacity:'+o2+'"><div class="big">Et Dieu a <em>répondu</em>.</div><div class="en">And God answered.</div></div>';
  TEM.forEach(([q,who],i)=>{const a=32.6+i*6,o=fade(t,a,a+6,.6);if(o>0)
    h+='<div class="l" style="top:420px;opacity:'+o+'"><div class="lab">Vos témoignages</div></div><div class="card" style="opacity:'+o+';transform:translateY('+((1-ease((t-a)/.6))*30)+'px)"><div class="q">« '+q+' »</div><div class="who">— '+who.toUpperCase()+'</div></div>';});
  const o3=fade(t,57,68,.8);
  if(o3>0)h+='<div class="l" style="top:640px;opacity:'+o3+'"><div class="big">Merci d\\'avoir prié <em>avec nous</em>.</div><div class="en">Thank you for praying with us.</div></div>'
    +'<div class="l" style="top:1060px;opacity:'+fade(t,58.8,68,.8)+'"><div class="q" style="font-family:Instrument Serif;font-style:italic;font-size:50px;line-height:1.25;color:#d6d3ce">« L\\'Éternel a fait pour nous de grandes choses ; nous sommes dans la joie. »</div><div class="ref" style="margin-top:34px">PSAUME 126:3</div></div>'
    +'<div class="l" style="top:1420px;opacity:'+fade(t,61.4,68,.8)+'"><div class="lab" style="color:#0ea5d9">On continue en 2027</div></div>';
  document.getElementById('txt').innerHTML=h;
}
</script></body></html>`;

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.setContent(html, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  const only = process.env.ONLY ? process.env.ONLY.split(',').map(Number) : null;
  const list = only || [...Array(FPS * DUR).keys()].map(i => i / FPS);
  for (let i = 0; i < list.length; i++) {
    const t = list[i]; await p.evaluate(t => frame(t), t);
    await p.screenshot({ path: `${OUT}/${only ? 't' + t : String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 90 });
  }
  await b.close(); console.log('done', list.length);
})();

// Récap « Calendrier des prières » — Holyforchrist. 1080x1920, 30 fps.
const { chromium } = require('playwright'); const fs = require('fs');
const OUT = process.argv[2] || 'frames'; const FPS = 30, DUR = 49;
const dot = 'data:image/png;base64,' + fs.readFileSync('/mnt/project-files/page-chretienne/identite/bulle-bleue.png').toString('base64');
const D = [["les malades","the sick"],["ceux qui cherchent du travail","those looking for work"],["les familles divisées","divided families"],["les enfants","children"],["les étudiants","students"],["ceux qui sont seuls","those who are alone"],["les couples","couples"],["ceux qui ont perdu un proche","those who lost a loved one"],["nos pays et nos dirigeants","our countries and leaders"],["ceux qui doutent","those who doubt"],["les mamans","mothers"],["les papas","fathers"],["ceux qui voyagent","travellers"],["ceux qui ont des dettes","those in debt"],["les prisonniers","prisoners"],["ceux qui souffrent en silence","those who suffer in silence"],["ceux qui servent Dieu","those who serve God"],["ceux qui sont loin de chez eux","those far from home"],["les jeunes","young people"],["ceux qui ont faim","the hungry"],["nos ennemis","our enemies"],["toi","you"]];
const T0 = 4.6, STEP = 1.5;
const html = `<!doctype html><html><head>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@300;400;600;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;background:#141414;color:#d6d3ce;font-family:'Inter Tight';overflow:hidden;position:relative}
em{font-family:'Instrument Serif';font-style:italic;font-weight:400;color:#0ea5d9}
.l{position:absolute;left:0;right:0;text-align:center;padding:0 90px}
.big{font-weight:800;font-size:84px;line-height:1.06;color:#ecebe8;letter-spacing:-2px}
.en{font-weight:300;font-size:30px;color:#8a8782;margin-top:24px;font-style:italic}
.ref{font-family:'JetBrains Mono';font-size:28px;letter-spacing:8px;color:#18cfec}
#grid{position:absolute;left:110px;top:330px;width:860px;display:flex;flex-wrap:wrap;justify-content:center;gap:22px}
.c{width:154px;height:150px;border-radius:18px;border:2px solid #2a2a2a;background:#191919;position:relative;display:flex;align-items:center;justify-content:center;font-family:'JetBrains Mono';font-size:44px;color:#4a4845}
.c .d{position:absolute;top:12px;left:16px;font-size:16px;letter-spacing:2px;color:#4a4845}
.c.on{border-color:#0ea5d9;background:#0f2a36;color:#ecebe8}
.c.on .d{color:#18cfec}
.c .glow{position:absolute;inset:-2px;border-radius:18px;box-shadow:0 0 0 0 rgba(14,165,217,.0)}
.sig{position:absolute;bottom:120px;left:0;right:0;display:flex;justify-content:center;align-items:center;gap:16px;font-family:'JetBrains Mono';font-size:22px;color:#bdbab5}.sig b{color:#fff}
</style></head><body>
<div id="intro" class="l" style="top:700px"><div class="ref">03 → 24 · 12 · 2026</div>
<div style="margin-top:34px"><em style="font-size:150px;line-height:1">Le Calendrier</em></div><div class="big" style="margin-top:10px">des prières</div>
<div class="en">The Prayer Calendar</div>
<div style="margin-top:70px;font-weight:600;font-size:46px;color:#a09d98">22 jours. 22 prières.</div><div class="en">22 days. 22 prayers.</div></div>
<div id="grid">${D.map((x,i)=>`<div class="c" id="c${i}"><span class="d">${String(i+3).padStart(2,'0')} DÉC</span>${i+1}<div class="glow"></div></div>`).join('')}</div>
<div id="day" class="l" style="top:1330px"><div class="ref" id="dl"></div><div style="margin-top:26px;font-weight:600;font-size:40px;color:#8a8782" id="pre">On a prié pour</div>
<div class="big" style="margin-top:8px" id="dt"></div><div class="en" id="de"></div></div>
<div id="end1" class="l" style="top:1330px"><div class="big">22 jours. Des centaines<br>d'« <em style="font-size:96px">Amen</em> ».</div><div class="en">22 days. Hundreds of “Amen”.</div></div>
<div id="end2" class="l" style="top:760px"><div class="big">Et en 2027,<br>on continue<br>à <em style="font-size:110px">prier</em> ensemble.</div><div class="en">And in 2027, we keep praying together.</div>
<div class="ref" style="margin-top:70px;color:#7d7a75;font-size:26px;letter-spacing:6px">#MAPRIERECHALLENGE</div></div>
<div class="sig"><img src="${dot}" width="30" height="30"><span>Holyfor<b>christ</b></span></div>
<script>
const D=${JSON.stringify(D)},T0=${T0},STEP=${STEP};
const cl=(x)=>Math.max(0,Math.min(1,x)),ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const fade=(t,a,b,f=.6)=>cl((t-a)/f)*cl((b-t)/f);
function frame(t){
 const $=id=>document.getElementById(id);
 const it=fade(t,-1,4.2,.7); $('intro').style.opacity=it; $('intro').style.transform='translateY('+(1-cl(t/1))*30+'px)';
 const gOn=cl((t-3.9)/.8)*cl((46-t)/.8); $('grid').style.opacity=gOn;
 const endAll=37.8;
 D.forEach((x,i)=>{const a=T0+i*STEP,c=$('c'+i),k=cl((t-a)/.35);
  c.classList.toggle('on',t>=a);
  const pulse=t>=a?Math.exp(-(t-a)*2.2):0; const all=t>endAll?(.5+.5*Math.sin((t-endAll)*2.4-i*.35))*cl((t-endAll)/.6):0;
  c.querySelector('.glow').style.boxShadow='0 0 '+(40*pulse+24*all)+'px '+(8*pulse+4*all)+'px rgba(14,165,217,'+(.55*pulse+.35*all)+')';
  c.style.transform='scale('+(1+.06*pulse)+')';});
 let cur=Math.floor((t-T0)/STEP); const inDay=t>=T0&&cur<D.length;
 if(inDay){const a=T0+cur*STEP,lt=t-a; const o=cl(lt/.25)*cl((STEP-lt)/.25+ (cur==D.length-1?1:0));
  $('day').style.opacity=cur==D.length-1?cl(lt/.25)*cl((endAll+.3-t)/.4):o; $('dl').textContent='JOUR '+(cur+1)+' / 22';
  $('dt').innerHTML=cur==D.length-1?'<em style="font-size:130px">toi.</em>':D[cur][0]+'.'; $('de').textContent=(cur==D.length-1?'And for ':'We prayed for ')+D[cur][1]+'.';
  $('pre').textContent=cur==D.length-1?'Et pour finir, pour':'On a prié pour';}
 else $('day').style.opacity=0;
 $('end1').style.opacity=fade(t,38.3,42.6,.6);
 $('end2').style.opacity=cl((t-43.2)/.8);
}
</script></body></html>`;
(async () => { fs.mkdirSync(OUT, { recursive: true }); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
 await p.setContent(html, { waitUntil: 'networkidle' }).catch(()=>{}); await p.evaluate(() => document.fonts.ready);
 const only = process.argv[3] ? process.argv[3].split(',').map(Number) : null;
 const N = DUR * FPS; for (let f = 0; f < N; f++) { const t = f / FPS; if (only && !only.includes(t)) continue;
  await p.evaluate(t => frame(t), t); await p.screenshot({ path: `${OUT}/${String(f).padStart(5,'0')}.jpg`, type: 'jpeg', quality: 90 }); }
 console.log('done'); await b.close(); })();

const $=id=>document.getElementById(id), num=(id,d=0)=>{const v=parseFloat($(id)?.value);return Number.isFinite(v)?v:d};
function syncActionBtns(){
const pairs=[['btnDiag','diagWrap'],['btnCrit','ansCrit'],['btnSteps','ansSteps'],['btnSim','simBox']];
pairs.forEach(([bid,pid])=>{
const b=$(bid),p=$(pid);if(!b||!p)return;
const on=!!(p.style.display&&p.style.display!=='none');
b.classList.toggle('on',on);
b.setAttribute('aria-pressed',String(on));
});
}
const tog=(id,disp='block')=>{
const e=$(id);if(!e)return;
const next=e.style.display===disp?'none':disp;
e.style.display=next;
if(next!=='none')e.classList.remove('is-hidden');
if(id==='diagWrap'){
const pb=$('probeBar');
if(pb)pb.style.display=(next!=='none'&&PROBE)?'flex':'none';
}
if(next!=='none'&&(id==='diagWrap'||id==='ansCrit'||id==='ansSteps')){
if(typeof LAB_CHALLENGE!=='undefined'&&LAB_CHALLENGE){
LAB_CHALLENGE=null;
if(typeof drawLabSvg==='function'&&typeof LAB_LAST_SOL!=='undefined')drawLabSvg(LAB_LAST_SOL);
}
}
syncActionBtns();
};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const inp=(id,lbl,val,st='1',ex='',w='')=>`<label${w?' '+w:''}><span>${lbl}</span><input id="${id}" type="number" step="${st}" value="${val}"${ex?' '+ex:''}/></label>`;
const sel=(id,lbl,opts,ex='',w='')=>`<label${w?' '+w:''}><span>${lbl}</span><select id="${id}"${ex?' '+ex:''}>${opts.map(([v,t,s])=>`<option value="${v}"${s?' selected':''}>${t}</option>`).join('')}</select></label>`;
function mkXs(L,crit=[],n=160){
const xs=[];for(let i=0;i<=n;i++)xs.push((i/n)*L);
crit.forEach(c=>{if(c>1e-5&&c<L-1e-5)xs.push(c-1e-5,c,c+1e-5);else if(c>=0&&c<=L)xs.push(c);});
return xs.sort((a,b)=>a-b);
}
const MATH_UNIT_RE=/^(?:kN|MN|N|MPa|GPa|kPa|Pa|mm|cm|m|m²|m³|m⁴|mm²|mm³|mm⁴|cm²|cm³|cm⁴|rad|mrad|s|s²|tf|kgf|kg|un|sim|não|nao|baixo|topo|esq\.?|dir\.?|grau|graus|hp|kW|W)$/i;
const MATH_SYM_RE=/^(?:dV|dM|dy|dx|dθ|EI|EA|GJ|FD|FT|FS|LN|CG|SP|[A-Za-zΑ-Ωα-ωστρδφεθλΔΣ])$/;
function isMathFrac(a,b){
if(!a||!b)return false;
const ac=a.trim(),bc=b.trim();
if(MATH_UNIT_RE.test(ac)||MATH_UNIT_RE.test(bc))return false;
if(/^(?:V|M|N|T|C|A|B|D|E|F|L|S|I|II)$/i.test(ac)&&/^(?:A|B|C|D|E|F|M|N|T|V|I|II|III|0)$/.test(bc)&&!ac.includes('·')&&!bc.includes('·')&&!((ac==='M'&&bc==='I')||(ac==='N'&&bc==='A')||(ac==='M'&&bc==='W')||(ac==='σ'&&bc==='E')||(ac==='P'&&bc==='A')||(ac==='V'&&bc==='A')||(ac==='M'&&bc==='L')||(ac==='P'&&bc==='L')))return false;
if(/^\d+$/.test(ac)&&/^\d+$/.test(bc))return false;
const hasMarker=s=>/[·²³⁴√π_]/.test(s);
if(hasMarker(ac)||hasMarker(bc))return true;
if(MATH_SYM_RE.test(ac)&&(MATH_SYM_RE.test(bc)||/^\d+$/.test(bc)))return true;
if(/^\d+$/.test(ac)&&MATH_SYM_RE.test(bc))return true;
return false;
}
function fmtMathText(str){
let s=str.replace(/√\(([^()]{1,40})\)/g,'<span class="sqrt"><span class="rad">√</span><span class="rad-in">$1</span></span>');
const stripP=x=>x.replace(/^\(([\s\S]*)\)$/,'$1').trim();
const tok='[A-Za-z0-9Α-Ωα-ωστρδφεθλΔΣπ√_²³⁴\']+(?:·[A-Za-z0-9Α-Ωα-ωστρδφεθλΔΣπ√_²³⁴\']+)*';
// Parenthesized numerator or denominator
s=s.replace(new RegExp(`(\\([^()]{1,40}\\))\\s*\\/\\s*(\\([^()]{1,36}\\)|${tok})`,'g'),(m,num,den)=>{
const dc=stripP(den);
if(MATH_UNIT_RE.test(dc))return m;
return `<span class="frac"><span class="fn">${stripP(num)}</span><span class="fd">${dc}</span></span>`;
});
s=s.replace(new RegExp(`(${tok})\\s*\\/\\s*(\\([^()]{1,36}\\))`,'g'),(m,num,den)=>{
if(MATH_UNIT_RE.test(num.trim()))return m;
return `<span class="frac"><span class="fn">${num.trim()}</span><span class="fd">${stripP(den)}</span></span>`;
});
// Simple term/term fractions outside already-created HTML tags
s=s.split(/(<[^>]+>)/g).map(seg=>{
if(seg.startsWith('<'))return seg;
return seg.replace(new RegExp(`(^|[^A-Za-z0-9_>/])(${tok})\\s*\\/\\s*(${tok})(?=$|[^A-Za-z0-9_/<])`,'g'),(m,pre,num,den)=>{
if(!isMathFrac(num,den))return m;
return `${pre}<span class="frac"><span class="fn">${num}</span><span class="fd">${den}</span></span>`;
});
}).join('');
return s;
}
function fmtInlineTokens(part){
return part
.replace(/([A-Za-zΑ-Ωα-ωστρδφεθλΔΣ])_([A-Za-z0-9,']+)/g,'$1<sub>$2</sub>')
.replace(/(⇒|→|↔)/g,'<span class="arr">$1</span>')
.replace(/(\s=\s|≤|≥|±|∫|Σ)/g,'<span class="op">$1</span>')
.replace(/√([0-9A-Za-zΑ-Ωα-ω]+)/g,'<span class="op">√</span>$1');
}
function eq(html){
return String(html).split(/(<svg[\s\S]*?<\/svg>|<[^>]+>)/gi).map(part=>{
if(part.startsWith('<'))return part;
return fmtMathText(part).split(/(<[^>]+>)/g).map(seg=>seg.startsWith('<')?seg:fmtInlineTokens(seg)).join('');
}).join('');
}
function svgMath(t){
const s=String(t);
if(s.includes('<'))return s;
return s.replace(/([A-Za-zΑ-Ωα-ωστρδφεθλΔΣ])_([A-Za-z0-9,']+)/g,'$1<tspan dy="3" font-size="76%">$2</tspan><tspan dy="-3">&#8203;</tspan>');
}
function renderFormulaCards(list){
const items=[];
list.forEach(line=>line.split(/\s*\|\s*/).forEach(p=>{if(p.trim())items.push(p.trim())}));
return items.map(f=>`<div class="eq-card">${eq(f)}</div>`).join('');
}
function stepsHtml(arr){
return arr.map(item=>{
if(item&&!Array.isArray(item)){
return `<div class="step-item"><div class="step-hd">${item.hd}</div>${item.why?`<div class="step-why"><b>Pra que serve:</b> ${eq(item.why)}</div>`:''}<div class="math">${eq(item.eq)}</div>${item.phys?`<div class="step-phys"><b>${item.physLbl||'Na estrutura'}:</b> ${eq(item.phys)}</div>`:''}</div>`;
}
const [hd,body,note]=item;
return `<div class="step-item"><div class="step-hd">${hd}</div><div class="math">${eq(body)}</div>${note?`<div class="step-note">${eq(note)}</div>`:''}</div>`;
}).join('');
}
let SIM_CFG={fields:[],scored:false};
function getScores(){try{return JSON.parse(localStorage.getItem('hub_est_sim_v18')||'{}')}catch(e){return{}}}
function updScoreBadge(){
const sc=getScores()[mod]||{ok:0,tot:0};
const el=$('simScore');if(el)el.textContent=`Placar ${sc.ok}/${sc.tot}`;
}
function renderCritCards(items,opts={}){
const el=$('ansCrit');if(!el)return;
el.classList.remove('crit-grid');
const badge=opts.badge?`<span class="pill">${eq(opts.badge)}</span>`:'';
const extra=opts.extra?`<div class="crit-extra">${eq(opts.extra)}</div>`:'';
const cards=(items||[]).map(it=>{
const tone=it.tone?` crit-${it.tone}`:'';
return `<div class="crit-item${tone}"><span class="crit-k">${eq(it.k)}</span><span class="crit-v">${eq(it.v)}</span>${it.sub?`<span class="crit-sub">${eq(it.sub)}</span>`:''}</div>`;
}).join('');
el.innerHTML=`<div class="crit-panel"><div class="crit-hd"><span class="crit-title">${eq(opts.title||'Valores Críticos')}</span>${badge}</div><div class="crit-grid">${cards}</div>${extra}</div>`;
}
function setSim(fields,openBox=false){
SIM_CFG={fields,scored:false};
const box=$('simBox'),wrap=$('simFields'),msg=$('simMsg');
if(!wrap)return;
wrap.innerHTML=fields.map((f,i)=>`<div class="sim-item"><label><span>${eq(f.label)} (${f.unit})</span><input id="sim_${i}" type="text" inputmode="decimal" placeholder="Ex: 12,5"/></label><div id="simfb_${i}" class="sim-fb"></div></div>`).join('');
msg.textContent='';msg.className='';
if(box)box.classList.remove('is-hidden');
if(openBox&&box)box.style.display='flex';
const bs=$('btnSim');if(bs)bs.style.display='inline-flex';
updScoreBadge();
syncActionBtns();
}
function clearSim(){
SIM_CFG.fields.forEach((_,i)=>{const inp=$('sim_'+i),fb=$('simfb_'+i);if(inp){inp.value='';inp.className='';}if(fb)fb.textContent='';});
$('simMsg').textContent='';SIM_CFG.scored=false;
}
function parseBrNum(s){
let raw=String(s||'').trim().replace(/\s+/g,'');
if(raw.includes(',')&&raw.includes('.'))raw=raw.replace(/\./g,'').replace(',','.');
else raw=raw.replace(',','.');
return parseFloat(raw);
}
function checkSim(){
if(!SIM_CFG.fields.length)return;
let hits=0,filled=0;
SIM_CFG.fields.forEach((f,i)=>{
const el=$('sim_'+i),fb=$('simfb_'+i),v=parseBrNum(el.value);
if(!Number.isFinite(v)){el.className='sim-er';fb.innerHTML='<span style="color:#f43f5e">Digite um número</span>';return;}
filled++;
const tol=Math.max(0.05,Math.abs(f.val)*0.02),diff=Math.abs(v-f.val),pct=Math.abs(f.val)>1e-6?(diff/Math.abs(f.val)*100):0;
if(diff<=tol){
hits++;el.className='sim-ok';fb.innerHTML=`<span style="color:#22c55e">✓ Correto! (erro ${pct.toFixed(1)}%)</span>`;
}else{
el.className='sim-er';
let diag=`✗ Diferença de ${pct.toFixed(1)}%`;
if(Math.abs(f.val)>1e-4){
if(Math.abs(v+f.val)<=tol)diag='✗ Sinal invertido! Módulo certo — revise a convenção (+/-).';
else if(Math.abs(v/1000-f.val)<=tol||Math.abs(v*1000-f.val)<=tol)diag='✗ Erro de unidade (fator 10³)! Confira kN↔N, m↔mm ou GPa↔MPa.';
else if(Math.abs(v/1e6-f.val)<=tol||Math.abs(v*1e6-f.val)<=tol)diag='✗ Erro de unidade (fator 10⁶)! Confira kN·m↔N·mm.';
else if(Math.abs(v/2-f.val)<=tol)diag='✗ Dobro do valor (2×)! Esqueceu de dividir por 2 (ex: 2θ_p ou área triangular)?';
else if(Math.abs(v*2-f.val)<=tol)diag='✗ Metade do valor (0,5×)! Confira se faltou multiplicar por 2.';
}
fb.innerHTML=`<span style="color:#f43f5e">${diag}</span>`;
}
});
const msg=$('simMsg'),tot=SIM_CFG.fields.length;
if(filled===tot&&!SIM_CFG.scored){
const all=getScores();if(!all[mod])all[mod]={ok:0,tot:0};
all[mod].tot++;if(hits===tot)all[mod].ok++;
try{localStorage.setItem('hub_est_sim_v18',JSON.stringify(all));}catch(e){}
SIM_CFG.scored=true;updScoreBadge();
}
msg.className=hits===tot?'ok':'wn';
msg.textContent=hits===tot?`Excelente! Você acertou ${hits}/${tot} dentro da tolerância de ±2%. Pode abrir os Diagramas ou o Passo a Passo para conferir os detalhes.`:`Você acertou ${hits}/${tot}. Revise os campos em vermelho ou clique em "Resolução Passo a Passo" para ver onde errou.`;
}
let PROBE=null;
function setProbe(cfg){
PROBE=cfg;const bar=$('probeBar');
if(!cfg){bar.style.display='none';return;}
bar.style.display='flex';
const sl=$('xSlider');
sl.min=0;sl.max=cfg.Ltot;sl.step=Math.max(0.02,+(cfg.Ltot/200).toFixed(2));sl.value=(cfg.Ltot/2).toFixed(2);
updProbe();
}
function updProbe(){
if(!PROBE)return;
const x=parseFloat($('xSlider').value),r=PROBE.eval(x),px=PROBE.x0+(x/PROBE.Ltot)*(PROBE.x1-PROBE.x0);
let exTxt=r.extra||'',exVal=null;
if(PROBE.extraFn){const er=PROBE.extraFn(x);exVal=er.val;exTxt=(exTxt?exTxt+' &nbsp;|&nbsp; ':'')+er.txt;}
$('probeOut').innerHTML=eq(`${PROBE.lbl||'x'} = ${x.toFixed(2)} m &nbsp;⇒&nbsp; V = ${r.V.toFixed(2)} kN &nbsp;|&nbsp; M = ${r.M.toFixed(2)} kN·m${exTxt?` &nbsp;|&nbsp; ${exTxt}`:''}`);
const svgs=['shearSvg','momentSvg'];if(PROBE.extraFn)svgs.push('extraSvg');
const ns='http://www.w3.org/2000/svg';
svgs.forEach((id,idx)=>{
const svg=$(id);if(!svg||svg.style.display==='none')return;
svg.querySelectorAll('.prb').forEach(e=>e.remove());
const ln=document.createElementNS(ns,'line'),dot=document.createElementNS(ns,'circle');
ln.setAttribute('class','prb');ln.setAttribute('x1',px.toFixed(1));ln.setAttribute('x2',px.toFixed(1));
ln.setAttribute('y1','28');ln.setAttribute('y2','158');ln.setAttribute('stroke','#fde68a');
ln.setAttribute('stroke-width','1.6');ln.setAttribute('stroke-dasharray','4 3');
const val=idx===0?r.V:(idx===1?r.M:exVal),mMax=idx===0?PROBE.mV:(idx===1?PROBE.mM:PROBE.mEx);
const cy=idx===1?(90+(val/mMax)*52):(90-(val/mMax)*52);
dot.setAttribute('class','prb');dot.setAttribute('cx',px.toFixed(1));dot.setAttribute('cy',cy.toFixed(1));
dot.setAttribute('r','4.5');dot.setAttribute('fill','#fde68a');dot.setAttribute('stroke','#0b0f17');dot.setAttribute('stroke-width','1.5');
svg.appendChild(ln);svg.appendChild(dot);
});
}
function plotExtra(title,color,Ltot,x0,x1,xs,fn,marks=[],filled=true){
const svg=$('extraSvg');if(!svg)return;
svg.classList.remove('is-hidden');svg.style.display='block';
const pts=xs.map(x=>({x,px:x0+(x/Ltot)*(x1-x0),v:fn(x).val}));
const mEx=Math.max(1e-6,...pts.map(p=>Math.abs(p.v))),yM=90,amp=52;
const path=pts.map((p,i)=>`${i?'L':'M'}${p.px.toFixed(1)},${(yM-(p.v/mEx)*amp).toFixed(1)}`).join(' ');
const mkSvg=marks.map(([mx,ml])=>{const px=x0+(mx/Ltot)*(x1-x0);return S.ln(px,28,px,156,'#475569',1.2,'3 3')+S.txt(px,164,ml,'#94a3b8',9.8)}).join('');
svg.innerHTML=S.txt(16,20,title,color,11.5,'start',700)+S.ln(x0,yM,x1,yM,'#475569',1.4,'4 4')+mkSvg+(filled?`<path d="${path} L${x1},${yM} L${x0},${yM} Z" fill="${color}" fill-opacity="0.14"/>`:'')+`<path d="${path}" fill="none" stroke="${color}" stroke-width="2.6"/>`;
if(PROBE){PROBE.extraFn=fn;PROBE.mEx=mEx;updProbe();}
}
function plotVM(Ltot,x0,x1,xs,evalFn,lbl='x',marks=[]){
const pts=xs.map(x=>{const r=evalFn(x);return{x,px:x0+(x/Ltot)*(x1-x0),V:r.V,M:r.M}});
const mV=Math.max(1,...pts.map(p=>Math.abs(p.V))),mM=Math.max(1,...pts.map(p=>Math.abs(p.M)));
const maxV=pts.reduce((b,p)=>Math.abs(p.V)>Math.abs(b.V)?p:b,pts[0]);
const maxM=pts.reduce((b,p)=>Math.abs(p.M)>Math.abs(b.M)?p:b,pts[0]);
const yM=90,amp=52;
const pV=pts.map((p,i)=>`${i?'L':'M'}${p.px.toFixed(1)},${(yM-(p.V/mV)*amp).toFixed(1)}`).join(' ');
const pM=pts.map((p,i)=>`${i?'L':'M'}${p.px.toFixed(1)},${(yM+(p.M/mM)*amp).toFixed(1)}`).join(' ');
const mkSvg=marks.map(([mx,ml])=>{const px=x0+(mx/Ltot)*(x1-x0);return S.ln(px,28,px,156,'#475569',1.2,'3 3')+S.txt(px,164,ml,'#94a3b8',9.8)}).join('');
$('shearSvg').innerHTML=S.txt(16,20,`CORTANTE V(${lbl}) [kN] • |V| máx = ${Math.abs(maxV.V).toFixed(2)} kN (${lbl}=${maxV.x.toFixed(2)} m)`,'#38bdf8',11.5,'start',700)+S.ln(x0,yM,x1,yM,'#475569',1.4,'4 4')+mkSvg+`<path d="${pV} L${x1},${yM} L${x0},${yM} Z" fill="rgba(56,189,248,.14)"/><path d="${pV}" fill="none" stroke="#38bdf8" stroke-width="2.4"/>`;
$('momentSvg').innerHTML=S.txt(16,20,`MOMENTO M(${lbl}) [kN·m] (fibra tracionada) • |M| máx = ${Math.abs(maxM.M).toFixed(2)} kN·m (${lbl}=${maxM.x.toFixed(2)} m)`,'#f59e0b',11.5,'start',700)+S.ln(x0,yM,x1,yM,'#475569',1.4,'4 4')+mkSvg+`<path d="${pM} L${x1},${yM} L${x0},${yM} Z" fill="rgba(245,158,11,.15)"/><path d="${pM}" fill="none" stroke="#f59e0b" stroke-width="2.4"/>`;
if($('extraSvg')){$('extraSvg').classList.add('is-hidden');$('extraSvg').style.display='none';}setProbe({Ltot,x0,x1,eval:evalFn,mV,mM,lbl});
return {maxV,maxM};
}
const S={
txt:(x,y,t,c='#e6edf7',sz=11.5,an='middle',fw=600)=>`<text x="${x}" y="${y}" fill="${c}" font-size="${sz}" font-weight="${fw}" text-anchor="${an}">${svgMath(t)}</text>`,
box:(x,y,w,h,st='#38bdf8',f='#172033',rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${st}"/>`,
ln:(x1,y1,x2,y2,c='#e6edf7',w=2,da='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${da?` stroke-dasharray="${da}"`:''}/>`,
arr:(x1,y1,x2,y2,c='#f59e0b',w=2.4)=>{
const a=Math.atan2(y2-y1,x2-x1),L=8,p1=`${(x2-L*Math.cos(a-.42)).toFixed(1)},${(y2-L*Math.sin(a-.42)).toFixed(1)}`,p2=`${(x2-L*Math.cos(a+.42)).toFixed(1)},${(y2-L*Math.sin(a+.42)).toFixed(1)}`;
return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${c}"/>`;
},
sup:(x,y,t)=>{
if(t==='engaste')return `<line x1="${x}" y1="${y-28}" x2="${x}" y2="${y+28}" stroke="#22c55e" stroke-width="5"/>`+[-22,-11,0,11,22].map(d=>S.ln(x,y+d,x-9,y+d+7,'#22c55e',1.5)).join('');
if(t==='eng_h')return `<line x1="${x-18}" y1="${y}" x2="${x+18}" y2="${y}" stroke="#22c55e" stroke-width="4.5"/>`+[-14,-7,0,7,14].map(d=>S.ln(x+d,y,x+d-6,y+8,'#22c55e',1.4)).join('');
if(t==='rolete')return `<polygon points="${x},${y} ${x-10},${y+16} ${x+10},${y+16}" fill="none" stroke="#22c55e" stroke-width="2"/><circle cx="${x-5}" cy="${y+20}" r="3" fill="none" stroke="#22c55e" stroke-width="1.5"/><circle cx="${x+5}" cy="${y+20}" r="3" fill="none" stroke="#22c55e" stroke-width="1.5"/>${S.ln(x-13,y+24,x+13,y+24,'#22c55e',1.8)}`;
if(t==='pino')return `<polygon points="${x},${y} ${x-10},${y+18} ${x+10},${y+18}" fill="none" stroke="#22c55e" stroke-width="2"/>${S.ln(x-14,y+18,x+14,y+18,'#22c55e',2)}`;
if(t==='mola')return S.spring(x,y,32,'#22c55e');
return '';
},
mom:(x,y,val,c='#f43f5e')=>{
const r=15,cw=val>0;
const d=cw?`M${x-r},${y-4} A${r},${r} 0 1,1 ${x+r-2},${y+7}`:`M${x+r},${y-4} A${r},${r} 0 1,0 ${x-r+2},${y+7}`;
const tip=cw?`<polygon points="${x+r-2},${y+9} ${x+r-8},${y+2} ${x+r+3},${y+1}" fill="${c}"/>`:`<polygon points="${x-r+2},${y+9} ${x-r+8},${y+2} ${x-r-3},${y+1}" fill="${c}"/>`;
return `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.3"/>${tip}`;
},
qLoad:(x1,x2,y,val,c='#38bdf8')=>{
const n=Math.max(4,Math.min(12,Math.round((x2-x1)/42))),h=26;
let out=`<rect x="${x1}" y="${y-h}" width="${x2-x1}" height="${h}" fill="rgba(56,189,248,.13)" stroke="${c}" stroke-width="1.3"/>`;
for(let i=0;i<=n;i++){const xi=x1+(i/n)*(x2-x1);out+=S.arr(xi,y-h,xi,y-3,c,1.4)}
return out+S.txt((x1+x2)/2,y-h-6,`q = ${val} kN/m`,c,11);
},
qTri:(x1,x2,y,val,c='#c084fc')=>{
const n=Math.max(4,Math.min(10,Math.round((x2-x1)/48))),h=36;
let out=`<polygon points="${x1},${y} ${x2},${y} ${x2},${y-h}" fill="rgba(168,85,247,.16)" stroke="${c}" stroke-width="1.5"/>`;
for(let i=1;i<=n;i++){const f=i/n,xi=x1+f*(x2-x1),hi=f*h;if(hi>9)out+=S.arr(xi,y-hi,xi,y-3,c,1.3)}
return out+S.txt(x1+(x2-x1)*.72,y-h-5,`q_tri = ${val} kN/m`,c,11);
},
spring:(x,y,h=44,c='#22c55e')=>{
const f=h/44;
const pts=[[x,y],[x,y+6*f],[x-8,y+11*f],[x+8,y+17*f],[x-8,y+23*f],[x+8,y+29*f],[x-8,y+35*f],[x,y+39*f],[x,y+h]];
return `<polyline points="${pts.map(p=>p.map(v=>+v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="2.2"/>${S.ln(x-13,y+h,x+13,y+h,c,2.2)}`;
},
qTrap:(x1,x2,y,q1,q2,c='#38bdf8')=>{
const mx=Math.max(q1,q2,0.01),h1=(q1/mx)*34,h2=(q2/mx)*34,n=Math.max(4,Math.min(12,Math.round((x2-x1)/42)));
let out=`<polygon points="${x1.toFixed(1)},${y} ${x2.toFixed(1)},${y} ${x2.toFixed(1)},${(y-h2).toFixed(1)} ${x1.toFixed(1)},${(y-h1).toFixed(1)}" fill="rgba(56,189,248,.14)" stroke="${c}" stroke-width="1.4"/>`;
for(let i=0;i<=n;i++){const f=i/n,xi=x1+f*(x2-x1),hi=h1+f*(h2-h1);if(hi>7)out+=S.arr(xi,y-hi,xi,y-3,c,1.35);}
const lbl=Math.abs(q1-q2)<1e-4?`q=${q1} kN/m`:`q=${q1}→${q2} kN/m`;
return out+S.txt((x1+x2)/2,y-Math.max(h1,h2)-6,lbl,c,10.8);
},
dim:(x1,x2,y,lbl)=>S.ln(x1,y,x2,y,'#64748b',1.2)+S.ln(x1,y-4,x1,y+4,'#64748b',1.2)+S.ln(x2,y-4,x2,y+4,'#64748b',1.2)+S.txt((x1+x2)/2,y-4,lbl,'#cbd5e1',10.5)
};
const VARS=[
['P','Peso / Força Pontual Vertical','P = m · g','N','kN','Carga concentrada aplicada em um ponto da viga, treliça ou pilar (g ≈ 9,81 m/s²; 1 kN = 10³ N).','forcas'],
['F','Força Externa Genérica','F = m · a','N','kN','Qualquer ação concentrada aplicada na estrutura.','forcas'],
['H','Força Horizontal','H = F · cos θ','N','kN','Ação lateral (vento, empuxo ou carga horizontal em pórticos/treliças).','forcas'],
['R_A, R_B','Reações de Apoio (A_y, B_y, A_x)','ΣF = 0 ; ΣM = 0','N','kN','Forças que os apoios fazem para manter a estrutura em equilíbrio.','forcas'],
['q','Carga Distribuída Uniforme','q = F / L','N/m','kN/m','Peso próprio ou sobrecarga constante ao longo do comprimento da barra.','forcas'],
['q_tri','Carga Distribuída Triangular (pico)','q(x) = (q_tri / L)·x','N/m','kN/m','Carga que varia linearmente de 0 até q_tri; resultante Q = q_tri·L/2 em 2L/3.','forcas'],
['Q_eq','Força Resultante Equivalente','Q_eq = ∫ q(x) dx','N','kN','Área do diagrama de carga distribuída (usada apenas para achar reações!).','forcas'],
['N','Esforço Normal (Axial)','N = σ · A','N','kN','Força ao longo do eixo da barra: (+) Tração, (−) Compressão.','esforcos'],
['V','Esforço Cortante','dV / dx = −q(x)','N','kN','Força transversal que tende a "cortar" a seção.','esforcos'],
['M','Momento Fletor','M = F · d ; dM/dx = V','N·m','kN·m','Esforço que curva a barra (+ traciona a fibra inferior).','esforcos'],
['M_0','Momento Concentrado Externo','M_0 = ΔM(x_M)','N·m','kN·m','Binário aplicado diretamente em um ponto; gera salto ΔM = M_0 no diagrama.','esforcos'],
['T','Momento Torsor (Torque)','T = F · r','N·m','kN·m','Momento que torce um eixo ao redor do seu próprio eixo longitudinal.','esforcos'],
['R_v','Cortante na Rótula (Gerber)','R_v = |V(x_R)|','N','kN','Força vertical transferida do trecho secundário para o principal (M_R = 0).','esforcos'],
['L','Comprimento / Vão da Barra','L = x_fim − x_ini','m','m','Distância entre apoios ou comprimento total de um elemento estrutural.','geom'],
['a, b','Posição da Carga / Subtrechos','a + b = L','m','m','Distância da carga pontual até o apoio esquerdo (a) e direito (b = L − a).','geom'],
['c','Balanço ou Raio Externo','c = d_e / 2','m','m / mm','Comprimento em balanço (Mód. 1) ou distância do centro à borda na torção (Mód. 3).','geom'],
['b, h','Largura e Altura da Seção','A = b · h','m','mm / cm','Dimensões da seção retangular (h é sempre a dimensão paralela à carga).','geom'],
['b_f, t_f','Largura e Espessura da Mesa','A_mesa = b_f · t_f','m','mm','Dimensões da aba horizontal em perfis T e I.','geom'],
['t_w, h_w','Espessura e Altura da Alma','A_alma = t_w · h_w','m','mm','Dimensões da chapa vertical em perfis T e I (b crítico no cisalhamento).','geom'],
['d_e, d_i','Diâmetro Externo e Interno','d = 2 · r','m','mm','Diâmetros de eixos circulares maciços ou tubulares (vazados).','geom'],
['A','Área da Seção Transversal','A = Σ(b_i · h_i)','m²','cm² / mm²','Área que resiste ao esforço normal (σ = N/A).','geom'],
['ȳ','Posição do Centróide (CG)','ȳ = Σ(A_i·y_i) / ΣA_i','m','mm / cm','Altura da Linha Neutra medida a partir da base da seção composta.','geom'],
['I_x, I_min','Momento de Inércia à Flexão','I_x = Σ(bh³/12 + A·d²)','m⁴','cm⁴ / mm⁴','Resistência geométrica à flexão (Teorema de Steiner). Euler usa I_min.','geom'],
['J','Momento de Inércia Polar','J = (π/32)(d_e⁴ − d_i⁴)','m⁴','cm⁴ / mm⁴','Resistência geométrica à torção em seções circulares maciças ou vazadas.','geom'],
['W','Módulo de Resistência Elástico','W = I_x / y_max','m³','cm³ / mm³','Simplifica o cálculo de flexão simples para σ_max = M / W.','geom'],
['Q','Momento Estático de Área','Q = A\' · y\'','m³','cm³ / mm³','Usado em Jourawski (τ = V·Q / I_x·b): área acima da LN × distância do seu CG à LN.','geom'],
['r','Raio de Giração','r = √(I_min / A)','m','mm / cm','Propriedade de esbeltez da seção na flambagem de Euler.','geom'],
['e','Excentricidade da Carga','e = M / N','m','mm / cm','Distância entre o ponto de aplicação de N e o CG (núcleo retangular: e ≤ h/6).','geom'],
['σ','Tensão Normal','σ = N/A ± M·y/I_x','Pa (N/m²)','MPa','Tensão perpendicular à seção (flexão e normal). 1 MPa = 10⁶ Pa = 1 N/mm².','tensao'],
['σ_1, σ_2','Tensões Principais (Mohr)','σ_1,2 = σ_med ± R','Pa (N/m²)','MPa','Tensões normais máxima e mínima em um ponto (onde τ = 0).','tensao'],
['σ_cr, σ_p','Tensão Crítica / Proporcionalidade','σ_cr = P_cr / A = π²E/λ²','Pa (N/m²)','MPa','Euler só vale no regime elástico quando σ_cr ≤ σ_p.','tensao'],
['τ','Tensão de Cisalhamento','τ = VQ/(I_x·b) ou Tc/J','Pa (N/m²)','MPa','Tensão paralela à seção (Jourawski na flexão ou torção em eixos).','tensao'],
['ε','Deformação Específica Linear','ε = ΔL / L = σ / E','adimensional','με (10⁻⁶)','Variação relativa de comprimento; 1 με = 10⁻⁶ m/m.','tensao'],
['φ','Ângulo de Torção','φ = T·L / (J·G)','rad','° (graus)','Giro relativo entre extremidades do eixo (1 rad = 57,3°).','tensao'],
['θ','Rotação / Inclinação','θ = dy / dx','rad','mrad / °','Inclinação da linha elástica ou ângulo do plano no Círculo de Mohr.','tensao'],
['δ, y, u','Deslocamento / Flecha','EI·y\'\' = M(x)','m','mm','Deslocamento transversal da viga ou deslocamento da mola (1 m = 10³ mm).','tensao'],
['ρ, Δ','Recalque / Deslocamento Lateral','ΔM_A = 3·EI·ρ / L²','m','mm','Recalque imposto em apoio (ρ) ou deslocamento de andar em pórtico (Δ).','tensao'],
['E','Módulo de Elasticidade (Young)','E = σ / ε','Pa (N/m²)','GPa','Rigidez do material à tração/compressão (Aço ≈ 200 GPa; Concreto ≈ 24–32 GPa).','hiper'],
['G','Módulo de Cisalhamento','G = E / [2(1 + ν)]','Pa (N/m²)','GPa','Rigidez do material à torção/cisalhamento.','hiper'],
['ν','Coeficiente de Poisson','ν = −ε_trans / ε_long','adimensional','—','Relação entre deformação lateral e longitudinal (Aço: 0,30; Concreto: 0,20).','hiper'],
['γ','Peso Específico do Material','γ = P / Vol = ρ_m · g','N/m³','kN/m³','Peso por unidade de volume (Concreto armado: 25 kN/m³; Aço: 78,5 kN/m³).','hiper'],
['EI, EA','Rigidez à Flexão e Axial','EI = E·I_x | EA = E·A','N·m² / N','kN·m² / kN','Produtos que governam flechas (M/EI) e alongamentos (N/EA).','hiper'],
['K, L_e, λ','Fator K, Comp. Efetivo e Esbeltez','L_e = K·L ; λ = L_e / r','— / m / —','— / m / —','Flambagem de Euler: define a carga crítica P_cr = π²·E·I_min / L_e².','hiper'],
['k','Constante de Mola (Apoio Elástico)','k = X_mola / u','N/m','kN/m','Força necessária para deformar o apoio elástico em 1 metro.','hiper'],
['δ_10, f_11','Deslocamento e Flexibilidade (MF)','δ_10 + f_11·X_1 = 0','m / m·N⁻¹','m / m·kN⁻¹','Método das Forças: compatibilidade via integral ∫ M·M̄ / EI dx.','hiper'],
['X_1','Incógnita Hiperestática','X_1 = −δ_10 / f_11','N ou N·m','kN ou kN·m','Reação ou momento redundante liberado no Sistema Principal.','hiper'],
['FD, FT','Fator de Distribuição / Transmissão','FD = k / Σk ; FT = 0,5','adimensional','—','Processo de Cross: distribui (−ΔM)·FD e transmite 50% ao extremo engastado.','hiper']
];

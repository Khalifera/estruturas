// Laboratório Livre — Renderização SVG & Inspetor Lateral
function renderLabChips(){
const wrap=$('labChips');if(!wrap)return;
const chips=[];
LAB.supports.forEach(s=>{
const on=LAB.sel&&LAB.sel.k==='s'&&LAB.sel.id===s.id;
const lbl=s.type==='mola'?`Mola k=${s.k||5000} @ ${s.x.toFixed(1)}m`:`${s.type[0].toUpperCase()+s.type.slice(1)} @ ${s.x.toFixed(1)}m`;
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('s',${s.id})">${lbl}</button>`);
});
LAB.columns.forEach(c=>{
const on=LAB.sel&&LAB.sel.k==='c'&&LAB.sel.id===c.id;
const ct=c.type==='eng'?'Eng':c.type==='pino'?'Pino':'Biela';
const wt=Math.abs(c.w||0)>1e-3?` w=${c.w}`:'';
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('c',${c.id})">Pilar(${ct}) h=${c.h}m${wt} @ ${c.x.toFixed(1)}m</button>`);
});
LAB.hinges.forEach(h=>{
const on=LAB.sel&&LAB.sel.k==='h'&&LAB.sel.id===h.id;
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('h',${h.id})">Rótula @ ${h.x.toFixed(1)}m</button>`);
});
LAB.forces.forEach(f=>{
const on=LAB.sel&&LAB.sel.k==='p'&&LAB.sel.id===f.id;
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('p',${f.id})">P=${f.P}kN @ ${f.x.toFixed(1)}m</button>`);
});
LAB.dists.forEach(d=>{
const on=LAB.sel&&LAB.sel.k==='q'&&LAB.sel.id===d.id;
const lbl=Math.abs(d.q1-d.q2)<1e-3?`${d.q1}`:`${d.q1}→${d.q2}`;
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('q',${d.id})">q=${lbl} [${d.x1.toFixed(1)}–${d.x2.toFixed(1)}m]</button>`);
});
LAB.moments.forEach(m=>{
const on=LAB.sel&&LAB.sel.k==='m'&&LAB.sel.id===m.id;
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('m',${m.id})">M=${m.M>0?'+':''}${m.M} @ ${m.x.toFixed(1)}m</button>`);
});
wrap.innerHTML=chips.length?chips.join(''):'<span style="font-size:12px;color:var(--mt)">Viga vazia — use a barra acima do desenho.</span>';
}
function renderLabSide(){
const w=$('m1F');if(!w)return;
const it=getLabItem(LAB.sel);
let insp='';
if(it){
const k=LAB.sel.k;
if(k==='s'){
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>${it.type==='mola'?'Apoio Elástico (Mola k)':'Apoio Selecionado'}</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label>Posição x (m)<input id="lsX" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x}" oninput="updLabSelField()"/></label>
<label>Tipo<select id="lsT" onchange="updLabSelField(true)"><option value="pino" ${it.type==='pino'?'selected':''}>Pino (2º gên.)</option><option value="rolete" ${it.type==='rolete'?'selected':''}>Rolete (1º gên.)</option><option value="engaste" ${it.type==='engaste'?'selected':''}>Engaste (3º gên.)</option><option value="mola" ${it.type==='mola'?'selected':''}>Mola Elástica (k)</option></select></label>
${it.type==='mola'?`<label class="ctrl-full">Rigidez da Mola k (kN/m)<input id="lsK" type="number" step="500" min="10" value="${it.k||5000}" oninput="updLabSelField()"/></label>`:''}
</div></div>`;
}else if(k==='c'){
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>Pilar de Apoio</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label>Posição x (m)<input id="lsX" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x}" oninput="updLabSelField()"/></label>
<label>Altura h (m)<input id="lsCH" type="number" step="0.5" min="1" max="12" value="${it.h||3}" oninput="updLabSelField()"/></label>
<label class="ctrl-full">Vínculo do Pilar<select id="lsCT" onchange="updLabSelField()"><option value="pino" ${it.type==='pino'?'selected':''}>Base Rotulada (Pino + Nó Rígido)</option><option value="eng" ${it.type==='eng'?'selected':''}>Base Engastada (Engaste + Nó Rígido)</option><option value="biela" ${it.type==='biela'?'selected':''}>Biela / Biarticulado</option></select></label>
<label>Força H topo (kN)<input id="lsCHf" type="number" step="2" value="${it.H||0}" oninput="updLabSelField()"/></label>
<label>Vento w (kN/m)<input id="lsCW" type="number" step="1" value="${it.w||0}" oninput="updLabSelField()"/></label>
<label class="ctrl-full">Rigidez EI_p (kN·m²)<input id="lsCEI" type="number" step="5000" min="100" value="${it.EIp||30000}" oninput="updLabSelField()"/></label>
</div></div>`;
}else if(k==='h'){
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>Rótula Interna (M = 0)</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label class="ctrl-full">Posição x_R (m)<input id="lsX" type="number" step="${LAB.snap}" min="${LAB.snap}" max="${(LAB.L-LAB.snap).toFixed(2)}" value="${it.x}" oninput="updLabSelField()"/></label></div></div>`;
}else if(k==='p'){
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>Força Pontual P</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label>Posição x (m)<input id="lsX" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x}" oninput="updLabSelField()"/></label>
<label>Valor P (kN, +↓)<input id="lsP" type="number" step="2" value="${it.P}" oninput="updLabSelField()"/></label></div></div>`;
}else if(k==='m'){
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>Momento M₀</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label>Posição x (m)<input id="lsX" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x}" oninput="updLabSelField()"/></label>
<label>Valor M₀ (kN·m)<input id="lsM" type="number" step="5" value="${it.M}" oninput="updLabSelField()"/></label></div></div>`;
}else if(k==='q'){
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>Carga Distribuída q</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label>Início x₁ (m)<input id="lsX1" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x1}" oninput="updLabSelField()"/></label>
<label>Fim x₂ (m)<input id="lsX2" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x2}" oninput="updLabSelField()"/></label>
<label>q₁ esq. (kN/m)<input id="lsQ1" type="number" step="1" value="${it.q1}" oninput="updLabSelField()"/></label>
<label>q₂ dir. (kN/m)<input id="lsQ2" type="number" step="1" value="${it.q2}" oninput="updLabSelField()"/></label></div></div>`;
}
}
const nTot=LAB.supports.length+LAB.columns.length+LAB.hinges.length+LAB.forces.length+LAB.dists.length+LAB.moments.length;
w.innerHTML=`${insp}
<details class="grp" open><summary>Viga &amp; Grade</summary><div class="grp-body">
<label>Comprimento L (m)<input id="lbL" type="number" step="0.5" min="2" max="30" value="${LAB.L}" onchange="updLabCfg()"/></label>
<label>Snap (grade)<select id="lbSnap" onchange="updLabCfg()"><option value="0.5" ${LAB.snap===0.5?'selected':''}>0,50 m</option><option value="0.25" ${LAB.snap===0.25?'selected':''}>0,25 m</option><option value="0.1" ${LAB.snap===0.1?'selected':''}>0,10 m</option></select></label>
<label class="ctrl-full">Rigidez EI (kN·m²)<input id="lbEI" type="number" step="5000" min="100" value="${LAB.EI}" onchange="updLabCfg()"/></label>
<div class="ctrl-actions"><button type="button" class="bp" onclick="revealLabAll()">Calcular</button><button type="button" class="ba" onclick="startLabSelfTest()">Modo Treino</button></div>
</div></details>
<details class="grp" open><summary>Desafios do Módulo 1 (7 Assuntos)</summary><div class="grp-body" style="grid-template-columns:1fr 1fr">
<button type="button" class="bs" onclick="labChallenge('m1_1')">1. Balanço &amp; DCL</button>
<button type="button" class="bs" onclick="labChallenge('m1_2')">2. Duas Cargas P</button>
<button type="button" class="bs" onclick="labChallenge('m1_3')">3. Corte x = 2 m</button>
<button type="button" class="bs" onclick="labChallenge('m1_4')">4. Área q + P</button>
<button type="button" class="bs" onclick="labChallenge('m1_5')">5. Triangular</button>
<button type="button" class="bs" onclick="labChallenge('m1_6')">6. Momento M₀</button>
<button type="button" class="bs ctrl-full" onclick="labChallenge('m1_7')">7. Balanço + Superposição</button>
</div></details>
<details class="grp"><summary>Modelos Prontos</summary><div class="grp-body" style="grid-template-columns:1fr 1fr">
<button type="button" class="bs" onclick="labPreset('biap')">Biapoiada</button>
<button type="button" class="bs" onclick="labPreset('bal')">Balanço</button>
<button type="button" class="bs" onclick="labPreset('pilar_pino')">Pilar(Pino)+Rol.</button>
<button type="button" class="bs" onclick="labPreset('pilar_eng')">Pilar(Eng)+Rol.</button>
<button type="button" class="bs" onclick="labPreset('pilar_vento')">Pilar c/ Vento</button>
<button type="button" class="bs" onclick="labPreset('gerber')">Viga Gerber</button>
<button type="button" class="bs" onclick="labPreset('mola')">Apoio Mola k</button>
<button type="button" class="bs" onclick="labPreset('cont2')">Contínua 2v</button>
<button type="button" class="bs" onclick="labPreset('cont3')">Contínua 3v</button>
<button type="button" class="bs" style="color:var(--dg)" onclick="labPreset('clear')">Limpar Cargas</button>
</div></details>
<details class="grp"><summary>Elementos na Viga (${nTot})</summary><div class="grp-body" style="display:block"><div id="labChips" class="lab-chips"></div></div></details>`;
renderLabChips();
}
function drawLabSvg(sol){
const svg=$('mainSvg');if(!svg)return;
const L=LAB.L,yB=LAB_YB,x0=LAB_X0,x1=LAB_X1;
const isSel=(k,id)=>LAB.sel&&LAB.sel.k===k&&LAB.sel.id===id;
let out=S.txt(16,18,`L = ${L.toFixed(1)} m  •  EI = ${LAB.EI.toLocaleString('pt-BR')} kN·m²`,'#94a3b8',10.5,'start',600);
const stepTick=L<=10?1:(L<=20?2:4);
for(let xm=0;xm<=L+1e-4;xm+=stepTick){
const px=labToPx(Math.min(L,xm));
out+=S.ln(px,yB-5,px,yB+5,'#475569',1.2)+S.txt(px,286,`${+xm.toFixed(1)}m`,'#64748b',9.6);
}
const maxQ=Math.max(1,...LAB.dists.map(d=>Math.max(Math.abs(d.q1),Math.abs(d.q2))));
LAB.dists.forEach(d=>{
const px1=labToPx(d.x1),px2=labToPx(d.x2),sel=isSel('q',d.id);
const h1=Math.max(10,Math.min(54,(Math.abs(d.q1)/maxQ)*46)),h2=Math.max(10,Math.min(54,(Math.abs(d.q2)/maxQ)*46));
const s1=d.q1>=0?-h1:h1,s2=d.q2>=0?-h2:h2;
const col=sel?'#fde68a':'#38bdf8';
out+=`<g data-lab="q-body" data-id="${d.id}" class="lab-drag-all">`;
out+=`<polygon points="${px1.toFixed(1)},${yB} ${px2.toFixed(1)},${yB} ${px2.toFixed(1)},${(yB+s2).toFixed(1)} ${px1.toFixed(1)},${(yB+s1).toFixed(1)}" fill="${sel?'rgba(253,230,138,.20)':'rgba(56,189,248,.16)'}" stroke="${col}" stroke-width="${sel?2.2:1.5}"/>`;
const nArr=Math.max(3,Math.min(12,Math.round((px2-px1)/36)));
for(let i=0;i<=nArr;i++){
const f=i/nArr,xi=px1+f*(px2-px1),si=s1+f*(s2-s1);
if(Math.abs(si)>8)out+=S.arr(xi,yB+si,xi,yB+(si<0?-3:3),col,1.3);
}
const qlbl=Math.abs(d.q1-d.q2)<1e-3?`q=${d.q1} kN/m`:`q=${d.q1}→${d.q2} kN/m`;
out+=S.txt((px1+px2)/2,yB+Math.min(s1,s2)-8,qlbl,col,10.5)+`</g>`;
out+=`<line data-lab="q-x1" data-id="${d.id}" class="lab-drag" x1="${px1.toFixed(1)}" y1="${(yB+s1).toFixed(1)}" x2="${px1.toFixed(1)}" y2="${yB}" stroke="transparent" stroke-width="12"/>`;
out+=`<line data-lab="q-x2" data-id="${d.id}" class="lab-drag" x1="${px2.toFixed(1)}" y1="${(yB+s2).toFixed(1)}" x2="${px2.toFixed(1)}" y2="${yB}" stroke="transparent" stroke-width="12"/>`;
out+=`<circle data-lab="q-q1" data-id="${d.id}" class="lab-drag-v" cx="${px1.toFixed(1)}" cy="${(yB+s1).toFixed(1)}" r="${sel?5.5:4}" fill="${col}" stroke="#0c0e12" stroke-width="1.5"/>`;
out+=`<circle data-lab="q-q2" data-id="${d.id}" class="lab-drag-v" cx="${px2.toFixed(1)}" cy="${(yB+s2).toFixed(1)}" r="${sel?5.5:4}" fill="${col}" stroke="#0c0e12" stroke-width="1.5"/>`;
});
LAB.columns.forEach(c=>{
const px=labToPx(c.x),sel=isSel('c',c.id),colH=Math.max(48,Math.min(92,c.h*20)),yBot=yB+colH;
const strokeC=sel?'#fde68a':'#c084fc';
out+=`<g data-lab="c" data-id="${c.id}" class="lab-drag">`;
if(sel)out+=`<rect x="${(px-18).toFixed(1)}" y="${yB-8}" width="36" height="${colH+30}" rx="6" fill="rgba(192,132,252,.12)" stroke="#fde68a" stroke-width="1.5" stroke-dasharray="4 3"/>`;
out+=`<rect x="${(px-16).toFixed(1)}" y="${yB}" width="32" height="${colH+24}" fill="transparent"/>`;
if(Math.abs(c.w||0)>1e-3){
const dir=c.w>0?1:-1,bw=26,xStart=dir>0?(px-bw-4):(px+4),xEdge=dir>0?(px-bw-4):(px+bw+4);
out+=`<rect x="${xStart.toFixed(1)}" y="${(yB+4).toFixed(1)}" width="${bw}" height="${(colH-8).toFixed(1)}" fill="rgba(56,189,248,.16)" stroke="#38bdf8" stroke-width="1.2"/>`;
const nW=4;
for(let i=0;i<=nW;i++){
const yi=yB+6+(i/nW)*(colH-12);
out+=S.arr(xEdge,yi,px-dir*4,yi,'#38bdf8',1.35);
}
out+=S.txt(xEdge-dir*4,yB+colH*0.5+3,`w=${c.w}`,'#38bdf8',9.2,dir>0?'end':'start');
}
out+=S.ln(px,yB,px,yBot,strokeC,5.5);
if(c.type==='biela'){
out+=`<circle cx="${px.toFixed(1)}" cy="${(yB+5).toFixed(1)}" r="4.8" fill="#0d1320" stroke="${strokeC}" stroke-width="2.2"/>`;
out+=S.sup(px,yBot,'pino');
}else if(c.type==='pino'){
out+=`<rect x="${(px-5).toFixed(1)}" y="${(yB-5).toFixed(1)}" width="10" height="10" fill="${strokeC}"/>`;
out+=S.sup(px,yBot,'pino');
}else{
out+=`<rect x="${(px-5).toFixed(1)}" y="${(yB-5).toFixed(1)}" width="10" height="10" fill="${strokeC}"/>`;
out+=S.sup(px,yBot,'eng_h');
}
if(Math.abs(c.H||0)>1e-3){
const dir=c.H>0?1:-1;
out+=S.arr(px-dir*48,yB,px-dir*9,yB,'#38bdf8',2.4)+S.txt(px-dir*28,yB-10,`H=${c.H}kN`,'#38bdf8',9.6);
}
const lblSide=(c.w||0)<0?-14:14;
out+=S.txt(px+lblSide,yB+colH*0.52,`h=${c.h}m`,strokeC,9.5,lblSide>0?'start':'end');
out+=`</g>`;
});
out+=S.ln(x0,yB,x1,yB,'#e6edf7',6);
out+=`<circle data-lab="beam-end" cx="${x1}" cy="${yB}" r="6" fill="#38bdf8" stroke="#0c0e12" stroke-width="1.5" class="lab-drag" title="Arraste para mudar L"/>`;
LAB.supports.forEach(s=>{
const px=labToPx(s.x),sel=isSel('s',s.id);
out+=`<g data-lab="s" data-id="${s.id}" class="lab-drag">`;
if(sel)out+=`<circle cx="${px.toFixed(1)}" cy="${yB+12}" r="24" fill="rgba(56,189,248,.14)" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/>`;
out+=`<rect x="${(px-18).toFixed(1)}" y="${yB-24}" width="36" height="62" fill="transparent"/>`;
out+=s.type==='mola'?S.spring(px,yB,32,sel?'#fde68a':'#22c55e'):S.sup(px,yB,s.type);
if(s.type==='mola')out+=S.txt(px+16,yB+20,`k=${s.k||5000}`,sel?'#fde68a':'#22c55e',9.4,'start');
out+=`</g>`;
});
LAB.hinges.forEach(h=>{
const px=labToPx(h.x),sel=isSel('h',h.id),col=sel?'#fde68a':'#22c55e';
out+=`<g data-lab="h" data-id="${h.id}" class="lab-drag">`;
if(sel)out+=`<circle cx="${px.toFixed(1)}" cy="${yB}" r="14" fill="rgba(253,230,138,.14)" stroke="#fde68a" stroke-width="1.6" stroke-dasharray="3 2"/>`;
out+=`<circle cx="${px.toFixed(1)}" cy="${yB}" r="16" fill="transparent"/>`;
out+=`<circle cx="${px.toFixed(1)}" cy="${yB}" r="6.2" fill="#0d1320" stroke="${col}" stroke-width="2.6"/>`;
out+=S.txt(px,yB-13,'R (M=0)',col,9.8)+`</g>`;
});
const maxP=Math.max(10,...LAB.forces.map(f=>Math.abs(f.P)));
LAB.forces.forEach(f=>{
const px=labToPx(f.x),sel=isSel('p',f.id),col=sel?'#fde68a':'#f59e0b';
const len=Math.max(30,Math.min(78,(Math.abs(f.P)/maxP)*66));
const yTail=f.P>=0?(yB-len):(yB+len),yTip=f.P>=0?(yB-5):(yB+5);
out+=`<g data-lab="p-x" data-id="${f.id}" class="lab-drag">`;
out+=`<rect x="${(px-14).toFixed(1)}" y="${Math.min(yTail,yTip).toFixed(1)}" width="28" height="${Math.abs(yTail-yTip).toFixed(1)}" fill="transparent"/>`;
out+=S.arr(px,yTail,px,yTip,col,sel?3.2:2.6)+S.txt(px,f.P>=0?yTail-10:yTail+15,`P=${f.P}kN`,col,10.5)+`</g>`;
out+=`<circle data-lab="p-val" data-id="${f.id}" class="lab-drag-v" cx="${px.toFixed(1)}" cy="${yTail.toFixed(1)}" r="${sel?5.5:4.2}" fill="${col}" stroke="#0c0e12" stroke-width="1.5"/>`;
});
LAB.moments.forEach(m=>{
const px=labToPx(m.x),sel=isSel('m',m.id),col=sel?'#fde68a':'#f43f5e';
out+=`<g data-lab="m" data-id="${m.id}" class="lab-drag">`;
out+=`<circle cx="${px.toFixed(1)}" cy="${yB}" r="22" fill="transparent"/>`;
out+=S.mom(px,yB,m.M,col)+S.txt(px,yB-24,`M₀=${m.M>0?'+':''}${m.M}`,col,10.5)+`</g>`;
});
if(sol&&sol.ok&&!LAB_CHALLENGE){
sol.reacs.forEach(r=>{
const px=labToPx(r.x);
if(r.isColOnly){
const cr=sol.colRes.find(c=>Math.abs(c.x-r.x)<1e-3);
const colH=cr?Math.max(48,Math.min(92,cr.h*20)):60;
const yLbl=yB+colH+32;
const mTxt=cr&&Math.abs(cr.Mtop)>0.05?` | Mnó=${cr.Mtop.toFixed(1)}`:'';
out+=S.txt(px,yLbl,`N=${(-r.Ry).toFixed(1)}${mTxt}`,'#22c55e',9.4);
}else{
const ryTxt=r.isSpringOnly?`X=${r.Ry.toFixed(1)}`:`R=${r.Ry.toFixed(1)}`;
const rmTxt=r.hasEng&&Math.abs(r.Rm)>0.05?` | M=${(-r.Rm).toFixed(1)}`:'';
const uTxt=r.isSpringOnly?` (u=${r.uMm.toFixed(1)}mm)`:'';
out+=S.txt(px,yB+44,ryTxt+rmTxt+uTxt,'#22c55e',9.6);
}
});
}
svg.innerHTML=out;
}

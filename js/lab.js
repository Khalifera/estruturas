let LAB={
L:8,EI:30000,snap:0.5,tool:'select',sel:null,nextId:20,
supports:[{id:1,x:0,type:'pino'},{id:2,x:8,type:'rolete'}],
columns:[],
hinges:[],
forces:[{id:3,x:3,P:24}],
moments:[],
dists:[{id:4,x1:0,x2:8,q1:6,q2:6}]
};
let LAB_DRAG=null,LAB_LAST_SOL=null;
const LAB_X0=74,LAB_X1=686,LAB_YB=142;
const labSnap=v=>Math.round(v/LAB.snap)*LAB.snap;
const labClamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const labToPx=x=>LAB_X0+(x/LAB.L)*(LAB_X1-LAB_X0);
const labFromPx=px=>labClamp(((px-LAB_X0)/(LAB_X1-LAB_X0))*LAB.L,0,LAB.L);
function setLabUi(on){
const bar=$('labBar'),svg=$('mainSvg');
if(bar)bar.style.display=on?'flex':'none';
if(svg){
svg.classList.toggle('lab-svg',on);
svg.classList.toggle('mode-add',on&&LAB.tool!=='select');
svg.setAttribute('viewBox',on?'0 0 760 300':'0 0 760 245');
}
}
function openLab(){
mod=1;const m=MODS.find(x=>x.id===1);
renderSide();$('modTag').textContent=m.tag;$('modHeading').textContent=m.title;
renderLessons();setTab('gen');
if($('m1T')){$('m1T').value='lab';rM1();}
togNav(false);
}
function setLabTool(t){
LAB.tool=t;
['select','addP','addQ','addM','addS','addC','addH','addK'].forEach(k=>{const b=$('lt_'+k);if(b)b.classList.toggle('on',k===t);});
const svg=$('mainSvg');if(svg)svg.classList.toggle('mode-add',t!=='select');
}
function labPreset(name){
LAB.sel=null;LAB.nextId=30;LAB.columns=[];LAB.hinges=[];
if(name==='biap'){
LAB.L=8;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:8,type:'rolete'}];
LAB.forces=[{id:3,x:3,P:24}];LAB.moments=[];LAB.dists=[{id:4,x1:0,x2:8,q1:6,q2:6}];
}else if(name==='bal'){
LAB.L=5;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'engaste'}];
LAB.forces=[{id:2,x:5,P:15}];LAB.moments=[];LAB.dists=[{id:3,x1:0,x2:5,q1:4,q2:4}];
}else if(name==='pilar_pino'){
LAB.L=6;LAB.EI=30000;LAB.supports=[{id:1,x:6,type:'rolete'}];
LAB.columns=[{id:2,x:0,h:3,type:'pino',EIp:30000,H:10,w:0}];
LAB.forces=[];LAB.moments=[];LAB.dists=[{id:3,x1:0,x2:6,q1:8,q2:8}];
}else if(name==='pilar_eng'){
LAB.L=6;LAB.EI=30000;LAB.supports=[{id:1,x:6,type:'rolete'}];
LAB.columns=[{id:2,x:0,h:3,type:'eng',EIp:30000,H:0,w:0}];
LAB.forces=[];LAB.moments=[];LAB.dists=[{id:3,x1:0,x2:6,q1:10,q2:10}];
}else if(name==='pilar_vento'){
LAB.L=6;LAB.EI=30000;LAB.supports=[{id:1,x:6,type:'rolete'}];
LAB.columns=[{id:2,x:0,h:4,type:'eng',EIp:30000,H:0,w:5}];
LAB.forces=[];LAB.moments=[];LAB.dists=[{id:3,x1:0,x2:6,q1:6,q2:6}];
}else if(name==='gerber'){
LAB.L=10;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:6,type:'rolete'},{id:3,x:10,type:'rolete'}];
LAB.hinges=[{id:4,x:4}];
LAB.forces=[{id:5,x:2,P:12}];LAB.moments=[];
LAB.dists=[{id:6,x1:0,x2:4,q1:2,q2:2},{id:7,x1:4,x2:10,q1:4,q2:4}];
}else if(name==='mola'){
LAB.L=8;LAB.EI=60000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:4,type:'mola',k:5000},{id:3,x:8,type:'rolete'}];
LAB.forces=[];LAB.moments=[];
LAB.dists=[{id:4,x1:0,x2:8,q1:10,q2:10}];
}else if(name==='cont2'){
LAB.L=10;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:5,type:'rolete'},{id:3,x:10,type:'rolete'}];
LAB.forces=[{id:4,x:2.5,P:20}];LAB.moments=[];LAB.dists=[{id:5,x1:5,x2:10,q1:10,q2:10}];
}else if(name==='cont3'){
LAB.L=12;LAB.EI=60000;LAB.supports=[{id:1,x:0,type:'engaste'},{id:2,x:4,type:'rolete'},{id:3,x:8,type:'rolete'},{id:4,x:12,type:'engaste'}];
LAB.forces=[];LAB.moments=[];LAB.dists=[{id:5,x1:0,x2:4,q1:12,q2:12},{id:6,x1:4,x2:8,q1:16,q2:16},{id:7,x1:8,x2:12,q1:8,q2:8}];
}else if(name==='clear'){
LAB.forces=[];LAB.moments=[];LAB.dists=[];
LAB.columns.forEach(c=>{c.H=0;c.w=0;});
}
setLabTool('select');renderLabSide();solveLab();
}
function getLabItem(sel){
if(!sel)return null;
const arr=sel.k==='s'?LAB.supports:sel.k==='c'?LAB.columns:sel.k==='h'?LAB.hinges:sel.k==='p'?LAB.forces:sel.k==='m'?LAB.moments:LAB.dists;
return arr.find(o=>o.id===sel.id)||null;
}
function delLabSel(){
if(!LAB.sel)return;
const {k,id}=LAB.sel;
if(k==='s')LAB.supports=LAB.supports.filter(o=>o.id!==id);
else if(k==='c')LAB.columns=LAB.columns.filter(o=>o.id!==id);
else if(k==='h')LAB.hinges=LAB.hinges.filter(o=>o.id!==id);
else if(k==='p')LAB.forces=LAB.forces.filter(o=>o.id!==id);
else if(k==='m')LAB.moments=LAB.moments.filter(o=>o.id!==id);
else if(k==='q')LAB.dists=LAB.dists.filter(o=>o.id!==id);
LAB.sel=null;renderLabSide();solveLab();
}
function selLab(k,id){LAB.sel={k,id};renderLabSide();solveLab();}
function updLabCfg(){
const nL=labClamp(num('lbL',8),2,30);
LAB.L=nL;LAB.EI=Math.max(100,num('lbEI',30000));LAB.snap=parseFloat($('lbSnap')?.value||'0.5');
LAB.supports.forEach(s=>s.x=labClamp(s.x,0,nL));
LAB.columns.forEach(c=>c.x=labClamp(c.x,0,nL));
LAB.hinges.forEach(h=>h.x=labClamp(h.x,LAB.snap,nL-LAB.snap));
LAB.forces.forEach(f=>f.x=labClamp(f.x,0,nL));
LAB.moments.forEach(m=>m.x=labClamp(m.x,0,nL));
LAB.dists.forEach(d=>{d.x1=labClamp(d.x1,0,nL);d.x2=labClamp(d.x2,0,nL);if(d.x2<d.x1){const t=d.x1;d.x1=d.x2;d.x2=t;}});
renderLabSide();solveLab();
}
function updLabSelField(rerenderSide=false){
const it=getLabItem(LAB.sel);if(!it)return;
const k=LAB.sel.k;
if(k==='s'){
const prevT=it.type;
it.x=labClamp(num('lsX',it.x),0,LAB.L);
it.type=$('lsT').value;
if(it.type==='mola')it.k=Math.max(1,num('lsK',it.k||5000));
if(prevT!==it.type)rerenderSide=true;
}else if(k==='c'){
it.x=labClamp(num('lsX',it.x),0,LAB.L);
it.type=$('lsCT').value;
it.h=labClamp(num('lsCH',it.h||3),1,12);
it.EIp=Math.max(100,num('lsCEI',it.EIp||30000));
it.H=num('lsCHf',it.H||0);
it.w=num('lsCW',it.w||0);
}else if(k==='h'){
it.x=labClamp(num('lsX',it.x),LAB.snap,LAB.L-LAB.snap);
}else if(k==='p'){it.x=labClamp(num('lsX',it.x),0,LAB.L);it.P=num('lsP',it.P);}
else if(k==='m'){it.x=labClamp(num('lsX',it.x),0,LAB.L);it.M=num('lsM',it.M);}
else if(k==='q'){
let a=labClamp(num('lsX1',it.x1),0,LAB.L),b=labClamp(num('lsX2',it.x2),0,LAB.L);
if(b<a){const t=a;a=b;b=t;}
if(b-a<0.1)b=Math.min(LAB.L,a+0.5);
it.x1=a;it.x2=b;it.q1=num('lsQ1',it.q1);it.q2=num('lsQ2',it.q2);
}
solveLab();
if(rerenderSide)renderLabSide();else renderLabChips();
}
function renderLabChips(){
const wrap=$('labChips');if(!wrap)return;
const chips=[];
LAB.supports.forEach(s=>{
const on=LAB.sel&&LAB.sel.k==='s'&&LAB.sel.id===s.id;
const lbl=s.type==='mola'?`〰 Mola k=${s.k||5000} @ ${s.x.toFixed(1)}m`:`△ ${s.type[0].toUpperCase()+s.type.slice(1)} @ ${s.x.toFixed(1)}m`;
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('s',${s.id})">${lbl}</button>`);
});
LAB.columns.forEach(c=>{
const on=LAB.sel&&LAB.sel.k==='c'&&LAB.sel.id===c.id;
const ct=c.type==='eng'?'Eng':c.type==='pino'?'Pino':'Biela';
const wt=Math.abs(c.w||0)>1e-3?` w=${c.w}`:'';
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('c',${c.id})">▮ Pilar(${ct}) h=${c.h}m${wt} @ ${c.x.toFixed(1)}m</button>`);
});
LAB.hinges.forEach(h=>{
const on=LAB.sel&&LAB.sel.k==='h'&&LAB.sel.id===h.id;
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('h',${h.id})">○ Rótula @ ${h.x.toFixed(1)}m</button>`);
});
LAB.forces.forEach(f=>{
const on=LAB.sel&&LAB.sel.k==='p'&&LAB.sel.id===f.id;
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('p',${f.id})">⬇ P=${f.P}kN @ ${f.x.toFixed(1)}m</button>`);
});
LAB.dists.forEach(d=>{
const on=LAB.sel&&LAB.sel.k==='q'&&LAB.sel.id===d.id;
const lbl=Math.abs(d.q1-d.q2)<1e-3?`${d.q1}`:`${d.q1}→${d.q2}`;
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('q',${d.id})">▬ q=${lbl} [${d.x1.toFixed(1)}–${d.x2.toFixed(1)}m]</button>`);
});
LAB.moments.forEach(m=>{
const on=LAB.sel&&LAB.sel.k==='m'&&LAB.sel.id===m.id;
chips.push(`<button type="button" class="lab-chip ${on?'on':''}" onclick="selLab('m',${m.id})">↻ M=${m.M>0?'+':''}${m.M} @ ${m.x.toFixed(1)}m</button>`);
});
wrap.innerHTML=chips.length?chips.join(''):'<span style="font-size:12px;color:var(--mt)">Viga vazia — use os botões acima do desenho.</span>';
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
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>Pilar de Apoio Selecionado</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label>Posição x (m)<input id="lsX" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x}" oninput="updLabSelField()"/></label>
<label>Altura h (m)<input id="lsCH" type="number" step="0.5" min="1" max="12" value="${it.h||3}" oninput="updLabSelField()"/></label>
<label class="ctrl-full">Vínculo do Pilar<select id="lsCT" onchange="updLabSelField()"><option value="pino" ${it.type==='pino'?'selected':''}>Base Rotulada (Pino + Nó Rígido)</option><option value="eng" ${it.type==='eng'?'selected':''}>Base Engastada (Engaste + Nó Rígido)</option><option value="biela" ${it.type==='biela'?'selected':''}>Biela / Biarticulado (Rótula Topo+Base)</option></select></label>
<label>Força H topo (kN, →+)<input id="lsCHf" type="number" step="2" value="${it.H||0}" oninput="updLabSelField()"/></label>
<label>Carga lat. w (kN/m, →+)<input id="lsCW" type="number" step="1" value="${it.w||0}" oninput="updLabSelField()"/></label>
<label class="ctrl-full">Rigidez EI_p do Pilar (kN·m²)<input id="lsCEI" type="number" step="5000" min="100" value="${it.EIp||30000}" oninput="updLabSelField()"/></label>
</div></div>`;
}else if(k==='h'){
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>Rótula Interna (M = 0)</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label class="ctrl-full">Posição x_R (m)<input id="lsX" type="number" step="${LAB.snap}" min="${LAB.snap}" max="${(LAB.L-LAB.snap).toFixed(2)}" value="${it.x}" oninput="updLabSelField()"/></label></div></div>`;
}else if(k==='p'){
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>Força Pontual P</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label>Posição x (m)<input id="lsX" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x}" oninput="updLabSelField()"/></label>
<label>Valor P (kN, +↓)<input id="lsP" type="number" step="2" value="${it.P}" oninput="updLabSelField()"/></label></div></div>`;
}else if(k==='m'){
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>Momento Concentrado M₀</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label>Posição x (m)<input id="lsX" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x}" oninput="updLabSelField()"/></label>
<label>Valor M₀ (kN·m, +hor.)<input id="lsM" type="number" step="5" value="${it.M}" oninput="updLabSelField()"/></label></div></div>`;
}else if(k==='q'){
insp=`<div class="lab-insp"><div class="lab-insp-hd"><span>Carga Distribuída q</span><button type="button" class="lab-btn dg" style="padding:3px 7px" onclick="delLabSel()">Remover</button></div>
<div class="ctrl-grid"><label>Início x₁ (m)<input id="lsX1" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x1}" oninput="updLabSelField()"/></label>
<label>Fim x₂ (m)<input id="lsX2" type="number" step="${LAB.snap}" min="0" max="${LAB.L}" value="${it.x2}" oninput="updLabSelField()"/></label>
<label>q₁ esq. (kN/m)<input id="lsQ1" type="number" step="1" value="${it.q1}" oninput="updLabSelField()"/></label>
<label>q₂ dir. (kN/m)<input id="lsQ2" type="number" step="1" value="${it.q2}" oninput="updLabSelField()"/></label></div></div>`;
}
}else{
insp=`<div class="tip-box" style="padding:9px 11px"><b>Dica:</b> clique em qualquer apoio, pilar, rótula, mola ou carga na viga para editar valores exatos (incluindo carga lateral <b>w</b> no pilar), ou arraste direto com o mouse!</div>`;
}
w.innerHTML=`<details class="grp" open><summary>Viga &amp; Grade</summary><div class="grp-body">
<label>Comprimento L (m)<input id="lbL" type="number" step="0.5" min="2" max="30" value="${LAB.L}" onchange="updLabCfg()"/></label>
<label>Snap (grade)<select id="lbSnap" onchange="updLabCfg()"><option value="0.5" ${LAB.snap===0.5?'selected':''}>0,50 m</option><option value="0.25" ${LAB.snap===0.25?'selected':''}>0,25 m</option><option value="0.1" ${LAB.snap===0.1?'selected':''}>0,10 m</option></select></label>
<label class="ctrl-full">Rigidez EI da Viga (kN·m²)<input id="lbEI" type="number" step="5000" min="100" value="${LAB.EI}" onchange="updLabCfg()"/></label>
</div></details>
<details class="grp" open><summary>Modelos Prontos (1 clique)</summary><div class="grp-body" style="grid-template-columns:1fr 1fr">
<button type="button" class="lab-btn" onclick="labPreset('biap')">Biapoiada</button>
<button type="button" class="lab-btn" onclick="labPreset('bal')">Balanço</button>
<button type="button" class="lab-btn" onclick="labPreset('pilar_pino')">Pilar(Pino)+Rol.</button>
<button type="button" class="lab-btn" onclick="labPreset('pilar_eng')">Pilar(Eng)+Rol.</button>
<button type="button" class="lab-btn" onclick="labPreset('pilar_vento')">Pilar c/ Vento w</button>
<button type="button" class="lab-btn" onclick="labPreset('gerber')">Viga Gerber</button>
<button type="button" class="lab-btn" onclick="labPreset('mola')">Apoio Mola k</button>
<button type="button" class="lab-btn" onclick="labPreset('cont2')">Contínua 2v</button>
<button type="button" class="lab-btn" onclick="labPreset('cont3')">Contínua 3v</button>
<button type="button" class="lab-btn dg" onclick="labPreset('clear')">Limpar Cargas</button>
</div></details>
${insp}
<details class="grp" open><summary>Itens (${LAB.supports.length} apoios • ${LAB.columns.length} pilares • ${LAB.hinges.length} rótulas)</summary><div class="grp-body" style="display:block"><div id="labChips" class="lab-chips"></div></div></details>`;
renderLabChips();
}
function solveLinearSys(A,b){
const n=b.length;
const M=A.map((row,i)=>[...row,b[i]]);
let maxDiag=0;for(let i=0;i<n;i++)maxDiag=Math.max(maxDiag,Math.abs(M[i][i]));
if(maxDiag<1e-12)return null;
for(let col=0;col<n;col++){
let piv=col;
for(let r=col+1;r<n;r++)if(Math.abs(M[r][col])>Math.abs(M[piv][col]))piv=r;
if(Math.abs(M[piv][col])<maxDiag*1e-10)return null;
if(piv!==col){const tmp=M[col];M[col]=M[piv];M[piv]=tmp;}
const div=M[col][col];
for(let c=col;c<=n;c++)M[col][c]/=div;
for(let r=0;r<n;r++){
if(r===col)continue;
const f=M[r][col];
if(Math.abs(f)<1e-15)continue;
for(let c=col;c<=n;c++)M[r][c]-=f*M[col][c];
}
}
return M.map(row=>row[n]);
}
function solveLabDSM(){
const L=LAB.L,EI=LAB.EI;
const rawX=new Set([0,L]);
LAB.supports.forEach(s=>rawX.add(+s.x.toFixed(5)));
LAB.columns.forEach(c=>rawX.add(+c.x.toFixed(5)));
LAB.hinges.forEach(h=>{if(h.x>1e-4&&h.x<L-1e-4)rawX.add(+h.x.toFixed(5));});
LAB.forces.forEach(f=>rawX.add(+f.x.toFixed(5)));
LAB.moments.forEach(m=>rawX.add(+m.x.toFixed(5)));
LAB.dists.forEach(d=>{rawX.add(+d.x1.toFixed(5));rawX.add(+d.x2.toFixed(5));});
const baseNodes=[...rawX].filter(x=>x>=0&&x<=L+1e-6).sort((a,b)=>a-b);
const nodes=[baseNodes[0]];
const maxH=Math.max(0.25,L/24);
for(let i=0;i<baseNodes.length-1;i++){
const a=baseNodes[i],b=baseNodes[i+1],h=b-a;
if(h<1e-5)continue;
const sub=Math.max(1,Math.ceil(h/maxH));
for(let k=1;k<=sub;k++)nodes.push(+(a+(k/sub)*h).toFixed(5));
}
const n=nodes.length;
const findNode=x=>{let bi=0,bd=1e9;for(let i=0;i<n;i++){const d=Math.abs(nodes[i]-x);if(d<bd){bd=d;bi=i;}}return bi;};
const hingeNodes=new Set();
LAB.hinges.forEach(hg=>{
if(hg.x>1e-4&&hg.x<L-1e-4){
const idx=findNode(hg.x);
if(idx>0&&idx<n-1)hingeNodes.add(idx);
}
});
const vDof=[],thLDof=[],thRDof=[];
let curDof=0;
for(let i=0;i<n;i++){
vDof.push(curDof++);
if(hingeNodes.has(i)){
thLDof.push(curDof++);
thRDof.push(curDof++);
}else{
thLDof.push(curDof);
thRDof.push(curDof);
curDof++;
}
}
const uHDof=curDof++;
const ndof=curDof;
const K=Array.from({length:ndof},()=>new Array(ndof).fill(0));
const F=new Array(ndof).fill(0);
for(let i=0;i<n-1;i++){
const xa=nodes[i],xb=nodes[i+1],h=xb-xa;if(h<1e-6)continue;
const xm=0.5*(xa+xb),c=EI/(h*h*h);
const ke=[[12*c,6*h*c,-12*c,6*h*c],[6*h*c,4*h*h*c,-6*h*c,2*h*h*c],[-12*c,-6*h*c,12*c,-6*h*c],[6*h*c,2*h*h*c,-6*h*c,4*h*h*c]];
const df=[vDof[i],thRDof[i],vDof[i+1],thLDof[i+1]];
for(let r=0;r<4;r++)for(let col=0;col<4;col++)K[df[r]][df[col]]+=ke[r][col];
let qa=0,qb=0;
LAB.dists.forEach(d=>{
if(d.x2-d.x1>1e-5&&xm>=d.x1-1e-6&&xm<=d.x2+1e-6){
qa+=d.q1+(d.q2-d.q1)*(xa-d.x1)/(d.x2-d.x1);
qb+=d.q1+(d.q2-d.q1)*(xb-d.x1)/(d.x2-d.x1);
}
});
if(Math.abs(qa)>1e-9||Math.abs(qb)>1e-9){
const dq=qb-qa;
const fe=[-(qa*h/2+3*dq*h/20),-(qa*h*h/12+dq*h*h/30),-(qa*h/2+7*dq*h/20),+(qa*h*h/12+dq*h*h/20)];
for(let r=0;r<4;r++)F[df[r]]+=fe[r];
}
}
LAB.forces.forEach(f=>{const idx=findNode(f.x);F[vDof[idx]]-=f.P;});
LAB.moments.forEach(m=>{const idx=findNode(m.x);F[thRDof[idx]]-=m.M;});
const fixed=new Set(),supNodes=new Map(),springK=new Map(),colNodes=new Map();
let hasBeamHLock=false,hasColH=false;
LAB.supports.forEach(s=>{
const idx=findNode(s.x);
if(!supNodes.has(idx))supNodes.set(idx,[]);
supNodes.get(idx).push(s);
if(s.type==='mola'){
const kv=Math.max(1e-3,Number(s.k)||5000);
K[vDof[idx]][vDof[idx]]+=kv;
springK.set(idx,(springK.get(idx)||0)+kv);
}else{
fixed.add(vDof[idx]);
if(s.type==='pino'||s.type==='engaste')hasBeamHLock=true;
if(s.type==='engaste'){fixed.add(thLDof[idx]);fixed.add(thRDof[idx]);}
}
});
LAB.columns.forEach(col=>{
const idx=findNode(col.x);
if(!colNodes.has(idx))colNodes.set(idx,[]);
colNodes.get(idx).push(col);
fixed.add(vDof[idx]);
const h=Math.max(0.5,Number(col.h)||3),EIp=Math.max(100,Number(col.EIp)||30000);
const Hf=Number(col.H)||0,wl=Number(col.w)||0;
F[uHDof]+=Hf;
const thD=thRDof[idx];
if(col.type==='eng'){
hasColH=true;
const kHH=12*EIp/(h*h*h),kHt=6*EIp/(h*h),ktt=4*EIp/h;
K[uHDof][uHDof]+=kHH;K[uHDof][thD]+=kHt;K[thD][uHDof]+=kHt;K[thD][thD]+=ktt;
if(Math.abs(wl)>1e-9){F[uHDof]+=wl*h/2;F[thD]+=wl*h*h/12;}
}else if(col.type==='pino'){
hasColH=true;
const kHH=3*EIp/(h*h*h),kHt=3*EIp/(h*h),ktt=3*EIp/h;
K[uHDof][uHDof]+=kHH;K[uHDof][thD]+=kHt;K[thD][uHDof]+=kHt;K[thD][thD]+=ktt;
if(Math.abs(wl)>1e-9){F[uHDof]+=5*wl*h/8;F[thD]+=wl*h*h/8;}
}else{
if(Math.abs(wl)>1e-9){F[uHDof]+=wl*h/2;}
}
});
const hasHorizLoad=LAB.columns.some(c=>Math.abs(Number(c.H)||0)>1e-6||Math.abs(Number(c.w)||0)>1e-6);
if(!hasBeamHLock&&!hasColH&&hasHorizLoad)return{ok:false,nodes,reason:'horiz'};
if(hasBeamHLock||!hasColH)fixed.add(uHDof);
const free=[];for(let i=0;i<ndof;i++)if(!fixed.has(i))free.push(i);
const u=new Array(ndof).fill(0);
if(free.length){
const Kf=free.map(r=>free.map(c=>K[r][c]));
const Ff=free.map(r=>F[r]);
const uf=solveLinearSys(Kf,Ff);
if(!uf)return{ok:false,nodes};
free.forEach((dof,i)=>u[dof]=uf[i]);
}
const R=new Array(ndof).fill(0);
for(let r=0;r<ndof;r++){let s=0;for(let c=0;c<ndof;c++)s+=K[r][c]*u[c];R[r]=s-F[r];}
const reacs=[];
const allVNodes=new Set([...supNodes.keys(),...colNodes.keys()]);
allVNodes.forEach(idx=>{
const x=nodes[idx],sList=supNodes.get(idx)||[],cList=colNodes.get(idx)||[];
const isFixedV=fixed.has(vDof[idx]),kSum=springK.get(idx)||0;
const Ry=isFixedV?R[vDof[idx]]:(-kSum*u[vDof[idx]]);
const hasEng=sList.some(s=>s.type==='engaste');
const isSpringOnly=!isFixedV&&kSum>0&&cList.length===0;
const isColOnly=sList.length===0&&cList.length>0;
const Rm=hasEng?(R[thLDof[idx]]+(thRDof[idx]!==thLDof[idx]?R[thRDof[idx]]:0)):0;
reacs.push({x,idx,Ry,Rm,hasEng,isSpringOnly,isColOnly,kSum,uMm:-u[vDof[idx]]*1000,types:[...sList.map(s=>s.type),...cList.map(c=>'pilar('+c.type+')')]});
});
reacs.sort((a,b)=>a.x-b.x);
const colRes=LAB.columns.map(col=>{
const idx=findNode(col.x),h=Math.max(0.5,Number(col.h)||3),EIp=Math.max(100,Number(col.EIp)||30000);
const wl=Number(col.w)||0,uH=u[uHDof],th=u[thRDof[idx]],Ry=R[vDof[idx]];
let Fh=0,Mtop=0,Mbase=0;
if(col.type==='eng'){
Fh=(12*EIp/(h*h*h))*uH+(6*EIp/(h*h))*th-wl*h/2;
Mtop=(6*EIp/(h*h))*uH+(4*EIp/h)*th-wl*h*h/12;
Mbase=(6*EIp/(h*h))*uH+(2*EIp/h)*th+wl*h*h/12;
}else if(col.type==='pino'){
Fh=(3*EIp/(h*h*h))*uH+(3*EIp/(h*h))*th-5*wl*h/8;
Mtop=(3*EIp/(h*h))*uH+(3*EIp/h)*th-wl*h*h/8;
Mbase=0;
}else{
Fh=-wl*h/2;Mtop=0;Mbase=0;
}
const FhBase=-(Fh+wl*h);
return{id:col.id,x:col.x,h,type:col.type,H:Number(col.H)||0,w:wl,N:-Ry,Ry,Fh,FhBase,Mtop,Mbase,uHMm:uH*1000};
});
return{ok:true,nodes,u,R,reacs,colRes,baseNodes,vDof,thLDof,thRDof,hingeNodes,uHMm:u[uHDof]*1000};
}
function drawLabSvg(sol){
const svg=$('mainSvg');if(!svg)return;
const L=LAB.L,yB=LAB_YB,x0=LAB_X0,x1=LAB_X1;
const isSel=(k,id)=>LAB.sel&&LAB.sel.k===k&&LAB.sel.id===id;
let out=S.txt(16,18,`LABORATÓRIO LIVRE v28.3 (PILARES + VENTO w, GERBER & MOLAS k) — L = ${L.toFixed(1)} m • EI = ${LAB.EI.toLocaleString('pt-BR')} kN·m²`,'#38bdf8',10.8,'start',700);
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
if(sol&&sol.ok){
sol.reacs.forEach(r=>{
const px=labToPx(r.x);
if(r.isColOnly){
const cr=sol.colRes.find(c=>Math.abs(c.x-r.x)<1e-3);
const colH=cr?Math.max(48,Math.min(92,cr.h*20)):60;
const yLbl=yB+colH+32;
const mTxt=cr&&Math.abs(cr.Mtop)>0.05?` | M_nó=${cr.Mtop.toFixed(1)}`:'';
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
function solveLab(){
const vm=$('valMsg'),sol=solveLabDSM();
LAB_LAST_SOL=sol;
drawLabSvg(sol);
if(!sol.ok){
vm.className='val-banner er';
vm.textContent=sol.reason==='horiz'?'ESTRUTURA HIPOSTÁTICA HORIZONTAL — Há carga lateral (H ou w), mas nenhum apoio ou pilar trava o deslocamento horizontal (só roletes/molas/bielas). Use Pino, Engaste ou Pilar com nó rígido.':'ESTRUTURA HIPOSTÁTICA / MECANISMO INSTÁVEL — Verifique apoios, pilares e rótulas (em vigas Gerber, cada rótula exige +1 reação externa: r = 3 + nº rótulas).';
setProbe(null);$('shearSvg').innerHTML='';$('momentSvg').innerHTML='';$('extraSvg').style.display='none';
$('ansCrit').innerHTML='';$('ansSteps').innerHTML='';return;
}
const L=LAB.L;
const rSup=LAB.supports.reduce((s,o)=>s+(o.type==='engaste'?3:(o.type==='pino'?2:1)),0);
const rCol=LAB.columns.reduce((s,c)=>s+(c.type==='eng'?3:(c.type==='pino'?2:1)),0);
const rTot=rSup+rCol;
const nH=LAB.hinges.filter(h=>h.x>1e-4&&h.x<L-1e-4).length;
const hasHoriz=LAB.supports.some(s=>s.type==='pino'||s.type==='engaste')||LAB.columns.some(c=>c.type==='pino'||c.type==='eng');
const g=rTot-3-nH;
const clsTxt=g===0?(nH>0?'Gerber Isostática':(LAB.columns.length?'Pórtico/Viga-Pilar Isostático':'Isostática')):(g>0?`Hiperestática (grau ${g})`:'Estável verticalmente');
const evalFn=x=>{
let V=0,M=0;
sol.reacs.forEach(r=>{
if(x>=r.x-1e-7){V+=r.Ry;M+=r.Ry*(x-r.x)-r.Rm;}
});
sol.colRes.forEach(c=>{
if(x>=c.x-1e-7){M+=c.Mtop;}
});
LAB.forces.forEach(f=>{
if(x>=f.x-1e-7){V-=f.P;M-=f.P*(x-f.x);}
});
LAB.moments.forEach(m=>{
if(x>=m.x-1e-7){M+=m.M;}
});
LAB.dists.forEach(d=>{
const dqLen=d.x2-d.x1;if(dqLen<1e-5||x<=d.x1)return;
const slope=(d.q2-d.q1)/dqLen;
if(x>=d.x2){
const Q=0.5*(d.q1+d.q2)*dqLen;
const xCG=Math.abs(d.q1+d.q2)>1e-6?(d.x1+(dqLen/3)*((d.q1+2*d.q2)/(d.q1+d.q2))):(d.x1+0.5*dqLen);
V-=Q;M-=Q*(x-xCG);
}else{
const u=x-d.x1;
V-=(d.q1*u+0.5*slope*u*u);
M-=(0.5*d.q1*u*u+(slope/6)*u*u*u);
}
});
return{V,M};
};
const crit=new Set([0,L]);
sol.baseNodes.forEach(c=>crit.add(c));
const xs=[];for(let i=0;i<=180;i++)xs.push((i/180)*L);
crit.forEach(c=>{if(c>1e-5)xs.push(c-1e-5);xs.push(c);if(c<L-1e-5)xs.push(c+1e-5);});
xs.sort((a,b)=>a-b);
const marks=[
...sol.reacs.map((r,i)=>[r.x,r.isColOnly?`Pilar ${i+1}`:(r.isSpringOnly?`Mola k`:`Apoio ${i+1}`)]),
...LAB.hinges.filter(h=>h.x>1e-4&&h.x<L-1e-4).map((h,i)=>[h.x,`Rótula R${nH>1?i+1:''}`])
];
const {maxV,maxM}=plotVM(L,LAB_X0,LAB_X1,xs,evalFn,'x',marks);
const evalDef=x=>{
const nd=sol.nodes;
let i=0;for(let k=0;k<nd.length-1;k++)if(x>=nd[k]-1e-6&&x<=nd[k+1]+1e-6){i=k;break;}
const h=Math.max(1e-6,nd[i+1]-nd[i]),xi=labClamp((x-nd[i])/h,0,1);
const N1=1-3*xi*xi+2*xi*xi*xi,N2=h*(xi-2*xi*xi+xi*xi*xi),N3=3*xi*xi-2*xi*xi*xi,N4=h*(-xi*xi+xi*xi*xi);
const yM=N1*sol.u[sol.vDof[i]]+N2*sol.u[sol.thRDof[i]]+N3*sol.u[sol.vDof[i+1]]+N4*sol.u[sol.thLDof[i+1]];
return{val:yM*1000,txt:`y = ${(yM*1000).toFixed(2)} mm`};
};
let dMax={x:0,y:0};
for(let i=0;i<=200;i++){const xi=(i/200)*L,yi=evalDef(xi).val;if(Math.abs(yi)>Math.abs(dMax.y))dMax={x:xi,y:yi};}
const latTxt=LAB.columns.length?` | Desl. lateral Δ_H = ${sol.uHMm.toFixed(2)} mm`:'';
plotExtra(`LINHA ELÁSTICA y(x) [mm] (MEF 1D • EI = ${LAB.EI.toLocaleString('pt-BR')} kN·m²) • δ_max = ${dMax.y.toFixed(2)} mm (x = ${dMax.x.toFixed(2)} m)${latTxt}`,'#22c55e',L,LAB_X0,LAB_X1,xs,evalDef,marks,false);
const reacStr=sol.reacs.map((r,i)=>r.isSpringOnly?`X_mola(${r.x.toFixed(1)}m) = ${r.Ry.toFixed(2)} kN [u=${r.uMm.toFixed(2)} mm]`:`${r.isColOnly?'R_pilar':'R_'+(i+1)}(${r.x.toFixed(1)}m) = ${r.Ry.toFixed(2)} kN${r.hasEng?`, M_${i+1} = ${(-r.Rm).toFixed(2)} kN·m`:''}`).join(' | ');
vm.className='val-banner '+(hasHoriz?'ok':'wn');
vm.innerHTML=eq(`${clsTxt}${hasHoriz?'':' (Aviso: só roletes/molas/bielas — sem trava horizontal)'} • ${reacStr}`);
const sumRy=sol.reacs.reduce((s,r)=>s+r.Ry,0);
const sumLoads=LAB.forces.reduce((s,f)=>s+f.P,0)+LAB.dists.reduce((s,d)=>s+0.5*(d.q1+d.q2)*(d.x2-d.x1),0);
const hasSpr=sol.reacs.some(r=>r.isSpringOnly);
const rRows=sol.reacs.map((r,i)=>`<tr><td>${r.isSpringOnly?`Mola (k=${r.kSum})`:`${r.isColOnly?'Pilar':'Apoio'} (${r.types.join('+')})`}</td><td>${r.x.toFixed(2)} m</td><td><b>${r.Ry.toFixed(2)} kN</b></td><td>${r.hasEng?`<b>${(-r.Rm).toFixed(2)} kN·m</b>`:'0,00'}</td>${hasSpr?`<td>${r.isSpringOnly?`<b>${r.uMm.toFixed(2)} mm</b>`:'0,00'}</td>`:''}</tr>`).join('');
const colTbl=sol.colRes.length?`<br><b>Esforços nos Pilares de Apoio (Deslocamento lateral Δ_H = ${sol.uHMm.toFixed(2)} mm):</b><div class="tbl-wrap"><table class="mini-tbl"><thead><tr><th>Pilar</th><th>x (m)</th><th>Normal N (kN)</th><th>R_x base (kN)</th><th>V_topo (kN)</th><th>M_topo (kN·m)</th><th>M_base (kN·m)</th></tr></thead><tbody>${sol.colRes.map((c,i)=>`<tr><td>P${i+1} (${c.type}, h=${c.h}m${Math.abs(c.w)>1e-3?`, w=${c.w}`:''})</td><td>${c.x.toFixed(1)}</td><td><b>${c.N.toFixed(2)} ${c.N<0?'(C)':'(T)'}</b></td><td><b>${c.FhBase.toFixed(2)}</b></td><td>${c.Fh.toFixed(2)}</td><td><b>${c.Mtop.toFixed(2)}</b></td><td>${c.Mbase.toFixed(2)}</td></tr>`).join('')}</tbody></table></div>`:'';
const hingeCheck=nH>0?'<br>Rótulas internas: '+LAB.hinges.filter(h=>h.x>1e-4&&h.x<L-1e-4).map((h,i)=>{const r=evalFn(h.x);return `R${nH>1?i+1:''}(${h.x.toFixed(1)}m): M = <b>${Math.abs(r.M)<1e-2?'0,00 ✓':r.M.toFixed(2)}</b>, V = <b>${r.V.toFixed(2)} kN</b>`;}).join(' | '):'';
$('ansCrit').innerHTML=eq(`<div class="math">${reacStr}${hingeCheck}${colTbl}<br>|V|_max = <b>${Math.abs(maxV.V).toFixed(2)} kN</b> (x=${maxV.x.toFixed(2)} m) &nbsp;|&nbsp; |M|_max = <b>${Math.abs(maxM.M).toFixed(2)} kN·m</b> (x=${maxM.x.toFixed(2)} m) &nbsp;|&nbsp; δ_max = <b>${dMax.y.toFixed(2)} mm</b> (x=${dMax.x.toFixed(2)} m)</div>`);
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Classificação Estática & Malha (Rigidez Direta MEF 1D + Pilares)',why:'O solver acopla os pilares à viga via rigidez axial inextensível + flexão (4EI/h engastado, 3EI/h rotulado), cargas nodais equivalentes de vento w e deslocabilidade lateral Δ_H.',eq:`Reações r = <b>${rTot}</b> | Rótulas = <b>${nH}</b> ⇒ g = r − 3 − n_rot = <b>${g}</b> (<b>${clsTxt}</b>) | Malha: ${sol.nodes.length} nós (${sol.u.length} GDL)`,phys:LAB.columns.length?'Pilares com nó rígido transferem momento fletor M_topo para a viga (salto no diagrama M(x)) e absorvem carga vertical como compressão N_pilar — com carga lateral w, a parcela de engastamento perfeito (±wh²/12 ou wh²/8) é somada automaticamente!':(nH>0?'Cada rótula interna libera a rotação (M = 0) e reduz o grau hiperestático em 1 — exatamente como na Viga Gerber!':'Adicionar apoios, pilares ou engastes recalcula a estrutura automaticamente.'),physLbl:'Na estrutura'},
{hd:'Passo 2 — Reações de Apoio, Pilares e Prova Real Vertical (ΣF_y = 0)',why:'Conferimos se a soma das reações verticais (apoios + pilares + molas) fecha exatamente com o peso total aplicado na viga.',eq:`<div class="tbl-wrap"><table class="mini-tbl"><thead><tr><th>Elemento</th><th>Posição x</th><th>Reação R_y / X (↑)</th><th>Momento M_eng</th>${hasSpr?'<th>Cedimento u (↓)</th>':''}</tr></thead><tbody>${rRows}</tbody></table></div><br>ΣR_y = <b>${sumRy.toFixed(2)} kN</b> | ΣCargas = <b>${sumLoads.toFixed(2)} kN</b> (Erro = ${Math.abs(sumRy-sumLoads).toFixed(3)} ✓)${hingeCheck}${colTbl}`,phys:'No pilar, o normal N = −R_y (negativo = compressão). Quando há força lateral H, carga distribuída w ou pilar engastado, o momento M_topo entra no nó da viga!',physLbl:'Na estrutura'},
{hd:'Passo 3 — Esforços Críticos e Linha Elástica',why:'Identifica os pontos mais solicitados de cisalhamento, flexão e deformação da viga que você montou.',eq:`|V|_max = <b>${Math.abs(maxV.V).toFixed(2)} kN</b> (x = ${maxV.x.toFixed(2)} m)<br>|M|_max = <b>${Math.abs(maxM.M).toFixed(2)} kN·m</b> (x = ${maxM.x.toFixed(2)} m)<br>δ_max = <b>${dMax.y.toFixed(2)} mm</b> (x = ${dMax.x.toFixed(2)} m)${latTxt}`,phys:maxM.M>=0?'O maior momento fletor é positivo (tração na fibra inferior).':'O maior momento fletor é negativo (tração na fibra superior — típico de balanços, Gerber, pilares engastados e apoios internos).',physLbl:'Na viga'}
]);
const simF=sol.reacs.slice(0,3).map((r,i)=>({label:r.isSpringOnly?`X_mola (${r.x.toFixed(1)}m)`:`${r.isColOnly?'R_pilar':'R_'+(i+1)} (${r.x.toFixed(1)}m)`,unit:'kN',val:r.Ry}));
simF.push({label:'|V|_max',unit:'kN',val:Math.abs(maxV.V)},{label:'|M|_max',unit:'kN·m',val:Math.abs(maxM.M)});
setSim(simF,false);
}
(function initLabEvents(){
const svg=$('mainSvg');if(!svg)return;
const toSvgPt=e=>{
const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;
const ctm=svg.getScreenCTM();return ctm?pt.matrixTransform(ctm.inverse()):{x:0,y:0};
};
svg.addEventListener('pointerdown',e=>{
if(!(mod===1&&$('m1T')&&$('m1T').value==='lab'))return;
const pt=toSvgPt(e),xVal=labSnap(labFromPx(pt.x));
if(LAB.tool!=='select'){
const id=++LAB.nextId;
if(LAB.tool==='addP'){LAB.forces.push({id,x:xVal,P:20});LAB.sel={k:'p',id};}
else if(LAB.tool==='addM'){LAB.moments.push({id,x:xVal,M:15});LAB.sel={k:'m',id};}
else if(LAB.tool==='addS'){LAB.supports.push({id,x:xVal,type:'rolete'});LAB.sel={k:'s',id};}
else if(LAB.tool==='addC'){LAB.columns.push({id,x:xVal,h:3,type:'pino',EIp:30000,H:0,w:0});LAB.sel={k:'c',id};}
else if(LAB.tool==='addK'){LAB.supports.push({id,x:xVal,type:'mola',k:5000});LAB.sel={k:'s',id};}
else if(LAB.tool==='addH'){
const hx=labClamp(xVal,LAB.snap,LAB.L-LAB.snap);
LAB.hinges.push({id,x:hx});LAB.sel={k:'h',id};
}
else if(LAB.tool==='addQ'){
const half=Math.min(1,LAB.L/4);
let a=labSnap(labClamp(xVal-half,0,LAB.L)),b=labSnap(labClamp(xVal+half,0,LAB.L));
if(b-a<LAB.snap){a=Math.max(0,b-LAB.snap*2);b=Math.min(LAB.L,a+LAB.snap*2);}
LAB.dists.push({id,x1:a,x2:b,q1:10,q2:10});LAB.sel={k:'q',id};
}
setLabTool('select');renderLabSide();solveLab();return;
}
const tgt=e.target.closest('[data-lab]');
if(!tgt){LAB.sel=null;renderLabSide();drawLabSvg(LAB_LAST_SOL);return;}
const kind=tgt.getAttribute('data-lab'),id=parseInt(tgt.getAttribute('data-id')||'0',10);
if(kind==='beam-end'){
LAB_DRAG={kind,startX:pt.x,origL:LAB.L};
}else if(kind==='s'){
LAB.sel={k:'s',id};LAB_DRAG={kind,id};
}else if(kind==='c'){
LAB.sel={k:'c',id};LAB_DRAG={kind,id};
}else if(kind==='h'){
LAB.sel={k:'h',id};LAB_DRAG={kind,id};
}else if(kind==='p-x'||kind==='p-val'){
LAB.sel={k:'p',id};const f=LAB.forces.find(o=>o.id===id);
LAB_DRAG={kind,id,origP:f?f.P:20,startY:pt.y};
}else if(kind==='m'){
LAB.sel={k:'m',id};LAB_DRAG={kind,id};
}else if(kind.startsWith('q-')){
LAB.sel={k:'q',id};const d=LAB.dists.find(o=>o.id===id);
LAB_DRAG={kind,id,startX:labFromPx(pt.x),startY:pt.y,x1:d.x1,x2:d.x2,q1:d.q1,q2:d.q2};
}
try{svg.setPointerCapture(e.pointerId);}catch(err){}
renderLabSide();drawLabSvg(LAB_LAST_SOL);
});
svg.addEventListener('pointermove',e=>{
if(!LAB_DRAG)return;
const pt=toSvgPt(e),xRaw=labFromPx(pt.x),xSn=labSnap(xRaw);
if(LAB_DRAG.kind==='beam-end'){
const dx=(pt.x-LAB_DRAG.startX)/((LAB_X1-LAB_X0)/LAB_DRAG.origL);
const nL=labClamp(Math.round((LAB_DRAG.origL+dx)*2)/2,2,24);
if(nL!==LAB.L){
const ratio=nL/LAB.L;
LAB.L=nL;
LAB.supports.forEach(s=>s.x=labClamp(labSnap(s.x*ratio),0,nL));
LAB.columns.forEach(c=>c.x=labClamp(labSnap(c.x*ratio),0,nL));
LAB.hinges.forEach(h=>h.x=labClamp(labSnap(h.x*ratio),LAB.snap,nL-LAB.snap));
LAB.forces.forEach(f=>f.x=labClamp(labSnap(f.x*ratio),0,nL));
LAB.moments.forEach(m=>m.x=labClamp(labSnap(m.x*ratio),0,nL));
LAB.dists.forEach(d=>{d.x1=labClamp(labSnap(d.x1*ratio),0,nL);d.x2=labClamp(labSnap(d.x2*ratio),0,nL);});
solveLab();
}
return;
}
if(LAB_DRAG.kind==='s'){
const s=LAB.supports.find(o=>o.id===LAB_DRAG.id);if(s){s.x=xSn;solveLab();}
}else if(LAB_DRAG.kind==='c'){
const c=LAB.columns.find(o=>o.id===LAB_DRAG.id);if(c){c.x=xSn;solveLab();}
}else if(LAB_DRAG.kind==='h'){
const h=LAB.hinges.find(o=>o.id===LAB_DRAG.id);if(h){h.x=labClamp(xSn,LAB.snap,LAB.L-LAB.snap);solveLab();}
}else if(LAB_DRAG.kind==='p-x'){
const f=LAB.forces.find(o=>o.id===LAB_DRAG.id);if(f){f.x=xSn;solveLab();}
}else if(LAB_DRAG.kind==='p-val'){
const f=LAB.forces.find(o=>o.id===LAB_DRAG.id);
if(f){const dy=LAB_YB-pt.y;f.P=Math.round((dy/2.2)/2)*2;if(f.P===0)f.P=dy>=0?2:-2;solveLab();}
}else if(LAB_DRAG.kind==='m'){
const m=LAB.moments.find(o=>o.id===LAB_DRAG.id);if(m){m.x=xSn;solveLab();}
}else if(LAB_DRAG.kind==='q-body'){
const d=LAB.dists.find(o=>o.id===LAB_DRAG.id);
if(d){
const w=LAB_DRAG.x2-LAB_DRAG.x1,dx=labSnap(xRaw-LAB_DRAG.startX);
let nx1=labClamp(LAB_DRAG.x1+dx,0,LAB.L-w);
d.x1=+nx1.toFixed(3);d.x2=+(nx1+w).toFixed(3);solveLab();
}
}else if(LAB_DRAG.kind==='q-x1'){
const d=LAB.dists.find(o=>o.id===LAB_DRAG.id);
if(d){d.x1=labClamp(xSn,0,d.x2-LAB.snap);solveLab();}
}else if(LAB_DRAG.kind==='q-x2'){
const d=LAB.dists.find(o=>o.id===LAB_DRAG.id);
if(d){d.x2=labClamp(xSn,d.x1+LAB.snap,LAB.L);solveLab();}
}else if(LAB_DRAG.kind==='q-q1'||LAB_DRAG.kind==='q-q2'){
const d=LAB.dists.find(o=>o.id===LAB_DRAG.id);
if(d){
const dy=LAB_YB-pt.y,nv=labClamp(Math.round(dy/3.5),-40,40);
if(LAB_DRAG.kind==='q-q1')d.q1=nv;else d.q2=nv;
solveLab();
}
}
});
const endDrag=()=>{
if(!LAB_DRAG)return;
LAB_DRAG=null;
renderLabSide();
};
svg.addEventListener('pointerup',endDrag);
svg.addEventListener('pointercancel',endDrag);
svg.addEventListener('dblclick',e=>{
if(!(mod===1&&$('m1T')&&$('m1T').value==='lab'))return;
const tgt=e.target.closest('[data-lab]');if(!tgt)return;
const kind=tgt.getAttribute('data-lab'),id=parseInt(tgt.getAttribute('data-id')||'0',10);
if(kind==='s'){
const s=LAB.supports.find(o=>o.id===id);
if(s){
const cyc={rolete:'pino',pino:'engaste',engaste:'mola',mola:'rolete'};
s.type=cyc[s.type]||'rolete';
if(s.type==='mola'&&!s.k)s.k=5000;
renderLabSide();solveLab();
}
}else if(kind==='c'){
const c=LAB.columns.find(o=>o.id===id);
if(c){
const cyc={pino:'eng',eng:'biela',biela:'pino'};
c.type=cyc[c.type]||'pino';
renderLabSide();solveLab();
}
}else if(kind==='m'){
const m=LAB.moments.find(o=>o.id===id);
if(m){m.M=-m.M;renderLabSide();solveLab();}
}
});
})();
runConv();runRig();renderVars();selMod(1);

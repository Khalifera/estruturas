// Laboratório Livre — Estado, Orquestração, Eventos & Bootstrap
let LAB={
L:8,EI:30000,snap:0.5,tool:'select',sel:null,nextId:20,
supports:[{id:1,x:0,type:'pino'},{id:2,x:8,type:'rolete'}],
columns:[],
hinges:[],
forces:[{id:3,x:3,P:24}],
moments:[],
dists:[{id:4,x1:0,x2:8,q1:6,q2:6}]
};
let LAB_DRAG=null,LAB_LAST_SOL=null,LAB_CHALLENGE=null;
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
LAB_CHALLENGE=null;
if(mod!==1){
mod=1;const m=MODS.find(x=>x.id===1);
renderSide();$('modTag').textContent=m.tag;$('modHeading').textContent=m.title;
renderLessons();
}
setTab('gen');
if($('m1T')){$('m1T').value='lab';rM1();}
togNav(false);
}
function setLabTool(t){
LAB.tool=t;
['select','addP','addQ','addM','addS','addC','addH','addK'].forEach(k=>{const b=$('lt_'+k);if(b)b.classList.toggle('on',k===t);});
const svg=$('mainSvg');if(svg)svg.classList.toggle('mode-add',t!=='select');
}
function labChallenge(key){
LAB.sel=null;LAB.nextId=40;LAB.columns=[];LAB.hinges=[];
if(key==='m1_1'){
LAB.L=4;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'engaste'}];
LAB.forces=[{id:2,x:4,P:15}];LAB.moments=[];LAB.dists=[];
}else if(key==='m1_2'){
LAB.L=10;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:10,type:'rolete'}];
LAB.forces=[{id:3,x:2,P:20},{id:4,x:7,P:30}];LAB.moments=[];LAB.dists=[];
}else if(key==='m1_3'){
LAB.L=6;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:6,type:'rolete'}];
LAB.forces=[];LAB.moments=[];LAB.dists=[{id:3,x1:0,x2:6,q1:8,q2:8}];
}else if(key==='m1_4'){
LAB.L=8;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:8,type:'rolete'}];
LAB.forces=[{id:3,x:4,P:16}];LAB.moments=[];LAB.dists=[{id:4,x1:0,x2:8,q1:6,q2:6}];
}else if(key==='m1_5'){
LAB.L=6;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:6,type:'rolete'}];
LAB.forces=[];LAB.moments=[];LAB.dists=[{id:3,x1:0,x2:6,q1:0,q2:18}];
}else if(key==='m1_6'){
LAB.L=8;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:8,type:'rolete'}];
LAB.forces=[];LAB.moments=[{id:3,x:3,M:40}];LAB.dists=[];
}else if(key==='m1_7'){
LAB.L=8;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:6,type:'rolete'}];
LAB.forces=[{id:3,x:8,P:12}];LAB.moments=[];LAB.dists=[{id:4,x1:0,x2:8,q1:10,q2:10}];
}else if(key==='m2_1'){
LAB.L=10;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:6,type:'rolete'},{id:3,x:10,type:'rolete'}];
LAB.hinges=[{id:4,x:4}];LAB.forces=[{id:5,x:2,P:16}];LAB.moments=[];LAB.dists=[];
}else if(key==='m2_2'){
LAB.L=10;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:6,type:'rolete'},{id:3,x:10,type:'rolete'}];
LAB.hinges=[{id:4,x:4}];LAB.forces=[{id:5,x:2,P:16}];LAB.moments=[];LAB.dists=[{id:6,x1:4,x2:10,q1:5,q2:5}];
}else if(key==='m2_6'){
LAB.L=6;LAB.EI=30000;LAB.supports=[{id:1,x:6,type:'rolete'}];
LAB.columns=[{id:2,x:0,h:3,type:'pino',EIp:30000,H:10,w:0}];LAB.forces=[];LAB.moments=[];LAB.dists=[];
}else if(key==='m2_7'){
LAB.L=6;LAB.EI=30000;LAB.supports=[{id:1,x:6,type:'rolete'}];
LAB.columns=[{id:2,x:0,h:3,type:'pino',EIp:30000,H:10,w:0}];LAB.forces=[];LAB.moments=[];LAB.dists=[{id:3,x1:0,x2:6,q1:8,q2:8}];
}else if(key==='m4_1'){
LAB.L=6;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:6,type:'rolete'}];
LAB.forces=[];LAB.moments=[];LAB.dists=[{id:3,x1:0,x2:6,q1:10,q2:10}];
}else if(key==='m4_2'){
LAB.L=4;LAB.EI=20000;LAB.supports=[{id:1,x:0,type:'engaste'}];
LAB.forces=[{id:2,x:4,P:10}];LAB.moments=[];LAB.dists=[];
}else if(key==='m4_3'){
LAB.L=6;LAB.EI=18000;LAB.supports=[{id:1,x:0,type:'pino'},{id:2,x:6,type:'rolete'}];
LAB.forces=[];LAB.moments=[];LAB.dists=[{id:3,x1:0,x2:6,q1:10,q2:10}];
}else if(key==='m5_1'){
LAB.L=6;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'engaste'},{id:2,x:6,type:'rolete'}];
LAB.forces=[];LAB.moments=[];LAB.dists=[{id:3,x1:0,x2:6,q1:12,q2:12}];
}else if(key==='m5_4'){
LAB.L=10;LAB.EI=30000;LAB.supports=[{id:1,x:0,type:'engaste'},{id:2,x:5,type:'rolete'},{id:3,x:10,type:'rolete'}];
LAB.forces=[];LAB.moments=[];LAB.dists=[{id:4,x1:0,x2:10,q1:10,q2:10}];
}
LAB_CHALLENGE=key;
setLabTool('select');renderLabSide();solveLab();
hideGabarito(true);
const sb=$('simBox');if(sb){sb.classList.remove('is-hidden');sb.style.display='flex';}
const vm=$('valMsg');if(vm){vm.className='val-banner wn';vm.textContent='Modo Desafio ativo — calcule no papel, valide no Simulado (±2%) e depois clique em "Diagramas" ou "Passo a Passo" para conferir.';}
if(typeof syncActionBtns==='function')syncActionBtns();
}
function startLabSelfTest(){
LAB_CHALLENGE='custom';
solveLab();
hideGabarito(true);
const sb=$('simBox');if(sb){sb.classList.remove('is-hidden');sb.style.display='flex';}
const vm=$('valMsg');if(vm){vm.className='val-banner wn';vm.textContent='Modo Simulado ativo — calcule no papel, valide abaixo (±2%) e depois revele em "Diagramas", "Valores Críticos" ou "Passo a Passo".';}
if(typeof syncActionBtns==='function')syncActionBtns();
}
function revealLabAll(){
LAB_CHALLENGE=null;
const dw=$('diagWrap'),ac=$('ansCrit');
if(dw)dw.style.display='flex';
if(ac)ac.style.display='block';
solveLab();
if(typeof syncActionBtns==='function')syncActionBtns();
}
function labPreset(name){
LAB_CHALLENGE=null;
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
const dw=$('diagWrap'),sb=$('simBox');if(dw)dw.style.display='flex';if(sb)sb.style.display='none';
setLabTool('select');renderLabSide();solveLab();
if(typeof syncActionBtns==='function')syncActionBtns();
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
function solveLab(){
const vm=$('valMsg'),sol=solveLabDSM();
LAB_LAST_SOL=sol;
drawLabSvg(sol);
if(!sol.ok){
vm.className='val-banner er';
vm.textContent=sol.reason==='horiz'?'Estrutura hipostática horizontal — há carga lateral (H ou w) sem trava horizontal. Use Pino, Engaste ou Pilar com nó rígido.':'Estrutura hipostática / mecanismo instável — verifique apoios, pilares e rótulas.';
setProbe(null);$('shearSvg').innerHTML='';$('momentSvg').innerHTML='';$('extraSvg').classList.add('is-hidden');$('extraSvg').style.display='none';
$('ansCrit').innerHTML='';$('ansSteps').innerHTML='';return;
}
const L=LAB.L;
const rSup=LAB.supports.reduce((s,o)=>s+(o.type==='engaste'?3:(o.type==='pino'?2:1)),0);
const rCol=LAB.columns.reduce((s,c)=>s+(c.type==='eng'?3:(c.type==='pino'?2:1)),0);
const rTot=rSup+rCol;
const nH=LAB.hinges.filter(h=>h.x>1e-4&&h.x<L-1e-4).length;
const hasHoriz=LAB.supports.some(s=>s.type==='pino'||s.type==='engaste')||LAB.columns.some(c=>c.type==='pino'||c.type==='eng');
const g=rTot-3-nH;
const clsTxt=g===0?(nH>0?'Gerber Isostática':(LAB.columns.length?'Viga-Pilar Isostática':'Isostática')):(g>0?`Hiperestática (grau ${g})`:'Estável verticalmente');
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
const xs=mkXs(L,[...crit],180);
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
const latTxt=LAB.columns.length?` | ΔH = ${sol.uHMm.toFixed(2)} mm`:'';
plotExtra(`LINHA ELÁSTICA y(x) [mm] • δ máx = ${dMax.y.toFixed(2)} mm (x = ${dMax.x.toFixed(2)} m)${latTxt}`,'#22c55e',L,LAB_X0,LAB_X1,xs,evalDef,marks,false);
const reacStr=sol.reacs.map((r,i)=>r.isSpringOnly?`X_mola(${r.x.toFixed(1)}m) = ${r.Ry.toFixed(2)} kN [u=${r.uMm.toFixed(2)} mm]`:`${r.isColOnly?'R_pilar':'R_'+(i+1)}(${r.x.toFixed(1)}m) = ${r.Ry.toFixed(2)} kN${r.hasEng?`, M_${i+1} = ${(-r.Rm).toFixed(2)} kN·m`:''}`).join(' | ');
vm.className='val-banner '+(hasHoriz?'ok':'wn');
vm.innerHTML=eq(`${clsTxt}${hasHoriz?'':' (sem trava horizontal)'} • ${reacStr}`);
const sumRy=sol.reacs.reduce((s,r)=>s+r.Ry,0);
const sumLoads=LAB.forces.reduce((s,f)=>s+f.P,0)+LAB.dists.reduce((s,d)=>s+0.5*(d.q1+d.q2)*(d.x2-d.x1),0);
const hasSpr=sol.reacs.some(r=>r.isSpringOnly);
const rRows=sol.reacs.map((r,i)=>`<tr><td>${r.isSpringOnly?`Mola (k=${r.kSum})`:`${r.isColOnly?'Pilar':'Apoio'} (${r.types.join('+')})`}</td><td>${r.x.toFixed(2)} m</td><td><b>${r.Ry.toFixed(2)} kN</b></td><td>${r.hasEng?`<b>${(-r.Rm).toFixed(2)} kN·m</b>`:'0,00'}</td>${hasSpr?`<td>${r.isSpringOnly?`<b>${r.uMm.toFixed(2)} mm</b>`:'0,00'}</td>`:''}</tr>`).join('');
const colTbl=sol.colRes.length?`<br><b>Esforços nos Pilares (Δ_H = ${sol.uHMm.toFixed(2)} mm):</b><div class="tbl-wrap"><table class="mini-tbl"><thead><tr><th>Pilar</th><th>x (m)</th><th>Normal N (kN)</th><th>R_x base (kN)</th><th>V_topo (kN)</th><th>M_topo (kN·m)</th><th>M_base (kN·m)</th></tr></thead><tbody>${sol.colRes.map((c,i)=>`<tr><td>P${i+1} (${c.type}, h=${c.h}m${Math.abs(c.w)>1e-3?`, w=${c.w}`:''})</td><td>${c.x.toFixed(1)}</td><td><b>${c.N.toFixed(2)} ${c.N<0?'(C)':'(T)'}</b></td><td><b>${c.FhBase.toFixed(2)}</b></td><td>${c.Fh.toFixed(2)}</td><td><b>${c.Mtop.toFixed(2)}</b></td><td>${c.Mbase.toFixed(2)}</td></tr>`).join('')}</tbody></table></div>`:'';
const hingeCheck=nH>0?'<br>Rótulas internas: '+LAB.hinges.filter(h=>h.x>1e-4&&h.x<L-1e-4).map((h,i)=>{const r=evalFn(h.x);return `R${nH>1?i+1:''}(${h.x.toFixed(1)}m): M = <b>${Math.abs(r.M)<1e-2?'0,00 ✓':r.M.toFixed(2)}</b>, V = <b>${r.V.toFixed(2)} kN</b>`;}).join(' | '):'';
const critCards=[
  ...sol.reacs.map((r,i)=>({k:r.isSpringOnly?`Mola k (${r.x.toFixed(1)}m)`:(r.isColOnly?`Pilar (${r.x.toFixed(1)}m)`:`Reação R_${i+1} (${r.x.toFixed(1)}m)`),v:`${r.Ry.toFixed(2)} kN`,sub:r.hasEng?`M_eng = ${(-r.Rm).toFixed(2)} kN·m`:(r.isSpringOnly?`u = ${r.uMm.toFixed(2)} mm`:r.types.join(' + ')),tone:'ok'})),
  {k:'|V|_max',v:`${Math.abs(maxV.V).toFixed(2)} kN`,sub:`em x = ${maxV.x.toFixed(2)} m`,tone:'ac'},
  {k:'|M|_max',v:`${Math.abs(maxM.M).toFixed(2)} kN·m`,sub:`em x = ${maxM.x.toFixed(2)} m`,tone:'wn'},
  {k:'δ_max',v:`${dMax.y.toFixed(2)} mm`,sub:`em x = ${dMax.x.toFixed(2)} m${latTxt}`,tone:'ok'}
];
renderCritCards(critCards,{badge:clsTxt,extra:(hingeCheck||colTbl)?`${hingeCheck}${colTbl}`:''});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Classificação Estática & Malha (MEF 1D)',why:'Acopla os pilares à viga via rigidez axial inextensível + flexão, cargas nodais equivalentes de vento w e deslocabilidade lateral Δ_H.',eq:`Reações r = <b>${rTot}</b> | Rótulas = <b>${nH}</b> ⇒ g = r − 3 − n_rot = <b>${g}</b> (<b>${clsTxt}</b>) | Malha: ${sol.nodes.length} nós (${sol.u.length} GDL)`,phys:LAB.columns.length?'Pilares com nó rígido transferem M_topo para a viga (salto em M(x)) e absorvem carga vertical como compressão N_pilar.':(nH>0?'Cada rótula interna libera a rotação (M = 0) e reduz o grau hiperestático em 1.':'Adicionar apoios, pilares ou engastes recalcula a estrutura em tempo real.'),physLbl:'Na estrutura'},
{hd:'Passo 2 — Reações de Apoio e Prova Real (ΣF_y = 0)',why:'Confere se a soma das reações verticais fecha exatamente com o peso total aplicado na viga.',eq:`<div class="tbl-wrap"><table class="mini-tbl"><thead><tr><th>Elemento</th><th>Posição x</th><th>Reação R_y / X (↑)</th><th>Momento M_eng</th>${hasSpr?'<th>Cedimento u (↓)</th>':''}</tr></thead><tbody>${rRows}</tbody></table></div><br>ΣR_y = <b>${sumRy.toFixed(2)} kN</b> | ΣCargas = <b>${sumLoads.toFixed(2)} kN</b> (Erro = ${Math.abs(sumRy-sumLoads).toFixed(3)} ✓)${hingeCheck}${colTbl}`,phys:'No pilar, N = −R_y (negativo = compressão).',physLbl:'Na estrutura'},
{hd:'Passo 3 — Esforços Críticos e Linha Elástica',why:'Identifica os picos de cisalhamento, flexão e deformação.',eq:`|V|_max = <b>${Math.abs(maxV.V).toFixed(2)} kN</b> (x = ${maxV.x.toFixed(2)} m)<br>|M|_max = <b>${Math.abs(maxM.M).toFixed(2)} kN·m</b> (x = ${maxM.x.toFixed(2)} m)<br>δ_max = <b>${dMax.y.toFixed(2)} mm</b> (x = ${dMax.x.toFixed(2)} m)${latTxt}`,phys:maxM.M>=0?'Maior momento fletor positivo (tração na fibra inferior).':'Maior momento fletor negativo (tração na fibra superior).',physLbl:'Na viga'}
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
runConv();runRig();renderVars();setTab('study');setScope('mod');selMod(1);

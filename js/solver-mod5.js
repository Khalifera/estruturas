function rM5(){
const t=$('m5T').value,w=$('m5F');hideGabarito();setProbe(null);
const showD=(t==='cross'||t==='desloc');
$('btnDiag').style.display=showD?'inline-block':'none';
$('diagWrap').style.display=showD?'flex':'none';
const act=fn=>`<div class="ctrl-actions"><button class="bp" onclick="${fn}(false)">Calcular</button><button class="ba" onclick="sortM5()">Sortear</button></div>`;
if(t==='desloc'){
w.innerHTML=inp('dsL1','L₁ (m)',4,'.5')+inp('dsL2','L₂ (m)',5,'.5')+inp('dsL3','L₃ (m)',4,'.5')+inp('dsQ1','q₁ (kN/m)',12,2)+inp('dsQ2','q₂ (kN/m)',16,2)+inp('dsQ3','q₃ (kN/m)',8,2)+inp('dsEI','EI (kN·m²)',60000,5000)+sel('dsExt','Extremos A/D',[['eng','Engastados (4EI/L)'],['apo','Apoiados (3EI/L)']])+act('solveDesloc');
solveDesloc(false);
}else if(t==='cross'){
w.innerHTML=sel('crN','Vãos',[['2','2 Vãos (A–B–C)'],['3','3 Vãos (A–B–C–D)',1]],'onchange="togCrN()"')+inp('crL1','L₁ (m)',4,'.5')+inp('crL2','L₂ (m)',5,'.5')+inp('crL3','L₃ (m)',4,'.5','','id="crL3W"')+inp('crQ1','q₁ (kN/m)',12,2)+inp('crQ2','q₂ (kN/m)',16,2)+inp('crQ3','q₃ (kN/m)',8,2,'','id="crQ3W"')+sel('crA','Apoio Esq.',[['apoio','Apoio'],['engaste','Engaste',1]])+sel('crC','Apoio Dir.',[['apoio','Apoio'],['engaste','Engaste',1]])+act('solveCross');
solveCross(false);
}else if(t==='rec'){
w.innerHTML=inp('rcL','L (m)',6,'.5')+inp('rcQ','q (kN/m)',10,2)+inp('rcEI','EI (kN·m²)',36000,5000)+inp('rcR','ρ ↓ (mm)',10,2)+act('solveRec');
solveRec(false);
}else{
w.innerHTML=inp('elL','L (m)',8,'.5')+inp('elXm','x_m (m)',4,'.5')+inp('elK','k (kN/m)',5000,500)+inp('elQ','q (kN/m)',10,1)+inp('elEI','EI (kN·m²)',60000,5000)+act('solveSpring');
solveSpring(false);
}
}
function togCrN(){const n=$('crN').value==='3';$('crL3W').style.display=n?'flex':'none';$('crQ3W').style.display=n?'flex':'none';solveCross(false);}
function sortM5(){
hideGabarito(true);const t=$('m5T').value;
if(t==='desloc'){$('dsL1').value=pick([4,5,6]);$('dsL2').value=pick([4,5,6]);$('dsL3').value=pick([4,5,6]);$('dsQ1').value=pick([8,12,16]);$('dsQ2').value=pick([10,14,18]);$('dsQ3').value=pick([0,8,12]);solveDesloc(true);}
else if(t==='cross'){$('crL1').value=pick([4,5,6]);$('crL2').value=pick([4,5,6]);if($('crL3'))$('crL3').value=pick([4,5,6]);$('crQ1').value=pick([8,10,12,16]);$('crQ2').value=pick([0,6,12,16]);if($('crQ3'))$('crQ3').value=pick([0,8,12]);solveCross(true);}
else if(t==='rec'){$('rcL').value=pick([5,6,8]);$('rcQ').value=pick([8,10,12]);$('rcR').value=pick([5,10,15,20]);solveRec(true);}
else{$('elL').value=pick([6,8,10]);$('elXm').value=pick([3,4,5]);$('elK').value=pick([2000,5000,10000]);solveSpring(true);}
}
function beamSegEqs(spans){
return spans.map((sp,idx)=>{
const V0=(sp.Md-sp.Me)/sp.L+sp.q*sp.L/2,VL=V0-sp.q*sp.L;
return `<b>Vão ${idx+1} (${sp.nm}, 0 &lt; x_${idx+1} &lt; ${sp.L} m):</b><br>• V(x_${idx+1}) = ${V0.toFixed(2)} − ${sp.q.toFixed(2)}·x_${idx+1} &nbsp;[de ${V0.toFixed(2)} até ${VL.toFixed(2)} kN]<br>• M(x_${idx+1}) = ${sp.Me.toFixed(2)} ${V0>=0?'+':'−'} ${Math.abs(V0).toFixed(2)}·x_${idx+1} − ${(sp.q/2).toFixed(2)}·x_${idx+1}² &nbsp;[M_esq = ${sp.Me.toFixed(2)}, M_dir = ${sp.Md.toFixed(2)} kN·m]`;
}).join('<br><br>');
}
function evalContSpans(spans,x){
let acc=0;
for(let i=0;i<spans.length;i++){
const sp=spans[i];
if(x<=acc+sp.L||i===spans.length-1){
const u=(x-acc)/sp.L;
return{V:(sp.Md-sp.Me)/sp.L+sp.q*sp.L*(0.5-u),M:sp.Me*(1-u)+sp.Md*u+0.5*sp.q*sp.L*sp.L*u*(1-u)};
}
acc+=sp.L;
}
}
function solveDesloc(tr=false){
const L1=Math.max(.5,num('dsL1',4)),L2=Math.max(.5,num('dsL2',5)),L3=Math.max(.5,num('dsL3',4));
const q1=Math.max(0,num('dsQ1',12)),q2=Math.max(0,num('dsQ2',16)),q3=Math.max(0,num('dsQ3',8)),EI=Math.max(100,num('dsEI',60000));
const isEng=$('dsExt').value==='eng',cE=isEng?4:3,cF=isEng?12:8;
const mAB0=isEng?-q1*L1*L1/12:0,mBA0=+q1*L1*L1/cF,mBC0=-q2*L2*L2/12,mCB0=+q2*L2*L2/12,mCD0=-q3*L3*L3/cF,mDC0=isEng?+q3*L3*L3/12:0;
const f10=mBA0+mBC0,f20=mCB0+mCD0;
const k11=cE*EI/L1+4*EI/L2,k12=2*EI/L2,k21=k12,k22=4*EI/L2+cE*EI/L3,det=k11*k22-k12*k21;
const D1=(-f10*k22+f20*k12)/det,D2=(k11*(-f20)-k21*(-f10))/det;
const MA=mAB0+(isEng?2*EI/L1*D1:0),MB=-(mBA0+cE*EI/L1*D1),MC=-(mCB0+2*EI/L2*D1+4*EI/L2*D2),MD=-(mDC0+(isEng?2*EI/L3*D2:0));
$('valMsg').className='val-banner '+(tr?'wn':'ok');
$('valMsg').innerHTML=eq(tr?'MODO TREINO DESLOCAMENTOS (g=2) — Monte {f_0}, [K], ache θ_B, θ_C e superponha os momentos.':`Deslocamentos (g=2) • θ_B = ${(D1*1e3).toFixed(3)} mrad | θ_C = ${(D2*1e3).toFixed(3)} mrad | M_B = ${MB.toFixed(2)} | M_C = ${MC.toFixed(2)} kN·m`);
const Ltot=L1+L2+L3,x0=65,x3=695,toX=x=>x0+(x/Ltot)*(x3-x0),pxB=toX(L1),pxC=toX(L1+L2),yB=128;
let out=S.txt(16,20,'MÉTODO DOS DESLOCAMENTOS (CC77E / MARTHA CAP. 6) — g = 2 (θB, θC)','#38bdf8',11.5,'start',700);
if(q1>0)out+=S.qLoad(x0,pxB,yB,q1);if(q2>0)out+=S.qLoad(pxB,pxC,yB,q2);if(q3>0)out+=S.qLoad(pxC,x3,yB,q3);
out+=S.ln(x0,yB,x3,yB,'#e6edf7',5)+S.sup(x0,yB,isEng?'engaste':'pino')+S.sup(pxB,yB,'rolete')+S.sup(pxC,yB,'rolete')+S.sup(x3,yB,isEng?'engaste':'rolete');
out+=S.mom(pxB,yB,1,'#f59e0b')+S.txt(pxB,yB-22,'D₁=θB','#f59e0b',10)+S.mom(pxC,yB,1,'#f59e0b')+S.txt(pxC,yB-22,'D₂=θC','#f59e0b',10);
out+=S.dim(x0,pxB,212,`L₁=${L1}m`)+S.dim(pxB,pxC,212,`L₂=${L2}m`)+S.dim(pxC,x3,212,`L₃=${L3}m`);
if(!tr)out+=S.txt(x0,yB+44,`MA=${MA.toFixed(1)}`,'#22c55e',10)+S.txt(pxB,yB+44,`MB=${MB.toFixed(1)}`,'#f43f5e',10.5)+S.txt(pxC,yB+44,`MC=${MC.toFixed(1)}`,'#f43f5e',10.5)+S.txt(x3,yB+44,`MD=${MD.toFixed(1)}`,'#22c55e',10);
$('mainSvg').innerHTML=out;
const spans=[{nm:'AB',L:L1,q:q1,Me:MA,Md:MB},{nm:'BC',L:L2,q:q2,Me:MB,Md:MC},{nm:'CD',L:L3,q:q3,Me:MC,Md:MD}];
plotVM(Ltot,x0,x3,mkXs(Ltot,[L1,L1+L2]),x=>evalContSpans(spans,x),'x',[[L1,'Apoio B'],[L1+L2,'Apoio C']]);
if(tr){$('diagWrap').style.display='none';$('probeBar').style.display='none';}else{$('diagWrap').style.display='flex';}
renderCritCards([
  {k:'Rotação θ_B',v:`${(D1*1e3).toFixed(3)} mrad`,sub:`${D1.toExponential(3)} rad`,tone:'ac'},
  {k:'Rotação θ_C',v:`${(D2*1e3).toFixed(3)} mrad`,sub:`${D2.toExponential(3)} rad`,tone:'ac'},
  {k:'Momento M_A',v:`${MA.toFixed(2)} kN·m`,sub:'Extremo esquerdo',tone:'ok'},
  {k:'Momento M_B',v:`${MB.toFixed(2)} kN·m`,sub:'Apoio interno B',tone:'wn'},
  {k:'Momento M_C',v:`${MC.toFixed(2)} kN·m`,sub:'Apoio interno C',tone:'wn'},
  {k:'Momento M_D',v:`${MD.toFixed(2)} kN·m`,sub:'Extremo direito',tone:'ok'}
],{badge:'Deslocamentos (g = 2)'});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Graus de Liberdade (g = 2) e Sistema Principal',why:'Travando apenas as 2 rotações internas (B e C), isolamos cada vão como barra tabelada (biengastada ou engastada-apoiada).',eq:`Incógnitas: D_1 = θ_B, D_2 = θ_C | Extremos A e D: <b>${isEng?'Engastados (4EI/L)':'Apoiados (3EI/L)'}</b>`,phys:'Convenção nodal adotada: momentos e rotações positivos no sentido HORÁRIO.',physLbl:'Na viga'},
{hd:'Passo 2 — Caso 0: Termos de Carga (f_10 e f_20)',why:'Soma os momentos de engastamento perfeito que chegam nas travas B e C devido às cargas q_1, q_2 e q_3.',eq:`<b>f_10 = ${mBA0.toFixed(2)} + (${mBC0.toFixed(2)}) = ${f10.toFixed(2)} kN·m</b><br><b>f_20 = ${mCB0.toFixed(2)} + (${mCD0.toFixed(2)}) = ${f20.toFixed(2)} kN·m</b>`,phys:'f_10 e f_20 são os desequilíbrios que forçam os nós B e C a girar quando soltamos as travas.',physLbl:'Na viga'},
{hd:'Passo 3 — Matriz de Rigidez [K] (Casos D_1 = 1 e D_2 = 1)',why:'Mede quanto momento surge em B e C para cada 1 radiano de giro (sempre simétrica: k_12 = k_21).',eq:`k_11 = <b>${k11.toFixed(1)}</b> | k_12 = k_21 = <b>${k12.toFixed(1)}</b> | k_22 = <b>${k22.toFixed(1)} kN·m/rad</b>`,phys:'A diagonal principal k_11 e k_22 soma a rigidez das duas barras ligadas a cada nó.',physLbl:'Na viga'},
{hd:'Passo 4 — Sistema de Equilíbrio [K]{D} + {f_0} = {0}',why:'Zera os momentos nas travas artificiais achando os giros reais θ_B e θ_C.',eq:`<span class="mat-box"><span>${k11.toFixed(1)}</span><span>${k12.toFixed(1)}</span><span>${k21.toFixed(1)}</span><span>${k22.toFixed(1)}</span></span> · {θ_B ; θ_C} = {${(-f10).toFixed(2)} ; ${(-f20).toFixed(2)}}<br>⇒ <b>θ_B = ${(D1*1e3).toFixed(3)} mrad</b> | <b>θ_C = ${(D2*1e3).toFixed(3)} mrad</b>`,phys:'Sinal (+) = giro horário do apoio; sinal (−) = giro anti-horário.',physLbl:'Na viga'},
{hd:'Passo 5 — Superposição dos Momentos Finais',why:'Soma o Caso 0 com o efeito real de θ_B e θ_C em cada extremo de barra.',eq:`<b>Fletores (+ baixo / − topo):</b> M_A = <b>${MA.toFixed(2)}</b> | M_B = <b>${MB.toFixed(2)}</b> | M_C = <b>${MC.toFixed(2)}</b> | M_D = <b>${MD.toFixed(2)} kN·m</b>`,phys:'Prova real nodal: M_BA + M_BC = 0,00 e M_CB + M_CD = 0,00 ✓.',physLbl:'Na viga'},
['Passo 6 — Equações de V(x) e M(x) por Vão',beamSegEqs(spans)]
]);
setSim([{label:'f_10',unit:'kN·m',val:f10},{label:'f_20',unit:'kN·m',val:f20},{label:'θ_B',unit:'mrad',val:D1*1e3},{label:'M_B',unit:'kN·m',val:MB},{label:'M_C',unit:'kN·m',val:MC}],tr);
}
function solveCross(tr=false){
const nV=parseInt($('crN')?.value||'2',10),L1=Math.max(.5,num('crL1',4)),L2=Math.max(.5,num('crL2',5)),L3=Math.max(.5,num('crL3',4));
const q1=Math.max(0,num('crQ1',12)),q2=Math.max(0,num('crQ2',16)),q3=Math.max(0,num('crQ3',8)),eA=$('crA').value==='engaste',eD=$('crC').value==='engaste';
let moms=[],tblHtml='',step1='',spans=[],Ltot=0,marks=[];
if(nV===2){
Ltot=L1+L2;
const kBA=(eA?4:3)/L1,kBC=(eD?4:3)/L2,fdBA=kBA/(kBA+kBC),fdBC=kBC/(kBA+kBC);
const mAB0=eA?-q1*L1*L1/12:0,mBA0=q1*L1*L1/(eA?12:8),mBC0=-q2*L2*L2/(eD?12:8),mCB0=eD?q2*L2*L2/12:0;
const d=mBA0+mBC0,dBA=-d*fdBA,dBC=-d*fdBC,tAB=eA?0.5*dBA:0,tCB=eD?0.5*dBC:0;
const mAB=mAB0+tAB,mBA=mBA0+dBA,mBC=mBC0+dBC,mCB=mCB0+tCB;
moms=[['A',mAB],['B',-mBA],['C',-mCB]];
step1=`k_BA = ${eA?4:3}/L_1 = ${kBA.toFixed(3)} | k_BC = ${eD?4:3}/L_2 = ${kBC.toFixed(3)}<br>FD_BA = <b>${fdBA.toFixed(3)}</b> | FD_BC = <b>${fdBC.toFixed(3)}</b>`;
tblHtml=`<div class="tbl-wrap"><table class="cross-tbl"><thead><tr><th>Etapa (horário +)</th><th>M_AB</th><th>M_BA</th><th>M_BC</th><th>M_CB</th></tr></thead><tbody>
<tr><td>Fator FD</td><td>${eA?'0,000':'1,000'}</td><td>${fdBA.toFixed(3)}</td><td>${fdBC.toFixed(3)}</td><td>${eD?'0,000':'1,000'}</td></tr>
<tr><td>M_0 (Eng. Perf.)</td><td>${mAB0.toFixed(2)}</td><td>${mBA0.toFixed(2)}</td><td>${mBC0.toFixed(2)}</td><td>${mCB0.toFixed(2)}</td></tr>
<tr><td>Dist. Nó B (Δ=${d.toFixed(2)})</td><td>—</td><td>${dBA.toFixed(2)}</td><td>${dBC.toFixed(2)}</td><td>—</td></tr>
<tr><td>Trans. (50%)</td><td>${tAB.toFixed(2)}</td><td>—</td><td>—</td><td>${tCB.toFixed(2)}</td></tr>
<tr class="tot"><td>Soma Final (hor.+)</td><td>${mAB.toFixed(2)}</td><td>${mBA.toFixed(2)}</td><td>${mBC.toFixed(2)}</td><td>${mCB.toFixed(2)}</td></tr>
<tr class="tot"><td>Fletor (+ baixo / − topo)</td><td>${moms[0][1].toFixed(2)}</td><td colspan="2" style="text-align:center">${moms[1][1].toFixed(2)}</td><td>${moms[2][1].toFixed(2)}</td></tr></tbody></table></div>`;
spans=[{nm:'AB',L:L1,q:q1,Me:moms[0][1],Md:moms[1][1]},{nm:'BC',L:L2,q:q2,Me:moms[1][1],Md:moms[2][1]}];
marks=[[L1,'Apoio B']];
}else{
Ltot=L1+L2+L3;
const kBA=(eA?4:3)/L1,kBC=4/L2,kCB=4/L2,kCD=(eD?4:3)/L3;
const fdBA=kBA/(kBA+kBC),fdBC=kBC/(kBA+kBC),fdCB=kCB/(kCB+kCD),fdCD=kCD/(kCB+kCD);
const v=[eA?-q1*L1*L1/12:0,q1*L1*L1/(eA?12:8),-q2*L2*L2/12,q2*L2*L2/12,-q3*L3*L3/(eD?12:8),eD?q3*L3*L3/12:0];
let rows=`<tr><td>Fator FD</td><td>${eA?'0,000':'1,000'}</td><td>${fdBA.toFixed(3)}</td><td>${fdBC.toFixed(3)}</td><td>${fdCB.toFixed(3)}</td><td>${fdCD.toFixed(3)}</td><td>${eD?'0,000':'1,000'}</td></tr><tr><td>M_0 (Eng. Perf.)</td>${v.map(x=>`<td>${x.toFixed(2)}</td>`).join('')}</tr>`;
let cur=[...v],tot=[...v];
for(let it=1;it<=12;it++){
const dB=cur[1]+cur[2],dC=cur[3]+cur[4];
const dist=[0,-dB*fdBA,-dB*fdBC,-dC*fdCB,-dC*fdCD,0],trans=[eA?0.5*dist[1]:0,0,0.5*dist[3],0.5*dist[2],0,eD?0.5*dist[4]:0];
for(let j=0;j<6;j++)tot[j]+=dist[j]+trans[j];
rows+=`<tr><td>Dist. ${it}</td><td>—</td><td>${dist[1].toFixed(2)}</td><td>${dist[2].toFixed(2)}</td><td>${dist[3].toFixed(2)}</td><td>${dist[4].toFixed(2)}</td><td>—</td></tr><tr><td>Trans. ${it} (50%)</td><td>${trans[0].toFixed(2)}</td><td>—</td><td>${trans[2].toFixed(2)}</td><td>${trans[3].toFixed(2)}</td><td>—</td><td>${trans[5].toFixed(2)}</td></tr>`;
cur=trans;if(Math.max(Math.abs(dB),Math.abs(dC))<0.005)break;
}
moms=[['A',tot[0]],['B',-tot[1]],['C',-tot[3]],['D',-tot[5]]];
step1=`Nó B: k_BA = ${kBA.toFixed(3)}, k_BC = ${kBC.toFixed(3)} ⇒ FD_BA = <b>${fdBA.toFixed(3)}</b>, FD_BC = <b>${fdBC.toFixed(3)}</b><br>Nó C: k_CB = ${kCB.toFixed(3)}, k_CD = ${kCD.toFixed(3)} ⇒ FD_CB = <b>${fdCB.toFixed(3)}</b>, FD_CD = <b>${fdCD.toFixed(3)}</b>`;
tblHtml=`<div class="tbl-wrap"><table class="cross-tbl"><thead><tr><th>Etapa (horário +)</th><th>M_AB</th><th>M_BA</th><th>M_BC</th><th>M_CB</th><th>M_CD</th><th>M_DC</th></tr></thead><tbody>${rows}<tr class="tot"><td>Soma Final (hor.+)</td>${tot.map(x=>`<td>${x.toFixed(2)}</td>`).join('')}</tr><tr class="tot"><td>Fletor (+ baixo / − topo)</td><td>${moms[0][1].toFixed(2)}</td><td colspan="2" style="text-align:center">${moms[1][1].toFixed(2)}</td><td colspan="2" style="text-align:center">${moms[2][1].toFixed(2)}</td><td>${moms[3][1].toFixed(2)}</td></tr></tbody></table></div>`;
spans=[{nm:'AB',L:L1,q:q1,Me:moms[0][1],Md:moms[1][1]},{nm:'BC',L:L2,q:q2,Me:moms[1][1],Md:moms[2][1]},{nm:'CD',L:L3,q:q3,Me:moms[2][1],Md:moms[3][1]}];
marks=[[L1,'Apoio B'],[L1+L2,'Apoio C']];
}
const x0=70,xEnd=690,yB=128,toX=x=>x0+(x/Ltot)*(xEnd-x0);
let out=S.txt(16,20,`VIGA CONTÍNUA DE ${nV} VÃOS (PROCESSO DE CROSS${nV===3?' ITERATIVO':''})`,'#38bdf8',11.5,'start',700);
let acc=0;
spans.forEach((sp,i)=>{
const xa=toX(acc),xb=toX(acc+sp.L);
if(sp.q>0)out+=S.qLoad(xa,xb,yB,sp.q);
out+=S.dim(xa,xb,212,`L${i+1}=${sp.L}m`);
acc+=sp.L;
});
out+=S.ln(x0,yB,xEnd,yB,'#e6edf7',5)+S.sup(x0,yB,eA?'engaste':'pino')+marks.map(([mx])=>S.sup(toX(mx),yB,'rolete')).join('')+S.sup(xEnd,yB,eD?'engaste':'rolete');
if(!tr){
const supXs=[0,...marks.map(m=>m[0]),Ltot];
moms.forEach(([nm,val],i)=>out+=S.txt(toX(supXs[i]),yB+44,`M${nm}=${val.toFixed(1)}`,(i===0||i===moms.length-1)?'#22c55e':'#f43f5e',10.2));
}
$('mainSvg').innerHTML=out;
const mStr=moms.map(([nm,v])=>`M_${nm} = ${v.toFixed(2)}`).join(' | ');
$('valMsg').className='val-banner '+(tr?'wn':'ok');
$('valMsg').innerHTML=eq(tr?`MODO TREINO CROSS (${nV} Vãos) — Calcule FD, M_0 e balanceie os nós internos.`:`Cross (${nV} Vãos) • ${mStr} kN·m`);
renderCritCards(moms.map(([nm,v],i)=>({
  k:`Momento M_${nm}`,
  v:`${v.toFixed(2)} kN·m`,
  sub:v<0?'Tração superior':'Tração inferior',
  tone:(i===0||i===moms.length-1)?'ok':'wn'
})),{badge:`Cross (${nV} vãos)`});
setSim(moms.map(([nm,val])=>({label:`M_${nm}`,unit:'kN·m',val})),tr);
plotVM(Ltot,x0,xEnd,mkXs(Ltot,marks.map(m=>m[0])),x=>evalContSpans(spans,x),'x',marks);
if(tr){$('diagWrap').style.display='none';$('probeBar').style.display='none';}else{$('diagWrap').style.display='flex';}
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Rigidez Relativa (k) e Fatores de Distribuição (FD)',why:'Define qual fração do desequilíbrio de cada nó interno vai para a barra esquerda e qual vai para a direita.',eq:step1,phys:'A soma dos FDs em cada nó interno fecha exatamente em 1,000.',physLbl:'Na viga'},
{hd:'Passo 2 — Tabela Iterativa de Cross (Balanceamento & Transmissão)',why:'Distribui (−ΔM)·FD em cada nó e transmite 50% ao extremo engastado oposto até o desequilíbrio zerar.',eq:tblHtml,phys:'Compare os valores finais com o Método dos Deslocamentos [K] — eles convergem para o mesmo resultado exato!',physLbl:'Na viga'},
['Passo 3 — Equações de V(x) e M(x) por Vão',beamSegEqs(spans)]
]);
}
function solveRec(tr=false){
const L=Math.max(1,num('rcL',6)),q=Math.max(0,num('rcQ',10)),EI=Math.max(10,num('rcEI',36000)),rho=num('rcR',10)/1000;
const RB0=3*q*L/8,MA0=-q*L*L/8,dRB=-3*EI*rho/Math.pow(L,3),dMA=3*EI*rho/(L*L),RB=RB0+dRB,MA=MA0+dMA;
$('valMsg').className='val-banner '+(tr?'wn':'ok');
$('valMsg').innerHTML=eq(tr?'MODO TREINO RECALQUE — Calcule M_A0, ΔM_A (+3EIρ/L²) e o momento final.':`Recalque • M_A: ${MA0.toFixed(2)} → ${MA.toFixed(2)} kN·m (Δ = ${dMA>=0?'+':''}${dMA.toFixed(2)}) | R_B = ${RB.toFixed(2)} kN`);
const x0=100,x1=640,yB=115,dy=Math.max(-35,Math.min(45,rho*2200));
let out=S.txt(16,20,'HIPERESTÁTICA COM RECALQUE DE APOIO (ENGASTE A + ROLETE B ↓ ρ)','#38bdf8',11.5,'start',700);
if(q>0)out+=S.qLoad(x0,x1,yB,q);
out+=S.ln(x0,yB,x1,yB,'#475569',1.5,'4 4')+`<path d="M${x0},${yB} C${x0+220},${yB} ${x1-180},${yB+dy} ${x1},${yB+dy}" fill="none" stroke="#f43f5e" stroke-width="3.5"/>`;
out+=S.sup(x0,yB,'engaste')+S.sup(x1,yB+dy,'rolete')+S.arr(x1+28,yB,x1+28,yB+dy,'#f43f5e',2)+S.txt(x1+36,yB+dy/2+4,`ρ=${(rho*1000).toFixed(0)}mm`,'#f43f5e',10.5,'start');
if(!tr)out+=S.txt(370,218,`MA final = ${MA.toFixed(2)} kN·m | RB final = ${RB.toFixed(2)} kN`,'#22c55e',11.5);
$('mainSvg').innerHTML=out;
renderCritCards([
  {k:'M_A (sem recalque)',v:`${MA0.toFixed(2)} kN·m`,sub:`R_B0 = ${RB0.toFixed(2)} kN`,tone:'ac'},
  {k:'Acréscimo ΔM_A',v:`${dMA>=0?'+':''}${dMA.toFixed(2)} kN·m`,sub:`ρ = ${(rho*1000).toFixed(0)} mm (↓)`,tone:'wn'},
  {k:'M_A final',v:`${MA.toFixed(2)} kN·m`,sub:MA>0?'Inverteu sinal (+)':'Tração superior (−)',tone:MA>0?'dg':'ok'},
  {k:'R_B final',v:`${RB.toFixed(2)} kN`,sub:`ΔR_B = ${dRB.toFixed(2)} kN`,tone:'ok'}
],{badge:'Recalque de Apoio'});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Parcela da carga distribuída q (sem recalque)',why:'Separamos primeiro o efeito das cargas verticais na viga com apoios indeslocáveis.',eq:`R_B0 = (3/8)·q·L = <b>${RB0.toFixed(2)} kN</b> | M_A0 = −q·L²/8 = <b>${MA0.toFixed(2)} kN·m</b>`,phys:'Sem recalque, o engaste A fica tracionado na fibra superior (M_A0 negativo).',physLbl:'Na viga'},
{hd:'Passo 2 — Parcela do recalque ρ = '+rho+' m (EI não cancela!)',why:'O recalque impõe curvatura forçada proporcional a EI; usamos kN e m em tudo.',eq:`ΔR_B = −3·EI·ρ / L³ = <b>${dRB.toFixed(2)} kN</b> | ΔM_A = +3·EI·ρ / L² = <b>+${dMA.toFixed(2)} kN·m</b>`,phys:'Quanto mais rígida a viga (maior EI), maior o esforço gerado pelo mesmo recalque!',physLbl:'Na viga'},
{hd:'Passo 3 — Superposição Final',why:'Somamos a parcela de carga com a parcela de recalque para achar o esforço real na obra.',eq:`M_A = ${MA0.toFixed(2)} + (${dMA.toFixed(2)}) = <b>${MA.toFixed(2)} kN·m</b> | R_B = <b>${RB.toFixed(2)} kN</b>`,phys:MA>0?'Atenção: o recalque foi tão forte que INVERTEU o sinal do momento no engaste A (agora traciona embaixo)!':'O recalque aliviou parcialmente o momento negativo no engaste A.',physLbl:'Na viga'}
]);
setSim([{label:'ΔM_A',unit:'kN·m',val:dMA},{label:'M_A final',unit:'kN·m',val:MA},{label:'R_B final',unit:'kN',val:RB}],tr);
}
function solveSpring(tr=false){
const L=Math.max(1,num('elL',8)),a=Math.min(L-.1,Math.max(.1,num('elXm',4))),b=L-a,k=Math.max(1,num('elK',5000)),q=Math.max(0,num('elQ',10)),EI=Math.max(10,num('elEI',60000));
const d10=(q*a*(Math.pow(L,3)-2*L*a*a+Math.pow(a,3)))/(24*EI),f11=(a*a*b*b)/(3*EI*L),fM=d10/(f11+1/k),uM=fM/k;
const RA=q*L/2-fM*(b/L),RB=q*L/2-fM*(a/L);
$('valMsg').className='val-banner '+(tr?'wn':'ok');
$('valMsg').innerHTML=eq(tr?'MODO TREINO MOLA — Calcule δ_10(a), f_11(a,b), 1/k e a força X_mola.':`Apoio Elástico • X_mola = ${fM.toFixed(2)} kN | u = ${(uM*1000).toFixed(2)} mm | R_A = ${RA.toFixed(2)} | R_B = ${RB.toFixed(2)} kN`);
const x0=95,x1=665,yB=118,pxM=x0+(a/L)*(x1-x0);
let out=S.txt(16,20,'VIGA BIAPOIADA COM APOIO ELÁSTICO INTERMEDIÁRIO (MOLA k)','#38bdf8',11.5,'start',700);
if(q>0)out+=S.qLoad(x0,x1,yB,q);
out+=S.ln(x0,yB,x1,yB,'#e6edf7',5)+S.sup(x0,yB,'pino')+S.sup(x1,yB,'rolete')+S.spring(pxM,yB,46);
out+=S.txt(pxM+18,yB+30,`k=${k} kN/m`,'#22c55e',10.5,'start')+S.dim(x0,pxM,218,`xm=${a}m`)+S.dim(pxM,x1,218,`${b.toFixed(1)}m`);
if(!tr)out+=S.txt(pxM+18,yB+45,`X=${fM.toFixed(1)} kN (u=${(uM*1000).toFixed(2)}mm)`,'#f59e0b',10.5,'start')+S.txt(x0,yB+42,`RA=${RA.toFixed(1)}`,'#22c55e',10.5)+S.txt(x1,yB+42,`RB=${RB.toFixed(1)}`,'#22c55e',10.5);
$('mainSvg').innerHTML=out;
renderCritCards([
  {k:'Força X_mola',v:`${fM.toFixed(2)} kN`,sub:`k = ${k} kN/m`,tone:'wn'},
  {k:'Cedimento u',v:`${(uM*1000).toFixed(2)} mm`,sub:`em x_m = ${a} m`,tone:'ac'},
  {k:'Reação R_A',v:`${RA.toFixed(2)} kN`,sub:'Apoio esquerdo',tone:'ok'},
  {k:'Reação R_B',v:`${RB.toFixed(2)} kN`,sub:'Apoio direito',tone:'ok'}
],{badge:'Apoio Elástico'});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Sistema Principal (Viga biapoiada sem a mola)',why:'Calculamos quanto a viga afundaria no ponto x_m = '+a+' m se a mola não existisse.',eq:`δ_10 = q·a·(L³ − 2L·a² + a³) / (24·EI) = <b>${(d10*1000).toFixed(2)} mm</b> (${d10.toFixed(6)} m)`,phys:'Essa é a flecha livre que a mola vai tentar segurar.',physLbl:'Na viga'},
{hd:'Passo 2 — Flexibilidade da viga (f_11) e da mola (1/k)',why:'Como a mola cede u = X/k, somamos 1/k à flexibilidade da viga f_11 (mantendo EI explícito!).',eq:`f_11 = <b>${f11.toExponential(3)} m/kN</b> | 1/k = <b>${(1/k).toExponential(3)} m/kN</b>`,phys:'Se k → ∞ (apoio rígido), 1/k → 0 e voltamos ao apoio comum.',physLbl:'Na viga'},
{hd:'Passo 3 — Compatibilidade e Reações Finais',why:'A compatibilidade δ_10 − f_11·X = X/k isola a força real absorvida pela mola.',eq:`X_mola = <b>${fM.toFixed(2)} kN</b> (cedimento u = <b>${(uM*1000).toFixed(2)} mm</b>)<br>R_A = <b>${RA.toFixed(2)} kN</b> | R_B = <b>${RB.toFixed(2)} kN</b>`,phys:'A mola alivia os apoios A e B absorvendo '+fM.toFixed(1)+' kN enquanto comprime '+(uM*1000).toFixed(2)+' mm.',physLbl:'Na viga'}
]);
setSim([{label:'X_mola',unit:'kN',val:fM},{label:'u (mola)',unit:'mm',val:uM*1000},{label:'R_A',unit:'kN',val:RA},{label:'R_B',unit:'kN',val:RB}],tr);
}

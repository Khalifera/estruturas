function rM1(){
const t=$('m1T').value,w=$('m1F');
hideGabarito();setProbe(null);
$('btnDiag').style.display='inline-block';$('diagWrap').style.display='flex';
setLabUi(t==='lab');
if(t==='lab'){renderLabSide();solveLab();return;}
const act=fn=>`<div class="ctrl-actions"><button class="bp" type="button" onclick="${fn}(false)">Calcular</button><button class="ba" type="button" onclick="sortM1()">Sortear</button></div>`;
if(t==='viga'){
w.innerHTML=`<details class="grp" open><summary>1. Geometria &amp; Apoios</summary><div class="grp-body">${inp('iL','Vão AB: L (m)',6,'.5','min="2" max="20"')}${inp('iBal','Balanço (m)',0,'.5','min="0" max="6"')}${sel('iA','Apoio A',[['pino','Pino'],['engaste','Engaste']])}${sel('iB','Apoio B',[['rolete','Rolete'],['livre','Livre']])}</div></details>
<details class="grp" open><summary>2. Cargas Pontuais (P₁, P₂)</summary><div class="grp-body">${inp('iP','P₁ (kN)',24,2)}${inp('iPa','Pos. a₁ (m)',2,'.5')}${inp('iP2','P₂ (kN)',0,2)}${inp('iPa2','Pos. a₂ (m)',4,'.5')}</div></details>
<details class="grp" open><summary>3. Distribuída Trapezoidal</summary><div class="grp-body">${inp('iQ1','q₁ (kN/m)',4,1)}${inp('iQ2','q₂ (kN/m)',4,1)}${inp('iX1','Início x₁ (m)',0,'.5')}${inp('iX2','Fim x₂ (m)',6,'.5')}</div></details>
<details class="grp"><summary>4. Momento M₀ &amp; Rigidez EI</summary><div class="grp-body">${inp('iM0','M₀ (kN·m)',0,5)}${inp('iXm','Pos. x_M (m)',3,'.5')}${inp('iEI','Rigidez EI (kN·m²)',30000,5000,'min="100"','class="ctrl-full"')}</div></details>${act('solveBeam')}`;
solveBeam(false);
}else{
w.innerHTML=`<div class="ctrl-grid">${inp('liL','Vão AB: L (m)',8,'.5','min="2" max="20"')}${inp('liC1','Bal. Esq. c₁ (m)',0,'.5','min="0" max="5"')}${inp('liC2','Bal. Dir. c₂ (m)',2,'.5','min="0" max="5"')}${inp('liXs','Seção x_S (de A)',4,'.5')}${inp('liP','P móvel (kN)',20,5)}${inp('liQ','q móvel (kN/m)',10,2)}</div>${act('solveLI1')}`;
solveLI1(false);
}
}
function sortM1(){
hideGabarito(true);
if($('m1T').value==='li'){
const L=pick([6,8,10]),c1=pick([0,1.5,2]),c2=pick([0,2,2.5]);
$('liL').value=L;$('liC1').value=c1;$('liC2').value=c2;$('liXs').value=pick([2,L/2,L-2]);$('liP').value=pick([15,20,30]);$('liQ').value=pick([6,10,12]);
solveLI1(true);return;
}
const L=pick([4,5,6,8]),bal=Math.random()<.3?pick([1.5,2]):0,Ltot=L+bal;
const P1=pick([0,12,16,20,24]),a1=Math.min(Ltot-.5,pick([1.5,2,3]));
const P2=Math.random()<.5?pick([10,15,20]):0,a2=Math.min(Ltot-.5,Math.max(a1+1,pick([3.5,4,5])));
const q1=pick([0,2,4,6]),q2=pick([4,6,8,10]),x1=Math.random()<.35?pick([1,2]):0,x2=L;
const M0=Math.random()<.35?pick([-20,-15,15,20]):0;
$('iL').value=L;$('iBal').value=bal;$('iP').value=P1;$('iPa').value=a1;$('iP2').value=P2;$('iPa2').value=a2;
$('iQ1').value=q1;$('iQ2').value=q2;$('iX1').value=x1;$('iX2').value=x2;$('iM0').value=M0;$('iXm').value=Math.min(L-.5,pick([2,3,4]));
solveBeam(true);
}
function solveBeam(tr=false){
const L=Math.max(1,num('iL',6)),bal=Math.max(0,num('iBal',0)),P1=Math.max(0,num('iP',0)),a1=num('iPa',2),P2=Math.max(0,num('iP2',0)),a2=num('iPa2',4);
const q1=Math.max(0,num('iQ1',4)),q2=Math.max(0,num('iQ2',4)),M0=num('iM0',0),xM=num('iXm',3);
const tA=$('iA').value,tB=$('iB').value,Ltot=L+(tB==='rolete'?bal:0);
const x1q=Math.max(0,Math.min(Ltot,num('iX1',0))),x2q=Math.max(x1q,Math.min(Ltot,num('iX2',Ltot)));
const vm=$('valMsg'),svg=$('mainSvg');
if(tA==='pino'&&tB==='livre'){
vm.className='val-banner er';vm.textContent='ERRO ESTRUTURAL: Pino + Livre é HIPOSTÁTICA (r = 2 < 3, mecanismo instável). Use Engaste + Livre ou Pino + Rolete.';
svg.innerHTML=S.txt(380,125,'ESTRUTURA HIPOSTÁTICA (INSTÁVEL) — Ajuste os apoios A e B','#f43f5e',13);
setProbe(null);$('shearSvg').innerHTML='';$('momentSvg').innerHTML='';$('extraSvg').style.display='none';$('ansCrit').innerHTML='';$('ansSteps').innerHTML='';return;
}
const hasP1=P1>0&&a1>0&&a1<=Ltot,hasP2=P2>0&&a2>0&&a2<=Ltot,hasM=M0!==0&&xM>0&&xM<=Ltot;
const dq=x2q-x1q,hasQ=(q1+q2)>0&&dq>1e-4,slopeQ=hasQ?(q2-q1)/dq:0,Qtr=hasQ?0.5*(q1+q2)*dq:0;
const xCG=hasQ?x1q+(dq/3)*((q1+2*q2)/(q1+q2)):0;
const qDropV=x=>{if(!hasQ||x<=x1q)return 0;if(x>=x2q)return Qtr;const u=x-x1q;return q1*u+0.5*slopeQ*u*u;};
const qDropM=x=>{if(!hasQ||x<=x1q)return 0;if(x>=x2q)return Qtr*(x-xCG);const u=x-x1q;return 0.5*q1*u*u+(slopeQ/6)*u*u*u;};
const sumF=Qtr+(hasP1?P1:0)+(hasP2?P2:0),sumMA=Qtr*xCG+(hasP1?P1*a1:0)+(hasP2?P2*a2:0)+(hasM?M0:0);
let Ay=0,By=0,Ma=0,tipoLabel='Isostática',st=[];
if(tA==='engaste'&&tB==='livre'){
Ay=sumF;Ma=-sumMA;tipoLabel='Balanço Isostático';
st=[
{hd:'Passo 1 — Resultante da Carga Distribuída (Trapezoidal/Parcial)',why:'Concentramos a carga distribuída na sua área Q (no centro de gravidade x_CG) apenas para achar as reações externas com menos conta.',eq:hasQ?`Intervalo [${x1q} m ; ${x2q} m] (d = ${dq.toFixed(2)} m): Q = (q_1 + q_2)·d / 2 = <b>${Qtr.toFixed(2)} kN</b> em x_CG = <b>${xCG.toFixed(2)} m</b>`:'Sem carga distribuída ativa.',phys:'Lembre-se: na hora de traçar V(x) e M(x), a carga continua distribuída ao longo da viga.'},
{hd:'Passo 2 — Equilíbrio Vertical (ΣF_y = 0)',why:'Como só existe um apoio (engaste A), ele absorve 100% da soma das cargas verticais.',eq:`A_y = Q + P_1 + P_2 = ${Qtr.toFixed(2)} + ${hasP1?P1:0} + ${hasP2?P2:0} = <b>${Ay.toFixed(2)} kN (↑)</b>`,phys:`O engaste sustenta ${Ay.toFixed(2)} kN para cima para impedir a queda da viga.`},
{hd:'Passo 3 — Momento no Engaste A (ΣM_A = 0)',why:'Calculamos o momento de reação que o engaste faz para impedir o balanço de girar para baixo.',eq:`M_A = −(Q·x_CG + P_1·a_1 + P_2·a_2 + M_0) = <b>${Ma.toFixed(2)} kN·m</b>`,phys:Ma<0?'Sinal negativo indica <b>tração na fibra superior</b> junto ao engaste (onde a viga tende a abrir em cima).':'Sinal positivo indica tração na fibra inferior junto ao engaste.'}
];
}else if(tA==='engaste'&&tB==='rolete'){
const Np=400,dx=L/Np;let dB=0;
for(let i=0;i<=Np;i++){
const x=i*dx,w=(i===0||i===Np)?0.5:1;
const M0x=-sumMA+sumF*x-qDropM(x)-(hasP1&&x>a1?P1*(x-a1):0)-(hasP2&&x>a2?P2*(x-a2):0)+(hasM&&x>=xM?M0:0);
dB+=w*M0x*(-(L-x))*dx;
}
const f11=Math.pow(L,3)/3;
By=dB/f11;Ay=sumF-By;Ma=By*L-sumMA;tipoLabel='Hiperestática Grau 1 (Engaste + Rolete)';
st=[
{hd:'Passo 1 — Método das Forças (SP = Balanço em A)',why:'Como Engaste + Rolete tem 4 reações (hiperestática), retiramos o rolete B (X_1 = B_y) para transformar em um balanço isostático.',eq:`Flexibilidade unitária em B (carga 1 ↑ na ponta): EI·f_11 = L³ / 3 = <b>${f11.toFixed(2)}</b>`,phys:'f_11 mede quanto a ponta B sobe quando aplicamos 1 kN para cima.'},
{hd:'Passo 2 — Compatibilidade em B (δ_B0 + f_11·B_y = 0)',why:'Impõe que o deslocamento vertical real no rolete B continue sendo zero (a viga não afunda no apoio).',eq:`EI·δ_B0 = ${(-dB).toFixed(2)} ⇒ B_y = ${dB.toFixed(2)} / ${f11.toFixed(2)} = <b>${By.toFixed(2)} kN</b>`,phys:`O rolete B alivia o engaste assumindo ${By.toFixed(2)} kN da carga total.`},
{hd:'Passo 3 — Equilíbrio Global (A_y e M_A)',why:'Agora que conhecemos B_y, a Estática comum (ΣF_y = 0 e ΣM_A = 0) fecha as reações no engaste A.',eq:`A_y = ${sumF.toFixed(2)} − ${By.toFixed(2)} = <b>${Ay.toFixed(2)} kN</b> | M_A = B_y·L − ΣM_cargas = <b>${Ma.toFixed(2)} kN·m</b>`,phys:Ma<0?'M_A negativo indica <b>tração na fibra superior</b> no engaste A.':'M_A positivo indica tração na fibra inferior no engaste A.'}
];
}else{
By=sumMA/L;Ay=sumF-By;tipoLabel=bal>0?'Biapoiada com Balanço':'Biapoiada Isostática';
st=[
{hd:'Passo 1 — Resultante da Carga Distribuída (Trapezoidal/Parcial)',why:'Substituir a carga distribuída pela área Q aplicada no centróide x_CG permite calcular o braço de alavanca em ΣM_A = 0.',eq:hasQ?`Em [${x1q} ; ${x2q} m]: Q = (${q1}+${q2})·${dq.toFixed(1)}/2 = <b>${Qtr.toFixed(2)} kN</b> em x_CG = <b>${xCG.toFixed(2)} m</b>`:'Sem carga distribuída ativa.',phys:'Use Q somente para reações externas; para os diagramas internos a carga permanece distribuída.'},
{hd:'Passo 2 — Momentos no Pino A (ΣM_A = 0)',why:'Escolhemos o polo no Pino A para zerar os braços de A_x e A_y e isolar B_y em uma única equação.',eq:`B_y·${L} = ${hasQ?`${Qtr.toFixed(2)}·${xCG.toFixed(2)}`:'0'}${hasP1?` + ${P1}·${a1}`:''}${hasP2?` + ${P2}·${a2}`:''}${hasM?` + (${M0})`:''} ⇒ <b>B_y = ${By.toFixed(2)} kN</b>`,phys:By>=0?`B_y positivo (${By.toFixed(2)} kN): o apoio B empurra a viga <b>para cima (↑)</b>.`:`B_y negativo (${By.toFixed(2)} kN): a viga tende a levantar em B, exigindo reação <b>para baixo (↓)</b>.`},
{hd:'Passo 3 — Equilíbrio Vertical (ΣF_y = 0)',why:'Com B_y já conhecido, a soma de forças verticais entrega diretamente o que sobra para o apoio A.',eq:`A_y = ${sumF.toFixed(2)} − (${By.toFixed(2)}) = <b>${Ay.toFixed(2)} kN</b>`,phys:Ay>=0?`A_y positivo (${Ay.toFixed(2)} kN): o pino A empurra a viga <b>para cima (↑)</b>.`:`A_y negativo (${Ay.toFixed(2)} kN): o pino A segura a viga <b>puxando para baixo (↓)</b>.`}
];
}
vm.className='val-banner '+(tr?'wn':'ok');
vm.innerHTML=eq(tr?`MODO TREINO (${tipoLabel}) — Resolva no caderno e digite no Simulado abaixo.`:`${tipoLabel} • A_y = ${Ay.toFixed(2)} kN | B_y = ${By.toFixed(2)} kN | M_A = ${Ma.toFixed(2)} kN·m`);
const x0=95,x1=675,yB=142,toX=x=>x0+(x/Ltot)*(x1-x0),pxB=toX(L);
let out=S.txt(16,20,`MODELO ESTRUTURAL — ${tipoLabel.toUpperCase()}`,'#38bdf8',11.5,'start',700);
if(hasQ)out+=S.qTrap(toX(x1q),toX(x2q),yB,q1,q2);
if(hasP1){const pxP=toX(a1);out+=S.arr(pxP,yB-72,pxP,yB-4,'#f59e0b',2.8)+S.txt(pxP,yB-78,`P₁=${P1} (a₁=${a1}m)`,'#f59e0b',10.5)}
if(hasP2){const pxP=toX(a2);out+=S.arr(pxP,yB-72,pxP,yB-4,'#c084fc',2.8)+S.txt(pxP,yB-78,`P₂=${P2} (a₂=${a2}m)`,'#c084fc',10.5)}
if(hasM){const pxM=toX(xM);out+=S.mom(pxM,yB,M0,'#f43f5e')+S.txt(pxM,yB-24,`M₀=${M0>0?'+':''}${M0}`,'#f43f5e',10.5)}
out+=S.ln(x0,yB,x1,yB,'#e6edf7',5.5)+S.sup(x0,yB,tA)+(tB==='rolete'?S.sup(pxB,yB,'rolete'):'');
out+=S.dim(x0,pxB,215,`L = ${L} m`)+(bal>0&&tB==='rolete'?S.dim(pxB,x1,215,`c = ${bal} m`):'');
if(!tr){
out+=S.arr(x0,yB+54,x0,yB+26,'#22c55e',2)+S.txt(x0,yB+66,`Ay=${Ay.toFixed(1)}`,'#22c55e',10.5);
if(tB==='rolete')out+=S.arr(pxB,yB+54,pxB,yB+26,'#22c55e',2)+S.txt(pxB,yB+66,`By=${By.toFixed(1)}`,'#22c55e',10.5);
if(tA==='engaste'&&Math.abs(Ma)>1e-3)out+=S.txt(x0-14,yB-36,`MA=${Ma.toFixed(1)}`,'#f43f5e',10.5,'end');
}else out+=S.txt(x0,yB+40,'A (0)','#94a3b8',10.5)+(tB==='rolete'?S.txt(pxB,yB+40,`B (${L}m)`,'#94a3b8',10.5):'');
svg.innerHTML=out;
const crit=[0,Ltot];if(tB==='rolete'&&L<Ltot)crit.push(L);if(hasP1)crit.push(a1);if(hasP2)crit.push(a2);if(hasM)crit.push(xM);if(hasQ)crit.push(x1q,x2q);
const xs=mkXs(Ltot,crit,180);
const evalFn=x=>({
V:Ay-qDropV(x)-(hasP1&&x>=a1?P1:0)-(hasP2&&x>=a2?P2:0)+(tB==='rolete'&&x>=L?By:0),
M:Ma+Ay*x-qDropM(x)-(hasP1&&x>a1?P1*(x-a1):0)-(hasP2&&x>a2?P2*(x-a2):0)+(tB==='rolete'&&x>L?By*(x-L):0)+(hasM&&x>=xM?M0:0)
});
const marks=tB==='rolete'&&bal>0?[[L,'Apoio B']]:[];
const {maxV,maxM}=plotVM(Ltot,x0,x1,xs,evalFn,'x',marks);
const EI=Math.max(100,num('iEI',30000)),Nint=400,dxE=Ltot/Nint;
const th0=new Array(Nint+1).fill(0),y0=new Array(Nint+1).fill(0);
let prevK=evalFn(0).M/EI;
for(let i=1;i<=Nint;i++){const curK=evalFn(i*dxE).M/EI;th0[i]=th0[i-1]+0.5*(prevK+curK)*dxE;y0[i]=y0[i-1]+0.5*(th0[i-1]+th0[i])*dxE;prevK=curK;}
let C1=0;
if(tA==='pino'&&tB==='rolete'){const fIdx=(L/Ltot)*Nint,i0=Math.min(Nint-1,Math.floor(fIdx)),fr=fIdx-i0;C1=-(y0[i0]*(1-fr)+y0[i0+1]*fr)/L;}
const evalDef=x=>{
const f=Math.max(0,Math.min(Nint,(x/Ltot)*Nint)),i0=Math.min(Nint-1,Math.floor(f)),fr=f-i0;
const th=(th0[i0]*(1-fr)+th0[i0+1]*fr)+C1,yM=(y0[i0]*(1-fr)+y0[i0+1]*fr)+C1*x;
return{val:yM*1000,th:th*1000,txt:`y = ${(yM*1000).toFixed(2)} mm`};
};
let dMax={x:0,y:0};
for(let i=0;i<=Nint;i++){const xi=i*dxE,yi=evalDef(xi).val;if(Math.abs(yi)>Math.abs(dMax.y))dMax={x:xi,y:yi};}
const thA=evalDef(0).th,thB=evalDef(L).th;
plotExtra(`LINHA ELÁSTICA y(x) [mm] (EI = ${EI.toLocaleString('pt-BR')} kN·m²) • δ máx = ${dMax.y.toFixed(2)} mm (x=${dMax.x.toFixed(2)} m) | θA = ${thA.toFixed(2)} mrad | θB = ${thB.toFixed(2)} mrad`,'#22c55e',Ltot,x0,x1,xs,evalDef,marks,false);
if(tr){$('diagWrap').style.display='none';$('probeBar').style.display='none';}else{$('diagWrap').style.display='flex';}
const mCheckB=-Ma-Ay*L+Qtr*(L-xCG)+(hasP1?P1*(L-a1):0)+(hasP2?P2*(L-a2):0)-(hasM?M0:0);
st.push(['Passo 4 — Prova Real de Equilíbrio (ΣM_B = 0)',`ΣM_B = −M_A − A_y·L + Q·(L − x_CG)${hasP1?' + P_1·(L−a_1)':''}${hasP2?' + P_2·(L−a_2)':''}${hasM?' − M_0':''} = <b>${Math.abs(mCheckB)<1e-2?'0,00 ✓':mCheckB.toFixed(2)}</b>`]);
const ptsSeg=[...new Set(crit.map(v=>+v.toFixed(4)))].sort((u,v)=>u-v),segLines=[];
for(let k=0;k<ptsSeg.length-1;k++){
const x1s=ptsSeg[k],x2s=ptsSeg[k+1],xm=0.5*(x1s+x2s);
const rIni=evalFn(x1s+1e-6),rFim=evalFn(x2s-1e-6),inQ=hasQ&&xm>x1q&&xm<x2q;
const qIni=inQ?(q1+slopeQ*(x1s-x1q)):0,uLbl=x1s>1e-4?`(x − ${x1s.toFixed(1)})`:'x';
const vExpr=`${rIni.V.toFixed(2)}`+(inQ?(Math.abs(qIni)>1e-4?` − ${qIni.toFixed(2)}·${uLbl}`:'')+(Math.abs(slopeQ)>1e-4?` ${slopeQ>0?'−':'+'} ${(Math.abs(slopeQ)/2).toFixed(3)}·${uLbl}²`:''):'');
const mExpr=`${rIni.M.toFixed(2)} ${rIni.V>=0?'+':'−'} ${Math.abs(rIni.V).toFixed(2)}·${uLbl}`+(inQ?(Math.abs(qIni)>1e-4?` − ${(qIni/2).toFixed(2)}·${uLbl}²`:'')+(Math.abs(slopeQ)>1e-4?` ${slopeQ>0?'−':'+'} ${(Math.abs(slopeQ)/6).toFixed(4)}·${uLbl}³`:''):'');
segLines.push(`<b>Trecho ${k+1} (${x1s.toFixed(2)} m &lt; x &lt; ${x2s.toFixed(2)} m):</b><br>• V(x) = ${vExpr} &nbsp;[${rIni.V.toFixed(2)} → ${rFim.V.toFixed(2)} kN]<br>• M(x) = ${mExpr} &nbsp;[${rIni.M.toFixed(2)} → ${rFim.M.toFixed(2)} kN·m]`);
}
st.push(['Passo 5 — Equações de Cortante V(x) e Momento M(x) por Trecho',segLines.join('<br><br>'),'Equações expressas a partir do início de cada trecho (corte pela esquerda).']);
st.push(['Passo 6 — Esforços Críticos e Linha Elástica (EI = '+EI+' kN·m²)',`|V|_max = <b>${Math.abs(maxV.V).toFixed(2)} kN</b> (x = ${maxV.x.toFixed(2)} m) | |M|_max = <b>${Math.abs(maxM.M).toFixed(2)} kN·m</b> (x = ${maxM.x.toFixed(2)} m)<br>Flecha máxima: <b>δ_max = ${dMax.y.toFixed(2)} mm</b> (x = ${dMax.x.toFixed(2)} m) | θ_A = <b>${thA.toFixed(2)} mrad</b>, θ_B = <b>${thB.toFixed(2)} mrad</b>`]);
renderCritCards([
  {k:'Reação A_y',v:`${Ay.toFixed(2)} kN`,sub:tA==='engaste'?'Engaste em A':'Pino em A',tone:'ok'},
  ...(tB==='rolete'?[{k:'Reação B_y',v:`${By.toFixed(2)} kN`,sub:`Rolete em x = ${L} m`,tone:'ok'}]:[]),
  ...(tA==='engaste'?[{k:'Momento M_A',v:`${Ma.toFixed(2)} kN·m`,sub:Ma<0?'Tração superior':'Tração inferior',tone:'dg'}]:[]),
  {k:'|V|_max',v:`${Math.abs(maxV.V).toFixed(2)} kN`,sub:`em x = ${maxV.x.toFixed(2)} m`,tone:'ac'},
  {k:'|M|_max',v:`${Math.abs(maxM.M).toFixed(2)} kN·m`,sub:`em x = ${maxM.x.toFixed(2)} m`,tone:'wn'},
  {k:'δ_max',v:`${dMax.y.toFixed(2)} mm`,sub:`em x = ${dMax.x.toFixed(2)} m`,tone:'ok'}
],{badge:tipoLabel});
$('ansSteps').innerHTML=stepsHtml(st);
const simF=[{label:'A_y',unit:'kN',val:Ay}];
if(tB==='rolete')simF.push({label:'B_y',unit:'kN',val:By});
if(tA==='engaste')simF.push({label:'M_A',unit:'kN·m',val:Ma});
simF.push({label:'|V|_max',unit:'kN',val:Math.abs(maxV.V)},{label:'|M|_max',unit:'kN·m',val:Math.abs(maxM.M)});
setSim(simF,tr);
}
function solveLI1(tr=false){
const L=Math.max(2,num('liL',8)),c1=Math.max(0,num('liC1',0)),c2=Math.max(0,num('liC2',2)),xS=Math.max(.2,Math.min(L-.2,num('liXs',4))),Pm=Math.max(0,num('liP',20)),qm=Math.max(0,num('liQ',10));
const Ltot=c1+L+c2,xA=c1,xB=c1+L,xSg=c1+xS,bS=L-xS;
const evalRA=x=>(xB-x)/L,evalVS=x=>x<xSg?-((x-xA)/L):(xB-x)/L,evalMS=x=>x<=xSg?(x-xA)*(bS/L):(xB-x)*(xS/L);
const msMax=xS*bS/L,msMinL=-c1*(bS/L),msMinR=-c2*(xS/L),vsPos=bS/L,vsNeg=-xS/L;
const areaMp=0.5*L*msMax,areaMn=0.5*c1*msMinL+0.5*c2*msMinR,MenvMax=Pm*msMax+qm*areaMp,MenvMin=Pm*Math.min(msMinL,msMinR)+qm*areaMn;
$('valMsg').className='val-banner '+(tr?'wn':'ok');
$('valMsg').innerHTML=eq(tr?'MODO TREINO L.I. (Müller-Breslau) — Calcule o pico M_S(S), o salto de V_S e a envoltória.':`Linhas de Influência (Seção S em x_S = ${xS} m) • Pico M_S = +${msMax.toFixed(2)} m | Salto V_S: ${vsNeg.toFixed(2)} → +${vsPos.toFixed(2)} | M_env,max = +${MenvMax.toFixed(1)} kN·m`);
const x0=75,x1=685,yB=136,toX=x=>x0+(x/Ltot)*(x1-x0);
let out=S.txt(16,20,'LINHAS DE INFLUÊNCIA (MÜLLER-BRESLAU) — CARGA UNITÁRIA P = 1 MÓVEL','#38bdf8',11.5,'start',700);
out+=S.ln(x0,yB,x1,yB,'#e6edf7',5.5)+S.sup(toX(xA),yB,'pino')+S.sup(toX(xB),yB,'rolete');
out+=S.ln(toX(xSg),65,toX(xSg),yB+18,'#f59e0b',2.2,'5 3')+S.txt(toX(xSg),56,`Seção S (xS = ${xS} m)`,'#f59e0b',11);
out+=S.arr(toX(xSg),78,toX(xSg),yB-5,'#22c55e',2.4)+S.txt(toX(xSg)+10,94,'P = 1 (móvel)','#22c55e',10.5,'start');
if(c1>0)out+=S.dim(x0,toX(xA),212,`c₁=${c1}m`);
out+=S.dim(toX(xA),toX(xB),212,`L=${L}m`);
if(c2>0)out+=S.dim(toX(xB),x1,212,`c₂=${c2}m`);
$('mainSvg').innerHTML=out;
const xs=mkXs(Ltot,[xA,xSg,xB]),marks=[[xA,'Apoio A'],[xSg,'Seção S'],[xB,'Apoio B']];
plotVM(Ltot,x0,x1,xs,x=>({V:evalVS(x),M:evalMS(x)}),'x',marks);
plotExtra(`L.I. REAÇÃO RA(x) [adim.] • Em A: +1,00 | Em B: 0,00${c1>0?` | Ponta esq.: +${evalRA(0).toFixed(2)}`:''}${c2>0?` | Ponta dir.: ${evalRA(Ltot).toFixed(2)}`:''}`,'#22c55e',Ltot,x0,x1,xs,x=>({val:evalRA(x),txt:`R_A = ${evalRA(x).toFixed(3)}`}),marks,true);
if(tr){$('diagWrap').style.display='none';$('probeBar').style.display='none';}else{$('diagWrap').style.display='flex';}
renderCritCards([
  {k:'Pico L.I. M_S',v:`+${msMax.toFixed(3)} m`,sub:`Seção S (x = ${xS} m)`,tone:'wn'},
  {k:'M_S (bal. esq./dir.)',v:`${msMinL.toFixed(2)} / ${msMinR.toFixed(2)} m`,sub:'Ordenadas nos extremos',tone:'dg'},
  {k:'Salto L.I. V_S',v:`${vsNeg.toFixed(3)} → +${vsPos.toFixed(3)}`,sub:'ΔV = 1,00 em S',tone:'ac'},
  {k:'M_S,max (env.)',v:`+${MenvMax.toFixed(2)} kN·m`,sub:`P=${Pm} kN, q=${qm} kN/m`,tone:'ok'},
  {k:'M_S,min (env.)',v:`${MenvMin.toFixed(2)} kN·m`,sub:'Balanços carregados',tone:'dg'}
],{badge:'Müller-Breslau'});
$('ansSteps').innerHTML=stepsHtml([
['Passo 1 — Princípio de Müller-Breslau para M_S (Rótula em S)',`Introdução de rótula em S com giro unitário ⇒ pico em S: y_S = a·b / L = (${xS}·${bS.toFixed(1)}) / ${L} = <b>+${msMax.toFixed(3)} m</b><br>Nos balanços (extrapolação linear): y_esq = <b>${msMinL.toFixed(3)} m</b> | y_dir = <b>${msMinR.toFixed(3)} m</b>`],
['Passo 2 — L.I. de Cortante V_S (Deslocamento vertical unitário em S)',`Retas paralelas com salto unitário (Δ = 1,00) em S:<br>V_S(S⁻) = −a / L = <b>${vsNeg.toFixed(3)}</b> &nbsp;|&nbsp; V_S(S⁺) = +b / L = <b>+${vsPos.toFixed(3)}</b>`],
['Passo 3 — Envoltória de Momento Fletor em S (P_móvel + q_móvel)',`Área positiva (vão AB): A_+ = L·y_S / 2 = <b>+${areaMp.toFixed(2)} m²</b> | Área negativa (balanços): A_− = <b>${areaMn.toFixed(2)} m²</b><br>• <b>M_S,max</b> = P·y_S + q·A_+ = ${Pm}·${msMax.toFixed(2)} + ${qm}·${areaMp.toFixed(2)} = <b>+${MenvMax.toFixed(2)} kN·m</b><br>• <b>M_S,min</b> = P·min(y_bal) + q·A_− = <b>${MenvMin.toFixed(2)} kN·m</b>`,'Arraste o slider para passear a carga unitária P = 1 ao longo da viga e ler R_A, V_S e M_S!']
]);
setSim([{label:'Pico L.I. M_S',unit:'m',val:msMax},{label:'L.I. V_S(S⁺)',unit:'—',val:vsPos},{label:'Área + (M_S)',unit:'m²',val:areaMp},{label:'M_S,max',unit:'kN·m',val:MenvMax}],tr);
}

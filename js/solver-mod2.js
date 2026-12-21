function rM2(){
const t=$('m2T').value,w=$('m2F');
hideGabarito();setProbe(null);
const showD=(t==='gerber'||t==='portico'||t==='li_gerber');
$('btnDiag').style.display=showD?'inline-block':'none';
$('diagWrap').style.display=showD?'flex':'none';
const act=fn=>`<div class="ctrl-actions"><button class="bp" onclick="${fn}(false)">Calcular</button><button class="ba" onclick="sortM2()">Sortear</button></div>`;
if(t==='gerber'){
w.innerHTML=inp('gL','L total (m)',10,'.5')+inp('gXr','Rótula x_R (m)',4,'.5')+inp('gXb','Apoio B x_B (m)',6,'.5')+inp('gQs','q_sec (AR)',2,1)+inp('gQp','q_prin (RC)',4,1)+inp('gP','P meio AR (kN)',12,2)+act('solveGerber');
solveGerber(false);
}else if(t==='trelica'){
w.innerHTML=inp('trL','Vão L (m)',6,'.5')+inp('trH','Altura h (m)',3,'.5')+inp('trPd','P_D topo (kN)',30,5)+inp('trHd','H_D horiz (kN)',10,5)+inp('trPb','P_B base (kN)',0,5)+sel('trRit','Corte de Ritter',[['none','Nenhum (Nós)'],['esq','Corte Esq. (AD e AB)'],['dir','Corte Dir. (CD e BC)']],'onchange="solveTrelica(false)"')+act('solveTrelica');
solveTrelica(false);
}else if(t==='portico'){
w.innerHTML=inp('pH','Altura h (m)',4,'.5')+inp('pL','Viga Lv (m)',3,'.5')+inp('pHb','H no nó B (kN)',10,2)+inp('pPc','P ponta C (kN)',15,2)+inp('pQv','q viga (kN/m)',4,1)+act('solvePortico');
solvePortico(false);
}else{
w.innerHTML=inp('lgL','L total (m)',10,'.5')+inp('lgXr','Rótula x_R (m)',4,'.5')+inp('lgXb','Apoio B x_B (m)',6,'.5')+inp('lgXs','Seção x_S (m)',2,'.5')+act('solveLIGerber');
solveLIGerber(false);
}
}
function sortM2(){
const t=$('m2T').value;hideGabarito(true);
if(t==='gerber'){
const L=pick([9,10,12]),xR=pick([3,4]),xB=xR+pick([2,2.5,3]);
$('gL').value=L;$('gXr').value=xR;$('gXb').value=xB;$('gQs').value=pick([0,2,4]);$('gQp').value=pick([2,4,6]);$('gP').value=pick([0,10,12,16]);
solveGerber(true);
}else if(t==='trelica'){
$('trL').value=pick([6,8,10]);$('trH').value=pick([3,4]);$('trPd').value=pick([20,30,40]);$('trHd').value=pick([0,10,15]);$('trPb').value=pick([0,10,20]);
solveTrelica(true);
}else if(t==='portico'){
$('pH').value=pick([3,4,5]);$('pL').value=pick([2,3,4]);$('pHb').value=pick([0,8,10,12]);$('pPc').value=pick([10,15,20]);$('pQv').value=pick([0,2,4,6]);solvePortico(true);
}else{
const L=pick([10,12]),xR=pick([3,4]),xB=xR+pick([2,3]);$('lgL').value=L;$('lgXr').value=xR;$('lgXb').value=xB;$('lgXs').value=pick([xR/2,xB,(xB+L)/2]);solveLIGerber(true);
}
}
function solveGerber(tr=false){
const L=Math.max(4,num('gL',10)),xR=num('gXr',4),xB=num('gXb',6),qS=Math.max(0,num('gQs',2)),qP=Math.max(0,num('gQp',4)),P=Math.max(0,num('gP',12)),vm=$('valMsg');
if(!(xR>0&&xB>xR&&L>xB)){vm.className='val-banner er';vm.textContent='Condição obrigatória: 0 < x_R < x_B < L.';$('mainSvg').innerHTML=S.txt(380,120,'Ajuste 0 < x_R < x_B < L','#f43f5e',13);setProbe(null);return;}
const Ay=0.5*(P+qS*xR),Rv=Ay,dRB=xB-xR,dBC=L-xB,Qp=qP*(L-xR),xQp=(xR+L)/2;
const Cy=(Qp*(xQp-xB)-Rv*dRB)/dBC,By=Rv+Qp-Cy,MB=-Rv*dRB-0.5*qP*dRB*dRB;
vm.className='val-banner '+(tr?'wn':'ok');
vm.innerHTML=eq(tr?'MODO TREINO GERBER — Resolva no caderno (comece pelo trecho secundário AR) e revele abaixo.':`Gerber Isostática (r = 4, 1 rótula) • A_y = ${Ay.toFixed(2)} | R_v = ${Rv.toFixed(2)} | B_y = ${By.toFixed(2)} | C_y = ${Cy.toFixed(2)} kN | M_B = ${MB.toFixed(2)} kN·m`);
const x0=80,x1=680,yB=140,toX=x=>x0+(x/L)*(x1-x0),pxR=toX(xR),pxB=toX(xB);
let out=S.txt(16,20,'VIGA GERBER ISOSTÁTICA (PINO A • RÓTULA R • ROLETE B • ROLETE C)','#38bdf8',11.5,'start',700);
if(qS>0)out+=S.qLoad(x0,pxR,yB,qS,'#f59e0b');
if(qP>0)out+=S.qLoad(pxR,x1,yB,qP,'#38bdf8');
if(P>0){const pxP=toX(xR/2);out+=S.arr(pxP,yB-70,pxP,yB-4,'#f59e0b',2.6)+S.txt(pxP,yB-76,`P=${P} kN (meio AR)`,'#f59e0b',10.5)}
out+=S.ln(x0,yB,pxR,yB,'#f59e0b',5)+S.ln(pxR,yB,x1,yB,'#38bdf8',5)+S.sup(x0,yB,'pino')+S.sup(pxB,yB,'rolete')+S.sup(x1,yB,'rolete')+`<circle cx="${pxR}" cy="${yB}" r="6" fill="#0d1320" stroke="#22c55e" stroke-width="2.5"/>`;
out+=S.txt(pxR,yB-14,'R (M=0)','#22c55e',10.5);
out+=!tr?(S.txt(x0,yB+40,`Ay=${Ay.toFixed(1)}`,'#22c55e',10.5)+S.txt(pxB,yB+40,`By=${By.toFixed(1)}`,'#22c55e',10.5)+S.txt(x1,yB+40,`Cy=${Cy.toFixed(1)}`,'#22c55e',10.5)):(S.txt(x0,yB+40,'A','#94a3b8',10.5)+S.txt(pxB,yB+40,'B','#94a3b8',10.5)+S.txt(x1,yB+40,'C','#94a3b8',10.5));
out+=S.dim(x0,pxR,212,`xR=${xR}m`)+S.dim(pxR,pxB,212,`dRB=${dRB.toFixed(1)}m`)+S.dim(pxB,x1,212,`dBC=${dBC.toFixed(1)}m`);
$('mainSvg').innerHTML=out;
const evalFn=x=>{
if(x<=xR)return{V:Ay-qS*x-(P>0&&x>=xR/2?P:0),M:Ay*x-0.5*qS*x*x-(P>0&&x>xR/2?P*(x-xR/2):0)};
const xr=x-xR;return{V:-Rv-qP*xr+(x>=xB?By:0),M:-Rv*xr-0.5*qP*xr*xr+(x>xB?By*(x-xB):0)};
};
plotVM(L,x0,x1,mkXs(L,[xR/2,xR,xB]),evalFn,'x',[[xR,'Rótula R (M=0)'],[xB,'Apoio B']]);
if(tr){$('diagWrap').style.display='none';$('probeBar').style.display='none';}else{$('diagWrap').style.display='flex';}
renderCritCards([
  {k:'Reação A_y',v:`${Ay.toFixed(2)} kN`,sub:'Apoio A (secundário)',tone:'ok'},
  {k:'Cortante R_v',v:`${Rv.toFixed(2)} kN`,sub:`Rótula em x = ${xR} m`,tone:'ac'},
  {k:'Reação B_y',v:`${By.toFixed(2)} kN`,sub:`Apoio B (x = ${xB} m)`,tone:'ok'},
  {k:'Reação C_y',v:`${Cy.toFixed(2)} kN`,sub:`Apoio C (x = ${L} m)`,tone:Cy>=0?'ok':'dg'},
  {k:'Momento M_B',v:`${MB.toFixed(2)} kN·m`,sub:MB<0?'Tração superior':'Tração inferior',tone:'wn'}
],{badge:'Gerber Isostática'});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Isolar o trecho secundário AR (biapoiado em A e R)',why:'O trecho AR só tem 1 apoio e cairia sem a rótula; resolvemos AR primeiro para descobrir quanto peso ele joga na ponta do principal.',eq:`A_y = R_v = (P + q_s·x_R) / 2 = (${P} + ${qS}·${xR}) / 2 = <b>${Rv.toFixed(2)} kN (↑)</b>`,phys:'A rótula R sustenta o secundário para cima com '+Rv.toFixed(2)+' kN e mantém M_R = 0.'},
{hd:'Passo 2 — Transferir R_v invertida (↓) para o trecho principal RBC',why:'Por Ação e Reação, a força que segurava o secundário para cima agora puxa a ponta R do principal para BAIXO.',eq:`Ponta R recebe <b>R_v = ${Rv.toFixed(2)} kN (↓)</b> | Resultante em RC: Q_p = ${qP}·(${L}−${xR}) = <b>${Qp.toFixed(2)} kN</b> em x = ${xQp.toFixed(2)} m`,phys:'Agora o trecho principal RBC virou uma viga comum com balanço à esquerda.'},
{hd:'Passo 3 — Equilíbrio no principal (ΣM_B = 0 e ΣF_y = 0)',why:'Escolher o polo em B zera B_y e isola C_y em uma linha; depois ΣF_y = 0 fecha B_y.',eq:`C_y·${dBC.toFixed(1)} + ${Rv.toFixed(2)}·${dRB.toFixed(1)} − ${Qp.toFixed(2)}·(${(xQp-xB).toFixed(2)}) = 0 ⇒ <b>C_y = ${Cy.toFixed(2)} kN</b><br>B_y = R_v + Q_p − C_y = <b>${By.toFixed(2)} kN</b>`,phys:Cy>=0?`C_y positivo (${Cy.toFixed(2)} kN ↑) e B_y = ${By.toFixed(2)} kN ↑ equilibram o principal.`:`C_y negativo (${Cy.toFixed(2)} kN ↓): o balanço RB é pesado e tende a levantar a ponta C!`},
{hd:'Passo 4 — Momento negativo sobre o apoio B',why:'Olhando pela rótula R (onde M = 0), calculamos o pico negativo sobre B sem depender de C_y.',eq:`M_B = −R_v·d_RB − q_p·d_RB² / 2 = −${Rv.toFixed(2)}·${dRB.toFixed(1)} − ${qP}·${dRB.toFixed(1)}²/2 = <b>${MB.toFixed(2)} kN·m</b>`,phys:'M_B negativo indica <b>tração na fibra superior</b> sobre o apoio B; nos diagramas acima confira que M(x_R) = 0 na rótula.'},
['Passo 5 — Equações de V(x) e M(x) por Trecho',(()=>{
const s=[];
if(P>0){
const mMid=Ay*(xR/2)-0.5*qS*(xR/2)*(xR/2);
s.push(`<b>Trecho 1 (0 &lt; x &lt; ${(xR/2).toFixed(2)} m):</b> V(x) = ${Ay.toFixed(2)} − ${qS.toFixed(2)}·x | M(x) = ${Ay.toFixed(2)}·x − ${(qS/2).toFixed(2)}·x² &nbsp;[M(x_R/2) = ${mMid.toFixed(2)} kN·m]`);
s.push(`<b>Trecho 2 (${(xR/2).toFixed(2)} &lt; x &lt; ${xR.toFixed(2)} m):</b> V(x) = ${(Ay-P).toFixed(2)} − ${qS.toFixed(2)}·x | M(x) = ${(P*xR/2).toFixed(2)} + ${(Ay-P).toFixed(2)}·x − ${(qS/2).toFixed(2)}·x² &nbsp;[M(x_R) = 0,00 ✓]`);
}else s.push(`<b>Trecho AR (0 &lt; x &lt; ${xR.toFixed(2)} m):</b> V(x) = ${Ay.toFixed(2)} − ${qS.toFixed(2)}·x | M(x) = ${Ay.toFixed(2)}·x − ${(qS/2).toFixed(2)}·x² &nbsp;[M(x_R) = 0,00 ✓]`);
s.push(`<b>Trecho RB (x_r = x − ${xR.toFixed(1)}, 0 &lt; x_r &lt; ${dRB.toFixed(1)} m):</b> V(x_r) = −${Rv.toFixed(2)} − ${qP.toFixed(2)}·x_r | M(x_r) = −${Rv.toFixed(2)}·x_r − ${(qP/2).toFixed(2)}·x_r² &nbsp;[M_B = ${MB.toFixed(2)} kN·m]`);
s.push(`<b>Trecho BC (x_c = L − x, pela direita, 0 &lt; x_c &lt; ${dBC.toFixed(1)} m):</b> V(x_c) = −${Cy.toFixed(2)} + ${qP.toFixed(2)}·x_c | M(x_c) = ${Cy.toFixed(2)}·x_c − ${(qP/2).toFixed(2)}·x_c²`);
return s.join('<br>');
})(),'Olhar o trecho BC pela direita (x_c = L − x) simplifica muito as contas na prova!']
]);
setSim([{label:'A_y',unit:'kN',val:Ay},{label:'R_v',unit:'kN',val:Rv},{label:'B_y',unit:'kN',val:By},{label:'C_y',unit:'kN',val:Cy},{label:'M_B',unit:'kN·m',val:MB}],tr);
}
function solveTrelica(tr=false){
const L=Math.max(1,num('trL',6)),h=Math.max(.5,num('trH',3)),Pd=num('trPd',30),Hd=num('trHd',10),Pb=num('trPb',0);
const d=Math.hypot(L/2,h),cT=(L/2)/d,sT=h/d,Ax=-Hd,Cy=(Pd*(L/2)+Pb*(L/2)+Hd*h)/L,Ay=Pd+Pb-Cy;
const Nad=-Ay/sT,Nab=Hd-Nad*cT,Ncd=-Cy/sT,Nbc=-Ncd*cT,Nbd=Pb;
const col=v=>tr?'#94a3b8':(v>1e-3?'#22c55e':(v<-1e-3?'#f43f5e':'#64748b')),tag=v=>v>1e-3?'(T)':(v<-1e-3?'(C)':'(0)');
$('valMsg').className='val-banner '+(tr?'wn':'ok');
$('valMsg').innerHTML=eq(tr?'MODO TREINO TRELIÇA — Ache as reações globais e resolva pelos Nós A, C e B.':`Treliça (5 barras) • N_AD = ${Nad.toFixed(1)} ${tag(Nad)} | N_CD = ${Ncd.toFixed(1)} ${tag(Ncd)} | N_AB = ${Nab.toFixed(1)} | N_BC = ${Nbc.toFixed(1)} | N_BD = ${Nbd.toFixed(1)} kN`);
const xA=160,xC=600,xM=380,yB=185,yD=65;
let out=S.txt(16,20,tr?'TRELIÇA PLANA — MODO TREINO (ESFORÇOS OCULTOS)':'TRELIÇA PLANA ISOSTÁTICA (VERDE = TRAÇÃO • VERMELHO = COMPRESSÃO • TRACEJADA = NULA)','#38bdf8',11,'start',700);
const bar=(x1,y1,x2,y2,v,nm,ox=0,oy=0)=>S.ln(x1,y1,x2,y2,col(v),3.5,(!tr&&Math.abs(v)<1e-3)?'6 4':'')+S.txt((x1+x2)/2+ox,(y1+y2)/2+oy,tr?nm:`${nm}: ${v.toFixed(1)} ${tag(v)}`,col(v),10.5);
out+=bar(xA,yB,xM,yB,Nab,'AB',0,15)+bar(xM,yB,xC,yB,Nbc,'BC',0,15)+bar(xA,yB,xM,yD,Nad,'AD',-38,-6)+bar(xC,yB,xM,yD,Ncd,'CD',38,-6)+bar(xM,yB,xM,yD,Nbd,'BD',34,0);
out+=S.sup(xA,yB,'pino')+S.sup(xC,yB,'rolete');
[[xA,yB,'A'],[xM,yB,'B'],[xC,yB,'C'],[xM,yD,'D']].forEach(([x,y,l])=>out+=`<circle cx="${x}" cy="${y}" r="4.5" fill="#e6edf7"/>`+S.txt(x+(l==='A'?-16:l==='C'?16:0),y+(l==='D'?-12:34),l,'#94a3b8',10.5));
if(Pd!==0)out+=S.arr(xM,22,xM,yD-6,'#f59e0b',2.5)+S.txt(xM+42,36,`PD=${Pd} kN`,'#f59e0b',10.5);
if(Hd!==0)out+=S.arr(xM-55,yD,xM-8,yD,'#38bdf8',2.5)+S.txt(xM-62,yD-8,`HD=${Hd}`,'#38bdf8',10.5,'end');
if(Pb!==0)out+=S.arr(xM,yB+6,xM,yB+44,'#f59e0b',2.5)+S.txt(xM,yB+56,`PB=${Pb}`,'#f59e0b',10.5);
if(!tr)out+=S.txt(xA-18,yB+26,`Ay=${Ay.toFixed(1)}`,'#22c55e',10,'end')+S.txt(xC+18,yB+26,`Cy=${Cy.toFixed(1)}`,'#22c55e',10,'start');
const rit=$('trRit')?.value||'none';
if(rit!=='none'){
const rx=rit==='esq'?268:492,rl=rit==='esq'?'A–A':'B–B',rb=rit==='esq'?'AB':'BC';
out+=S.ln(rx,36,rx,215,'#f43f5e',2.4,'7 4')+S.txt(rx,229,`CORTE RITTER (${rl})`,'#f43f5e',10)+`<circle cx="${xM}" cy="${yD}" r="11" fill="none" stroke="#fde68a" stroke-width="2.2" stroke-dasharray="3 2"/>`+S.txt(xM,yD-22,`Polo D (isola ${rb})`,'#fde68a',10);
}
$('mainSvg').innerHTML=out;
renderCritCards([
  {k:'Reação A_x',v:`${Ax.toFixed(2)} kN`,sub:'Pino A (horizontal)',tone:'ac'},
  {k:'Reação A_y',v:`${Ay.toFixed(2)} kN`,sub:'Pino A (vertical)',tone:'ok'},
  {k:'Reação C_y',v:`${Cy.toFixed(2)} kN`,sub:'Rolete C (vertical)',tone:'ok'},
  {k:'Barra AB',v:`${Nab.toFixed(2)} kN`,sub:Nab>1e-3?'Tração (T)':(Nab<-1e-3?'Compressão (C)':'Força nula'),tone:Nab>1e-3?'ok':(Nab<-1e-3?'dg':'ac')},
  {k:'Barra BC',v:`${Nbc.toFixed(2)} kN`,sub:Nbc>1e-3?'Tração (T)':(Nbc<-1e-3?'Compressão (C)':'Força nula'),tone:Nbc>1e-3?'ok':(Nbc<-1e-3?'dg':'ac')},
  {k:'Barra AD',v:`${Nad.toFixed(2)} kN`,sub:Nad>1e-3?'Tração (T)':(Nad<-1e-3?'Compressão (C)':'Força nula'),tone:Nad>1e-3?'ok':(Nad<-1e-3?'dg':'ac')},
  {k:'Barra CD',v:`${Ncd.toFixed(2)} kN`,sub:Ncd>1e-3?'Tração (T)':(Ncd<-1e-3?'Compressão (C)':'Força nula'),tone:Ncd>1e-3?'ok':(Ncd<-1e-3?'dg':'ac')},
  {k:'Barra BD',v:`${Nbd.toFixed(2)} kN`,sub:Nbd>1e-3?'Tração (T)':(Nbd<-1e-3?'Compressão (C)':'Força nula'),tone:Math.abs(Nbd)<1e-3?'ac':'ok'}
],{badge:'Treliça 5 Barras'});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Geometria das diagonais AD e CD',why:'Calculamos cos θ = Δx/d e sen θ = Δy/d direto das cotas para decompor as forças inclinadas sem erro de arredondamento.',eq:`Δx = L/2 = ${(L/2).toFixed(2)} m, Δy = h = ${h} m ⇒ d = <b>${d.toFixed(3)} m</b><br>cos θ = <b>${cT.toFixed(4)}</b> &nbsp;|&nbsp; sen θ = <b>${sT.toFixed(4)}</b>`,phys:'Barras mais inclinadas (maior sen θ) precisam de menos força axial para segurar a mesma carga vertical.'},
{hd:'Passo 2 — Reações externas globais',why:'Tratamos a treliça inteira como um corpo rígido para achar A_x, A_y e C_y antes de abrir os nós.',eq:`A_x = −H_D = <b>${Ax.toFixed(2)} kN</b> | C_y = <b>${Cy.toFixed(2)} kN</b> | A_y = <b>${Ay.toFixed(2)} kN</b>`,phys:'Com A_y e C_y em mãos, os nós A e C ficam com apenas 2 barras desconhecidas cada.'},
{hd:'Passo 3 — Método dos Nós (Nó A e Nó C)',why:'Assumimos todas as barras saindo do nó (Tração +): ΣF_y = 0 isola a diagonal e ΣF_x = 0 fecha o banzo inferior.',eq:`Nó A: <b>N_AD = ${Nad.toFixed(2)} kN ${tag(Nad)}</b> | <b>N_AB = ${Nab.toFixed(2)} kN ${tag(Nab)}</b><br>Nó C: <b>N_CD = ${Ncd.toFixed(2)} kN ${tag(Ncd)}</b> | <b>N_BC = ${Nbc.toFixed(2)} kN ${tag(Nbc)}</b>`,phys:'Sinal (−) significa Compressão (barra sendo esmagada); sinal (+) significa Tração (barra sendo esticada).'},
{hd:'Passo 4 — Inspeção no Nó B (Nó em T)',why:'No nó B chegam 2 barras alinhadas (AB, BC) e 1 vertical (BD), então ΣF_y = 0 entrega N_BD direto.',eq:`ΣF_y = 0 no nó B ⇒ <b>N_BD = P_B = ${Nbd.toFixed(2)} kN ${tag(Nbd)}</b>`,phys:Pb===0?'Sem carga vertical em B, a barra BD é uma <b>barra de força nula (N = 0)</b>!':'Como há carga P_B pendurada no nó B, a barra BD trabalha em tração segurando exatamente P_B.'},
...(rit!=='none'?[[`Passo 5 — Verificação pelo Corte de Ritter (${rit==='esq'?'Seção Esquerda':'Seção Direita'})`,rit==='esq'?`<b>Polo em D</b> (elimina N_AD pois passa por D):<br>ΣM_D = 0 (parte esquerda) ⇒ −A_y·(L/2) − A_x·h + N_AB·h = 0 ⇒ N_AB = (${Ay.toFixed(2)}·${(L/2).toFixed(1)} + (${Ax.toFixed(2)})·${h}) / ${h} = <b>${Nab.toFixed(2)} kN ${tag(Nab)}</b><br>ΣF_y = 0 ⇒ A_y + N_AD·sen θ = 0 ⇒ <b>N_AD = ${Nad.toFixed(2)} kN ${tag(Nad)}</b>`:`<b>Polo em D</b> (elimina N_CD pois passa por D):<br>ΣM_D = 0 (parte direita) ⇒ +C_y·(L/2) − N_BC·h = 0 ⇒ N_BC = (${Cy.toFixed(2)}·${(L/2).toFixed(1)}) / ${h} = <b>${Nbc.toFixed(2)} kN ${tag(Nbc)}</b><br>ΣF_y = 0 ⇒ C_y + N_CD·sen θ = 0 ⇒ <b>N_CD = ${Ncd.toFixed(2)} kN ${tag(Ncd)}</b>`,'O Corte de Ritter isola diretamente a barra desejada em 1 linha!']]:[])
]);
setSim([{label:'A_y',unit:'kN',val:Ay},{label:'C_y',unit:'kN',val:Cy},{label:'N_AD',unit:'kN',val:Nad},{label:'N_AB',unit:'kN',val:Nab},{label:'N_BD',unit:'kN',val:Nbd}],tr);
}
function solvePortico(tr=false){
const h=Math.max(.5,num('pH',4)),Lv=Math.max(.5,num('pL',3)),Hb=num('pHb',10),Pc=Math.max(0,num('pPc',15)),qv=Math.max(0,num('pQv',4));
const Ax=-Hb,Ay=Pc+qv*Lv,MB=-(Pc*Lv+0.5*qv*Lv*Lv),MA=MB-Hb*h;
$('valMsg').className='val-banner '+(tr?'wn':'ok');
$('valMsg').innerHTML=eq(tr?'MODO TREINO PÓRTICO L — Calcule reações no engaste A e momentos M_B e M_A.':`Pórtico L • A_x = ${Ax.toFixed(1)} | A_y = ${Ay.toFixed(1)} kN | M_B = ${MB.toFixed(1)} | M_A = ${MA.toFixed(1)} kN·m`);
const xA=260,yA=200,yB=75,xC=520;
let out=S.txt(16,20,'PÓRTICO EM L ENGASTADO NA BASE (CARGAS E ESFORÇOS NO NÓ RÍGIDO)','#38bdf8',11.5,'start',700);
if(qv>0)out+=S.qLoad(xA,xC,yB,qv);
if(Pc>0)out+=S.arr(xC,26,xC,yB-4,'#f59e0b',2.6)+S.txt(xC+10,42,`PC=${Pc} kN`,'#f59e0b',10.5,'start');
if(Hb!==0)out+=S.arr(xA-62,yB,xA-8,yB,'#38bdf8',2.6)+S.txt(xA-68,yB+4,`HB=${Hb} kN`,'#38bdf8',10.5,'end');
out+=S.ln(xA,yA,xA,yB,'#e6edf7',5.5)+S.ln(xA,yB,xC,yB,'#e6edf7',5.5)+S.ln(xA-24,yA,xA+24,yA,'#22c55e',5)+`<circle cx="${xA}" cy="${yB}" r="5" fill="#f59e0b"/>`;
out+=!tr?(S.txt(xA+12,yB+18,`Nó B: MB = ${MB.toFixed(1)} kN·m`,'#f59e0b',10.5,'start')+S.txt(xA+12,140,`Npilar = ${(-Ay).toFixed(1)} kN (C)`,'#f43f5e',10.5,'start')+S.txt(xA+12,yA-8,`Engaste A: MA = ${MA.toFixed(1)} kN·m | Ay = ${Ay.toFixed(1)} | Ax = ${Ax.toFixed(1)}`,'#22c55e',10.5,'start')):(S.txt(xA-14,yA-6,'A (Engaste)','#94a3b8',10.5,'end')+S.txt(xA+12,yB+18,`B (h=${h}m) | C (Lv=${Lv}m)`,'#94a3b8',10.5,'start'));
$('mainSvg').innerHTML=out;
const Stot=h+Lv,xs=mkXs(Stot,[h],140);
const evalFn=s=>{if(s<=h)return{V:Hb,M:MA+Hb*s,extra:`Pilar AB (N = ${(-Ay).toFixed(1)} kN)`};const xv=s-h;return{V:Pc+qv*(Lv-xv),M:-(Pc*(Lv-xv)+0.5*qv*Math.pow(Lv-xv,2)),extra:'Viga BC (N = 0)'};};
plotVM(Stot,95,675,xs,evalFn,'s',[[h,'Nó rígido B (M contínuo)']]);
plotExtra(`ESFORÇO NORMAL N(s) [kN] • Pilar AB: N = ${(-Ay).toFixed(2)} kN (Compressão) | Viga BC: N = 0`,'#f43f5e',Stot,95,675,xs,s=>s<=h?{val:-Ay,txt:`N = ${(-Ay).toFixed(2)} kN (C)`}:{val:0,txt:'N = 0 kN'},[[h,'Nó rígido B (V viga → N pilar)']],true);
if(tr){$('diagWrap').style.display='none';$('probeBar').style.display='none';}else{$('diagWrap').style.display='flex';}
renderCritCards([
  {k:'Reação A_x',v:`${Ax.toFixed(2)} kN`,sub:'Engaste A (horizontal)',tone:'ac'},
  {k:'Reação A_y',v:`${Ay.toFixed(2)} kN`,sub:'Engaste A (vertical)',tone:'ok'},
  {k:'Normal N_pilar',v:`${(-Ay).toFixed(2)} kN`,sub:'Compressão em AB',tone:'dg'},
  {k:'Momento M_B',v:`${MB.toFixed(2)} kN·m`,sub:'Nó rígido B',tone:'wn'},
  {k:'Momento M_A',v:`${MA.toFixed(2)} kN·m`,sub:'Base engastada A',tone:'dg'}
],{badge:'Pórtico em L'});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Reações no engaste A (Equilíbrio Global)',why:'O engaste A é o único apoio do pórtico, então absorve toda a força horizontal H_B e todo o peso vertical da viga.',eq:`A_x = −H_B = <b>${Ax.toFixed(2)} kN</b> | A_y = P_C + q·L_v = <b>${Ay.toFixed(2)} kN (↑)</b>`,phys:'O engaste segura o pórtico contra queda vertical e empurrão lateral.'},
{hd:'Passo 2 — Viga BC (olhando pela ponta livre C)',why:'Começar pela ponta livre C permite achar o momento no nó rígido B sem depender do pilar.',eq:`V_BC = <b>${Ay.toFixed(2)} kN</b> | M_B = −(${Pc}·${Lv} + ${qv}·${Lv}²/2) = <b>${MB.toFixed(2)} kN·m</b>`,phys:'M_B negativo indica <b>tração na fibra superior (externa)</b> da viga chegando em B.'},
{hd:'Passo 3 — Pilar AB (troca V → N e momento na base A)',why:'No nó rígido B, o cortante da viga vira compressão no pilar, e a força H_B gera momento adicional H_B·h até a base.',eq:`N_AB = <b>${(-Ay).toFixed(2)} kN (Compressão)</b> | M_A = M_B − H_B·h = <b>${MA.toFixed(2)} kN·m</b>`,phys:'O momento contorna a esquina mantendo tração do lado externo e atinge o pico na base A.'},
['Passo 4 — Equações de N, V e M por Barra',`<b>Pilar AB (0 &lt; s &lt; ${h} m, de A para B):</b><br>• N(s) = ${(-Ay).toFixed(2)} kN (cte) | V(s) = ${Hb.toFixed(2)} kN (cte) | M(s) = ${MA.toFixed(2)} ${Hb>=0?'+':'−'} ${Math.abs(Hb).toFixed(2)}·s<br><br><b>Viga BC (0 &lt; x_c &lt; ${Lv} m, olhando da ponta livre C para B):</b><br>• N(x_c) = 0 | V(x_c) = ${Pc.toFixed(2)} + ${qv.toFixed(2)}·x_c | M(x_c) = −${Pc.toFixed(2)}·x_c − ${(qv/2).toFixed(2)}·x_c²`,'Note que em s = h o momento do pilar fecha exatamente em M_B, e em x_c = L_v o da viga também fecha em M_B!']
]);
setSim([{label:'A_y',unit:'kN',val:Ay},{label:'N_pilar',unit:'kN',val:-Ay},{label:'M_B',unit:'kN·m',val:MB},{label:'M_A',unit:'kN·m',val:MA}],tr);
}
function solveLIGerber(tr=false){
const L=Math.max(4,num('lgL',10)),xR=num('lgXr',4),xB=num('lgXb',6),xS=Math.max(0.2,Math.min(L-0.2,num('lgXs',2))),vm=$('valMsg');
if(!(xR>0&&xB>xR&&L>xB)){vm.className='val-banner er';vm.textContent='Condição: 0 < x_R < x_B < L.';return;}
const dRB=xB-xR,dBC=L-xB;
const reac=x=>{if(x<=xR){const Ay=(xR-x)/xR,Rv=x/xR,Cy=-Rv*dRB/dBC;return{Ay,By:Rv-Cy,Cy};}const Cy=(x-xB)/dBC;return{Ay:0,By:1-Cy,Cy};};
const evalVS=x=>{const r=reac(x);return r.Ay-(x<xS?1:0)+(xB<xS?r.By:0);};
const evalMS=x=>{const r=reac(x);return r.Ay*xS-(x<xS?(xS-x):0)+(xB<xS?r.By*(xS-xB):0);};
const peakM=evalMS(xS),rbAtR=reac(xR).By;
vm.className='val-banner '+(tr?'wn':'ok');
vm.innerHTML=eq(tr?'MODO TREINO L.I. GERBER — Trace a L.I. usando o mecanismo da rótula R e ache os picos.':`L.I. Gerber (Seção S em x_S = ${xS} m) • M_S(S) = ${peakM.toFixed(2)} m | R_B(R) = +${rbAtR.toFixed(2)}`);
const x0=75,x1=685,yB=136,toX=x=>x0+(x/L)*(x1-x0);
let out=S.txt(16,20,'LINHA DE INFLUÊNCIA EM VIGA GERBER (MÜLLER-BRESLAU)','#38bdf8',11.5,'start',700);
out+=S.ln(x0,yB,toX(xR),yB,'#f59e0b',5)+S.ln(toX(xR),yB,x1,yB,'#38bdf8',5)+S.sup(x0,yB,'pino')+S.sup(toX(xB),yB,'rolete')+S.sup(x1,yB,'rolete');
out+=`<circle cx="${toX(xR)}" cy="${yB}" r="6" fill="#0d1320" stroke="#22c55e" stroke-width="2.5"/>`+S.txt(toX(xR),yB-14,'R (Rótula)','#22c55e',10);
out+=S.ln(toX(xS),60,toX(xS),yB+20,'#f43f5e',2.2,'5 3')+S.txt(toX(xS),52,`Seção S (${xS}m)`,'#f43f5e',10.5);
out+=S.dim(x0,toX(xR),212,`xR=${xR}m`)+S.dim(toX(xR),toX(xB),212,`dRB=${dRB}m`)+S.dim(toX(xB),x1,212,`dBC=${dBC}m`);
$('mainSvg').innerHTML=out;
const xs=mkXs(L,[xR,xB,xS]),marks=[[xR,'Rótula R'],[xB,'Apoio B'],[xS,'Seção S']];
plotVM(L,x0,x1,xs,x=>({V:evalVS(x),M:evalMS(x)}),'x',marks);
plotExtra(`L.I. REAÇÃO RB(x) [adim.] • Em A: 0 | Em R: +${rbAtR.toFixed(2)} | Em B: +1,00 | Em C: 0`,'#22c55e',L,x0,x1,xs,x=>({val:reac(x).By,txt:`R_B = ${reac(x).By.toFixed(3)}`}),marks,true);
if(tr){$('diagWrap').style.display='none';$('probeBar').style.display='none';}else{$('diagWrap').style.display='flex';}
const zone=xS<=xR?'trecho secundário AR (L.I. zera em todo o principal RBC!)':(xS<=xB?'balanço RB (L.I. negativa sobre AR e RB, nula em BC)':'vão principal BC (L.I. se estende por toda a viga via rótula R!)');
renderCritCards([
  {k:'L.I. M_S(S)',v:`${peakM.toFixed(3)} m`,sub:`Seção S (x = ${xS} m)`,tone:'wn'},
  {k:'L.I. M_S(R)',v:`${evalMS(xR).toFixed(3)} m`,sub:`Rótula R (x = ${xR} m)`,tone:'ac'},
  {k:'L.I. R_B(R)',v:`+${rbAtR.toFixed(3)}`,sub:'Ordenada sobre a rótula',tone:'ok'},
  {k:'L.I. R_B(B)',v:'+1,000',sub:'R_B(A) = 0 | R_B(C) = 0',tone:'ok'}
],{badge:'L.I. Gerber'});
$('ansSteps').innerHTML=stepsHtml([
['Passo 1 — Regra Cinemática da Viga Gerber (Müller-Breslau)',`A seção S está no <b>${zone}</b>.`],
['Passo 2 — Ordenadas da L.I. de Reação R_B',`Levantando B em +1,00 (com C fixo em 0): a reta BC sobe até R valendo (d_BC + d_RB)/d_BC = <b>+${rbAtR.toFixed(3)}</b> e cai linearmente até 0 no apoio A.`],
['Passo 3 — Ordenadas da L.I. de Momento M_S',`Em x = 0 (A): 0 | Em x = ${xR} (R): <b>${evalMS(xR).toFixed(3)} m</b> | Em x = ${xS} (S): <b>${peakM.toFixed(3)} m</b> | Em x = ${xB} (B): 0`,'Arraste o slider para verificar qualquer posição da carga unitária P = 1!']
]);
setSim([{label:'L.I. M_S(S)',unit:'m',val:peakM},{label:'L.I. R_B(R)',unit:'—',val:rbAtR}],tr);
}

function rM4(){
const t=$('m4T').value,w=$('m4F');hideGabarito();setProbe(null);
const act=fn=>`<div class="ctrl-actions"><button class="bp" onclick="${fn}(false)">Calcular</button><button class="ba" onclick="sortM4()">Sortear</button></div>`;
if(t==='mohr'){
w.innerHTML=`<label>σ_x (MPa)<input id="mSx" type="number" step="5" value="120"/></label><label>σ_y (MPa)<input id="mSy" type="number" step="5" value="-60"/></label><label>τ_xy (MPa)<input id="mTxy" type="number" step="5" value="40"/></label><label>σ_z (3D)<input id="mSz" type="number" step="5" value="0"/></label><label>f_y (MPa)<input id="mFy" type="number" step="10" value="250"/></label><label>θ (°)<input id="mTh" type="number" step="5" value="30"/></label>`+act('solveMohr');
solveMohr(false);
}else if(t==='euler'){
w.innerHTML=`<label>Vínculo K<select id="euK"><option value="1">1,0 (Biart.)</option><option value="2">2,0 (Eng-Liv)</option><option value="0.5">0,5 (Bieng.)</option><option value="0.7">0,7 (Eng-Art)</option></select></label><label>L (m)<input id="euL" type="number" step=".5" value="4"/></label><label>E (GPa)<input id="euE" type="number" step="10" value="200"/></label><label>I_min (cm⁴)<input id="euI" type="number" step="20" value="180"/></label><label>A (cm²)<input id="euA" type="number" step="5" value="60"/></label><label>σ_p (MPa)<input id="euSp" type="number" step="10" value="250"/></label><label>FS<input id="euFS" type="number" step=".5" value="2.5"/></label>`+act('solveEuler');
solveEuler(false);
}else{
w.innerHTML=`<label>σ_x (MPa)<input id="hSx" type="number" step="10" value="100"/></label><label>σ_y (MPa)<input id="hSy" type="number" step="10" value="-40"/></label><label>σ_z (MPa)<input id="hSz" type="number" step="5" value="18"/></label><label>E (GPa)<input id="hE" type="number" step="10" value="200"/></label><label>ν<input id="hNu" type="number" step=".02" value="0.30"/></label>`+act('solveHooke');
solveHooke(false);
}
}
function sortM4(){
hideGabarito();const t=$('m4T').value;
if(t==='mohr'){$('mSx').value=pick([-40,20,50,70,80]);$('mSy').value=pick([-50,-10,0,20]);$('mTxy').value=pick([-30,20,40,50]);solveMohr(true);}
else if(t==='euler'){$('euK').value=pick(['1','2','0.5','0.7']);$('euL').value=pick([3,4,5,6]);$('euI').value=pick([120,180,260,400]);solveEuler(true);}
else{$('hSx').value=pick([80,100,120]);$('hSy').value=pick([-60,-40,20]);$('hSz').value=pick([0,18,-20]);solveHooke(true);}
}
function solveMohr(tr=false){
const sx=num('mSx',120),sy=num('mSy',-60),txy=num('mTxy',40),sz=num('mSz',0),fy=Math.max(10,num('mFy',250)),th=num('mTh',30);
const sm=(sx+sy)/2,R=Math.hypot((sx-sy)/2,txy),s1=sm+R,s2=sm-R,thP=0.5*Math.atan2(2*txy,sx-sy)*180/Math.PI;
const r2=2*th*Math.PI/180,sxp=sm+0.5*(sx-sy)*Math.cos(r2)+txy*Math.sin(r2),txyp=-0.5*(sx-sy)*Math.sin(r2)+txy*Math.cos(r2);
const p3=[s1,s2,sz].sort((a,b)=>b-a),sI=p3[0],sII=p3[1],sIII=p3[2];
const tauAbs=(sI-sIII)/2,sigTr=sI-sIII,fsTr=sigTr>1e-6?fy/sigTr:99;
const sigVM=Math.sqrt(0.5*(Math.pow(sI-sII,2)+Math.pow(sII-sIII,2)+Math.pow(sIII-sI,2))),fsVM=sigVM>1e-6?fy/sigVM:99;
const okVM=sigVM<=fy,okTr=sigTr<=fy;
$('valMsg').className='val-banner '+(tr?'wn':(okVM?'ok':'er'));
$('valMsg').innerHTML=eq(tr?'MODO TREINO MOHR 3D — Calcule σ_I, σ_III, τ_max,abs, σ_vM (Von Mises) e FS.':`Mohr 3D • σ_I=${sI.toFixed(1)}, σ_II=${sII.toFixed(1)}, σ_III=${sIII.toFixed(1)} MPa | Von Mises: σ_vM = ${sigVM.toFixed(1)} MPa (FS = ${fsVM.toFixed(2)}) | Tresca: FS = ${fsTr.toFixed(2)}`);
const mv=Math.max(10,Math.abs(sI),Math.abs(sIII),tauAbs)*1.28,cx0=365,cy0=128,sc=88/mv;
const circ=(a,b,col,fill,w=2)=>{const cm=(a+b)/2,rr=Math.abs(a-b)/2;return `<circle cx="${(cx0+cm*sc).toFixed(1)}" cy="${cy0}" r="${(rr*sc).toFixed(1)}" fill="${fill}" stroke="${col}" stroke-width="${w}"/>`;};
const xA=cx0+sx*sc,yA=cy0-txy*sc,xB=cx0+sy*sc,yB=cy0+txy*sc;
let svgOut=S.txt(16,20,'CÍRCULO DE MOHR 3D (3 CÍRCULOS PRINCIPAIS + CRITÉRIOS VON MISES & TRESCA)','#38bdf8',11.2,'start',700);
svgOut+=S.ln(65,cy0,665,cy0,'#475569',1.4)+S.ln(cx0,28,cx0,226,'#475569',1.4);
svgOut+=circ(sI,sIII,'#38bdf8','rgba(56,189,248,.10)',2.6)+circ(sI,sII,'#f59e0b','rgba(245,158,11,.10)',1.9)+circ(sII,sIII,'#c084fc','rgba(168,85,247,.10)',1.9);
svgOut+=S.ln(xA,yA,xB,yB,'#fde68a',1.5,'4 3')+`<circle cx="${xA.toFixed(1)}" cy="${yA.toFixed(1)}" r="3.8" fill="#f59e0b"/>`;
svgOut+=S.txt(cx0+sI*sc+6,cy0-8,`σI=${sI.toFixed(1)}`,'#22c55e',10,'start')+S.txt(cx0+sIII*sc-6,cy0-8,`σIII=${sIII.toFixed(1)}`,'#f43f5e',10,'end')+S.txt(cx0+sII*sc,cy0+16,`σII=${sII.toFixed(1)}`,'#c084fc',10);
svgOut+=S.txt(cx0+((sI+sIII)/2)*sc,cy0-tauAbs*sc-6,`τ máx=${tauAbs.toFixed(1)} MPa`,'#38bdf8',10.2);
svgOut+=S.txt(685,68,`Von Mises: ${sigVM.toFixed(1)} MPa`,okVM?'#22c55e':'#f43f5e',10.8,'end')+S.txt(685,88,`FS (vM) = ${fsVM.toFixed(2)} ${okVM?'✓':'✗'}`,okVM?'#22c55e':'#f43f5e',10.5,'end');
svgOut+=S.txt(685,114,`Tresca: ${sigTr.toFixed(1)} MPa`,okTr?'#38bdf8':'#f43f5e',10.8,'end')+S.txt(685,134,`FS (Tr) = ${fsTr.toFixed(2)} ${okTr?'✓':'✗'}`,okTr?'#38bdf8':'#f43f5e',10.5,'end');
$('mainSvg').innerHTML=tr?S.txt(380,125,'Círculo de Mohr 3D oculto (Modo Treino) — Clique em Calcular para ver','#94a3b8',12):svgOut;
renderCritCards([
  {k:'Principal σ_I',v:`${sI.toFixed(2)} MPa`,sub:`σ_II = ${sII.toFixed(2)} MPa`,tone:'ok'},
  {k:'Principal σ_III',v:`${sIII.toFixed(2)} MPa`,sub:`Plano θ_p = ${thP.toFixed(2)}°`,tone:'dg'},
  {k:'τ_max,abs',v:`${tauAbs.toFixed(2)} MPa`,sub:'Raio do maior círculo 3D',tone:'ac'},
  {k:'Von Mises σ_vM',v:`${sigVM.toFixed(2)} MPa`,sub:`FS = ${fsVM.toFixed(2)} (${okVM?'Seguro':'Escoa'})`,tone:okVM?'ok':'dg'},
  {k:'Tresca σ_Tr',v:`${sigTr.toFixed(2)} MPa`,sub:`FS = ${fsTr.toFixed(2)} (${okTr?'Seguro':'Escoa'})`,tone:okTr?'ac':'dg'}
],{badge:`f_y = ${fy} MPa`});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Círculo no Plano XY (σ_1, σ_2 e θ_p)',why:'Encontra os extremos de tensão normal no plano XY (onde τ = 0) e o ângulo θ_p do plano principal na peça.',eq:`σ_med = <b>${sm.toFixed(2)} MPa</b> | R_xy = <b>${R.toFixed(2)} MPa</b><br>σ_1 = <b>${s1.toFixed(2)} MPa</b> | σ_2 = <b>${s2.toFixed(2)} MPa</b> | <b>θ_p = ${thP.toFixed(2)}°</b>`,phys:'Girando o corte em '+thP.toFixed(1)+'° na peça real, o cisalhamento zera.',physLbl:'No elemento'},
{hd:'Passo 2 — Ordenação 3D (σ_I ≥ σ_II ≥ σ_III) e Cisalhamento Absoluto',why:'Mesmo em chapa fina (σ_z = 0), o cisalhamento máximo absoluto pode ocorrer fora do plano XY.',eq:`<b>σ_I = ${sI.toFixed(2)}</b>, <b>σ_II = ${sII.toFixed(2)}</b>, <b>σ_III = ${sIII.toFixed(2)} MPa</b> ⇒ τ_max,abs = <b>${tauAbs.toFixed(2)} MPa</b>`,phys:'O maior dos 3 círculos de Mohr sempre vai de σ_III até σ_I.',physLbl:'No elemento'},
{hd:'Passo 3 — Critérios de Falha (f_y = '+fy+' MPa)',why:'Compara o estado multiaxial com o limite de escoamento uniaxial f_y do aço.',eq:`• <b>Tresca:</b> σ_Tr = <b>${sigTr.toFixed(2)} MPa</b> ⇒ FS = <b>${fsTr.toFixed(2)}</b> (${okTr?'Seguro ✓':'ESCOAMENTO ✗'})<br>• <b>Von Mises:</b> σ_vM = <b>${sigVM.toFixed(2)} MPa</b> ⇒ FS = <b>${fsVM.toFixed(2)}</b> (${okVM?'Seguro ✓':'ESCOAMENTO ✗'})`,phys:okVM?'Ponto dentro da região segura elástica por Von Mises.':'Atenção: σ_vM superou f_y — o material entra em escoamento!',physLbl:'No elemento'},
{hd:'Passo 4 — Plano Rotacionado em θ = '+th+'°',why:'Projeta as tensões em um corte específico (ex: cordão de solda inclinado a θ).',eq:`σ_x' = <b>${sxp.toFixed(2)} MPa</b> | τ_xy' = <b>${txyp.toFixed(2)} MPa</b>`,phys:'No Círculo de Mohr isso equivale a girar o diâmetro em 2θ = '+(2*th)+'°.',physLbl:'No elemento'}
]);
setSim([{label:'σ_I',unit:'MPa',val:sI},{label:'σ_III',unit:'MPa',val:sIII},{label:'θ_p',unit:'°',val:thP},{label:'σ_vM (Von Mises)',unit:'MPa',val:sigVM},{label:'FS (Von Mises)',unit:'—',val:fsVM}],tr);
}
function solveEuler(tr=false){
const K=Math.max(0.1,num('euK',1)),L=Math.max(0.2,num('euL',4)),E=Math.max(1,num('euE',200)),I=Math.max(1,num('euI',180)),A=Math.max(1,num('euA',60)),sp=Math.max(1,num('euSp',250)),FS=Math.max(0.1,num('euFS',2.5));
const Le=K*L,Pcr=(Math.PI*Math.PI*(E*1e6)*(I*1e-8))/(Le*Le),Padm=Pcr/FS,sig=(Pcr*1000)/(A*100),ok=sig<=sp;
$('valMsg').className='val-banner '+(tr?'wn':(ok?'ok':'er'));
$('valMsg').innerHTML=eq(tr?'MODO TREINO EULER — Calcule L_e, P_cr, P_adm e verifique se σ_cr ≤ σ_p.':`Euler • L_e = ${Le.toFixed(2)} m | P_cr = ${Pcr.toFixed(1)} kN | P_adm = ${Padm.toFixed(1)} kN | σ_cr = ${sig.toFixed(1)} MPa (${ok?'Elástico OK':'σ_cr > σ_p!'})`);
const cx=230,y1=55,y2=205;
const curve=K===1?`M${cx},${y1} Q${cx+36},130 ${cx},${y2}`:K===2?`M${cx+38},${y1} Q${cx},115 ${cx},${y2}`:K===0.5?`M${cx},${y1} C${cx},98 ${cx+34},98 ${cx+34},130 C${cx+34},162 ${cx},162 ${cx},${y2}`:`M${cx},${y1} Q${cx+34},110 ${cx+16},155 Q${cx},${180} ${cx},${y2}`;
let out=S.txt(16,20,`FLAMBAGEM DE EULER (K = ${K}, Le = ${Le.toFixed(2)} m)`,'#38bdf8',11.5,'start',700)+S.ln(cx,y1,cx,y2,'#475569',1.5,'4 4')+`<path d="${curve}" fill="none" stroke="${tr?'#38bdf8':(ok?'#22c55e':'#f43f5e')}" stroke-width="3.5"/>`+S.arr(cx+(K===2?38:0),18,cx+(K===2?38:0),y1-4,'#f59e0b',2.6);
if(!tr)out+=S.txt(cx+60,34,`Pcr = ${Pcr.toFixed(1)} kN`,'#f59e0b',11,'start')+S.txt(510,95,`Pcr = ${Pcr.toFixed(2)} kN`,'#22c55e',13)+S.txt(510,122,`Padm (FS=${FS}) = ${Padm.toFixed(2)} kN`,'#38bdf8',12)+S.txt(510,150,`σcr = ${sig.toFixed(1)} MPa ${ok?'≤':' >'} σp (${sp})`,ok?'#22c55e':'#f43f5e',11.5);
else out+=S.txt(510,125,'Valores ocultos (Modo Treino)','#94a3b8',12);
$('mainSvg').innerHTML=out;
renderCritCards([
  {k:'Comp. Efetivo L_e',v:`${Le.toFixed(2)} m`,sub:`K = ${K} × L = ${L} m`,tone:'ac'},
  {k:'Carga Crítica P_cr',v:`${Pcr.toFixed(2)} kN`,sub:'Limite de Euler',tone:'wn'},
  {k:'Carga Adm. P_adm',v:`${Padm.toFixed(2)} kN`,sub:`FS = ${FS}`,tone:'ok'},
  {k:'Tensão σ_cr',v:`${sig.toFixed(2)} MPa`,sub:ok?`≤ σ_p (${sp} MPa) ✓`:`> σ_p (${sp} MPa) ✗`,tone:ok?'ok':'dg'}
],{badge:ok?'Regime Elástico':'Inelástico'});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Comprimento efetivo L_e e unidades em kN e m',why:'O fator K traduz os apoios das extremidades para o vão equivalente de flambagem; passar tudo para kN e m evita erro de potência de 10.',eq:`L_e = K·L = ${K}·${L} = <b>${Le.toFixed(2)} m</b> | E = ${E}×10⁶ kN/m² | I_min = ${I}×10⁻⁸ m⁴`,phys:'Dobrar L_e divide a carga crítica de flambagem por 4!',physLbl:'Na coluna'},
{hd:'Passo 2 — Carga Crítica de Euler (P_cr) e Admissível (P_adm)',why:'Calcula a força exata em que a coluna perde estabilidade lateral e aplica o Fator de Segurança FS.',eq:`P_cr = π²·E·I_min / L_e² = <b>${Pcr.toFixed(2)} kN</b> | P_adm = <b>${Padm.toFixed(2)} kN</b>`,phys:'A coluna suporta com segurança até '+Padm.toFixed(1)+' kN sem flambar.',physLbl:'Na coluna'},
{hd:'Passo 3 — Validação Elástica (σ_cr ≤ σ_p)',why:'Confere se a coluna realmente flamba no regime elástico ou se escoa antes de atingir P_cr.',eq:`σ_cr = P_cr / A = <b>${sig.toFixed(2)} MPa</b> (${ok?'≤ '+sp+' MPa ⇒ VÁLIDO!':'> '+sp+' MPa ⇒ Flambagem Inelástica!'})`,phys:ok?'Regime elástico confirmado: a fórmula de Euler governa o dimensionamento.':'Atenção: σ_cr > σ_p — o material escoa antes de atingir a carga de Euler!',physLbl:'Na coluna'}
]);
setSim([{label:'L_e',unit:'m',val:Le},{label:'P_cr',unit:'kN',val:Pcr},{label:'P_adm',unit:'kN',val:Padm},{label:'σ_cr',unit:'MPa',val:sig}],tr);
}
function solveHooke(tr=false){
const sx=num('hSx',100),sy=num('hSy',-40),sz=num('hSz',18),E=Math.max(1,num('hE',200))*1000,nu=num('hNu',.3);
const ex=(sx-nu*(sy+sz))/E,ey=(sy-nu*(sx+sz))/E,ez=(sz-nu*(sx+sy))/E;
$('valMsg').className='val-banner '+(tr?'wn':'ok');
$('valMsg').innerHTML=eq(tr?'MODO TREINO HOOKE 3D — Calcule ε_x, ε_y, ε_z (em με) e ΔV/V.':`Hooke 3D • ε_x = ${(ex*1e6).toFixed(1)} | ε_y = ${(ey*1e6).toFixed(1)} | ε_z = ${(ez*1e6).toFixed(1)} με`);
let out=S.txt(16,20,'ESTADO TRIPLO DE TENSÕES (CUBO ELEMENTAR + DEFORMAÇÕES)','#38bdf8',11.5,'start',700);
out+=`<polygon points="180,95 270,95 270,185 180,185" fill="rgba(56,189,248,.16)" stroke="#38bdf8" stroke-width="2"/><polygon points="180,95 215,65 305,65 270,95" fill="rgba(56,189,248,.1)" stroke="#38bdf8" stroke-width="2"/><polygon points="270,95 305,65 305,155 270,185" fill="rgba(56,189,248,.13)" stroke="#38bdf8" stroke-width="2"/>`;
out+=S.arr(290,125,345,125,'#22c55e',2.4)+S.txt(352,129,`σx=${sx}`,'#22c55e',10.5,'start')+S.arr(242,80,242,36,'#f43f5e',2.4)+S.txt(242,29,`σy=${sy}`,'#f43f5e',10.5)+S.arr(225,140,185,172,'#f59e0b',2.4)+S.txt(175,180,`σz=${sz}`,'#f59e0b',10.5,'end');
if(!tr)out+=S.txt(540,95,`εx = ${(ex*1e6).toFixed(2)} με`,'#22c55e',12)+S.txt(540,122,`εy = ${(ey*1e6).toFixed(2)} με`,'#f43f5e',12)+S.txt(540,149,`εz = ${(ez*1e6).toFixed(2)} με`,'#f59e0b',12)+S.txt(540,180,`ΔV/V = ${((ex+ey+ez)*1e6).toFixed(2)} με`,'#38bdf8',11.5);
else out+=S.txt(540,132,'Deformações ocultas (Modo Treino)','#94a3b8',12);
$('mainSvg').innerHTML=out;
renderCritCards([
  {k:'Deformação ε_x',v:`${(ex*1e6).toFixed(2)} με`,sub:`σ_x = ${sx} MPa`,tone:'ok'},
  {k:'Deformação ε_y',v:`${(ey*1e6).toFixed(2)} με`,sub:`σ_y = ${sy} MPa`,tone:'dg'},
  {k:'Deformação ε_z',v:`${(ez*1e6).toFixed(2)} με`,sub:`σ_z = ${sz} MPa`,tone:'wn'},
  {k:'Volumétrica ΔV/V',v:`${((ex+ey+ez)*1e6).toFixed(2)} με`,sub:(ex+ey+ez)>=0?'Expansão (+)':'Contração (−)',tone:'ac'}
],{badge:`ν = ${nu}`});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Converter E para MPa',why:'Coloca E na mesma unidade das tensões σ (MPa) para as deformações saírem adimensionais.',eq:`E = ${E/1000} GPa = <b>${E} MPa</b>`,phys:'1 με equivale a 10⁻⁶ m/m (1 micrômetro por metro).',physLbl:'No bloco'},
{hd:'Passo 2 — Aplicar Lei de Hooke Generalizada (3D)',why:'Combina o efeito direto da tensão no eixo com o efeito lateral de Poisson (ν = '+nu+') dos outros dois eixos.',eq:`ε_x = <b>${(ex*1e6).toFixed(2)} με</b> | ε_y = <b>${(ey*1e6).toFixed(2)} με</b> | ε_z = <b>${(ez*1e6).toFixed(2)} με</b>`,phys:'Sinal (+) significa alongamento naquela direção; sinal (−) significa contração.',physLbl:'No bloco'},
{hd:'Passo 3 — Deformação Volumétrica (ΔV / V)',why:'A soma das 3 deformações lineares mede a variação relativa de volume do cubo elementar.',eq:`ΔV / V = ε_x + ε_y + ε_z = <b>${((ex+ey+ez)*1e6).toFixed(2)} με</b>`,phys:(ex+ey+ez)>=0?'Saldo positivo: o volume total do elemento expande ligeiramente.':'Saldo negativo: o volume total do elemento reduz sob compressão predominante.',physLbl:'No bloco'}
]);
setSim([{label:'ε_x',unit:'με',val:ex*1e6},{label:'ε_y',unit:'με',val:ey*1e6},{label:'ε_z',unit:'με',val:ez*1e6}],tr);
}

function rM3(){
const t=$('m3T').value,w=$('m3F');hideGabarito();setProbe(null);
const act=fn=>`<div class="ctrl-actions"><button class="bp" onclick="${fn}(false)">Calcular</button><button class="ba" onclick="sortM3()">Sortear</button></div>`;
if(t==='flex'){
w.innerHTML=`<label>Preset Comercial<select id="sPre" onchange="applyPreset()"><option value="custom">Personalizado</option><option value="c2050">Viga Concreto 20×50 cm</option><option value="w200">Perfil W 200×35,9 (Aço)</option><option value="w310">Perfil W 310×52,0 (Aço)</option><option value="t250">Seção T 200×250 mm</option><option value="u250">Perfil U 150×250 mm</option></select></label><label>Seção<select id="sT" onchange="togS()"><option value="ret">Retangular</option><option value="T">Seção T</option><option value="I">Seção I</option><option value="U">Seção U (Canal)</option></select></label><label>M (kN·m)<input id="sM" type="number" step="5" value="24"/></label><label>N (kN)<input id="sN" type="number" step="10" value="-180"/></label><label>V (kN)<input id="sV" type="number" step="5" value="90"/></label><label id="lB">b (mm)<input id="sB" type="number" step="10" value="200"/></label><label id="lH">h (mm)<input id="sH" type="number" step="10" value="300"/></label><label id="lBf" style="display:none">bf (mm)<input id="sBf" type="number" value="200"/></label><label id="lTf" style="display:none">tf (mm)<input id="sTf" type="number" value="30"/></label><label id="lTw" style="display:none">tw (mm)<input id="sTw" type="number" value="20"/></label><label id="lHw" style="display:none">hw (mm)<input id="sHw" type="number" value="220"/></label>`+act('solveSec');
solveSec(false);
}else{
w.innerHTML=`<label>Eixo<select id="tT" onchange="togTor()"><option value="mac">Maciço</option><option value="vaz">Vazado</option></select></label><label>d_e (mm)<input id="tDe" type="number" value="60"/></label><label id="lDi" style="display:none">d_i (mm)<input id="tDi" type="number" value="40"/></label><label>T (kN·m)<input id="tTr" type="number" step=".2" value="1.8"/></label><label>L (m)<input id="tL" type="number" step=".5" value="2"/></label><label>G (GPa)<input id="tG" type="number" value="80"/></label>`+act('solveTor');
solveTor(false);
}
}
function sortM3(){
hideGabarito();
if($('m3T').value==='flex'){
$('sM').value=pick([15,24,36,45,60]);$('sN').value=pick([0,-120,-180,-240]);$('sV').value=pick([60,90,120]);
if($('sT').value==='ret'){$('sB').value=pick([150,200,250]);$('sH').value=pick([250,300,400]);}
solveSec(true);
}else{
$('tDe').value=pick([50,60,80,100]);$('tTr').value=pick([1.2,1.8,2.5,4.0]);$('tL').value=pick([1.5,2,2.5,3]);
solveTor(true);
}
}
function applyPreset(){
const p=$('sPre').value;
if(p==='c2050'){$('sT').value='ret';$('sB').value=200;$('sH').value=500;}
else if(p==='w200'){$('sT').value='I';$('sBf').value=165;$('sTf').value=10.2;$('sTw').value=6.2;$('sHw').value=180.6;}
else if(p==='w310'){$('sT').value='I';$('sBf').value=167;$('sTf').value=13.2;$('sTw').value=7.6;$('sHw').value=290.6;}
else if(p==='t250'){$('sT').value='T';$('sBf').value=200;$('sTf').value=30;$('sTw').value=20;$('sHw').value=220;}
else if(p==='u250'){$('sT').value='U';$('sBf').value=150;$('sTf').value=20;$('sTw').value=16;$('sHw').value=210;}
togS();
}
function togS(){const r=$('sT').value==='ret';['lB','lH'].forEach(i=>$(i).style.display=r?'flex':'none');['lBf','lTf','lTw','lHw'].forEach(i=>$(i).style.display=r?'none':'flex');solveSec(false)}
function togTor(){$('lDi').style.display=$('tT').value==='vaz'?'flex':'none';solveTor(false)}
function solveSec(tr=false){
const t=$('sT').value,M=num('sM',0),N=num('sN',0),V=Math.abs(num('sV',0));
let parts=[],H=0;
if(t==='ret'){const b=Math.max(1,num('sB',200)),h=Math.max(1,num('sH',300));parts=[{b,h,y0:0,y1:h,yc:h/2}];H=h;}
else if(t==='T'){const bf=Math.max(1,num('sBf',200)),tf=Math.max(1,num('sTf',30)),tw=Math.max(1,num('sTw',20)),hw=Math.max(1,num('sHw',220));parts=[{b:tw,h:hw,y0:0,y1:hw,yc:hw/2},{b:bf,h:tf,y0:hw,y1:hw+tf,yc:hw+tf/2}];H=hw+tf;}
else{const bf=Math.max(1,num('sBf',200)),tf=Math.max(1,num('sTf',30)),tw=Math.max(1,num('sTw',20)),hw=Math.max(1,num('sHw',220));parts=[{b:bf,h:tf,y0:0,y1:tf,yc:tf/2},{b:tw,h:hw,y0:tf,y1:tf+hw,yc:tf+hw/2},{b:bf,h:tf,y0:tf+hw,y1:hw+2*tf,yc:tf+hw+tf/2}];H=hw+2*tf;}
const A=parts.reduce((s,p)=>s+p.b*p.h,0),yB=parts.reduce((s,p)=>s+p.b*p.h*p.yc,0)/A;
const Ix=parts.reduce((s,p)=>s+(p.b*Math.pow(p.h,3))/12+(p.b*p.h)*Math.pow(p.yc-yB,2),0);
const sAx=(N*1000)/A,sFlSup=-(M*1e6*(H-yB))/Ix,sFlInf=+(M*1e6*yB)/Ix,sS=sAx+sFlSup,sI=sAx+sFlInf;
let Q=0;parts.forEach(p=>{if(p.y1>yB){const lo=Math.max(p.y0,yB),hs=p.y1-lo;Q+=(p.b*hs)*(lo+hs/2-yB)}});
const touch=parts.filter(p=>yB>=p.y0-1e-6&&yB<=p.y1+1e-6),bLN=touch.length?Math.min(...touch.map(p=>p.b)):parts[0].b;
const tau=(V*1000*Q)/(Ix*bLN);
$('valMsg').className='val-banner '+(tr?'wn':'ok');
$('valMsg').innerHTML=eq(tr?'MODO TREINO SEÇÕES — Calcule A, ȳ, I_x (Steiner), σ_sup, σ_inf e τ_max.':`Seção ${t.toUpperCase()} • ȳ = ${yB.toFixed(1)} mm | I_x = ${(Ix/1e4).toFixed(1)} cm⁴ | σ_sup = ${sS.toFixed(2)} | σ_inf = ${sI.toFixed(2)} | τ_max = ${tau.toFixed(2)} MPa`);
const maxB=Math.max(...parts.map(p=>p.b)),sc=150/Math.max(H,maxB),cx=130,yBot=206;
let out=S.txt(16,20,`SEÇÃO ${t.toUpperCase()} • TENSÃO NORMAL σ(y) [MPa] • CISALHAMENTO τ(y) [MPa]`,'#38bdf8',11.3,'start',700);
parts.forEach((p,idx)=>{
const w=p.b*sc,h=p.h*sc,y=yBot-p.y1*sc;
const rx=(t==='U'&&idx===1)?(cx-(maxB*sc)/2):(cx-w/2);
out+=`<rect x="${rx.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="rgba(56,189,248,.2)" stroke="#38bdf8" stroke-width="2"/>`;
});
const yLN=yBot-yB*sc,yTop=yBot-H*sc;
if(!tr){
out+=S.ln(cx-78,yLN,cx+78,yLN,'#22c55e',1.8,'5 3')+S.txt(cx,yBot+20,`LN: ȳ = ${yB.toFixed(1)} mm`,'#22c55e',10);
const ax=385,maxS=Math.max(1,Math.abs(sS),Math.abs(sI)),xS=ax+(sS/maxS)*70,xI=ax+(sI/maxS)*70;
out+=S.ln(ax,yTop,ax,yBot,'#475569',1.6)+`<polygon points="${ax},${yTop} ${xS.toFixed(1)},${yTop} ${xI.toFixed(1)},${yBot} ${ax},${yBot}" fill="rgba(245,158,11,.18)" stroke="#f59e0b" stroke-width="2"/>`;
out+=S.txt(xS,yTop-6,`σ sup=${sS.toFixed(1)}`,sS<0?'#f43f5e':'#22c55e',10)+S.txt(xI,yBot+16,`σ inf=${sI.toFixed(1)}`,sI<0?'#f43f5e':'#22c55e',10)+S.txt(ax,yTop-20,'σ(y) [MPa]','#f59e0b',10);
const ax2=585,tauMaxPlot=Math.max(0.01,tau);
const yCuts=[];for(let i=0;i<=60;i++)yCuts.push((i/60)*H);
parts.forEach(p=>{if(p.y0>0&&p.y0<H)yCuts.push(p.y0-1e-3,p.y0+1e-3);if(p.y1>0&&p.y1<H)yCuts.push(p.y1-1e-3,p.y1+1e-3);});
yCuts.sort((u,v)=>u-v);
const tPts=yCuts.map(yc=>{
let Qy=0;parts.forEach(p=>{if(p.y1>yc){const lo=Math.max(p.y0,yc),hs=p.y1-lo;Qy+=(p.b*hs)*(lo+hs/2-yB);}});
const tp=parts.find(p=>yc>=p.y0-1e-4&&yc<=p.y1+1e-4)||parts[0];
const ty=Math.max(0,(V*1000*Math.abs(Qy))/(Ix*tp.b));
return`${(ax2+(ty/tauMaxPlot)*115).toFixed(1)},${(yBot-yc*sc).toFixed(1)}`;
});
out+=S.ln(ax2,yTop,ax2,yBot,'#475569',1.6)+`<polygon points="${ax2},${yBot} ${tPts.join(' ')} ${ax2},${yTop}" fill="rgba(56,189,248,.18)" stroke="#38bdf8" stroke-width="2.2"/>`;
out+=S.ln(ax2,yLN,ax2+115,yLN,'#22c55e',1.4,'4 3')+S.txt(ax2+60,yTop-20,'τ(y) Jourawski [MPa]','#38bdf8',10)+S.txt(ax2+118,yLN+4,`τ máx=${tau.toFixed(2)}`,'#22c55e',10,'start');
}else out+=S.txt(490,125,'Diagramas σ(y) e τ(y) ocultos (Modo Treino)','#94a3b8',12);
$('mainSvg').innerHTML=out;
renderCritCards([
  {k:'Área A',v:`${(A/100).toFixed(2)} cm²`,sub:`${A.toFixed(0)} mm²`,tone:'ac'},
  {k:'Centróide ȳ',v:`${yB.toFixed(2)} mm`,sub:`Altura total H = ${H.toFixed(0)} mm`,tone:'ac'},
  {k:'Inércia I_x',v:`${(Ix/1e4).toFixed(2)} cm⁴`,sub:'Teorema de Steiner',tone:'ac'},
  {k:'Tensão σ_sup',v:`${sS.toFixed(2)} MPa`,sub:sS<0?'Compressão (−)':'Tração (+)',tone:sS<0?'dg':'ok'},
  {k:'Tensão σ_inf',v:`${sI.toFixed(2)} MPa`,sub:sI<0?'Compressão (−)':'Tração (+)',tone:sI<0?'dg':'ok'},
  {k:'Cisalhamento τ_max',v:`${tau.toFixed(2)} MPa`,sub:`Na LN (b_LN = ${bLN} mm)`,tone:'wn'}
],{badge:`Seção ${t.toUpperCase()}`});
const stRows=parts.map((p,i)=>{const Ai=p.b*p.h,di=Math.abs(p.yc-yB),I0=p.b*Math.pow(p.h,3)/12,Ad2=Ai*di*di;return `<tr><td>Ret. ${i+1} (${p.b}×${p.h})</td><td>${Ai.toFixed(0)}</td><td>${p.yc.toFixed(1)}</td><td>${di.toFixed(1)}</td><td>${(I0/1e4).toFixed(1)}</td><td>${(Ad2/1e4).toFixed(1)}</td></tr>`}).join('');
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Tabela de Centróide (ȳ) e Steiner (I_x)',why:'Precisamos localizar a Linha Neutra (ȳ) e medir a rigidez geométrica à flexão (I_x = Σ(bh³/12 + A·d²)) antes de calcular qualquer tensão.',eq:`A = <b>${(A/100).toFixed(2)} cm²</b> | ȳ = <b>${yB.toFixed(2)} mm</b> | I_x = <b>${(Ix/1e4).toFixed(2)} cm⁴</b><div class="tbl-wrap"><table class="mini-tbl"><thead><tr><th>Parte</th><th>A (mm²)</th><th>y_i (mm)</th><th>d_i (mm)</th><th>I_0 (cm⁴)</th><th>A·d² (cm⁴)</th></tr></thead><tbody>${stRows}</tbody></table></div>`,phys:'Quanto maior o termo A·d², mais material está longe da LN e menores serão as tensões de flexão.',physLbl:'Na seção'},
{hd:'Passo 2 — Flexão Composta (N em N, M em N·mm ⇒ MPa)',why:'Superpomos a tensão axial uniforme (N/A) com a flexão linear (±M·y/I_x) nas duas bordas extremas.',eq:`σ_N = (${N}×10³) / ${A.toFixed(0)} = <b>${sAx.toFixed(2)} MPa</b><br>Topo (y_sup = ${(H-yB).toFixed(1)} mm): σ_sup = <b>${sS.toFixed(2)} MPa</b><br>Base (y_inf = ${yB.toFixed(1)} mm): σ_inf = <b>${sI.toFixed(2)} MPa</b>`,phys:`Topo está em <b>${sS<0?'Compressão (−)':'Tração (+)'}</b> e base em <b>${sI<0?'Compressão (−)':'Tração (+)'}</b>.`,physLbl:'Na seção'},
{hd:'Passo 3 — Cisalhamento na Linha Neutra (Jourawski)',why:'Calculamos a tensão tangencial máxima na LN usando o momento estático Q_LN da área acima do corte e a largura b_LN naquela altura.',eq:`Q_LN = ${Q.toExponential(3)} mm³ | b_LN = ${bLN} mm<br>τ_max = V·Q_LN / (I_x·b_LN) = <b>${tau.toFixed(2)} MPa</b>`,phys:'O cisalhamento é nulo nas bordas livres e atinge '+tau.toFixed(2)+' MPa na Linha Neutra (espessura b_LN = '+bLN+' mm).',physLbl:'Na seção'}
]);
setSim([{label:'ȳ',unit:'mm',val:yB},{label:'I_x',unit:'cm⁴',val:Ix/1e4},{label:'σ_sup',unit:'MPa',val:sS},{label:'σ_inf',unit:'MPa',val:sI},{label:'τ_max',unit:'MPa',val:tau}],tr);
}
function solveTor(tr=false){
const t=$('tT').value,de=Math.max(2,num('tDe',60)),di=t==='vaz'?Math.min(de-2,Math.max(0,num('tDi',40))):0,T=num('tTr',1.8),L=Math.max(0.1,num('tL',2)),G=Math.max(1,num('tG',80));
const J=(Math.PI/32)*(Math.pow(de,4)-Math.pow(di,4)),tau=(T*1e6*(de/2))/J,phi=(T*1e6*L*1000)/(J*G*1e3);
$('valMsg').className='val-banner '+(tr?'wn':'ok');
$('valMsg').innerHTML=eq(tr?'MODO TREINO TORÇÃO — Calcule J, τ_max (MPa) e φ (graus).':`Torção • J = ${(J/1e4).toFixed(2)} cm⁴ | τ_max = ${tau.toFixed(2)} MPa | φ = ${(phi*180/Math.PI).toFixed(2)}°`);
const rE=68,rI=rE*(di/de);
let out=S.txt(16,20,'TORÇÃO EM EIXO CIRCULAR — SEÇÃO E PERFIL LINEAR τ(r)','#38bdf8',11.5,'start',700);
out+=`<circle cx="220" cy="132" r="${rE}" fill="rgba(56,189,248,.2)" stroke="#38bdf8" stroke-width="2.5"/>`;
if(di>0)out+=`<circle cx="220" cy="132" r="${rI.toFixed(1)}" fill="#0d1320" stroke="#38bdf8" stroke-width="2"/>`;
out+=S.mom(220,132,T,'#f43f5e')+S.txt(220,218,`de=${de}mm${di?` | di=${di}mm`:''}`,'#94a3b8',10.5);
if(!tr){
out+=S.ln(410,132,620,132,'#475569',1.4,'4 4')+`<polygon points="410,132 590,64 590,132" fill="rgba(245,158,11,.2)" stroke="#f59e0b" stroke-width="2.2"/>`;
out+=S.txt(590,54,`τ máx = ${tau.toFixed(2)} MPa`,'#f59e0b',11)+S.txt(515,175,`Ângulo de torção φ = ${(phi*180/Math.PI).toFixed(2)}° (${phi.toFixed(4)} rad)`,'#22c55e',11);
}else out+=S.txt(520,132,'Resultados ocultos (Modo Treino)','#94a3b8',12);
$('mainSvg').innerHTML=out;
renderCritCards([
  {k:'Inércia Polar J',v:`${(J/1e4).toFixed(2)} cm⁴`,sub:t==='vaz'?`Tubo ${de}/${di} mm`:`Maciço d = ${de} mm`,tone:'ac'},
  {k:'Tensão τ_max',v:`${tau.toFixed(2)} MPa`,sub:`Borda r = ${de/2} mm`,tone:'wn'},
  {k:'Ângulo φ',v:`${(phi*180/Math.PI).toFixed(2)}°`,sub:`${phi.toFixed(4)} rad`,tone:'ok'}
],{badge:t==='vaz'?'Eixo Vazado':'Eixo Maciço'});
$('ansSteps').innerHTML=stepsHtml([
{hd:'Passo 1 — Momento Polar de Inércia J',why:'J mede a rigidez geométrica do eixo circular contra torção (quanto maior d_e⁴, mais difícil de torcer).',eq:`J = (π / 32)·(${de}⁴ − ${di}⁴) = ${J.toExponential(3)} mm⁴ (<b>${(J/1e4).toFixed(2)} cm⁴</b>)`,phys:di>0?'Eixo vazado remove o miolo pouco solicitado mantendo J alto com menos peso.':'Eixo maciço: o centro trabalha pouco e a casca externa concentra o esforço.',physLbl:'No eixo'},
{hd:'Passo 2 — Tensão Máxima na Casca Externa (τ_max = T·c / J)',why:'Com T em N·mm, c em mm e J em mm⁴, a tensão de cisalhamento máxima na borda sai direto em MPa.',eq:`T = ${T}×10⁶ N·mm | c = ${de/2} mm ⇒ <b>τ_max = ${tau.toFixed(2)} MPa</b>`,phys:'A tensão varia linearmente de 0 no centro até '+tau.toFixed(2)+' MPa na superfície externa.',physLbl:'No eixo'},
{hd:'Passo 3 — Ângulo de Torção φ',why:'Calcula quanto uma extremidade do eixo gira em relação à outra ao longo do comprimento L.',eq:`φ = T·L / (J·G) = ${phi.toFixed(5)} rad = <b>${(phi*180/Math.PI).toFixed(2)}°</b>`,phys:'O eixo gira '+(phi*180/Math.PI).toFixed(2)+'° de ponta a ponta sob T = '+T+' kN·m.',physLbl:'No eixo'}
]);
setSim([{label:'J',unit:'cm⁴',val:J/1e4},{label:'τ_max',unit:'MPa',val:tau},{label:'φ',unit:'°',val:phi*180/Math.PI}],tr);
}

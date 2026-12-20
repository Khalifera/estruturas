function renderGen(){
const c=$('gCtrls'),gt=$('gTitle'),bd=$('btnDiag'),dw=$('diagWrap');
hideGabarito();setProbe(null);
setLabUi(false);
if(mod===1){
gt.textContent="Módulo 1 — Laboratório Livre (Mini-Ftool), Vigas & Linhas de Influência";
bd.style.display='inline-block';dw.style.display='flex';
c.innerHTML=`<label>Modo<select id="m1T" onchange="rM1()"><option value="lab">Laboratório Livre (Arrastar & Soltar)</option><option value="viga">Vigas Clássico (Modo Treino)</option><option value="li">Linhas de Influência (Müller-Breslau)</option></select></label><div id="m1F" class="col" style="gap:10px"></div>`;
rM1();
}else if(mod===2){
gt.textContent="Módulo 2 — Viga Gerber (com Diagramas), Treliça 5 Barras & Pórtico L (com Diagramas)";
c.innerHTML=`<label>Estrutura<select id="m2T" onchange="rM2()"><option value="gerber">Viga Gerber (Pino+Rótula+2 Roletes)</option><option value="trelica">Treliça Plana (5 Barras)</option><option value="portico">Pórtico Simples em L</option><option value="li_gerber">L.I. em Viga Gerber (Müller-Breslau)</option></select></label><div id="m2F" class="ctrl-grid"></div>`;
rM2();
}else if(mod===3){
gt.textContent="Módulo 3 — Flexão Composta, Cisalhamento (VQ/Ib) & Torção";
bd.style.display='none';dw.style.display='none';
c.innerHTML=`<label>Modo<select id="m3T" onchange="rM3()"><option value="flex">Flexão Composta + VQ/Ib</option><option value="tor">Torção (Maciço/Vazado)</option></select></label><div id="m3F" class="ctrl-grid"></div>`;
rM3();
}else if(mod===4){
gt.textContent="Módulo 4 — Círculo de Mohr, Flambagem de Euler & Hooke 3D";
bd.style.display='none';dw.style.display='none';
c.innerHTML=`<label>Modo<select id="m4T" onchange="rM4()"><option value="mohr">Círculo de Mohr</option><option value="euler">Flambagem de Euler</option><option value="hooke">Hooke 3D</option></select></label><div id="m4F" class="ctrl-grid"></div>`;
rM4();
}else{
gt.textContent="Módulo 5 — Método dos Deslocamentos [K], Cross (2–3 Vãos), Recalque & Mola";
c.innerHTML=`<label>Modo<select id="m5T" onchange="rM5()"><option value="desloc">Método dos Deslocamentos — Matriz [K] (g=2)</option><option value="cross">Processo de Cross (2 ou 3 Vãos + Tabela)</option><option value="rec">Recalque de Apoio</option><option value="mola">Apoio Elástico (Mola k)</option></select></label><div id="m5F" class="ctrl-grid"></div>`;
rM5();
}
}
function renderTools(){
const m=MODS.find(x=>x.id===mod);
$('tmBadge').textContent=`FERRAMENTAS DO ${m.tag}`;$('tmSub').textContent=m.title;setScope('mod');
const box=$('tMod');
if(mod===1){
const cards=[
['1. Biapoiada — P no Meio','R_A = R_B = P/2<br>V = ±P/2 | M_max = +P·L / 4',S.ln(20,28,220,28,'#e6edf7',3)+S.arr(120,6,120,25,'#f59e0b',2)+`<polyline points="20,68 20,50 120,50 120,86 220,86 220,68" fill="rgba(56,189,248,.16)" stroke="#38bdf8" stroke-width="2"/><polygon points="20,102 120,126 220,102" fill="rgba(245,158,11,.2)" stroke="#f59e0b" stroke-width="2"/>`],
['2. Biapoiada — Uniforme q','R_A = R_B = q·L / 2<br>V linear | M_max = +q·L² / 8',`<rect x="20" y="14" width="200" height="12" fill="rgba(56,189,248,.2)" stroke="#38bdf8"/>`+S.ln(20,28,220,28,'#e6edf7',3)+`<polygon points="20,68 20,48 120,68 220,88 220,68" fill="rgba(56,189,248,.16)" stroke="#38bdf8" stroke-width="2"/><path d="M20,102 Q120,144 220,102 Z" fill="rgba(245,158,11,.2)" stroke="#f59e0b" stroke-width="2"/>`],
['3. Biapoiada — Triangular','R_A = q·L/6 | R_B = q·L/3<br>M_max = q·L² / (9·√3)',`<polygon points="20,26 220,26 220,8" fill="rgba(168,85,247,.25)" stroke="#c084fc"/>`+S.ln(20,28,220,28,'#e6edf7',3)+`<path d="M20,56 Q145,56 220,88" fill="none" stroke="#38bdf8" stroke-width="2"/><path d="M20,102 Q145,142 220,102" fill="rgba(245,158,11,.2)" stroke="#f59e0b" stroke-width="2"/>`],
['4. Biapoiada — Momento M_0','R_A = −M_0/L | V constante<br>Salto vertical ΔM = M_0',S.ln(20,28,220,28,'#e6edf7',3)+S.mom(120,28,1)+`<rect x="20" y="68" width="200" height="14" fill="rgba(56,189,248,.16)" stroke="#38bdf8"/><polyline points="20,108 120,90 120,126 220,108" fill="none" stroke="#f59e0b" stroke-width="2"/>`],
['5. Balanço — P na Ponta','R_A = P | V = +P cte<br>M_A = −P·L (tração topo)',S.ln(20,12,20,42,'#22c55e',4)+S.ln(20,28,220,28,'#e6edf7',3)+S.arr(220,6,220,25,'#f59e0b',2)+`<rect x="20" y="52" width="200" height="16" fill="rgba(56,189,248,.16)" stroke="#38bdf8"/><polygon points="20,122 20,94 220,122" fill="rgba(244,63,94,.22)" stroke="#f43f5e" stroke-width="2"/>`],
['6. Balanço — Uniforme q','R_A = q·L | V triangular<br>M_A = −q·L² / 2 (parábola)',S.ln(20,12,20,42,'#22c55e',4)+`<rect x="20" y="14" width="200" height="12" fill="rgba(56,189,248,.2)" stroke="#38bdf8"/>`+S.ln(20,28,220,28,'#e6edf7',3)+`<polygon points="20,70 20,50 220,70" fill="rgba(56,189,248,.16)" stroke="#38bdf8"/><path d="M20,122 L20,94 Q100,120 220,122 Z" fill="rgba(244,63,94,.22)" stroke="#f43f5e" stroke-width="2"/>`]
];
box.innerHTML=`<div class="card"><h3>Atlas Visual — Diagramas Clássicos (V e M)</h3><div class="g3">${cards.map(([h,m,g])=>`<div class="sc"><h4>${eq(h)}</h4><svg class="asvg" viewBox="0 0 240 132">${g}</svg><div class="mono">${eq(m)}</div></div>`).join('')}</div></div>`;
}else if(mod===2){
box.innerHTML=`<div class="card"><h3>Geometria de Barras Inclinadas (Treliças)</h3><div class="ctrls"><label>Δx (m)<input id="tDx" type="number" step=".5" value="3" oninput="runTri()"/></label><label>Δy (m)<input id="tDy" type="number" step=".5" value="4" oninput="runTri()"/></label><label>N (kN)<input id="tN" type="number" step="5" value="25" oninput="runTri()"/></label></div><div id="tOut" class="res"></div></div>`;
runTri();
}else if(mod===3){
const s=[
['Retângulo (b × h)','A = b·h | ȳ = h / 2<br>I_x = b·h³ / 12 | τ_max = 1,5·V / A'],
['Caixão (B×H − b×h)','A = B·H − b·h<br>I_x = (B·H³ − b·h³) / 12'],
['Círculo Maciço (d)','A = π·d² / 4<br>I_x = π·d⁴ / 64 | J = π·d⁴ / 32'],
['Tubo Circular','I_x = (π/64)·(d_e⁴ − d_i⁴)<br>J = (π/32)·(d_e⁴ − d_i⁴)'],
['Triângulo (b, h)','A = b·h / 2 | ȳ = h / 3<br>I_x(CG) = b·h³ / 36'],
['Semicírculo (R)','A = π·R² / 2 | ȳ = 4R / (3π)<br>I_x(CG) ≈ 0,1098·R⁴']
];
box.innerHTML=`<div class="card"><h3>Formulário de Propriedades Geométricas</h3><div class="g3">${s.map(([h,m])=>`<div class="sc"><h4>${h}</h4><div class="mono">${eq(m)}</div></div>`).join('')}</div></div>`;
}else if(mod===4){
box.innerHTML=`<div class="card"><h3>Calculadora Kurt Beyer (∫ M·M̄ dx / EI)</h3><div class="ctrls">
<label>M (Real)<select id="kM1" onchange="togK();runK()"><option value="ret">Retângulo</option><option value="tri" selected>Triângulo (0→M)</option><option value="trap">Trapézio</option><option value="ps">Parábola Sim.</option><option value="pv">Paráb. Vért. 0</option></select></label>
<label>M̄ (Virtual)<select id="kM2" onchange="togK();runK()"><option value="ret">Retângulo</option><option value="ts" selected>Triâng. mesmo lado</option><option value="to">Triâng. lado oposto</option><option value="trap">Trapézio</option></select></label>
<label>L (m)<input id="kL" type="number" step=".5" value="6" oninput="runK()"/></label>
<label>M / M_a<input id="kA" type="number" value="36" oninput="runK()"/></label>
<label id="kLB" style="display:none">M_b<input id="kB" type="number" value="18" oninput="runK()"/></label>
<label>M̄ / M̄_a<input id="kC" type="number" step=".5" value="1" oninput="runK()"/></label>
<label id="kLD" style="display:none">M̄_b<input id="kD" type="number" step=".5" value="2" oninput="runK()"/></label>
<label>EI (kN·m²)<input id="kEI" type="number" step="1000" value="10000" oninput="runK()"/></label>
</div><div id="kOut" class="res"></div></div>
<div class="card"><h3>Tabela Viva de Flechas e Rotações</h3><div class="ctrls">
<label>L (m)<input id="dL" type="number" step=".5" value="6" oninput="runDf()"/></label><label>q<input id="dQ" type="number" value="10" oninput="runDf()"/></label><label>P<input id="dP" type="number" value="24" oninput="runDf()"/></label><label>M₀<input id="dM" type="number" value="20" oninput="runDf()"/></label><label>EI<input id="dEI" type="number" step="5000" value="30000" oninput="runDf()"/></label>
</div><div class="tbl-wrap"><table id="dfTbl"></table></div></div>`;
runK();runDf();
}else{
box.innerHTML=`<div class="card"><h3>Tabelas Vivas de Engastamento Perfeito (Deslocamentos & Cross)</h3><div class="ctrls">
<label>L<input id="bL" type="number" step=".5" value="6" oninput="runBT()"/></label><label>q<input id="bQ" type="number" value="10" oninput="runBT()"/></label><label>P<input id="bP" type="number" value="24" oninput="runBT()"/></label><label>a<input id="bA" type="number" step=".5" value="2" oninput="runBT()"/></label><label>M₀<input id="bM" type="number" value="20" oninput="runBT()"/></label><label>EI<input id="bEI" type="number" step="5000" value="30000" oninput="runBT()"/></label><label>ρ (mm)<input id="bR" type="number" value="10" oninput="runBT()"/></label>
</div><div class="tbl-wrap"><table id="biTbl"></table></div></div><div class="card"><h3>Engastada em A e Apoiada em B (k = 3EI/L)</h3><div class="tbl-wrap"><table id="eaTbl"></table></div></div>`;
runBT();
}
}
function runTri(){const dx=Math.abs(num('tDx',3)),dy=Math.abs(num('tDy',4)),N=num('tN',25),d=Math.hypot(dx,dy);if(d<1e-6)return;$('tOut').innerHTML=eq(`<span class="math">d = <b>${d.toFixed(4)} m</b> | θ = <b>${(Math.atan2(dy,dx)*180/Math.PI).toFixed(2)}°</b> | cos θ = <b>${(dx/d).toFixed(4)}</b> | sen θ = <b>${(dy/d).toFixed(4)}</b> | N_x = <b>${(N*dx/d).toFixed(2)}</b>, N_y = <b>${(N*dy/d).toFixed(2)} kN</b></span>`);}
function togK(){$('kLB').style.display=$('kM1').value==='trap'?'flex':'none';$('kLD').style.display=$('kM2').value==='trap'?'flex':'none';}
function runK(){
const m1=$('kM1').value,m2=$('kM2').value,L=num('kL',6),a=num('kA',36),b=num('kB',18),c=num('kC',1),d=num('kD',2),EI=num('kEI',10000);
const c0=m2==='ts'?0:c,c1=m2==='to'?0:(m2==='trap'?d:c);
const v=m1==='ret'?.5*L*a*(c0+c1):m1==='tri'?(L/6)*a*(c0+2*c1):m1==='trap'?(L/6)*(2*(a*c0+b*c1)+a*c1+b*c0):m1==='ps'?(L/3)*a*(c0+c1):(L/12)*a*(c0+3*c1);
const dl=EI>0?v/EI:0;$('kOut').innerHTML=eq(`<span class="math">∫ M·M̄ dx = <b>${v.toFixed(3)}</b> ⇒ δ = <b>${dl.toFixed(6)} m (${(dl*1000).toFixed(2)} mm)</b></span>`);
}
function runDf(){
const L=Math.max(.5,num('dL',6)),q=num('dQ',10),P=num('dP',24),M=num('dM',20),EI=Math.max(10,num('dEI',30000));
const r=[['Biap. Uniforme q','5·q·L⁴ / (384·EI)',5*q*L**4/(384*EI),'q·L³ / (24·EI)',q*L**3/(24*EI)],['Biap. Pontual P','P·L³ / (48·EI)',P*L**3/(48*EI),'P·L² / (16·EI)',P*L*L/(16*EI)],['Balanço q','q·L⁴ / (8·EI)',q*L**4/(8*EI),'q·L³ / (6·EI)',q*L**3/(6*EI)],['Balanço P','P·L³ / (3·EI)',P*L**3/(3*EI),'P·L² / (2·EI)',P*L*L/(2*EI)],['Balanço M_0','M_0·L² / (2·EI)',M*L*L/(2*EI),'M_0·L / EI',M*L/EI]];
$('dfTbl').innerHTML=eq(`<thead><tr><th>Caso</th><th>Flecha</th><th>mm</th><th>Rotação</th><th>mrad</th></tr></thead><tbody>${r.map(x=>`<tr><td><b>${x[0]}</b></td><td class="math">${x[1]}</td><td class="num">${(x[2]*1000).toFixed(2)}</td><td class="math">${x[3]}</td><td class="num">${(x[4]*1000).toFixed(3)}</td></tr>`).join('')}</tbody>`);
}
function runBT(){
const L=Math.max(.5,num('bL',6)),q=num('bQ',10),P=num('bP',24),a=Math.min(L-.1,Math.max(.1,num('bA',2))),b=L-a,EI=Math.max(10,num('bEI',30000)),r=num('bR',10)/1000;
const bi=[['Uniforme q','−q·L² / 12','+q·L² / 12',`${(-q*L*L/12).toFixed(2)} / +${(q*L*L/12).toFixed(2)}`,`${(q*L/2).toFixed(1)} ; ${(q*L/2).toFixed(1)}`],
['Pontual P (L/2)','−P·L / 8','+P·L / 8',`${(-P*L/8).toFixed(2)} / +${(P*L/8).toFixed(2)}`,`${(P/2).toFixed(1)} ; ${(P/2).toFixed(1)}`],
[`Excêntrica (${a}, ${b.toFixed(1)})`,'−P·a·b² / L²','+P·a²·b / L²',`${(-P*a*b*b/(L*L)).toFixed(2)} / +${(P*a*a*b/(L*L)).toFixed(2)}`,`${(P*b*b*(3*a+b)/L**3).toFixed(1)} ; ${(P*a*a*(a+3*b)/L**3).toFixed(1)}`],
['Triangular 0 → q','−q·L² / 30','+q·L² / 20',`${(-q*L*L/30).toFixed(2)} / +${(q*L*L/20).toFixed(2)}`,`${(3*q*L/20).toFixed(1)} ; ${(7*q*L/20).toFixed(1)}`],
['Recalque ρ ↓ B','+6·EI·ρ / L²','+6·EI·ρ / L²',`+${(6*EI*r/(L*L)).toFixed(2)} (ambos)`,`±${(12*EI*r/L**3).toFixed(2)}`]];
$('biTbl').innerHTML=eq(`<thead><tr><th>Carregamento</th><th>M_AB (hor.+)</th><th>M_BA (hor.+)</th><th>Numérico (kN·m)</th><th>V_A ; V_B (kN)</th></tr></thead><tbody>${bi.map(x=>`<tr><td><b>${x[0]}</b></td><td class="math">${x[1]}</td><td class="math">${x[2]}</td><td class="num">${x[3]}</td><td class="num">${x[4]}</td></tr>`).join('')}</tbody>`);
const ea=[['Uniforme q','−q·L² / 8',`${(-q*L*L/8).toFixed(2)} kN·m`,`${(5*q*L/8).toFixed(2)} ; ${(3*q*L/8).toFixed(2)} kN`],['Pontual P (L/2)','−3·P·L / 16',`${(-3*P*L/16).toFixed(2)} kN·m`,`${(11*P/16).toFixed(2)} ; ${(5*P/16).toFixed(2)} kN`],['Recalque ρ ↓ B','+3·EI·ρ / L²',`+${(3*EI*r/(L*L)).toFixed(2)} kN·m`,`±${(3*EI*r/L**3).toFixed(2)} kN`]];
$('eaTbl').innerHTML=eq(`<thead><tr><th>Carregamento</th><th>M_AB</th><th>Numérico</th><th>V_A ; V_B</th></tr></thead><tbody>${ea.map(x=>`<tr><td><b>${x[0]}</b></td><td class="math">${x[1]}</td><td class="num">${x[2]}</td><td class="num">${x[3]}</td></tr>`).join('')}</tbody>`);
}
const CMAP={gpa_knm2:[1e6,'GPa','kN/m²'],gpa_mpa:[1e3,'GPa','MPa'],mpa_knm2:[1e3,'MPa','kN/m²'],cm4_m4:[1e-8,'cm⁴','m⁴'],mm4_m4:[1e-12,'mm⁴','m⁴'],cm4_mm4:[1e4,'cm⁴','mm⁴'],knm_nmm:[1e6,'kN·m','N·mm'],cm2_m2:[1e-4,'cm²','m²'],tf_kn:[9.80665,'tf','kN'],kgf_kn:[.00980665,'kgf','kN'],rad_deg:[180/Math.PI,'rad','°'],deg_rad:[Math.PI/180,'°','rad']};
function runConv(){const v=num('cVal',0),[f,u1,u2]=CMAP[$('cType').value],r=v*f;$('cOut').innerHTML=`<span class="math"><b>${v} ${u1}</b> = <b>${r.toExponential(4)} ${u2}</b> (${Number(r.toPrecision(7))})</span>`}
function togRig(){const r=$('rMode').value==='rect';['rLB','rLH'].forEach(i=>$(i).style.display=r?'flex':'none');['rLI','rLA'].forEach(i=>$(i).style.display=r?'none':'flex');runRig()}
function setE(v){$('rE').value=v;runRig()}
function runRig(){const E=Math.max(.1,num('rE',200)),r=$('rMode').value==='rect';let I=0,A=0;if(r){const b=Math.max(.1,num('rB',20)),h=Math.max(.1,num('rH',50));A=b*h;I=b*h**3/12}else{I=Math.max(.1,num('rI',20833));A=Math.max(.1,num('rA',1000))}const EI=E*1e6*(I*1e-8),EA=E*1e6*(A*1e-4);$('rOut').innerHTML=`<span class="math">I = <b>${I.toFixed(1)} cm⁴</b> | A = <b>${A.toFixed(1)} cm²</b><br>EI = <b>${EI.toLocaleString('pt-BR',{maximumFractionDigits:1})} kN·m²</b> | EA = <b>${EA.toLocaleString('pt-BR',{maximumFractionDigits:0})} kN</b></span>`}
const MATS=[['Aço A36 / MR250',200,'0,30',77,'78,5','f_y = 250 MPa'],['Aço CA-50',210,'0,30',81,'78,5','f_yk = 500 MPa'],['Concreto C25',24,'0,20',10,'25,0','f_ck = 25 MPa'],['Concreto C30',27,'0,20',11.2,'25,0','f_ck = 30 MPa'],['Concreto C40',32,'0,20',13.3,'25,0','f_ck = 40 MPa'],['Alumínio 6061-T6',70,'0,33',26,'27,0','f_y ≈ 275 MPa'],['Madeira C40',19.5,'0,30','—','9,5','f_c0k = 40 MPa']];
$('matTbl').innerHTML=MATS.map(m=>`<tr><td><b>${m[0]}</b></td><td class="num">${m[1]}</td><td>${m[2]}</td><td>${m[3]}</td><td>${m[4]}</td><td class="math">${eq(m[5])}</td><td><button class="bs" onclick="setE(${m[1]})">Usar E</button></td></tr>`).join('');
const CHKS=[['m1a','Módulo 1 (Base): Vínculos, equilíbrio 2D, cortes N/V/M e cargas P/q.'],['m1b','Módulo 1 (Avançado): Triangular (2L/3, L/√3), M_0, balanços e superposição.'],['m2a','Módulo 2 (Gerber & Pórticos): Rótula (M = 0) e troca N↔V no nó rígido.'],['m2b','Módulo 2 (Treliças): Barras nulas (L/T), Método dos Nós e Ritter.'],['m3a','Módulo 3 (Flexão): Centróide ȳ, Steiner (A·d²), flexão simples e composta.'],['m3b','Módulo 3 (Cisalhamento/Torção): Jourawski (V·Q/I·b) e torção (T·c/J, φ).'],['m4a','Módulo 4 (Deformações): Linha elástica, Momentos de Área e Kurt Beyer.'],['m4b','Módulo 4 (Estabilidade): Flambagem de Euler, Círculo de Mohr e Hooke 3D.'],['m5a','Módulo 5 (Forças): SP estável, recalque ρ e apoio elástico (1/k).'],['m5b','Módulo 5 (Deslocamentos & Cross): Rigidez 4EI/L & 3EI/L e Cross.']];
function getChkStore(){try{return JSON.parse(localStorage.getItem('hub_est_v15')||'{}');}catch(e){return {};}}
function updChk(){const bs=[...document.querySelectorAll('#chkBox input')],d=bs.filter(b=>b.checked).length,p=Math.round(d/bs.length*100);$('pTxt').textContent=`${p}% (${d}/${bs.length})`;$('mProg').textContent=`${p}%`;$('pFill').style.transform=`scaleX(${p/100})`}
function openResetDlg(){const d=$('dlgReset');if(d&&d.showModal)d.showModal();else confirmRstChk();}
function confirmRstChk(){try{localStorage.removeItem('hub_est_v15');}catch(e){}document.querySelectorAll('#chkBox input').forEach(b=>b.checked=false);updChk();const d=$('dlgReset');if(d&&d.open)d.close();}
(function initChk(){
const sv=getChkStore();
$('chkBox').innerHTML=CHKS.map(([k,t])=>`<li><label style="flex-direction:row;align-items:center;gap:8px;color:var(--tx)"><input type="checkbox" data-k="${k}" ${sv[k]?'checked':''}/><span>${eq(t)}</span></label></li>`).join('');
document.querySelectorAll('#chkBox input').forEach(cb=>cb.addEventListener('change',()=>{const c=getChkStore();c[cb.dataset.k]=cb.checked;try{localStorage.setItem('hub_est_v15',JSON.stringify(c));}catch(e){}updChk()}));
updChk();
})();
function applyTheme(t){
document.documentElement.setAttribute('data-theme',t);
const m=$('metaTheme'),l=$('themeLbl');
if(m)m.setAttribute('content',t==='light'?'#f4f6f9':'#0c0e12');
if(l)l.textContent=t==='light'?'Escuro':'Claro';
try{localStorage.setItem('hub_est_theme_v21',t);}catch(e){}
}
function togTheme(){
const cur=document.documentElement.getAttribute('data-theme')||'dark';
applyTheme(cur==='dark'?'light':'dark');
}
(function initThemeAndKeys(){
let saved='dark';try{saved=localStorage.getItem('hub_est_theme_v21')||'dark';}catch(e){}
applyTheme(saved);
document.addEventListener('keydown',e=>{
if(e.key==='Escape'){togNav(false);setLabTool('select');}
if((e.key==='Delete'||e.key==='Backspace')&&mod===1&&$('m1T')?.value==='lab'&&LAB.sel&&!['INPUT','SELECT','TEXTAREA'].includes(document.activeElement?.tagName)){e.preventDefault();delLabSel();}
if(e.key==='Enter'&&e.target&&e.target.closest&&e.target.closest('#gCtrls')){
const btn=document.querySelector('#gCtrls .bp');if(btn){e.preventDefault();btn.click();}
}
});
})();

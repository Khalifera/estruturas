function togNav(on){
  const s=$('sideNav'),b=$('navBd'),t=$('navTrigger');
  if(!s||!b)return;
  const open=typeof on==='boolean'?on:!s.classList.contains('open');
  s.classList.toggle('open',open);
  s.setAttribute('aria-hidden',String(!open));
  b.classList.toggle('on',open);
  if(t){
    t.setAttribute('aria-expanded',String(open));
    if(!open)t.focus();
  }
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('sideNav')?.classList.contains('open'))togNav(false);
});
function openBank(){setTab('tools');setScope('bank');togNav(false);}
const Q_BANK=[
{m:1,src:'Süssekind Vol. 1 • Cap. 2',t:'Viga Biapoiada com Carga Trapezoidal Parcial',
en:'Uma viga biapoiada AB de vão L = 6 m recebe uma carga distribuída trapezoidal que varia de q_1 = 4 kN/m em x = 0 até q_2 = 10 kN/m em x = 6 m. Determine as reações A_y e B_y e o momento fletor em x = 3 m.',
h1:'Decomponha o trapézio em um retângulo (q_1 = 4 kN/m) + um triângulo (Δq = 6 kN/m) para achar facilmente as resultantes e seus centróides.',
h2:'Q_ret = 4×6 = 24 kN em x = 3 m; Q_tri = (6×6)/2 = 18 kN em x = 4 m (2L/3). Aplique ΣM_A = 0 para achar B_y.',
so:'<b>1. Reações:</b> ΣM_A = 0 ⇒ B_y·6 = 24·3 + 18·4 = 72 + 72 = 144 ⇒ <b>B_y = 24 kN</b>. Por ΣF_y = 0: A_y = (24 + 18) − 24 = <b>18 kN</b>.<br><b>2. Corte em x = 3 m (pela esquerda):</b> q(3) = 4 + (6/6)·3 = 7 kN/m. O subtrapézio em [0, 3] tem retângulo 4×3 = 12 kN (braço 1,5 m) + triângulo (3×3)/2 = 4,5 kN (braço 1,0 m).<br><b>3. Momento:</b> M(3) = 18·3 − 12·(1,5) − 4,5·(1,0) = 54 − 18 − 4,5 = <b>+31,5 kN·m</b>.'},
{m:1,src:'Martha Cap. 4 • Müller-Breslau',t:'Linha de Influência em Viga com Balanço',
en:'Uma viga biapoiada AB (L = 8 m) possui balanço direito BC de 2 m. Usando o Princípio de Müller-Breslau, ache os valores extremos da Linha de Influência de M_S na seção S localizada no meio do vão (x_S = 4 m) e calcule M_S,max e M_S,min para uma carga móvel uniforme q = 10 kN/m.',
h1:'Para L.I. de M_S, introduza uma rótula em S e aplique rotação relativa unitária: o pico positivo em S vale a·b/L e a reta continua linearmente para cima (negativa) no balanço.',
h2:'Pico em S: y_S = (4×4)/8 = +2,0 m. No balanço (c = 2 m), por semelhança de triângulos: y_C = −(2,0 / 4)·2 = −1,0 m.',
so:'<b>1. Ordenadas da L.I. de M_S:</b> y(A) = 0; y(S) = +2,0 m; y(B) = 0; y(C) = −1,0 m.<br><b>2. Áreas da L.I.:</b> Área positiva (vão AB): A_+ = (8 × 2,0)/2 = <b>+8,0 m²</b>. Área negativa (balanço BC): A_− = (2 × −1,0)/2 = <b>−1,0 m²</b>.<br><b>3. Envoltória para q = 10 kN/m:</b><br>• Carregando só AB: M_S,max = 10 × (+8,0) = <b>+80,0 kN·m</b>.<br>• Carregando só BC: M_S,min = 10 × (−1,0) = <b>−10,0 kN·m</b>.'},
{m:2,src:'Süssekind Vol. 1 • Vigas Gerber',t:'Viga Gerber com Carga Pontual e Distribuída',
en:'Viga Gerber A–R–B–C (L = 10 m) com pino em A (x=0), rótula em R (x=4 m) e roletes em B (x=6 m) e C (x=10 m). O trecho secundário AR tem P = 16 kN no meio; o principal RBC tem q = 5 kN/m. Calcule R_v, M_B e C_y.',
h1:'Resolva SEMPRE o trecho secundário AR primeiro (biapoiado entre A e R) e transfira R_v com sentido invertido (↓) para a ponta R do principal.',
h2:'Em AR: R_v = P/2 = 8 kN. No principal RBC, olhe pela esquerda em B para achar M_B direto, e tome ΣM_B = 0 para achar C_y.',
so:'<b>1. Secundário AR:</b> A_y = R_v = 16/2 = <b>8,0 kN</b>.<br><b>2. Momento em B (balanço RB = 2 m):</b> M_B = −R_v·2 − q·2²/2 = −8(2) − 5(4)/2 = −16 − 10 = <b>−26,0 kN·m</b>.<br><b>3. Reação C_y (ΣM_B = 0 no principal):</b> Q_p = 5×6 = 30 kN em x = 7 m (1 m à direita de B). Logo: C_y·4 + 8·2 − 30·1 = 0 ⇒ 4·C_y = 14 ⇒ <b>C_y = 3,50 kN</b>.'},
{m:2,src:'Análise Estrutural 1 (UTFPR) • Viga + Pilar',t:'Viga Apoiada em Pilar Rotulado na Base + Rolete (Pórtico Isostático)',
en:'Uma viga horizontal BC de vão L = 6 m está ligada rigidamente no nó B a um pilar vertical AB de altura h = 3 m (pino na base A) e apoiada em um rolete no extremo C. Atuam carga uniforme q = 8 kN/m na viga BC e força horizontal H = 10 kN (→) no nó B. Calcule as reações em A e C, o esforço normal no pilar e o momento fletor no nó rígido B.',
h1:'O conjunto pilar AB + viga BC tem 3 reações externas (A_x, A_y no pino A e C_y no rolete C) ⇒ é 100% isostático! Tome ΣM_A = 0 na base A (atenção ao braço vertical h = 3 m de H!).',
h2:'A_x = −H = −10 kN. Em ΣM_A = 0: C_y·6 − (8×6)·3 − 10·3 = 0. Para M_B, olhe o pilar AB vindo da base A (M_A = 0).',
so:'<b>1. Reações Globais (Equilíbrio do conjunto):</b><br>• ΣF_x = 0 ⇒ <b>A_x = −10,0 kN (←)</b>.<br>• ΣM_A = 0 ⇒ C_y·(6) − 48·(3) − 10·(3) = 0 ⇒ 6·C_y = 174 ⇒ <b>C_y = +29,0 kN (↑)</b>.<br>• ΣF_y = 0 ⇒ A_y = 48 − 29 = <b>+19,0 kN (↑)</b>.<br><b>2. Esforços no Pilar AB:</b> Normal N_AB = −A_y = <b>−19,0 kN (Compressão)</b>; Cortante V_AB = +10,0 kN.<br><b>3. Momento no Nó Rígido B (subindo de A para B):</b> M_B = A_x·h = −10×3 = <b>−30,0 kN·m</b> (traciona a fibra externa/superior na esquina B; confira no Laboratório Livre com o preset "Pilar Pino + Rolete"!).'},
{m:2,src:'Hibbeler Estática • Treliças',t:'Corte de Ritter em Banzo de Treliça',
en:'Uma treliça plana biapoiada de vão L = 8 m e altura h = 4 m (nós A, B, C na base e D no topo central) recebe P_D = 40 kN (↓) e H_D = 12 kN (→) no topo D. Use o Corte de Ritter para achar N_AB em 1 equação.',
h1:'Ache primeiro as reações externas A_x e A_y; depois passe um corte vertical entre A e D cortando AD e AB.',
h2:'Escolha o polo em D (onde a linha de ação de N_AD passa!) e escreva ΣM_D = 0 na parte esquerda.',
so:'<b>1. Reações globais:</b> A_x = −12 kN (←); ΣM_A = 0 ⇒ C_y·8 = 40·4 + 12·4 = 208 ⇒ C_y = 26 kN ⇒ A_y = 40 − 26 = <b>14 kN</b>.<br><b>2. Corte de Ritter (polo em D, parte esquerda):</b><br>ΣM_D = 0 ⇒ −A_y·(4) − A_x·(4) + N_AB·(4) = 0 ⇒ −14(4) − (−12)(4) + 4·N_AB = 0 ⇒ −56 + 48 + 4·N_AB = 0 ⇒ <b>N_AB = +2,0 kN (Tração)</b>.'},
{m:3,src:'Beer & Johnston • RM 1',t:'Seção T Assimétrica sob Flexão Composta + Jourawski',
en:'Uma seção T possui alma 20×200 mm e mesa superior 200×40 mm (ȳ = 180 mm, I_x = 5.280 cm⁴). Se atuar M = +30 kN·m e V = 60 kN, calcule σ_sup, σ_inf e τ_max na Linha Neutra.',
h1:'Converta M para N·mm (×10⁶) e I_x para mm⁴ (×10⁴). Na LN, a área acima é composta pela mesa (200×40) + fatia superior da alma (20×20).',
h2:'y_sup = 60 mm, y_inf = 180 mm. Para Jourawski: Q_LN = (200×40)×40 + (20×20)×10 = 324.000 mm³ e b_LN = t_w = 20 mm.',
so:'<b>1. Tensões Normais (Navier):</b> I_x = 52,8×10⁶ mm⁴.<br>• σ_sup = −(30×10⁶ × 60)/(52,8×10⁶) = <b>−34,09 MPa (C)</b>.<br>• σ_inf = +(30×10⁶ × 180)/(52,8×10⁶) = <b>+102,27 MPa (T)</b>.<br><b>2. Cisalhamento (Jourawski):</b> τ_max = (60.000 × 324.000) / (52,8×10⁶ × 20) = <b>18,41 MPa</b>.'},
{m:3,src:'Gere & Goodno • Torção',t:'Eixo Tubular Vazado vs. Maciço',
en:'Um eixo de aço (G = 80 GPa) de comprimento L = 2,5 m e diâmetros d_e = 80 mm e d_i = 60 mm transmite torque T = 4,0 kN·m. Calcule τ_max e o ângulo de torção φ em graus.',
h1:'Use J = (π/32)·(d_e⁴ − d_i⁴) em mm⁴ e converta T para N·mm (4×10⁶) e G para MPa (80.000).',
h2:'c = d_e / 2 = 40 mm. Depois de achar φ em radianos, multiplique por 180/π.',
so:'<b>1. Inércia Polar:</b> J = (π/32)·(80⁴ − 60⁴) = (π/32)·(28×10⁶) = <b>2,749×10⁶ mm⁴</b>.<br><b>2. Tensão Máxima:</b> τ_max = (4×10⁶ × 40) / (2,749×10⁶) = <b>58,21 MPa</b>.<br><b>3. Giro φ:</b> φ = (4×10⁶ × 2500) / (2,749×10⁶ × 80.000) = 0,04547 rad = <b>2,61°</b>.'},
{m:4,src:'Hibbeler RM 2 • Mohr 3D & Von Mises',t:'Critérios de Falha (Von Mises vs. Tresca)',
en:'Um ponto em uma chapa de aço A36 (f_y = 250 MPa) está em estado plano com σ_x = +120 MPa, σ_y = −60 MPa, τ_xy = +40 MPa (σ_z = 0). Ache σ_1, σ_2, σ_vM e o Fator de Segurança por Von Mises e por Tresca.',
h1:'Calcule primeiro as tensões principais σ_1 e σ_2 pelo Círculo de Mohr; como σ_1 > 0 e σ_2 < 0, σ_z = 0 fica no meio (σ_II = 0).',
h2:'σ_med = 30 MPa; R = √(90² + 40²) = 98,49 MPa. Aplique Von Mises: σ_vM = √(σ_1² − σ_1·σ_2 + σ_2²).',
so:'<b>1. Principais:</b> σ_I = 30 + 98,49 = <b>+128,49 MPa</b>; σ_II = 0; σ_III = 30 − 98,49 = <b>−68,49 MPa</b>.<br><b>2. Tresca:</b> σ_T = σ_I − σ_III = 196,98 MPa ⇒ <b>FS_Tresca = 250 / 196,98 = 1,27</b>.<br><b>3. Von Mises:</b> σ_vM = √(128,49² − (128,49)(−68,49) + (−68,49)²) = <b>173,21 MPa</b> ⇒ <b>FS_vM = 250 / 173,21 = 1,44</b> (Von Mises é menos conservador que Tresca).'},
{m:4,src:'Süssekind Vol. 2 • PFV + Kurt Beyer',t:'Flecha por Princípio das Forças Virtuais (PFV)',
en:'Uma viga biapoiada de vão L = 6 m e EI = 18.000 kN·m² suporta uma carga uniforme q = 10 kN/m. Calcule a flecha no centro (x = 3 m) usando PFV e a Tabela de Kurt Beyer.',
h1:'Trace M(x) real (parábola simétrica com pico qL²/8 = 45 kN·m) e M̄(x) virtual com carga unitária 1 ↓ no centro (triângulo simétrico com pico L/4 = 1,5 kN·m).',
h2:'Na tabela de Kurt Beyer (ou integrando 2× a metade de 3 m): Parábola simétrica × Triângulo simétrico = (5/12)·L·M_max·M̄_max.',
so:'<b>1. Diagramas:</b> M_max = 10×36/8 = 45 kN·m; M̄_max = 1×6/4 = 1,5 kN·m (mesmo lado ⇒ +).<br><b>2. Integral de Kurt Beyer:</b> ∫M·M̄ dx = (5/12)·6·45·1,5 = 168,75 kN²·m³.<br><b>3. Flecha:</b> δ = 168,75 / 18.000 = 0,009375 m = <b>9,38 mm (↓)</b> (bate exatamente com 5qL⁴/384EI!).'},
{m:5,src:'UTFPR • CC77E Lista 1 (Prof. João Elias)',t:'Viga Hiperestática com Recalque de 2,0 cm',
en:'Uma viga engastada em A e apoiada em B (L = 6 m, EI = 8,1×10⁴ kN·m²) possui carga uniforme q = 12 kN/m. Calcule M_A (a) sem recalque e (b) se o apoio B sofrer recalque ρ = 2,0 cm para baixo, indicando a variação percentual.',
h1:'Com recalque, EI NÃO cancela na equação de compatibilidade! Passe ρ = 2,0 cm para 0,02 m.',
h2:'Sem recalque: M_A0 = −qL²/8. Acréscimo do recalque em B (↓): ΔM_A = +3·EI·ρ / L².',
so:'<b>(a) Sem recalque:</b> M_A0 = −12×36/8 = <b>−54,0 kN·m</b>.<br><b>(b) Efeito do recalque (ρ = 0,02 m):</b> ΔM_A = +3 × 81.000 × 0,02 / 36 = <b>+135,0 kN·m</b>.<br><b>(c) Momento Final:</b> M_A = −54,0 + 135,0 = <b>+81,0 kN·m</b> (inverteu totalmente o sinal do momento no engaste — variação de +250%!).'},
{m:5,src:'UTFPR • CC77E Aula #9 & Lista 2.1',t:'Viga Contínua (g = 2) pelo Método dos Deslocamentos',
en:'Viga contínua biengastada nos extremos A e D com 3 vãos iguais L_1 = L_2 = L_3 = 4 m, EI = 60.000 kN·m², sob carga q_1 = 12 kN/m (em AB), q_2 = 16 kN/m (em BC) e q_3 = 8 kN/m (em CD). Monte o sistema [K]{D} + {f_0} = {0}.',
h1:'Trave as rotações nodais em B (D_1) e C (D_2). Calcule os momentos de engastamento perfeito (±qL²/12) para achar f_10 e f_20.',
h2:'k_11 = k_22 = 4EI/4 + 4EI/4 = 2EI = 120.000; k_12 = k_21 = 2EI/4 = 0,5EI = 30.000 kN·m/rad.',
so:'<b>1. Termos de carga (horário +):</b><br>• AB: ±12×16/12 = ±16 | BC: ±16×16/12 = ±21,33 | CD: ±8×16/12 = ±10,67.<br>• f_10 = +16 − 21,33 = <b>−5,33 kN·m</b> | f_20 = +21,33 − 10,67 = <b>+10,67 kN·m</b>.<br><b>2. Sistema [K]{D} = −{f_0}:</b><br>• 120.000·θ_B + 30.000·θ_C = +5,33<br>• 30.000·θ_B + 120.000·θ_C = −10,67<br>⇒ <b>θ_B = +0,0711 mrad</b> | <b>θ_C = −0,1067 mrad</b>. (Confira no Gerador do Mód. 5!)'}
];
function togQ(btn,id){
  tog(id);
  const el=$(id);
  if(btn&&el)btn.setAttribute('aria-expanded',String(el.style.display==='block'));
}
function renderBank(flt='all'){
  ['all','1','2','3','4','5'].forEach(k=>{
    const b=$('qf_'+k);
    if(b){b.classList.toggle('on',k===flt);b.setAttribute('aria-pressed',String(k===flt));}
  });
  const items=Q_BANK.filter(q=>flt==='all'||String(q.m)===flt);
  $('qCount').textContent=`${items.length} de ${Q_BANK.length} questões`;
  $('qList').innerHTML=items.map((q,i)=>`<div class="q-card">
    <div class="q-head"><div><span class="pill">MÓDULO ${q.m}</span><b class="q-title">${eq(q.t)}</b></div><span class="q-src">${q.src}</span></div>
    <div class="eq-inline q-en">${eq(q.en)}</div>
    <div class="row">
      <button class="bs" type="button" aria-expanded="false" aria-controls="qh1_${i}" onclick="togQ(this,'qh1_${i}')">Dica 1 — Estratégia</button>
      <button class="bs" type="button" aria-expanded="false" aria-controls="qh2_${i}" onclick="togQ(this,'qh2_${i}')">Dica 2 — Equação</button>
      <button class="bs" type="button" aria-expanded="false" aria-controls="qso_${i}" onclick="togQ(this,'qso_${i}')">Solução Completa</button>
    </div>
    <div id="qh1_${i}" class="q-hint"><b>Estratégia:</b> ${eq(q.h1)}</div>
    <div id="qh2_${i}" class="q-hint"><b>Equação-chave:</b> <span class="math">${eq(q.h2)}</span></div>
    <div id="qso_${i}" class="q-sol">${eq(q.so)}</div>
  </div>`).join('');
}
let mod=1,les=0,scope='mod';
function renderSide(){
  $('modList').innerHTML=MODS.map(m=>`<button class="mb ${m.id===mod?'on':''}" type="button" aria-current="${m.id===mod?'page':'false'}" onclick="selMod(${m.id})"><b>${m.tag}: ${m.title.split('(')[0].trim()}</b><span>${m.desc}</span></button>`).join('');
}
function selMod(id){
  mod=id;les=0;const m=MODS.find(x=>x.id===id);
  renderSide();$('modTag').textContent=m.tag;$('modHeading').textContent=m.title;
  renderLessons();renderGen();renderTools();updScoreBadge();togNav(false);
}
function renderLessons(){
  const m=MODS.find(x=>x.id===mod);
  $('lessonBar').innerHTML=m.lessons.map((l,i)=>`<button class="lp ${i===les?'on':''}" type="button" aria-current="${i===les?'true':'false'}" onclick="openLes(${i})">${eq(l.t)}</button>`).join('');
  openLes(les);
}
let EX_CUR=0,EX_MAX=0;
function setExStep(k){
  EX_CUR=Math.max(0,Math.min(EX_MAX,k));
  const svg=$('exSvg'),sol=$('exSol');
  if(svg){
    svg.querySelectorAll('[data-step],[data-hide-from]').forEach(el=>{
      const stAttr=el.getAttribute('data-step'),hfAttr=el.getAttribute('data-hide-from');
      const showByStep=stAttr===null?true:(parseInt(stAttr,10)<=EX_CUR);
      const hideByFrom=hfAttr===null?false:(EX_CUR>=parseInt(hfAttr,10));
      const vis=showByStep&&!hideByFrom;
      el.style.opacity=vis?'1':'0';
      el.style.pointerEvents=vis?'auto':'none';
    });
  }
  if(sol){
    sol.style.display=EX_CUR>0?'block':'none';
    sol.querySelectorAll('.ex-step').forEach((card,idx)=>{
      const sn=idx+1;
      card.style.display=sn<=EX_CUR?'flex':'none';
      card.classList.toggle('on',sn===EX_CUR);
      card.classList.toggle('dim',sn<EX_CUR);
      card.setAttribute('aria-current',sn===EX_CUR?'step':'false');
    });
  }
  const lbl=$('exStepLbl'),pr=$('exPrev'),nx=$('exNext');
  if(lbl)lbl.textContent=EX_CUR===0?`Enunciado (0/${EX_MAX})`:`Passo ${EX_CUR} de ${EX_MAX}`;
  if(pr)pr.disabled=EX_CUR<=0;
  if(nx){nx.disabled=EX_CUR>=EX_MAX;nx.textContent=EX_CUR===0?'Iniciar Passo 1':(EX_CUR<EX_MAX?`Passo ${EX_CUR+1}`:'Concluído');}
}
function stepEx(d){setExStep(EX_CUR+d);}
function togExSol(){
  if(EX_MAX>0){setExStep(EX_CUR>0?0:EX_MAX);}
  else{tog('exSol');}
}
function openLes(i){
  les=i;const l=MODS.find(x=>x.id===mod).lessons[i];
  document.querySelectorAll('#lessonBar .lp').forEach((b,k)=>{
    b.classList.toggle('on',k===i);
    b.setAttribute('aria-current',String(k===i));
  });
  if(typeof setStudyPane==='function')setStudyPane('concept');
  $('lTitle').innerHTML=eq(l.t);$('lSvg').innerHTML=l.svg;$('lBody').innerHTML=eq(l.b);
  $('fBox').innerHTML=renderFormulaCards(l.f);
  $('sList').innerHTML=l.s.map(x=>`<li>${eq(x)}</li>`).join('');
  $('tTxt').innerHTML=eq(l.tr);$('exEn').innerHTML=eq(l.en);
  if(typeof renderPractice==='function')renderPractice(mod,i);
  const svg=$('exSvg'),nav=$('exNav'),sol=$('exSol');
  if(l.exSvg&&l.exSteps&&l.exSteps.length){
    EX_MAX=l.exSteps.length;
    svg.innerHTML=l.exSvg;svg.classList.remove('is-hidden');svg.style.display='block';nav.classList.remove('is-hidden');nav.style.display='flex';
    sol.innerHTML=`<div class="ex-steps">${l.exSteps.map((st,idx)=>`<button type="button" class="ex-step" onclick="setExStep(${idx+1})"><div class="step-hd">Passo ${idx+1} — ${eq(st.hd)}</div><div class="ex-why"><b>Pra que serve:</b> ${eq(st.why)}</div><div class="math">${eq(st.eq)}</div><div class="ex-phys"><b>${st.physLbl||'Na estrutura'}:</b> ${eq(st.phys)}</div></button>`).join('')}</div>`;
    setExStep(0);
  }else{
    EX_MAX=0;EX_CUR=0;
    svg.classList.add('is-hidden');svg.style.display='none';nav.classList.add('is-hidden');nav.style.display='none';
    sol.innerHTML=eq(l.so||'');sol.style.display='none';
  }
}
function setTab(t){
  ['study','gen','tools'].forEach(k=>{
    const tb=$('t'+k[0].toUpperCase()+k.slice(1));
    const panel=$('v'+k[0].toUpperCase()+k.slice(1));
    const active=k===t;
    tb.classList.toggle('on',active);
    tb.setAttribute('aria-selected',String(active));
    if(panel){
      panel.classList.toggle('is-hidden',!active);
      panel.style.display=active?'flex':'none';
    }
  });
  if(t==='gen')renderGen();if(t==='tools')renderTools();
}
function openVars(){setTab('tools');setScope('vars');togNav(false);$('varSearch')?.focus();}
function setScope(s){
  scope=s;
  ['mod','bank','vars','conv','chk'].forEach(k=>{
    const p=$('t'+k[0].toUpperCase()+k.slice(1)),b=$('b'+k[0].toUpperCase()+k.slice(1));
    const active=k===s;
    if(p){
      p.classList.toggle('is-hidden',!active);
      p.style.display=active?'flex':'none';
    }
    if(b){b.classList.toggle('on',active);b.setAttribute('aria-selected',String(active));}
  });
  if(s==='vars')renderVars();
  if(s==='bank')renderBank('all');
}
function clearVarFilter(){$('varSearch').value='';$('varCat').value='all';renderVars();$('varSearch').focus();}
function renderVars(){
  const q=($('varSearch')?.value||'').trim().toLowerCase(),cat=$('varCat')?.value||'all';
  const rows=VARS.filter(v=>(cat==='all'||v[6]===cat)&&(!q||v.slice(0,6).join(' ').toLowerCase().includes(q)));
  $('varCount').textContent=`${rows.length} de ${VARS.length} variáveis`;
  $('varTbl').innerHTML=rows.map(v=>`<tr><td class="sym">${eq(v[0])}</td><td><b>${v[1]}</b></td><td class="math var-eq">${eq(v[2])}</td><td class="si">${v[3]}</td><td class="num">${v[4]}</td><td>${eq(v[5])}</td></tr>`).join('')||'<tr><td colspan="6"><div class="empty-state"><span>Nenhuma variável encontrada para esse filtro.</span><button class="bs" type="button" onclick="clearVarFilter()">Limpar filtros</button></div></td></tr>';
}
function hideGabarito(hideDiag=false,hideSim=false){
  const ac=$('ansCrit'),as=$('ansSteps'),dw=$('diagWrap'),pb=$('probeBar'),sb=$('simBox');
  if(ac)ac.style.display='none';
  if(as)as.style.display='none';
  if(hideDiag){if(dw)dw.style.display='none';if(pb)pb.style.display='none';}
  if(hideSim&&sb)sb.style.display='none';
  if(typeof syncActionBtns==='function')syncActionBtns();
}

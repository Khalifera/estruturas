// Módulo de Prática por Assunto (v31.0 — Fatia 1: Módulo 1 Completo)
const PRACTICE_BANK = {
  '1-0': {
    m: 1, les: 0, src: 'Mód. 1 • Lição 1 (Vínculos & DCL)',
    t: 'Viga em Balanço com Carga Vertical e Horizontal na Ponta',
    en: 'Uma viga em balanço AB de vão L = 4 m possui engaste perfeito em A (x = 0) e recebe na ponta livre B (x = 4 m) uma força vertical P = 15 kN (↓) e uma força horizontal H = 10 kN (→). Informe o número de reações de vínculo (r), a reação vertical A_y (↑) e o momento de engaste M_A (sinal da flexão na seção A).',
    h1: 'Um engaste plano impede 3 movimentos (Δx, Δy, θ) ⇒ r = 3 reações (estrutura isostática). Olhe a viga a partir da ponta livre B para achar M_A direto.',
    h2: 'ΣF_y = 0 ⇒ A_y = P | M_A = −P·L (fibra superior tracionada).',
    so: '<b>1. Classificação:</b> Engaste fornece <b>r = 3</b> reações (A_x, A_y, M_A) para 3 equações de equilíbrio ⇒ Isostática (g = 0).<br><b>2. Equilíbrio:</b> ΣF_x = 0 ⇒ A_x = −10 kN (←) | ΣF_y = 0 ⇒ <b>A_y = +15,0 kN (↑)</b>.<br><b>3. Momento no Engaste:</b> M_A = −15 × 4 = <b>−60,0 kN·m</b> (traciona a fibra superior).',
    fields: [
      { label: 'Nº de reações r', unit: 'un', val: 3 },
      { label: 'Reação A_y', unit: 'kN', val: 15 },
      { label: 'Momento M_A', unit: 'kN·m', val: -60 }
    ],
    labChallenge: 'm1_1'
  },
  '1-1': {
    m: 1, les: 1, src: 'Mód. 1 • Lição 2 (Equilíbrio 2D & Polo)',
    t: 'Viga Biapoiada com Duas Cargas Pontuais Assimétricas',
    en: 'Uma viga biapoiada AB de vão L = 10 m (pino em A, rolete em B) recebe P_1 = 20 kN (↓) em x = 2 m e P_2 = 30 kN (↓) em x = 7 m. Escolha o polo em A para calcular B_y, depois ache A_y e faça a prova real em B.',
    h1: 'Tomando ΣM_A = 0, A_x e A_y não entram na equação e você isola B_y em uma linha.',
    h2: 'B_y · 10 = 20 · 2 + 30 · 7 | A_y = (P_1 + P_2) − B_y.',
    so: '<b>1. Polo em A (ΣM_A = 0):</b> B_y · 10 = 20·2 + 30·7 = 40 + 210 = 250 ⇒ <b>B_y = 25,0 kN (↑)</b>.<br><b>2. Soma Vertical (ΣF_y = 0):</b> A_y = (20 + 30) − 25 = <b>25,0 kN (↑)</b>.<br><b>3. Prova Real (ΣM_B = 0):</b> 25·10 − 20·8 − 30·3 = 250 − 160 − 90 = 0 ✓.',
    fields: [
      { label: 'Reação A_y', unit: 'kN', val: 25 },
      { label: 'Reação B_y', unit: 'kN', val: 25 }
    ],
    labChallenge: 'm1_2'
  },
  '1-2': {
    m: 1, les: 2, src: 'Mód. 1 • Lição 3 (Esforços N, V, M)',
    t: 'Seção de Corte com Carga Uniforme e Tração Axial',
    en: 'Uma viga biapoiada AB (L = 6 m, pino em A e rolete em B) suporta carga uniforme q = 8 kN/m em todo o vão e uma força axial H = 12 kN (→) aplicada na extremidade B. Faça um corte em x = 2 m (pela esquerda) e determine N(2), V(2) e M(2).',
    h1: 'A força H = 12 kN (→) em B puxa a barra para fora (tração) ⇒ N é constante e positivo. Para V(2) e M(2), use A_y = qL/2 e a parcela de q no trecho [0, 2 m].',
    h2: 'A_y = 8×6/2 = 24 kN | V(x) = A_y − q·x | M(x) = A_y·x − q·x²/2.',
    so: '<b>1. Reações:</b> A_x = −12 kN (←) ⇒ <b>N(2) = +12,0 kN (Tração)</b>. Por simetria, A_y = B_y = 8×6/2 = 24 kN.<br><b>2. Cortante em x = 2 m:</b> V(2) = 24 − 8·2 = <b>+8,0 kN</b>.<br><b>3. Momento em x = 2 m:</b> M(2) = 24·2 − 8·2²/2 = 48 − 16 = <b>+32,0 kN·m</b>.',
    fields: [
      { label: 'Normal N(2)', unit: 'kN', val: 12 },
      { label: 'Cortante V(2)', unit: 'kN', val: 8 },
      { label: 'Momento M(2)', unit: 'kN·m', val: 32 }
    ],
    labChallenge: 'm1_3'
  },
  '1-3': {
    m: 1, les: 3, src: 'Mód. 1 • Lição 4 (Método das Áreas)',
    t: 'Viga Biapoiada com Carga Uniforme + Pontual no Centro',
    en: 'Uma viga biapoiada AB de vão L = 8 m recebe carga distribuída uniforme q = 6 kN/m em todo o vão e uma carga pontual P = 16 kN no meio do vão (x = 4 m). Determine a reação A_y e o momento fletor máximo M_max pelo Método das Áreas (ou superposição).',
    h1: 'Como a estrutura e as cargas são simétricas, A_y = B_y = (q·L + P)/2. O diagrama de V(x) entre x = 0 e x = 4 m é um trapézio cuja área é igual a M_max.',
    h2: 'V(0⁺) = A_y | V(4⁻) = A_y − q·4 | M_max = [(V(0⁺) + V(4⁻))/2] · 4 = q·L²/8 + P·L/4.',
    so: '<b>1. Reações:</b> A_y = B_y = (6×8 + 16)/2 = (48 + 16)/2 = <b>32,0 kN</b>.<br><b>2. Cortante antes do centro:</b> V(4⁻) = 32 − 6×4 = +8,0 kN.<br><b>3. Momento Máximo (Área do Trapézio de V):</b> M_max = (32 + 8)/2 × 4 = <b>+80,0 kN·m</b> (bate com 6·8²/8 + 16·8/4 = 48 + 32 = 80).',
    fields: [
      { label: 'Reação A_y', unit: 'kN', val: 32 },
      { label: 'Momento M_max', unit: 'kN·m', val: 80 }
    ],
    labChallenge: 'm1_4'
  },
  '1-4': {
    m: 1, les: 4, src: 'Mód. 1 • Lição 5 (Carga Triangular)',
    t: 'Viga Biapoiada com Carga Triangular (0 → 18 kN/m)',
    en: 'Uma viga biapoiada AB de vão L = 6 m recebe uma carga triangular que varia de 0 em A (x = 0) até q_tri = 18 kN/m em B (x = 6 m). Calcule as reações A_y e B_y, a posição x_0 onde V(x) = 0 e o momento máximo M_max.',
    h1: 'A resultante do triângulo é Q = q_tri·L/2 aplicada a 2L/3 de A (1/3 do apoio mais carregado B). O cortante zera em x_0 = L/√3.',
    h2: 'A_y = q_tri·L/6 | B_y = q_tri·L/3 | x_0 = L/√3 | M_max = q_tri·L² / (9·√3).',
    so: '<b>1. Reações:</b> Q = 18×6/2 = 54 kN em x = 4 m ⇒ <b>B_y = 36,0 kN</b> e <b>A_y = 18,0 kN</b>.<br><b>2. Seção de Cortante Nulo:</b> x_0 = 6 / √3 = <b>3,46 m</b>.<br><b>3. Momento Máximo:</b> M_max = 18 × 36 / (9·√3) = 72 / √3 = <b>+41,57 kN·m</b>.',
    fields: [
      { label: 'Reação A_y', unit: 'kN', val: 18 },
      { label: 'Reação B_y', unit: 'kN', val: 36 },
      { label: 'Posição x_0 (V=0)', unit: 'm', val: 3.46 },
      { label: 'Momento M_max', unit: 'kN·m', val: 41.57 }
    ],
    labChallenge: 'm1_5'
  },
  '1-5': {
    m: 1, les: 5, src: 'Mód. 1 • Lição 6 (Momento Concentrado M₀)',
    t: 'Viga Biapoiada sob Momento Concentrado Horário M₀',
    en: 'Uma viga biapoiada AB de vão L = 8 m recebe apenas um momento concentrado horário M_0 = +40 kN·m aplicado em x = 3 m. Calcule a reação B_y (↑) e os momentos imediatamente à esquerda M(3⁻) e à direita M(3⁺) da seção de aplicação.',
    h1: 'Um momento horário externo gera um binário de reações opostas: B_y empurra para cima (+) e A_y puxa para baixo (−). Em x = 3 m, o diagrama de M dá um salto vertical ΔM = +40 kN·m.',
    h2: 'ΣM_A = 0 ⇒ B_y = M_0 / L | A_y = −B_y | M(3⁻) = A_y·3 | M(3⁺) = M(3⁻) + M_0.',
    so: '<b>1. Reações:</b> B_y = 40 / 8 = <b>+5,0 kN (↑)</b> e A_y = −5,0 kN (↓).<br><b>2. Momento à esquerda:</b> M(3⁻) = −5 × 3 = <b>−15,0 kN·m</b>.<br><b>3. Salto do Momento (à direita):</b> M(3⁺) = −15 + 40 = <b>+25,0 kN·m</b>.',
    fields: [
      { label: 'Reação B_y', unit: 'kN', val: 5 },
      { label: 'M(3⁻) esquerda', unit: 'kN·m', val: -15 },
      { label: 'M(3⁺) direita', unit: 'kN·m', val: 25 }
    ],
    labChallenge: 'm1_6'
  },
  '1-6': {
    m: 1, les: 6, src: 'Mód. 1 • Lição 7 (Balanços & Superposição)',
    t: 'Viga Biapoiada com Balanço Direito Carregado',
    en: 'Uma viga AB de vão L = 6 m (pino em A, rolete em B) possui balanço direito BC de c = 2 m (comprimento total 8 m). Atuam carga uniforme q = 10 kN/m em toda a extensão (8 m) e força pontual P = 12 kN na ponta C (x = 8 m). Calcule M_B (sobre o apoio B), a reação B_y e o momento positivo máximo no vão AB.',
    h1: 'Ache M_B primeiro olhando só o balanço BC pela direita (não depende das reações!). Depois aplique ΣM_A = 0 na viga inteira para achar B_y.',
    h2: 'M_B = −P·c − q·c²/2 | B_y·6 = (q·8)·4 + P·8 | M_max⁺ = A_y² / (2·q).',
    so: '<b>1. Momento sobre o apoio B:</b> M_B = −12·2 − 10·2²/2 = −24 − 20 = <b>−44,0 kN·m</b>.<br><b>2. Reações:</b> ΣM_A = 0 ⇒ B_y·6 = 80·4 + 12·8 = 416 ⇒ <b>B_y = 69,33 kN</b>; A_y = 92 − 69,33 = 22,67 kN.<br><b>3. Momento Positivo Máximo (V = 0 em x = 2,27 m):</b> M_max⁺ = 22,67² / (2×10) = <b>+25,69 kN·m</b>.',
    fields: [
      { label: 'Momento M_B', unit: 'kN·m', val: -44 },
      { label: 'Reação B_y', unit: 'kN', val: 69.33 },
      { label: 'M_max⁺ no vão', unit: 'kN·m', val: 25.69 }
    ],
    labChallenge: 'm1_7'
  }
};

let PRAC_CUR = null;

function getPracDone(){
  try{ return JSON.parse(localStorage.getItem('hub_est_prac_v31') || '{}'); }
  catch(e){ return {}; }
}

function renderPractice(mId, lIdx){
  const box = $('sp_practice');
  if(!box) return;
  const key = `${mId}-${lIdx}`;
  const ex = PRACTICE_BANK[key];
  PRAC_CUR = ex ? { key, ...ex } : null;

  const doneMap = getPracDone();
  const isDone = !!doneMap[key];

  if(!ex){
    box.innerHTML = `<div class="doc-block">
      <div class="card-hd"><h3>Exercício deste Assunto</h3><span class="pill">Em breve (Fatia 2)</span></div>
      <div class="concept-box">O exercício interativo específico desta lição entra na <b>Fatia 2 da v31.0</b>. Enquanto isso, você pode treinar no <b>Simulador</b> ou no <b>Banco de Questões</b>.</div>
      <div class="row">
        <button class="bp" type="button" onclick="setTab('gen')">Abrir Simulador do Módulo</button>
        <button class="bs" type="button" onclick="openBank()">Abrir Banco de Questões</button>
      </div>
    </div>`;
    return;
  }

  box.innerHTML = `<div class="doc-block">
    <div class="card-hd">
      <div><h3>Exercício de Fixação (±2%)</h3><span class="q-src">${ex.src}</span></div>
      <span id="pracBadge" class="pill">${isDone ? '✓ Concluído' : 'Pendente'}</span>
    </div>
    <div class="eq-inline ex-en">${eq(ex.en)}</div>
    <div class="sim-grid" id="pracFields">
      ${ex.fields.map((f, i) => `<div class="sim-item">
        <label>${eq(f.label)} (${f.unit})<input id="prac_${i}" type="text" inputmode="decimal" placeholder="Ex: 12,5"/></label>
        <div id="pracfb_${i}" class="sim-fb"></div>
      </div>`).join('')}
    </div>
    <div class="row">
      <button class="bp" type="button" onclick="checkPractice()">Validar (±2%)</button>
      <button class="bs" type="button" onclick="clearPractice()">Limpar</button>
      ${ex.labChallenge ? `<button class="ba ml-auto" type="button" onclick="openLabChallenge('${ex.labChallenge}')">Abrir no Laboratório Livre</button>` : ''}
    </div>
    <div id="pracMsg" class="sim-msg" role="status" aria-live="polite"></div>
    <div class="row">
      <button class="bs" type="button" aria-expanded="false" aria-controls="pracH1" onclick="togQ(this,'pracH1')">Dica 1 — Estratégia</button>
      <button class="bs" type="button" aria-expanded="false" aria-controls="pracH2" onclick="togQ(this,'pracH2')">Dica 2 — Equação</button>
      <button class="bs" type="button" aria-expanded="false" aria-controls="pracSo" onclick="togQ(this,'pracSo')">Solução Completa</button>
    </div>
    <div id="pracH1" class="q-hint"><b>Estratégia:</b> ${eq(ex.h1)}</div>
    <div id="pracH2" class="q-hint"><b>Equação-chave:</b> <span class="math">${eq(ex.h2)}</span></div>
    <div id="pracSo" class="q-sol">${eq(ex.so)}</div>
  </div>`;
}

function clearPractice(){
  if(!PRAC_CUR) return;
  PRAC_CUR.fields.forEach((_, i) => {
    const el = $('prac_' + i), fb = $('pracfb_' + i);
    if(el){ el.value = ''; el.className = ''; }
    if(fb) fb.textContent = '';
  });
  const msg = $('pracMsg');
  if(msg){ msg.textContent = ''; msg.className = 'sim-msg'; }
}

function checkPractice(){
  if(!PRAC_CUR) return;
  let hits = 0;
  const tot = PRAC_CUR.fields.length;
  PRAC_CUR.fields.forEach((f, i) => {
    const el = $('prac_' + i), fb = $('pracfb_' + i);
    if(!el || !fb) return;
    const v = parseBrNum(el.value);
    if(!Number.isFinite(v)){
      el.className = 'sim-er';
      fb.innerHTML = '<span style="color:#f43f5e">Digite um número</span>';
      return;
    }
    const tol = Math.max(0.05, Math.abs(f.val) * 0.02);
    const diff = Math.abs(v - f.val);
    const pct = Math.abs(f.val) > 1e-6 ? (diff / Math.abs(f.val) * 100) : 0;
    if(diff <= tol){
      hits++;
      el.className = 'sim-ok';
      fb.innerHTML = `<span style="color:#22c55e">✓ Correto! (erro ${pct.toFixed(1)}%)</span>`;
    } else {
      el.className = 'sim-er';
      let diag = `✗ Diferença de ${pct.toFixed(1)}%`;
      if(Math.abs(f.val) > 1e-4){
        if(Math.abs(v + f.val) <= tol) diag = '✗ Sinal invertido! Módulo certo — revise (+/-).';
        else if(Math.abs(v/1000 - f.val) <= tol || Math.abs(v*1000 - f.val) <= tol) diag = '✗ Erro de unidade (fator 10³).';
        else if(Math.abs(v/2 - f.val) <= tol) diag = '✗ Dobro do valor (2×) — faltou dividir por 2?';
        else if(Math.abs(v*2 - f.val) <= tol) diag = '✗ Metade do valor (0,5×) — faltou multiplicar por 2?';
      }
      fb.innerHTML = `<span style="color:#f43f5e">${diag}</span>`;
    }
  });
  const msg = $('pracMsg');
  if(hits === tot){
    const d = getPracDone();
    d[PRAC_CUR.key] = true;
    try{ localStorage.setItem('hub_est_prac_v31', JSON.stringify(d)); }catch(e){}
    const bd = $('pracBadge');
    if(bd) bd.textContent = '✓ Concluído';
    if(msg){ msg.className = 'sim-msg ok'; msg.textContent = `Perfeito! ${hits}/${tot} corretos dentro de ±2%.`; }
  } else {
    if(msg){ msg.className = 'sim-msg wn'; msg.textContent = `Você acertou ${hits}/${tot}. Confira as dicas ou os campos em vermelho.`; }
  }
}

function openLabChallenge(key){
  openLab();
  if(typeof labChallenge === 'function') labChallenge(key);
}

// Sincroniza os exercícios do PRACTICE_BANK com o Q_BANK sem duplicar títulos
(function syncPracticeToBank(){
  if(typeof Q_BANK === 'undefined') return;
  const existing = new Set(Q_BANK.map(q => q.t));
  Object.values(PRACTICE_BANK).forEach(ex => {
    if(!existing.has(ex.t)){
      Q_BANK.push({ m: ex.m, src: ex.src, t: ex.t, en: ex.en, h1: ex.h1, h2: ex.h2, so: ex.so });
    }
  });
})();

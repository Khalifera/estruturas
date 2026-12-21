// Módulo de Prática por Assunto (v31.1 — Fatia 1 + Fatia 2: 31 Exercícios Completos)
const PRACTICE_BANK = {
  // ==================== MÓDULO 1 (7 assuntos) ====================
  '1-0': {
    m: 1, les: 0, src: 'Mód. 1 • Lição 1 (Vínculos & DCL)',
    t: 'Viga em Balanço com Carga Vertical e Horizontal na Ponta',
    en: 'Uma viga em balanço AB de vão L = 4 m possui engaste perfeito em A (x = 0) e recebe na ponta livre B (x = 4 m) uma força vertical P = 15 kN (↓) e uma força horizontal H = 10 kN (→). Informe r, A_y e M_A.',
    svg: S.ln(80,92,560,92,'#e6edf7',5)+S.sup(80,92,'engaste')+S.arr(560,36,560,86,'#f59e0b',2.5)+S.txt(560,26,'P = 15 kN','#f59e0b',11)+S.arr(566,92,630,92,'#38bdf8',2.5)+S.txt(668,96,'H = 10 kN','#38bdf8',11)+S.dim(80,560,148,'L = 4,0 m'),
    h1: 'Engaste impede 3 movimentos ⇒ r = 3 (isostática).',
    h2: 'A_y = P | M_A = −P·L.',
    so: '<b>r = 3</b> (isostática), <b>A_y = +15,0 kN</b>, <b>M_A = −60,0 kN·m</b>.',
    fields: [{label:'Nº de reações r',unit:'un',val:3},{label:'Reação A_y',unit:'kN',val:15},{label:'Momento M_A',unit:'kN·m',val:-60}],
    labChallenge: 'm1_1'
  },
  '1-1': {
    m: 1, les: 1, src: 'Mód. 1 • Lição 2 (Equilíbrio 2D & Polo)',
    t: 'Viga Biapoiada com Duas Cargas Pontuais Assimétricas',
    en: 'Viga biapoiada AB (L = 10 m) com P_1 = 20 kN em x = 2 m e P_2 = 30 kN em x = 7 m. Calcule A_y e B_y.',
    svg: S.ln(80,92,640,92,'#e6edf7',5)+S.sup(80,92,'pino')+S.sup(640,92,'rolete')+S.arr(192,36,192,86,'#f59e0b',2.5)+S.txt(192,26,'20 kN @ 2m','#f59e0b',10.5)+S.arr(472,36,472,86,'#f59e0b',2.5)+S.txt(472,26,'30 kN @ 7m','#f59e0b',10.5)+S.dim(80,640,148,'L = 10,0 m'),
    h1: 'Tome ΣM_A = 0 para isolar B_y.',
    h2: 'B_y·10 = 20·2 + 30·7 | A_y = 50 − B_y.',
    so: '<b>A_y = 25,0 kN</b> e <b>B_y = 25,0 kN</b>.',
    fields: [{label:'Reação A_y',unit:'kN',val:25},{label:'Reação B_y',unit:'kN',val:25}],
    labChallenge: 'm1_2'
  },
  '1-2': {
    m: 1, les: 2, src: 'Mód. 1 • Lição 3 (Esforços N, V, M)',
    t: 'Seção de Corte com Carga Uniforme e Tração Axial',
    en: 'Viga biapoiada AB (L = 6 m) com q = 8 kN/m e H = 12 kN (→) em B. Calcule N(2), V(2) e M(2).',
    svg: S.qLoad(80,640,92,8)+S.ln(80,92,640,92,'#e6edf7',5)+S.sup(80,92,'pino')+S.sup(640,92,'rolete')+S.arr(646,92,702,92,'#38bdf8',2.4)+S.txt(676,84,'H = 12 kN','#38bdf8',10.5)+S.dim(80,266,148,'x = 2,0 m')+S.dim(80,640,168,'L = 6,0 m'),
    h1: 'H = 12 kN traciona a viga; A_y = qL/2 = 24 kN.',
    h2: 'N = 12 kN | V(2) = 24 − 8·2 | M(2) = 24·2 − 8·2²/2.',
    so: '<b>N(2) = +12,0 kN</b>, <b>V(2) = +8,0 kN</b>, <b>M(2) = +32,0 kN·m</b>.',
    fields: [{label:'Normal N(2)',unit:'kN',val:12},{label:'Cortante V(2)',unit:'kN',val:8},{label:'Momento M(2)',unit:'kN·m',val:32}],
    labChallenge: 'm1_3'
  },
  '1-3': {
    m: 1, les: 3, src: 'Mód. 1 • Lição 4 (Método das Áreas)',
    t: 'Viga Biapoiada com Carga Uniforme + Pontual no Centro',
    en: 'Viga biapoiada AB (L = 8 m) com q = 6 kN/m e P = 16 kN no centro. Calcule A_y e M_max.',
    svg: S.qLoad(80,640,92,6)+S.ln(80,92,640,92,'#e6edf7',5)+S.sup(80,92,'pino')+S.sup(640,92,'rolete')+S.arr(360,34,360,86,'#f59e0b',2.5)+S.txt(360,24,'P = 16 kN','#f59e0b',10.5)+S.dim(80,640,148,'L = 8,0 m'),
    h1: 'Simetria: A_y = (qL + P)/2; M_max = qL²/8 + PL/4.',
    h2: 'A_y = 32 kN | M_max = 48 + 32 = 80 kN·m.',
    so: '<b>A_y = 32,0 kN</b> e <b>M_max = +80,0 kN·m</b>.',
    fields: [{label:'Reação A_y',unit:'kN',val:32},{label:'Momento M_max',unit:'kN·m',val:80}],
    labChallenge: 'm1_4'
  },
  '1-4': {
    m: 1, les: 4, src: 'Mód. 1 • Lição 5 (Carga Triangular)',
    t: 'Viga Biapoiada com Carga Triangular (0 → 18 kN/m)',
    en: 'Viga biapoiada AB (L = 6 m) com carga triangular 0 → 18 kN/m. Calcule A_y, B_y, x_0 (V=0) e M_max.',
    svg: S.qTri(80,640,92,18)+S.ln(80,92,640,92,'#e6edf7',5)+S.sup(80,92,'pino')+S.sup(640,92,'rolete')+S.dim(80,640,148,'L = 6,0 m'),
    h1: 'Q = 54 kN em 2L/3; x_0 = L/√3.',
    h2: 'A_y = qL/6 | B_y = qL/3 | M_max = qL²/(9√3).',
    so: '<b>A_y = 18,0 kN</b>, <b>B_y = 36,0 kN</b>, <b>x_0 = 3,46 m</b>, <b>M_max = +41,57 kN·m</b>.',
    fields: [{label:'Reação A_y',unit:'kN',val:18},{label:'Reação B_y',unit:'kN',val:36},{label:'Posição x_0',unit:'m',val:3.46},{label:'Momento M_max',unit:'kN·m',val:41.57}],
    labChallenge: 'm1_5'
  },
  '1-5': {
    m: 1, les: 5, src: 'Mód. 1 • Lição 6 (Momento Concentrado M₀)',
    t: 'Viga Biapoiada sob Momento Concentrado Horário M₀',
    en: 'Viga biapoiada AB (L = 8 m) com M_0 = +40 kN·m em x = 3 m. Calcule B_y, M(3⁻) e M(3⁺).',
    svg: S.ln(80,92,640,92,'#e6edf7',5)+S.sup(80,92,'pino')+S.sup(640,92,'rolete')+S.mom(290,92,1)+S.txt(290,56,'M₀ = +40 kN·m','#f43f5e',10.5)+S.dim(80,640,148,'L = 8,0 m'),
    h1: 'B_y = M_0/L; A_y = −B_y; salto ΔM = +40 kN·m.',
    h2: 'M(3⁻) = A_y·3 | M(3⁺) = M(3⁻) + 40.',
    so: '<b>B_y = +5,0 kN</b>, <b>M(3⁻) = −15,0 kN·m</b>, <b>M(3⁺) = +25,0 kN·m</b>.',
    fields: [{label:'Reação B_y',unit:'kN',val:5},{label:'M(3⁻) esq.',unit:'kN·m',val:-15},{label:'M(3⁺) dir.',unit:'kN·m',val:25}],
    labChallenge: 'm1_6'
  },
  '1-6': {
    m: 1, les: 6, src: 'Mód. 1 • Lição 7 (Balanços & Superposição)',
    t: 'Viga Biapoiada com Balanço Direito Carregado',
    en: 'Vão AB = 6 m + balanço BC = 2 m, q = 10 kN/m em 8 m e P = 12 kN em C. Calcule M_B, B_y e M_max⁺.',
    svg: S.qLoad(80,640,92,10)+S.ln(80,92,640,92,'#e6edf7',5)+S.sup(80,92,'pino')+S.sup(500,92,'rolete')+S.arr(640,36,640,86,'#f59e0b',2.5)+S.txt(640,26,'P = 12 kN','#f59e0b',10.5)+S.dim(80,500,148,'6,0 m')+S.dim(500,640,148,'2,0 m'),
    h1: 'M_B = −P·c − q·c²/2 pelo balanço; ΣM_A = 0 para B_y.',
    h2: 'M_max⁺ = A_y²/(2q).',
    so: '<b>M_B = −44,0 kN·m</b>, <b>B_y = 69,33 kN</b>, <b>M_max⁺ = +25,69 kN·m</b>.',
    fields: [{label:'Momento M_B',unit:'kN·m',val:-44},{label:'Reação B_y',unit:'kN',val:69.33},{label:'M_max⁺ no vão',unit:'kN·m',val:25.69}],
    labChallenge: 'm1_7'
  },

  // ==================== MÓDULO 2 (7 assuntos) ====================
  '2-0': {
    m: 2, les: 0, src: 'Mód. 2 • Lição 1 (Gerber)',
    t: 'Cortante na Rótula de Viga Gerber',
    en: 'Trecho secundário AR (L = 4 m, biapoiado) recebe P = 16 kN no meio. Calcule R_v.',
    svg: S.ln(120,92,560,92,'#e6edf7',5)+S.sup(120,92,'pino')+S.arr(340,36,340,86,'#f59e0b',2.5)+S.txt(340,26,'P = 16 kN','#f59e0b',10.5)+`<circle cx="560" cy="92" r="6" fill="#0d1320" stroke="#22c55e" stroke-width="2.5"/>`+S.dim(120,560,148,'L_AR = 4,0 m'),
    h1: 'Trecho secundário é biapoiado ⇒ R_v = P/2.',
    h2: 'R_v = 16/2 = 8 kN.',
    so: '<b>R_v = 8,0 kN</b>.',
    fields: [{label:'Cortante R_v',unit:'kN',val:8}],
    labChallenge: 'm2_1'
  },
  '2-1': {
    m: 2, les: 1, src: 'Mód. 2 • Lição 2 (Diagramas Gerber)',
    t: 'Momento sobre o Apoio em Balanço Gerber',
    en: 'Na rótula R atua R_v = 8 kN (↓) e balanço RB = 2 m tem q = 5 kN/m. Calcule M_B.',
    svg: S.qLoad(160,560,92,5)+S.ln(160,92,560,92,'#e6edf7',5)+S.sup(560,92,'rolete')+S.arr(160,92,160,136,'#f59e0b',2.4)+S.txt(160,152,'R_v = 8 kN','#f59e0b',10.5)+S.dim(160,560,148,'2,0 m'),
    h1: 'M_B = −R_v·2 − q·2²/2.',
    h2: 'M_B = −16 − 10 = −26 kN·m.',
    so: '<b>M_B = −26,0 kN·m</b>.',
    fields: [{label:'Momento M_B',unit:'kN·m',val:-26}],
    labChallenge: 'm2_2'
  },
  '2-2': {
    m: 2, les: 2, src: 'Mód. 2 • Lição 3 (Treliças — Barras Nulas)',
    t: 'Contagem de Barras Nulas em Nó em T',
    en: 'Em um nó sem carga externa com 2 barras colineares (horizontal) e 1 barra perpendicular (vertical), qual é o esforço normal N_vert?',
    svg: S.ln(120,92,560,92,'#e6edf7',4)+S.ln(340,92,340,36,'#38bdf8',4)+`<circle cx="340" cy="92" r="5" fill="#f59e0b"/>`+S.txt(340,24,'N_vert = ?','#38bdf8',11),
    h1: 'Equilíbrio vertical no nó sem carga externa.',
    h2: 'ΣF_y = 0 ⇒ N_vert = 0.',
    so: '<b>N_vert = 0,0 kN</b>.',
    fields: [{label:'Normal N_vert',unit:'kN',val:0}],
    simTarget: { m: 2, t: 'trelica' }
  },
  '2-3': {
    m: 2, les: 3, src: 'Mód. 2 • Lição 4 (Método dos Nós)',
    t: 'Barra Diagonal de Treliça pelo Método dos Nós',
    en: 'Em um nó de apoio com reação A_y = 30 kN (↑) e diagonal inclinada a 37° (sen θ = 0,6), calcule N_diag.',
    svg: S.ln(160,120,540,120,'#e6edf7',4)+S.ln(160,120,380,44,'#38bdf8',4)+S.arr(160,164,160,126,'#22c55e',2.5)+S.txt(160,175,'A_y = 30 kN','#22c55e',10.5),
    h1: 'ΣF_y = 0 ⇒ A_y + N_diag·sen θ = 0.',
    h2: 'N_diag = −30 / 0,6 = −50 kN.',
    so: '<b>N_diag = −50,0 kN (Compressão)</b>.',
    fields: [{label:'Normal N_diag',unit:'kN',val:-50}],
    simTarget: { m: 2, t: 'trelica' }
  },
  '2-4': {
    m: 2, les: 4, src: 'Mód. 2 • Lição 5 (Corte de Ritter)',
    t: 'Banzo Inferior por Corte de Ritter',
    en: 'Com A_y = 14 kN, A_x = −12 kN e altura h = 4 m (polo no topo D a 4 m de A), calcule N_AB.',
    svg: S.ln(120,136,560,136,'#e6edf7',4)+S.ln(120,136,340,48,'#94a3b8',3)+S.ln(340,48,560,136,'#94a3b8',3)+S.ln(340,136,340,48,'#94a3b8',2.5,'4 4')+S.txt(340,36,'Polo D (h = 4 m)','#f59e0b',10.5),
    h1: 'ΣM_D = 0 ⇒ −A_y·4 − A_x·4 + N_AB·4 = 0.',
    h2: 'N_AB = A_y + A_x = 14 − 12 = 2 kN.',
    so: '<b>N_AB = +2,0 kN (Tração)</b>.',
    fields: [{label:'Normal N_AB',unit:'kN',val:2}],
    simTarget: { m: 2, t: 'trelica' }
  },
  '2-5': {
    m: 2, les: 5, src: 'Mód. 2 • Lição 6 (Pórticos Simples)',
    t: 'Momento no Nó Rígido de Pórtico L',
    en: 'Pilar AB (h = 3 m, pino em A) recebe H = 10 kN (→) no nó B. Calcule M_B.',
    svg: S.ln(220,162,220,56,'#e6edf7',5)+S.ln(220,56,560,56,'#e6edf7',5)+S.sup(220,162,'pino')+S.sup(560,56,'rolete')+S.arr(140,56,214,56,'#38bdf8',2.5)+S.txt(130,48,'H = 10 kN','#38bdf8',10.5)+S.dim(180,220,110,'3m'),
    h1: 'M_B = −H·h (traciona fibra externa).',
    h2: 'M_B = −10 × 3 = −30 kN·m.',
    so: '<b>M_B = −30,0 kN·m</b>.',
    fields: [{label:'Momento M_B',unit:'kN·m',val:-30}],
    labChallenge: 'm2_6'
  },
  '2-6': {
    m: 2, les: 6, src: 'Mód. 2 • Lição 7 (Viga + Pilar)',
    t: 'Reação no Rolete em Pórtico Viga-Pilar',
    en: 'Viga BC (L = 6 m) com q = 8 kN/m e H = 10 kN no nó B (h = 3 m, pino em A, rolete em C). Calcule C_y.',
    svg: S.ln(220,162,220,64,'#c084fc',5)+S.qLoad(220,580,64,8)+S.ln(220,64,580,64,'#e6edf7',5)+S.sup(220,162,'pino')+S.sup(580,64,'rolete')+S.dim(220,580,148,'L = 6,0 m'),
    h1: 'ΣM_A = 0 ⇒ C_y·6 − 48·3 − 10·3 = 0.',
    h2: 'C_y = 174 / 6 = 29 kN.',
    so: '<b>C_y = +29,0 kN</b>.',
    fields: [{label:'Reação C_y',unit:'kN',val:29}],
    labChallenge: 'm2_7'
  },

  // ==================== MÓDULO 3 (6 assuntos) ====================
  '3-0': {
    m: 3, les: 0, src: 'Mód. 3 • Lição 1 (Centróide)',
    t: 'Centróide de Seção T Simétrica',
    en: 'Alma 20×160 mm (y_c = 80 mm) + mesa 120×20 mm no topo (y_c = 170 mm). Calcule ȳ.',
    svg: S.box(320,30,120,20,'#38bdf8','rgba(56,189,248,.22)',2)+S.box(370,50,20,100,'#e6edf7','rgba(230,237,247,.16)',2)+S.txt(495,85,'h_tot = 180 mm','#94a3b8',10.5),
    h1: 'A_alma = 3200 mm², A_mesa = 2400 mm².',
    h2: 'ȳ = (3200·80 + 2400·170) / 5600.',
    so: '<b>ȳ = 118,57 mm</b>.',
    fields: [{label:'Centróide ȳ',unit:'mm',val:118.57}],
    simTarget: { m: 3, t: 'flex' }
  },
  '3-1': {
    m: 3, les: 1, src: 'Mód. 3 • Lição 2 (Steiner)',
    t: 'Inércia por Teorema de Steiner',
    en: 'Retângulo b = 100 mm, h = 200 mm deslocado d = 50 mm do CG. Calcule I_x em 10⁶ mm⁴.',
    svg: S.box(310,44,100,92,'#38bdf8','rgba(56,189,248,.18)',3)+S.ln(260,90,460,90,'#f59e0b',1.6,'4 4')+S.txt(510,94,'d = 50 mm','#f59e0b',10.5),
    h1: 'I_x = b·h³/12 + A·d².',
    h2: 'I_0 = 66,67×10⁶; A·d² = 20000·2500 = 50×10⁶.',
    so: '<b>I_x = 116,67 × 10⁶ mm⁴</b>.',
    fields: [{label:'Inércia I_x',unit:'10⁶ mm⁴',val:116.67}],
    simTarget: { m: 3, t: 'flex' }
  },
  '3-2': {
    m: 3, les: 2, src: 'Mód. 3 • Lição 3 (Flexão Simples)',
    t: 'Tensão Máxima de Navier',
    en: 'M = 24 kN·m em seção retangular b = 120 mm, h = 240 mm. Calcule |σ_max| em MPa.',
    svg: S.box(320,34,120,116,'#e6edf7','rgba(230,237,247,.14)',2)+S.txt(380,24,'b = 120 mm','#38bdf8',10.5)+S.txt(500,94,'h = 240 mm','#f59e0b',10.5),
    h1: 'I = b·h³/12; σ = M·(h/2)/I.',
    h2: 'σ = 6·M / (b·h²).',
    so: '<b>|σ_max| = 20,83 MPa</b>.',
    fields: [{label:'Tensão |σ_max|',unit:'MPa',val:20.83}],
    simTarget: { m: 3, t: 'flex' }
  },
  '3-3': {
    m: 3, les: 3, src: 'Mód. 3 • Lição 4 (Flexão Composta)',
    t: 'Flexão Composta Normal + Momento',
    en: 'N = −120 kN (A = 4000 mm²) e M = 30 kN·m (W = 200000 mm³). Calcule σ_max (fibra mais comprimida).',
    svg: S.box(320,52,120,96,'#38bdf8','rgba(56,189,248,.16)',2)+S.arr(380,22,380,48,'#f43f5e',2.2)+S.txt(380,16,'N = −120 kN','#f43f5e',10.5),
    h1: 'σ = N/A − M/W.',
    h2: 'σ = −30 − 150 = −180 MPa.',
    so: '<b>σ_max = −180,0 MPa</b>.',
    fields: [{label:'Tensão σ_max',unit:'MPa',val:-180}],
    simTarget: { m: 3, t: 'flex' }
  },
  '3-4': {
    m: 3, les: 4, src: 'Mód. 3 • Lição 5 (Jourawski)',
    t: 'Cisalhamento Máximo em Seção Retangular',
    en: 'V = 60 kN em seção retangular de área A = 6000 mm². Calcule τ_max em MPa.',
    svg: S.box(320,42,120,96,'#22c55e','rgba(34,197,94,.14)',2)+S.ln(300,90,460,90,'#f59e0b',1.8,'4 3')+S.txt(515,94,'τ_max na LN','#f59e0b',10.5),
    h1: 'Em seção retangular, τ_max = 1,5 · V / A.',
    h2: 'τ_max = 1,5 × 60.000 / 6000 = 15 MPa.',
    so: '<b>τ_max = 15,0 MPa</b>.',
    fields: [{label:'Cisalhamento τ_max',unit:'MPa',val:15}],
    simTarget: { m: 3, t: 'flex' }
  },
  '3-5': {
    m: 3, les: 5, src: 'Mód. 3 • Lição 6 (Torção)',
    t: 'Tensão de Cisalhamento por Torção',
    en: 'Torque T = 2,0 kN·m em eixo maciço de raio c = 40 mm e J = 4,0×10⁶ mm⁴. Calcule τ_max em MPa.',
    svg: `<circle cx="380" cy="92" r="46" fill="rgba(56,189,248,.14)" stroke="#38bdf8" stroke-width="2.4"/>`+S.mom(380,92,1,'#f59e0b')+S.txt(380,26,'T = 2,0 kN·m','#f59e0b',10.5),
    h1: 'τ_max = T·c / J (T em N·mm).',
    h2: 'τ_max = (2×10⁶ × 40) / 4×10⁶ = 20 MPa.',
    so: '<b>τ_max = 20,0 MPa</b>.',
    fields: [{label:'Tensão τ_max',unit:'MPa',val:20}],
    simTarget: { m: 3, t: 'tor' }
  },

  // ==================== MÓDULO 4 (6 assuntos) ====================
  '4-0': {
    m: 4, les: 0, src: 'Mód. 4 • Lição 1 (Linha Elástica)',
    t: 'Flecha Máxima em Viga Biapoiada Uniforme',
    en: 'Viga biapoiada (L = 6 m, q = 10 kN/m, EI = 30.000 kN·m²). Calcule δ_max em mm.',
    svg: S.ln(80,92,640,92,'#e6edf7',4)+`<path d="M80,92 Q360,152 640,92" fill="none" stroke="#22c55e" stroke-width="2.5"/>`+S.dim(80,640,162,'L = 6,0 m'),
    h1: 'δ_max = 5·q·L⁴ / (384·EI).',
    h2: '5×10×1296 / (384×30000) = 5,625 mm.',
    so: '<b>δ_max = 5,63 mm</b>.',
    fields: [{label:'Flecha δ_max',unit:'mm',val:5.625}],
    labChallenge: 'm4_1'
  },
  '4-1': {
    m: 4, les: 1, src: 'Mód. 4 • Lição 2 (Momentos de Área)',
    t: 'Rotação em Balanço por 1º Teorema de Mohr',
    en: 'Balanço (L = 4 m, EI = 20.000 kN·m²) com P = 10 kN na ponta (M_A = −40 kN·m). Calcule |θ_B| em mrad.',
    svg: S.ln(100,92,580,92,'#e6edf7',4)+S.sup(100,92,'engaste')+`<polygon points="100,92 100,136 580,92" fill="rgba(245,158,11,.18)" stroke="#f59e0b"/>`,
    h1: 'θ_B = Área(M)/EI = (−40·4/2)/20000.',
    h2: '|θ_B| = 4,0 mrad.',
    so: '<b>|θ_B| = 4,00 mrad</b>.',
    fields: [{label:'Rotação |θ_B|',unit:'mrad',val:4}],
    labChallenge: 'm4_2'
  },
  '4-2': {
    m: 4, les: 2, src: 'Mód. 4 • Lição 3 (PFV / Kurt Beyer)',
    t: 'Flecha no Centro por PFV',
    en: 'Biapoiada (L = 6 m, EI = 18.000 kN·m²) com q = 10 kN/m. Calcule δ_C em mm.',
    svg: S.ln(80,92,640,92,'#e6edf7',4)+`<path d="M80,92 Q360,144 640,92" fill="none" stroke="#38bdf8" stroke-width="2.4"/>`+S.txt(360,164,'PFV • δ_C', '#38bdf8',10.5),
    h1: '∫M·M̄ dx = (5/12)·L·(qL²/8)·(L/4).',
    h2: 'δ_C = 168,75 / 18000 = 9,375 mm.',
    so: '<b>δ_C = 9,38 mm</b>.',
    fields: [{label:'Flecha δ_C',unit:'mm',val:9.375}],
    labChallenge: 'm4_3'
  },
  '4-3': {
    m: 4, les: 3, src: 'Mód. 4 • Lição 4 (Euler)',
    t: 'Carga Crítica de Flambagem de Euler',
    en: 'Coluna biarticulada (K = 1, L = 4 m, EI = 4.000 kN·m²). Calcule P_cr em kN.',
    svg: S.ln(380,26,380,154,'#e6edf7',4)+`<path d="M380,26 Q424,90 380,154" fill="none" stroke="#f43f5e" stroke-width="2.2" stroke-dasharray="5 3"/>`,
    h1: 'P_cr = π²·EI / (K·L)².',
    h2: '9,8696 × 4000 / 16 = 2467,4 kN.',
    so: '<b>P_cr = 2467,4 kN</b>.',
    fields: [{label:'Carga P_cr',unit:'kN',val:2467.4}],
    simTarget: { m: 4, t: 'euler' }
  },
  '4-4': {
    m: 4, les: 4, src: 'Mód. 4 • Lição 5 (Círculo de Mohr)',
    t: 'Tensão Principal Máxima σ_1',
    en: 'Estado plano com σ_x = 80 MPa, σ_y = 20 MPa e τ_xy = 40 MPa. Calcule σ_1.',
    svg: `<circle cx="380" cy="92" r="50" fill="rgba(56,189,248,.10)" stroke="#38bdf8" stroke-width="2"/>`+S.ln(260,92,500,92,'#94a3b8',1.3)+S.txt(380,26,'Mohr: σ_med ± R','#38bdf8',10.5),
    h1: 'σ_med = 50 MPa; R = √(30² + 40²) = 50 MPa.',
    h2: 'σ_1 = 50 + 50 = 100 MPa.',
    so: '<b>σ_1 = 100,0 MPa</b>.',
    fields: [{label:'Principal σ_1',unit:'MPa',val:100}],
    simTarget: { m: 4, t: 'mohr' }
  },
  '4-5': {
    m: 4, les: 5, src: 'Mód. 4 • Lição 6 (Hooke 3D)',
    t: 'Deformação Específica Axial (Hooke)',
    en: 'Barra de aço (E = 200 GPa) sob tensão axial σ = 300 MPa. Calcule ε em 10⁻³ (‰).',
    svg: S.box(220,72,320,40,'#e6edf7','rgba(230,237,247,.14)',3)+S.arr(140,92,214,92,'#22c55e',2.4)+S.arr(620,92,546,92,'#22c55e',2.4),
    h1: 'ε = σ / E = 300 / 200.000.',
    h2: 'ε = 1,5 × 10⁻³.',
    so: '<b>ε = 1,50 × 10⁻³</b>.',
    fields: [{label:'Deformação ε',unit:'10⁻³',val:1.5}],
    simTarget: { m: 4, t: 'hooke' }
  },

  // ==================== MÓDULO 5 (5 assuntos) ====================
  '5-0': {
    m: 5, les: 0, src: 'Mód. 5 • Lição 1 (Método das Forças)',
    t: 'Momento no Engaste por Método das Forças',
    en: 'Viga engastada em A e apoiada em B (L = 6 m, q = 12 kN/m). Calcule M_A sem recalque.',
    svg: S.qLoad(80,640,92,12)+S.ln(80,92,640,92,'#e6edf7',5)+S.sup(80,92,'engaste')+S.sup(640,92,'rolete'),
    h1: 'M_A = −q·L² / 8.',
    h2: '−12 × 36 / 8 = −54 kN·m.',
    so: '<b>M_A = −54,0 kN·m</b>.',
    fields: [{label:'Momento M_A',unit:'kN·m',val:-54}],
    labChallenge: 'm5_1'
  },
  '5-1': {
    m: 5, les: 1, src: 'Mód. 5 • Lição 2 (Recalque & Mola)',
    t: 'Efeito de Recalque em Viga Engastada-Apoiada',
    en: 'Viga (L = 6 m, EI = 81.000 kN·m²) com recalque ρ = 0,02 m (↓) em B. Calcule ΔM_A.',
    svg: S.ln(80,82,640,126,'#f59e0b',4)+S.sup(80,82,'engaste')+S.sup(640,126,'rolete')+S.txt(640,164,'ρ = 20 mm','#f59e0b',10.5),
    h1: 'ΔM_A = +3·EI·ρ / L².',
    h2: '3 × 81000 × 0,02 / 36 = +135 kN·m.',
    so: '<b>ΔM_A = +135,0 kN·m</b>.',
    fields: [{label:'Acréscimo ΔM_A',unit:'kN·m',val:135}],
    simTarget: { m: 5, t: 'rec' }
  },
  '5-2': {
    m: 5, les: 2, src: 'Mód. 5 • Lição 3 (Deslocamentos)',
    t: 'Rigidez Rotacional de Barra Biengastada',
    en: 'Viga biengastada (L = 4 m, EI = 60.000 kN·m²). Calcule k_θ = 4·EI / L em kN·m/rad.',
    svg: S.ln(140,92,580,92,'#38bdf8',5)+S.sup(140,92,'engaste')+S.mom(140,92,1,'#f59e0b'),
    h1: 'k_θ = 4·EI / L.',
    h2: '4 × 60000 / 4 = 60.000 kN·m/rad.',
    so: '<b>k_θ = 60.000 kN·m/rad</b>.',
    fields: [{label:'Rigidez k_θ',unit:'kN·m/rad',val:60000}],
    simTarget: { m: 5, t: 'desloc' }
  },
  '5-3': {
    m: 5, les: 3, src: 'Mód. 5 • Lição 4 (Barras Inextensíveis)',
    t: 'Grau de Hiperestaticidade Estática',
    en: 'Viga contínua de 2 vãos com engaste em A e roletes em B e C (r = 5 reações). Calcule g_e.',
    svg: S.ln(80,92,640,92,'#e6edf7',5)+S.sup(80,92,'engaste')+S.sup(360,92,'rolete')+S.sup(640,92,'rolete'),
    h1: 'g_e = r − 3 (sem rótulas internas).',
    h2: '5 − 3 = 2.',
    so: '<b>g_e = 2</b>.',
    fields: [{label:'Grau g_e',unit:'un',val:2}],
    labChallenge: 'm5_4'
  },
  '5-4': {
    m: 5, les: 4, src: 'Mód. 5 • Lição 5 (Processo de Cross)',
    t: 'Fator de Distribuição no Nó Central',
    en: 'Nó B liga vão BA (k = 30) e vão BC (k = 90). Calcule FD_BC.',
    svg: S.ln(80,92,640,92,'#e6edf7',5)+`<circle cx="360" cy="92" r="7" fill="#38bdf8"/>`+S.txt(220,72,'k = 30','#94a3b8',10.5)+S.txt(500,72,'k = 90','#f59e0b',10.5),
    h1: 'FD_BC = k_BC / (k_BA + k_BC).',
    h2: '90 / 120 = 0,75.',
    so: '<b>FD_BC = 0,75</b>.',
    fields: [{label:'Fator FD_BC',unit:'—',val:0.75}],
    simTarget: { m: 5, t: 'cross' }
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
      <div class="card-hd"><h3>Exercício deste Assunto</h3><span class="pill">Em breve</span></div>
      <div class="concept-box">Use o <b>Simulador</b> ou o <b>Banco de Questões</b> para este tópico.</div>
    </div>`;
    return;
  }

  box.innerHTML = `<div class="doc-block">
    <div class="card-hd">
      <div><h3>Exercício de Fixação (±2%)</h3><span class="q-src">${ex.src}</span></div>
      <span id="pracBadge" class="pill">${isDone ? '✓ Concluído' : 'Pendente'}</span>
    </div>
    ${ex.svg ? `<svg class="prac-svg" viewBox="0 0 760 185" role="img" aria-label="Esquema do exercício">${ex.svg}</svg>` : ''}
    <div class="eq-inline ex-en">${eq(ex.en)}</div>
    <div class="sim-grid" id="pracFields">
      ${ex.fields.map((f, i) => `<div class="sim-item">
        <label><span>${eq(f.label)} (${f.unit})</span><input id="prac_${i}" type="text" inputmode="decimal" placeholder="Ex: 12,5"/></label>
        <div id="pracfb_${i}" class="sim-fb"></div>
      </div>`).join('')}
    </div>
    <div class="row">
      <button class="bp" type="button" onclick="checkPractice()">Validar (±2%)</button>
      <button class="bs" type="button" onclick="clearPractice()">Limpar</button>
      ${ex.labChallenge ? `<button class="ba ml-auto" type="button" onclick="openLabChallenge('${ex.labChallenge}')">Abrir no Laboratório Livre</button>` : (ex.simTarget ? `<button class="ba ml-auto" type="button" onclick="openPracticeSim(${ex.simTarget.m},'${ex.simTarget.t}')">Abrir no Simulador</button>` : '')}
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

function openPracticeSim(mId, tVal){
  if(typeof selMod === 'function' && mod !== mId) selMod(mId);
  if(typeof setTab === 'function') setTab('gen');
  const selId = `m${mId}T`;
  const dd = $(selId);
  if(dd && tVal){
    dd.value = tVal;
    const fn = window[`rM${mId}`];
    if(typeof fn === 'function') fn();
  }
}

(function syncPracticeToBank(){
  if(typeof Q_BANK === 'undefined') return;
  const existing = new Set(Q_BANK.map(q => q.t));
  Object.values(PRACTICE_BANK).forEach(ex => {
    if(!existing.has(ex.t)){
      Q_BANK.push({ m: ex.m, src: ex.src, t: ex.t, en: ex.en, h1: ex.h1, h2: ex.h2, so: ex.so });
    }
  });
})();

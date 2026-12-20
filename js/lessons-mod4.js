window.MODS = window.MODS || [];
MODS.push({id:4,tag:"MÓDULO 4",title:"Deformações, PTV, Flambagem e Mohr",desc:"6 lições com SVG progressivo, PFV, Euler e Mohr",lessons:[
{t:"1. Equação da Linha Elástica (EI·y'' = M)",
svg:S.txt(16,20,"LINHA ELÁSTICA: CONDIÇÕES DE CONTORNO (MARTHA CAP. 3)",'#38bdf8',11,'start',700)+S.ln(70,78,310,78,'#475569',1.5,'4 4')+`<path d="M70,78 Q190,138 310,78" fill="none" stroke="#38bdf8" stroke-width="3"/>`+S.txt(190,54,"Biapoiada: y(0)=0, y(L)=0")+S.sup(430,85,'engaste')+S.ln(430,78,650,78,'#475569',1.5,'4 4')+`<path d="M430,78 Q540,80 650,134" fill="none" stroke="#f43f5e" stroke-width="3"/>`+S.txt(545,54,"Engaste: y(0)=0, θ(0)=0"),
b:`<p>A curvatura da viga sob flexão é proporcional ao momento fletor: <b>EI·y''(x) = M(x)</b> (Martha Cap. 3). Integrando uma vez achamos a <b>rotação θ(x) = y'(x)</b>; integrando duas vezes achamos a <b>flecha y(x)</b>.</p>
<div class="concept-box"><b>Condições de Contorno (o que zera C_1 e C_2):</b><br>• <b>Apoio simples (pino/rolete):</b> y = 0 (pode girar, não afunda).<br>• <b>Engaste:</b> y = 0 <b>e</b> θ = y' = 0 (nem afunda nem gira — zera C_1 e C_2 na hora!).<br>• <b>Simetria no meio do vão:</b> θ(L/2) = 0.</div>`,
f:["EI·y''(x) = M(x) | θ(x) = y'(x)","Biapoiada: 5·q·L⁴/(384·EI) | P·L³/(48·EI)","Balanço: q·L⁴/(8·EI) | P·L³/(3·EI)"],
s:["Escreva a equação M(x) no trecho.","Integre duas vezes carregando as constantes C_1 e C_2.","Aplique as condições de contorno nos apoios para achar C_1 e C_2 e divida por EI (em kN·m²)."],
tr:"Misturar unidades em EI! Converta tudo para kN e m (EI em kN·m²) para a flecha sair direto em metros (× 1000 para mm).",
en:"Viga em balanço L = 3 m, EI = 9.000 kN·m², com momento M_0 = +18 kN·m na ponta B. Ache a flecha y_B pela Equação da Linha Elástica.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 1 — LINHA ELÁSTICA EM BALANÇO (L = 3 m, M₀ = +18 kN·m)</text>
${S.ln(110,124,350,124,'#e6edf7',4.5)+S.sup(110,124,'engaste')+S.mom(350,124,-1,'#f59e0b')}
<text x="350" y="96" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="middle">M₀ = +18 kN·m (B)</text>
<text x="122" y="160" fill="#94a3b8" font-size="10.2" text-anchor="start">A (x = 0)</text>
${S.dim(110,350,192,'L = 3 m | EI = 9.000 kN·m²')}
</g>
<g data-step="1">
<rect x="405" y="42" width="295" height="72" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="552" y="62" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">M(x) = +18 kN·m constante</text>
<text x="552" y="82" fill="#e6edf7" font-size="10.2" text-anchor="middle">1ª int.: EI·y'(x) = 18x + C₁</text>
<text x="552" y="102" fill="#e6edf7" font-size="10.2" text-anchor="middle">2ª int.: EI·y(x) = 9x² + C₁·x + C₂</text>
</g>
<g data-step="2">
<circle cx="110" cy="124" r="14" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="3 2"/>
<text x="134" y="108" fill="#fde68a" font-size="10.2" font-weight="700" text-anchor="start">Engaste: y(0)=0, y'(0)=0 ⇒ C₁=C₂=0</text>
</g>
<g data-step="3">
<path d="M110,124 Q230,124 350,62" fill="none" stroke="#22c55e" stroke-width="3"/>
${S.arr(350,120,350,66,'#22c55e',2)}
<rect x="405" y="130" width="295" height="58" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="552" y="152" fill="#22c55e" font-size="11" font-weight="700" text-anchor="middle">y_B = 9(3²) / 9000 = +9,0 mm (↑)</text>
<text x="552" y="172" fill="#cbd5e1" font-size="10" text-anchor="middle">Momento +18 enverga a ponta p/ cima!</text>
</g>`,
exSteps:[
{hd:"Montar M(x) e integrar duas vezes",why:"Partimos de EI·y'' = M(x) para chegar à expressão geral da rotação y'(x) e da flecha y(x).",eq:"M(x) = +18 kN·m ⇒ EI·y'(x) = 18x + C_1 ⇒ <b>EI·y(x) = 9x² + C_1·x + C_2</b>",phys:"Como o momento é constante (+18), a curvatura é igual em toda a barra (arco circular).",physLbl:"Na viga"},
{hd:"Aplicar as condições de contorno no engaste A (x = 0)",why:"O engaste impede deslocamento e rotação — isso determina C_1 e C_2 instantaneamente.",eq:"y'(0) = 0 ⇒ <b>C_1 = 0</b> | y(0) = 0 ⇒ <b>C_2 = 0</b>",phys:"A viga sai perfeitamente horizontal da parede antes de começar a curvar.",physLbl:"Na viga"},
{hd:"Substituir x = 3 m e dividir por EI",why:"Avaliando na ponta livre B obtemos a flecha máxima em metros (× 1000 para mm).",eq:"y_B = (9 × 3²) / 9.000 = 81 / 9.000 = 0,009 m = <b>+9,0 mm (↑)</b>",phys:"Sinal positivo confirma que o momento positivo (+18) levanta a ponta B em 9 mm.",physLbl:"Na viga"}
]},
{t:"2. Método dos Momentos de Área (Teoremas de Mohr)",
svg:S.txt(16,20,"TEOREMAS DE MOHR SOBRE O DIAGRAMA M/EI",'#38bdf8',11,'start',700)+S.ln(70,64,310,64,'#475569',1.5,'4 4')+`<path d="M70,64 Q190,118 310,64" fill="none" stroke="#38bdf8" stroke-width="2.5"/>`+S.ln(70,64,310,140,'#f59e0b',2,'5 3')+S.ln(310,64,310,140,'#22c55e',2.5)+S.txt(335,106,"t_B/A",'#22c55e')+S.txt(540,98,"1º: θ = Área | 2º: t_B/A = Área·x̄_B",'#f59e0b'),
b:`<p>Os <b>Teoremas de Mohr</b> trocam integrais por geometria pura sobre o diagrama <b>M/EI</b>. Em balanços (onde a tangente no engaste A já é horizontal), o desvio tangencial <b>t_B/A já é a própria flecha y_B</b>!</p>
<div class="concept-box"><b>Os 2 Teoremas em 1 frase cada:</b><br>• <b>1º Teorema:</b> A variação de giro θ_B/A = θ_B − θ_A é a <b>Área de M/EI</b> entre A e B.<br>• <b>2º Teorema:</b> O desvio t_B/A (de B até a tangente por A) é <b>Área × x̄_B</b> — sempre medindo o braço <b>a partir do ponto B</b>!</div>`,
f:["θ_B/A = Área(M / EI) entre A e B","t_B/A = Área_(A→B) · x̄_B (braço medido a partir de B!)"],
s:["Desenhe o diagrama M/EI com áreas geométricas simples (retângulos/triângulos).","Use o engaste como ponto de tangente horizontal (θ_A = 0 ⇒ θ_B = Área e y_B = t_B/A).","Multiplique a área pela distância do centróide dela até a ponta B."],
tr:"Medir x̄ a partir do engaste A em vez da ponta B ao calcular t_B/A! O subscrito B/A significa 'desvio em B', então o braço vai até B.",
en:"Balanço L = 4 m engastado em A com P = 12 kN (↓) na ponta B. Ache θ_B e y_B por Momentos de Área (em função de EI).",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 2 — MOMENTOS DE ÁREA EM BALANÇO (L = 4 m, P = 12 kN)</text>
${S.ln(95,62,365,62,'#e6edf7',4.5)+S.sup(95,62,'engaste')+S.arr(365,24,365,58,'#f59e0b',2.5)+S.txt(376,38,'P = 12 kN (B)','#f59e0b',10.2,'start')}
<text x="108" y="84" fill="#94a3b8" font-size="10">A (θ_A = 0)</text>
</g>
<g data-step="1">
<text x="16" y="142" fill="#f43f5e" font-size="10.2" font-weight="700">M/EI</text>
${S.ln(95,156,365,156,'#475569',1.2,'4 3')}
<polygon points="95,156 95,104 365,156" fill="rgba(244,63,94,.20)" stroke="#f43f5e" stroke-width="2.2"/>
<text x="103" y="102" fill="#f43f5e" font-size="10.2" font-weight="700" text-anchor="start">−48/EI</text>
<text x="182" y="146" fill="#f43f5e" font-size="10" font-weight="700" text-anchor="middle">Área = −96/EI</text>
</g>
<g data-step="2">
<circle cx="185" cy="139" r="4" fill="#fde68a"/>
${S.dim(185,365,182,'x̄_B = 2L/3 = 8/3 m (medido de B!)')}
</g>
<g data-step="3">
<rect x="425" y="48" width="275" height="122" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="562" y="72" fill="#38bdf8" font-size="10.8" font-weight="700" text-anchor="middle">1º Teorema (Rotação em B):</text>
<text x="562" y="92" fill="#e6edf7" font-size="10.5" font-weight="700" text-anchor="middle">θ_B = Área = −96 / EI (rad)</text>
<text x="562" y="122" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">2º Teorema (Flecha y_B = t_B/A):</text>
<text x="562" y="142" fill="#22c55e" font-size="11" font-weight="700" text-anchor="middle">y_B = (−96/EI)·(8/3) = −256 / EI</text>
<text x="562" y="160" fill="#cbd5e1" font-size="9.8" text-anchor="middle">Bate exato com −P·L³ / (3·EI) ✓</text>
</g>`,
exSteps:[
{hd:"Desenhar o diagrama M/EI e calcular sua área",why:"O 1º Teorema diz que essa área já é diretamente a rotação na ponta B (pois θ_A = 0 no engaste).",eq:"M_A = −12×4 = −48 kN·m ⇒ Área = (4 × −48/EI) / 2 = <b>−96 / EI</b> = θ_B",phys:"Sinal negativo indica giro horário da ponta B (a barra inclina para baixo).",physLbl:"Na viga"},
{hd:"Localizar o centróide do triângulo medido a partir de B",why:"No 2º Teorema, o braço x̄_B vai sempre do centróide da área até o ponto B onde queremos o desvio.",eq:"Do vértice zero (B) até o CG do triângulo: <b>x̄_B = 2L / 3 = 8/3 m</b>",phys:"Como a área se concentra perto do engaste A, o braço até B é grande (2/3 do vão).",physLbl:"Na viga"},
{hd:"Multiplicar Área × x̄_B para achar y_B",why:"Como a tangente no engaste é horizontal, t_B/A é diretamente o deslocamento vertical da ponta B.",eq:"y_B = t_B/A = (−96 / EI) × (8/3) = <b>−256 / EI</b> (para baixo ↓)",phys:"Conferindo com a tabela: −P·L³/(3EI) = −12×64/(3EI) = −256/EI ✓.",physLbl:"Na viga"}
]},
{t:"3. PTV / PFV e Tabela de Kurt Beyer (Süssekind Vol. 2 / Martha Cap. 4)",
svg:S.txt(16,20,"PRINCÍPIO DAS FORÇAS VIRTUAIS (PFV): REAL (M) × VIRTUAL (M̄)",'#38bdf8',11,'start',700)+`<rect x="65" y="42" width="250" height="105" rx="8" fill="#172033" stroke="#38bdf8"/>`+S.txt(190,98,"1. Sistema Real (M, N)",'#38bdf8')+S.txt(360,102,"⊗",'#f59e0b',20)+`<rect x="405" y="42" width="250" height="105" rx="8" fill="#172033" stroke="#f59e0b"/>`+S.txt(530,98,"2. Virtual Unitário (M̄, N̄)",'#f59e0b'),
b:`<p>O <b>Princípio das Forças Virtuais (PFV)</b> encontra qualquer flecha ou rotação sem resolver equações diferenciais: você combina o diagrama <b>Real (M)</b> com um diagrama <b>Virtual (M̄)</b> gerado por uma força unitária <b>1</b> exatamente onde quer medir o deslocamento.</p>
<div class="concept-box"><b>Regra de Sinais na Tabela de Kurt Beyer:</b><br>• Diagramas M e M̄ do <b>mesmo lado da barra</b> (ambos tracionando topo ou ambos base) ⇒ produto <b>POSITIVO (+)</b>.<br>• Diagramas em <b>lados opostos</b> ⇒ produto <b>NEGATIVO (−)</b>.<br>• Se a soma final der <b>δ &gt; 0</b>, a estrutura se move no <b>mesmo sentido da carga virtual 1</b>!</div>
<svg class="minisvg" viewBox="0 0 720 152" role="img" aria-label="Regra de sinais de Kurt Beyer: mesmo lado positivo, lados opostos negativo">
<text x="16" y="18" fill="#22c55e" font-size="11" font-weight="700">KURT BEYER SEM ERRO DE SINAL: COMPARE O LADO TRACIONADO DE M E M̄</text>
<rect x="16" y="28" width="328" height="114" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="180" y="46" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">MESMO LADO ⇒ PRODUTO POSITIVO (+)</text>
<line x1="45" y1="108" x2="155" y2="108" stroke="#475569" stroke-width="1.5"/><polygon points="45,108 45,66 155,108" fill="rgba(56,189,248,.22)" stroke="#38bdf8" stroke-width="2"/>
<text x="180" y="96" fill="#22c55e" font-size="16" font-weight="700" text-anchor="middle">×</text>
<line x1="205" y1="108" x2="315" y2="108" stroke="#475569" stroke-width="1.5"/><polygon points="205,108 205,66 315,108" fill="rgba(245,158,11,.22)" stroke="#f59e0b" stroke-width="2"/>
<text x="180" y="132" fill="#cbd5e1" font-size="10.2" text-anchor="middle">Ambos p/ cima (ou ambos p/ baixo) ⇒ +(1/3)·L·M·M̄</text>
<rect x="376" y="28" width="328" height="114" rx="8" fill="#172033" stroke="#f43f5e"/>
<text x="540" y="46" fill="#f43f5e" font-size="10.8" font-weight="700" text-anchor="middle">LADOS OPOSTOS ⇒ PRODUTO NEGATIVO (−)</text>
<line x1="405" y1="92" x2="515" y2="92" stroke="#475569" stroke-width="1.5"/><polygon points="405,92 405,58 515,92" fill="rgba(56,189,248,.22)" stroke="#38bdf8" stroke-width="2"/>
<text x="540" y="96" fill="#f43f5e" font-size="16" font-weight="700" text-anchor="middle">×</text>
<line x1="565" y1="78" x2="675" y2="78" stroke="#475569" stroke-width="1.5"/><polygon points="565,78 565,112 675,78" fill="rgba(244,63,94,.22)" stroke="#f43f5e" stroke-width="2"/>
<text x="540" y="132" fill="#cbd5e1" font-size="10.2" text-anchor="middle">Um em cima, outro embaixo ⇒ −(1/3)·L·M·M̄</text>
</svg>
<span class="ref-tag">Ref.: Süssekind Vol. 2 Cap. 1 • Martha Cap. 4.3</span>`,
f:["1·δ = ∫(M·M̄ / EI) dx + Σ(N·N̄·L / EA)","δ > 0 ⇒ deslocamento no MESMO sentido da carga virtual 1"],
s:["Trace M(x) para o carregamento real.","Aplique carga unitária 1 no ponto/direção desejados e trace M̄(x).","Multiplique M × M̄ pela Tabela de Kurt Beyer (mesmo lado +, lados opostos −) e divida por EI."],
tr:"Multiplicar dois diagramas em lados opostos da barra com sinal positivo — sempre verifique o lado tracionado de cada diagrama!",
en:"Balanço L = 4 m (EI = 6.000 kN·m²) com P = 12 kN na ponta. Ache a flecha δ_B na ponta via PFV + Kurt Beyer.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 3 — PFV + KURT BEYER (L = 4 m, P = 12 kN, EI = 6.000 kN·m²)</text>
${S.ln(65,64,245,64,'#e6edf7',4.5)+S.sup(65,64,'engaste')+S.arr(245,26,245,60,'#f59e0b',2.4)+S.txt(254,40,'P = 12 kN','#f59e0b',10.2,'start')}
<text x="155" y="84" fill="#94a3b8" font-size="10" text-anchor="middle">L = 4 m | EI = 6.000</text>
</g>
<g data-step="1">
<text x="155" y="120" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">1. Diagrama Real M (tração topo)</text>
${S.ln(65,192,245,192,'#475569',1.4,'4 3')}
<polygon points="65,192 65,134 245,192" fill="rgba(56,189,248,.22)" stroke="#38bdf8" stroke-width="2.2"/>
<text x="72" y="148" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="start">M = −48</text>
</g>
<g data-step="2">
<text x="285" y="168" fill="#f59e0b" font-size="20" font-weight="700" text-anchor="middle">⊗</text>
<text x="415" y="120" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="middle">2. Virtual M̄ (carga 1 ↓ na ponta)</text>
${S.ln(325,192,505,192,'#475569',1.4,'4 3')}
<polygon points="325,192 325,148 505,192" fill="rgba(245,158,11,.22)" stroke="#f59e0b" stroke-width="2.2"/>
<text x="332" y="160" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="start">M̄ = −4</text>
<text x="415" y="212" fill="#22c55e" font-size="10.2" font-weight="700" text-anchor="middle">Mesmo lado ⇒ sinal (+)!</text>
</g>
<g data-step="3">
<rect x="528" y="64" width="176" height="128" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="616" y="88" fill="#38bdf8" font-size="10.2" font-weight="700" text-anchor="middle">Kurt Beyer (Tri × Tri):</text>
<text x="616" y="108" fill="#e6edf7" font-size="10.2" text-anchor="middle">+(1/3)·4·48·4 = 256</text>
<text x="616" y="134" fill="#22c55e" font-size="11.2" font-weight="700" text-anchor="middle">δ = 256 / 6000</text>
<text x="616" y="156" fill="#22c55e" font-size="11.5" font-weight="700" text-anchor="middle">= +42,7 mm (↓)</text>
<text x="616" y="178" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Positivo = p/ baixo!</text>
</g>`,
exSteps:[
{hd:"Traçar o diagrama Real M(x) para P = 12 kN",why:"Representa a curvatura real causada pela carga externa.",eq:"Triângulo de M_A = −12×4 = <b>−48 kN·m</b> no engaste até 0 na ponta (tração no topo)",phys:"A fibra superior fica tracionada ao longo de toda a barra.",physLbl:"Na viga"},
{hd:"Aplicar carga virtual unitária (1 ↓) na ponta e traçar M̄(x)",why:"A carga virtual unitária 1 ↓ 'seleciona' o deslocamento vertical exatamente na ponta B.",eq:"Triângulo de M̄_A = −1×4 = <b>−4 kN·m</b> no engaste até 0 na ponta (mesmo lado de M!)",phys:"Como M e M̄ estão do mesmo lado da barra, a integral terá sinal positivo (+).",physLbl:"Na viga"},
{hd:"Integrar por Kurt Beyer e dividir por EI",why:"Para dois triângulos com picos do mesmo lado, a tabela dá direto (1/3)·L·M·M̄.",eq:"δ_B = [ +(1/3)·4·48·4 ] / 6.000 = 256 / 6.000 = 0,0427 m = <b>+42,7 mm (↓)</b>",phys:"Resultado positivo confirma que a ponta B desce 42,7 mm (mesmo sentido da força 1 ↓).",physLbl:"Na viga"}
]},
{t:"4. Flambagem de Euler (Estabilidade de Colunas)",
svg:S.txt(16,20,"COMPRIMENTO EFETIVO Le = K·L (BIART, ENG-LIV, BIENG, ENG-ART)",'#38bdf8',11,'start',700)+`<path d="M110,50 Q138,95 110,140" fill="none" stroke="#38bdf8" stroke-width="3"/>`+S.txt(110,162,"Biart. K=1",'#22c55e')+`<path d="M300,50 Q272,90 272,140" fill="none" stroke="#f43f5e" stroke-width="3"/>`+S.txt(275,162,"Eng-Liv K=2",'#f43f5e')+`<path d="M450,50 C450,76 475,76 475,95 C475,114 450,114 450,140" fill="none" stroke="#22c55e" stroke-width="3"/>`+S.txt(450,162,"Bieng. K=0,5",'#22c55e')+`<path d="M615,50 Q640,90 626,112 Q615,126 615,140" fill="none" stroke="#f59e0b" stroke-width="3"/>`+S.txt(615,162,"Eng-Art K=0,7",'#f59e0b'),
b:`<p>Colunas esbeltas comprimidas não rompem por esmagamento, mas por <b>flambagem lateral súbita</b>. A coluna sempre dobra em torno do eixo de <b>menor momento de inércia (I_min)</b> — o lado mais fino da seção.</p>
<div class="concept-box"><b>Limite de Validade de Euler:</b><br>Euler só vale no regime elástico: <b>σ_cr = P_cr / A ≤ σ_p</b> (ou esbeltez λ ≥ λ_lim = √(π²E/σ_p)). Se a coluna for curta demais (λ &lt; λ_lim), o aço escoa antes de flambar elasticamente!</div>`,
f:["P_cr = π²·E·I_min / (K·L)²","r = √(I_min / A) | λ = K·L / r | σ_cr = π²·E / λ²"],
s:["Ache I_min da seção (cubo na menor dimensão!) e o raio de giração r = √(I_min/A).","Determine o comprimento efetivo L_e = K·L conforme os apoios.","Calcule P_cr e valide se σ_cr ≤ σ_p."],
tr:"Usar o maior momento de inércia (I_max) em vez de I_min — sem travamento lateral, a coluna sempre flamba para o lado mais fino!",
en:"Coluna biarticulada (K = 1) de seção 60×100 mm, E = 200 GPa, σ_p = 250 MPa. Qual o menor comprimento L para a fórmula de Euler ser válida?",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 4 — LIMITE ELÁSTICO DE EULER (60×100 mm, E = 200 GPa, σ_p = 250 MPa)</text>
<rect x="65" y="54" width="60" height="100" fill="rgba(56,189,248,.18)" stroke="#38bdf8" stroke-width="2"/>
${S.ln(95,42,95,166,'#f43f5e',1.8,'5 3')}
<text x="95" y="182" fill="#f43f5e" font-size="10" font-weight="700" text-anchor="middle">Eixo fraco (I_min)</text>
<text x="95" y="198" fill="#cbd5e1" font-size="10" text-anchor="middle">60 × 100 mm</text>
</g>
<g data-step="1">
<rect x="195" y="48" width="235" height="66" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="312" y="68" fill="#38bdf8" font-size="10.2" font-weight="700" text-anchor="middle">1. I_min = 100·60³/12 = 1,8×10⁶ mm⁴</text>
<text x="312" y="88" fill="#e6edf7" font-size="10.2" text-anchor="middle">A = 6.000 mm²</text>
<text x="312" y="106" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle">r = √(I_min / A) = 17,32 mm</text>
</g>
<g data-step="2">
<rect x="195" y="128" width="235" height="64" rx="8" fill="#172033" stroke="#f59e0b"/>
<text x="312" y="150" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="middle">2. Esbeltez limite (σ_cr = σ_p):</text>
<text x="312" y="172" fill="#e6edf7" font-size="10.5" font-weight="700" text-anchor="middle">λ_lim = √(π²·200.000 / 250) = 88,86</text>
</g>
<g data-step="3">
${S.ln(535,46,535,196,'#475569',1.5,'4 4')}
<path d="M535,46 Q575,121 535,196" fill="none" stroke="#22c55e" stroke-width="3"/>
<text x="615" y="106" fill="#22c55e" font-size="11.2" font-weight="700" text-anchor="middle">L_min = 1,54 m</text>
<text x="615" y="126" fill="#cbd5e1" font-size="9.8" text-anchor="middle">L ≥ 1,54 m: vale Euler</text>
<text x="615" y="144" fill="#f43f5e" font-size="9.8" text-anchor="middle">L &lt; 1,54 m: escoa antes!</text>
</g>`,
exSteps:[
{hd:"Calcular I_min e o raio de giração r (lado fino = 60 mm)",why:"A coluna flamba sempre na direção de menor rigidez, então o cubo vai na dimensão de 60 mm.",eq:"I_min = 100·60³ / 12 = <b>1,8×10⁶ mm⁴</b> | A = 6.000 mm² ⇒ r = √(1,8×10⁶ / 6.000) = <b>17,32 mm</b>",phys:"r mede geometricamente o quão 'espalhada' a área está em relação ao eixo fraco.",physLbl:"Na coluna"},
{hd:"Achar a esbeltez limite λ_lim igualando σ_cr = σ_p",why:"Define o divisor de águas entre coluna curta (escoa) e coluna esbelta (flamba por Euler).",eq:"λ_lim = √(π²·E / σ_p) = √(π² × 200.000 / 250) = <b>88,86</b>",phys:"Para aço de 250 MPa, qualquer coluna com λ &lt; 89 rompe por escoamento/flambagem inelástica.",physLbl:"Na coluna"},
{hd:"Converter λ_lim no comprimento mínimo L_min (K = 1)",why:"Como λ = K·L / r e K = 1 (biarticulada), multiplicar λ_lim por r entrega L_min direto.",eq:"L_min = λ_lim · r / K = 88,86 × 17,32 = 1.539 mm = <b>1,54 m</b>",phys:"A partir de 1,54 m de altura, a coluna passa a ser governada pela flambagem elástica de Euler.",physLbl:"Na coluna"}
]},
{t:"5. Estado Plano de Tensões e Círculo de Mohr",
svg:S.txt(16,20,"CÍRCULO DE MOHR: σ₁, σ₂, τ_max E ÂNGULO DOBRADO (2θ)",'#38bdf8',11,'start',700)+S.ln(120,98,400,98,'#475569',1.5)+`<circle cx="255" cy="98" r="52" fill="rgba(56,189,248,.12)" stroke="#38bdf8" stroke-width="2.5"/>`+S.txt(318,92,"σ₁",'#22c55e',11,'start')+S.txt(192,92,"σ₂",'#f43f5e',11,'end')+S.txt(555,98,"θ na peça = 2θ no Círculo!",'#f59e0b'),
b:`<p>Girando o plano de corte dentro de um material, as tensões σ e τ mudam juntas. Existe sempre um ângulo <b>θ_p</b> onde o cisalhamento zera e surgem as <b>Tensões Principais (σ_1 e σ_2)</b>. O Círculo de Mohr mapeia todos esses planos girando o ângulo em dobro (<b>2θ</b>).</p>
<div class="concept-box"><b>As 3 contas essenciais do Círculo de Mohr:</b><br>1. <b>Centro:</b> σ_med = (σ_x + σ_y) / 2.<br>2. <b>Raio (= τ_max no plano):</b> R = √[ ((σ_x − σ_y)/2)² + τ_xy² ].<br>3. <b>Principais e ângulo:</b> σ_1,2 = σ_med ± R e tg(2θ_p) = 2·τ_xy / (σ_x − σ_y) — nunca esqueça de dividir 2θ_p por 2!</div>`,
f:["Centro: σ_med = (σ_x + σ_y) / 2","Raio (= τ_max): R = √[ ((σ_x − σ_y)/2)² + τ_xy² ]","σ_1,2 = σ_med ± R | tg(2θ_p) = 2·τ_xy / (σ_x − σ_y)"],
s:["Calcule o centro σ_med e o raio R (= τ_max).","Obtenha σ_1 = σ_med + R e σ_2 = σ_med − R.","Ache 2θ_p pelo arco-tangente e divida por 2 para obter θ_p na peça real."],
tr:"Esquecer de dividir 2θ_p por 2 na resposta final!",
en:"Estado plano de tensões: σ_x = +50 MPa, σ_y = −10 MPa, τ_xy = +40 MPa. Ache σ_1, σ_2, τ_max e θ_p.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 5 — CÍRCULO DE MOHR (σ_x = +50, σ_y = −10, τ_xy = +40 MPa)</text>
<rect x="70" y="76" width="76" height="76" fill="rgba(56,189,248,.16)" stroke="#38bdf8" stroke-width="2"/>
${S.arr(146,114,186,114,'#22c55e',2.2)+S.txt(170,104,'+50','#22c55e',10)}
${S.arr(108,38,108,74,'#f43f5e',2.2)+S.txt(126,56,'−10','#f43f5e',10,'start')}
<text x="108" y="176" fill="#f59e0b" font-size="10.2" font-weight="700" text-anchor="middle">τ_xy = +40 MPa</text>
${S.ln(285,126,650,126,'#475569',1.4)+S.ln(435,34,435,212,'#475569',1.4)}
<text x="656" y="130" fill="#94a3b8" font-size="10">σ</text><text x="444" y="42" fill="#94a3b8" font-size="10">τ</text>
</g>
<g data-step="1">
<circle cx="465" cy="126" r="4" fill="#fde68a"/>
<circle cx="510" cy="66" r="4.5" fill="#f59e0b"/>
${S.ln(465,126,510,66,'#f59e0b',2)}
<text x="465" y="142" fill="#fde68a" font-size="9.8" font-weight="700" text-anchor="middle">C(20,0)</text>
<text x="518" y="64" fill="#f59e0b" font-size="10" font-weight="700" text-anchor="start">A(50,40) | R=50</text>
</g>
<g data-step="2">
<circle cx="465" cy="126" r="75" fill="rgba(56,189,248,.12)" stroke="#38bdf8" stroke-width="2.4"/>
<circle cx="540" cy="126" r="4.2" fill="#22c55e"/><circle cx="390" cy="126" r="4.2" fill="#f43f5e"/>
<text x="548" y="120" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="start">σ₁ = +70</text>
<text x="382" y="120" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="end">σ₂ = −30</text>
<text x="465" y="45" fill="#38bdf8" font-size="10.2" font-weight="700" text-anchor="middle">τ_max = R = 50 MPa</text>
</g>
<g data-step="3">
<rect x="24" y="186" width="235" height="34" rx="6" fill="#172033" stroke="#22c55e"/>
<text x="142" y="207" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">2θ_p = 53,13° ⇒ θ_p = 26,57°</text>
</g>`,
exSteps:[
{hd:"Achar o Centro (σ_med) e o Raio (R = τ_max) do Círculo",why:"O centro e o raio definem completamente a geometria do Círculo de Mohr.",eq:"σ_med = (50 + (−10)) / 2 = <b>+20 MPa</b><br>R = √( ((50 − (−10))/2)² + 40² ) = √(30² + 40²) = <b>50 MPa (= τ_max)</b>",phys:"Triângulo clássico 3-4-5! O maior cisalhamento no plano vale 50 MPa.",physLbl:"No elemento"},
{hd:"Determinar as Tensões Principais σ_1 e σ_2",why:"São os pontos extremos esquerdo e direito do círculo, onde τ = 0.",eq:"σ_1 = 20 + 50 = <b>+70 MPa (Tração)</b><br>σ_2 = 20 − 50 = <b>−30 MPa (Compressão)</b>",phys:"Mesmo com σ_x = 50 MPa, existe um plano inclinado sofrendo +70 MPa de tração pura.",physLbl:"No elemento"},
{hd:"Calcular o ângulo principal θ_p (dividindo 2θ_p por 2)",why:"No Círculo de Mohr todos os ângulos aparecem dobrados (2θ).",eq:"tg(2θ_p) = 2·(40) / (50 − (−10)) = 80 / 60 = 1,333 ⇒ 2θ_p = 53,13° ⇒ <b>θ_p = 26,57°</b>",phys:"Girando o corte em 26,57° na peça real, o cisalhamento zera e surgem +70 e −30 MPa.",physLbl:"No elemento"}
]},
{t:"6. Estado Triplo e Lei de Hooke Generalizada",
svg:S.txt(16,20,"LEI DE HOOKE 3D E EFEITO DE POISSON (ν)",'#38bdf8',11.5,'start',700)+`<polygon points="145,65 220,65 220,140 145,140" fill="rgba(56,189,248,.18)" stroke="#38bdf8" stroke-width="2"/><polygon points="145,65 180,42 255,42 220,65" fill="rgba(56,189,248,.1)" stroke="#38bdf8" stroke-width="2"/><polygon points="220,65 255,42 255,117 220,140" fill="rgba(56,189,248,.14)" stroke="#38bdf8" stroke-width="2"/>`+S.txt(505,98,"ε_x = [σ_x − ν(σ_y + σ_z)] / E • G = E/[2(1+ν)]"),
b:`<p>Quando você estica um bloco em X, ele <b>afina em Y e Z</b> por causa do <b>Coeficiente de Poisson (ν)</b>. A Lei de Hooke 3D soma o alongamento direto (+σ_x/E) com a contração lateral causada pelas outras duas direções (−ν·(σ_y + σ_z)/E).</p>`,
f:["ε_x = [ σ_x − ν·(σ_y + σ_z) ] / E","ΔV / V = ε_x + ε_y + ε_z | G = E / [2·(1 + ν)]"],
s:["Converta E para MPa (GPa × 1000) para ficar na mesma unidade de σ.","Monte a equação de Hooke na direção desejada mantendo rigorosamente os sinais (+T / −C).","Isole a deformação ε ou a tensão desconhecida."],
tr:"Esquecer o sinal negativo de compressão dentro do parêntese (σ_y + σ_z)!",
en:"Bloco de aço (ν = 0,30) com σ_x = +100 MPa (T) e σ_y = −40 MPa (C). Qual tensão σ_z impede qualquer deformação em Z (ε_z = 0)?",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 6 — HOOKE 3D COM DEFORMAÇÃO IMPEDIDA (ε_z = 0, ν = 0,30)</text>
<polygon points="105,86 195,86 195,176 105,176" fill="rgba(56,189,248,.16)" stroke="#38bdf8" stroke-width="2"/>
<polygon points="105,86 140,56 230,56 195,86" fill="rgba(56,189,248,.10)" stroke="#38bdf8" stroke-width="2"/>
<polygon points="195,86 230,56 230,146 195,176" fill="rgba(56,189,248,.13)" stroke="#38bdf8" stroke-width="2"/>
${S.arr(215,116,268,116,'#22c55e',2.4)+S.txt(274,120,'σ_x = +100 (T)','#22c55e',10.2,'start')}
${S.arr(168,24,168,68,'#f43f5e',2.4)+S.txt(180,40,'σ_y = −40 (C)','#f43f5e',10.2,'start')}
</g>
<g data-step="1">
<rect x="410" y="42" width="290" height="58" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="555" y="64" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">1. Equação de Hooke no eixo Z:</text>
<text x="555" y="86" fill="#e6edf7" font-size="10.5" text-anchor="middle">ε_z = [ σ_z − ν·(σ_x + σ_y) ] / E = 0</text>
</g>
<g data-step="2">
<rect x="410" y="112" width="290" height="44" rx="8" fill="#172033" stroke="#f59e0b"/>
<text x="555" y="138" fill="#f59e0b" font-size="10.8" font-weight="700" text-anchor="middle">σ_z = 0,30 × (100 + (−40)) = 0,30 × 60</text>
</g>
<g data-step="3">
${S.arr(150,136,105,172,'#f59e0b',2.6)}
<text x="96" y="192" fill="#f59e0b" font-size="10.8" font-weight="700" text-anchor="end">σ_z = +18,0 MPa (T)</text>
<rect x="410" y="168" width="290" height="44" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="555" y="194" fill="#22c55e" font-size="11" font-weight="700" text-anchor="middle">σ_z = +18,0 MPa (tração trava Z!)</text>
</g>`,
exSteps:[
{hd:"Escrever a Lei de Hooke 3D para o eixo Z (ε_z = 0)",why:"Como o enunciado diz que o bloco não deforma em Z, igualamos ε_z = 0 e E cancela automaticamente.",eq:"ε_z = [ σ_z − ν·(σ_x + σ_y) ] / E = 0 ⇒ <b>σ_z = ν·(σ_x + σ_y)</b>",phys:"Não precisamos nem saber o valor de E quando a deformação resultante é zero!",physLbl:"No bloco"},
{hd:"Substituir σ_x = +100 e σ_y = −40 com seus sinais corretos",why:"A soma algébrica (σ_x + σ_y) mede o saldo líquido do efeito de Poisson no eixo Z.",eq:"σ_x + σ_y = +100 + (−40) = <b>+60 MPa</b>",phys:"Como a tração em X (+100) vence a compressão em Y (−40), o bloco tende a encolher em Z.",physLbl:"No bloco"},
{hd:"Multiplicar por ν = 0,30 para achar σ_z",why:"A tensão σ_z precisa compensar exatamente essa tendência de contração em Z.",eq:"σ_z = 0,30 × (+60) = <b>+18,0 MPa (Tração)</b>",phys:"É preciso puxar o bloco em Z com +18 MPa para impedir que ele afine nessa direção.",physLbl:"No bloco"}
]}
]});

window.MODS = window.MODS || [];
MODS.push({id:3,tag:"MÓDULO 3",title:"Propriedades Geométricas e Tensões na Seção",desc:"6 lições com SVG progressivo, Steiner, Navier e Jourawski",lessons:[
{t:"1. Centróide (ȳ) de Seções Compostas",
svg:S.txt(16,20,"CENTRÓIDE ȳ EM SEÇÃO T (DEFINE A LINHA NEUTRA)",'#38bdf8',11,'start',700)+`<rect x="215" y="72" width="30" height="80" fill="rgba(56,189,248,.22)" stroke="#38bdf8" stroke-width="2"/><rect x="145" y="42" width="170" height="30" fill="rgba(245,158,11,.22)" stroke="#f59e0b" stroke-width="2"/>`+S.ln(120,86,340,86,'#22c55e',2,'6 4')+S.txt(525,98,"ȳ = Σ(A_i · y_i) / ΣA_i",'#22c55e',12.5),
b:`<p>Na flexão simples, a <b>Linha Neutra (LN)</b> — a faixa onde a tensão normal é exatamente zero — passa pelo <b>Centróide (CG)</b> da seção. Se você errar ȳ, erra I_x e todas as tensões σ e τ na sequência.</p>
<div class="concept-box"><b>Método da Tabela (como nunca errar y_i):</b><br>1. Fixe a linha de referência <b>y = 0 na base inferior</b> da seção.<br>2. Fatie a seção em retângulos simples (ex: Alma embaixo, Mesa em cima).<br>3. Meça <b>y_i da base até o centro de cada retângulo</b> — atenção: para a mesa superior de um perfil T, <b>y_2 = h_alma + t_mesa/2</b>!</div>`,
f:["ȳ = Σ(A_i · y_i) / ΣA_i","Distâncias às bordas: y_inf = ȳ | y_sup = H_total − ȳ"],
s:["Fixe y = 0 na fibra mais baixa da seção.","Divida em retângulos e calcule A_i e y_i (medidos sempre a partir da base y = 0).","Divida Σ(A_i·y_i) por ΣA_i para achar ȳ e depois calcule y_inf e y_sup."],
tr:"Esquecer de somar a altura da alma (h_w) ao medir y_2 da mesa superior! Para a mesa no topo de uma seção T, y_2 = h_w + t_f/2.",
en:"Seção T com alma 20×200 mm (embaixo) e mesa superior 200×40 mm (em cima). Calcule a altura do centróide ȳ e as distâncias às bordas y_inf e y_sup.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 1 — CENTRÓIDE ȳ EM SEÇÃO T (ALMA 20×200 • MESA 200×40 mm)</text>
<rect x="135" y="44" width="140" height="28" fill="rgba(245,158,11,.20)" stroke="#f59e0b" stroke-width="2"/>
<rect x="195" y="72" width="20" height="128" fill="rgba(56,189,248,.20)" stroke="#38bdf8" stroke-width="2"/>
${S.ln(95,200,315,200,'#94a3b8',1.6,'4 3')}
<text x="322" y="204" fill="#94a3b8" font-size="10.2" font-weight="700" text-anchor="start">Ref. y = 0 (base)</text>
<text x="205" y="37" fill="#f59e0b" font-size="10" text-anchor="middle">b_f = 200 mm (t_f = 40)</text>
<text x="184" y="142" fill="#38bdf8" font-size="10" text-anchor="end">h_w = 200</text>
</g>
<g data-step="1">
<circle cx="205" cy="136" r="3.5" fill="#38bdf8"/>
<circle cx="205" cy="58" r="3.5" fill="#f59e0b"/>
<rect x="435" y="42" width="265" height="66" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="568" y="62" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">Ret. 1 (Alma): A₁ = 4.000 mm² | y₁ = 100</text>
<text x="568" y="82" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="middle">Ret. 2 (Mesa): A₂ = 8.000 mm² | y₂ = 220</text>
<text x="568" y="99" fill="#cbd5e1" font-size="10" text-anchor="middle">Área total ΣA = 12.000 mm²</text>
</g>
<g data-step="2">
${S.ln(105,86,315,86,'#22c55e',2.4,'6 3')}
<text x="322" y="90" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="start">LN: ȳ = 180 mm</text>
</g>
<g data-step="3">
<rect x="435" y="124" width="265" height="64" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="568" y="146" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">y_inf = 180 mm (até a base)</text>
<text x="568" y="166" fill="#f59e0b" font-size="10.8" font-weight="700" text-anchor="middle">y_sup = 240 − 180 = 60 mm (topo)</text>
<text x="568" y="182" fill="#cbd5e1" font-size="9.8" text-anchor="middle">Mesa puxa o CG para cima!</text>
</g>`,
exSteps:[
{hd:"Dividir em 2 retângulos e medir y_1 e y_2 desde a base",why:"Separando em retângulos, o centro de cada peça fica na metade da sua altura somada ao que está abaixo dela.",eq:"Alma: A_1 = 20×200 = <b>4.000 mm²</b>, y_1 = 200/2 = <b>100 mm</b><br>Mesa: A_2 = 200×40 = <b>8.000 mm²</b>, y_2 = 200 + 40/2 = <b>220 mm</b>",phys:"A mesa tem o dobro da área da alma e está lá no alto (220 mm)."},
{hd:"Calcular a média ponderada ȳ = Σ(A_i·y_i) / ΣA_i",why:"Essa média ponderada pelas áreas encontra exatamente o ponto de equilíbrio geométrico (Linha Neutra).",eq:"ȳ = (4000×100 + 8000×220) / (4000 + 8000) = 2.160.000 / 12.000 = <b>180,0 mm</b>",phys:"A Linha Neutra fica bem próxima da mesa (a 180 mm da base, dentro da alma)."},
{hd:"Achar as distâncias às bordas extremas (y_inf e y_sup)",why:"Na fórmula de Navier (σ = M·y/I), precisamos da distância da LN até o topo e até a base.",eq:"y_inf = ȳ = <b>180 mm</b> | y_sup = H_total − ȳ = 240 − 180 = <b>60 mm</b>",phys:"Como y_inf = 3 × y_sup, a tensão na borda inferior será <b>3 vezes maior</b> que na borda superior!"}
]},
{t:"2. Momento de Inércia (I_x) e Teorema de Steiner",
svg:S.txt(16,20,"TEOREMA DOS EIXOS PARALELOS (STEINER): Ix = Σ(bh³/12 + A·d²)",'#38bdf8',10.8,'start',700)+`<rect x="140" y="42" width="160" height="28" fill="rgba(245,158,11,.22)" stroke="#f59e0b" stroke-width="2"/><rect x="206" y="70" width="28" height="82" fill="rgba(56,189,248,.22)" stroke="#38bdf8" stroke-width="2"/>`+S.ln(115,85,325,85,'#22c55e',2.5,'6 4')+S.txt(525,98,"d_i = |y_i − ȳ| • h sempre vertical!",'#f59e0b',12),
b:`<p>O <b>Momento de Inércia I_x</b> mede o quanto a forma da seção resiste a envergar. Material longe da Linha Neutra trabalha muito mais — e é exatamente isso que o termo <b>A·d²</b> do Teorema de Steiner calcula.</p>
<div class="concept-box"><b>Por que somar b·h³/12 + A·d²?</b><br>• <b>b·h³/12:</b> inércia do retângulo girando em torno do <b>próprio centro</b>.<br>• <b>A·d²:</b> ganho extra de rigidez por esse retângulo estar afastado de uma distância <b>d = |y_i − ȳ|</b> da Linha Neutra global.</div>`,
f:["I_x = Σ[ (b_i·h_i³ / 12) + A_i·(y_i − ȳ)² ]","Círculo: I_x = π·d⁴ / 64 | 1 cm⁴ = 10⁴ mm⁴ = 10⁻⁸ m⁴"],
s:["Calcule d_i = |y_i − ȳ| para cada retângulo.","Calcule I_0 = b·h³/12 (com h sempre na direção vertical/da carga).","Some A_i·d_i² em cada peça, totalize tudo e divida por 10⁴ para obter cm⁴."],
tr:"Trocar b e h no termo h³ (b é horizontal, h é vertical) ou esquecer de elevar d_i ao quadrado!",
en:"Na seção T do Exemplo 1 (alma 20×200, mesa 200×40, ȳ = 180 mm), calcule I_x em mm⁴ e em cm⁴ usando o Teorema de Steiner.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 2 — TEOREMA DE STEINER NA SEÇÃO T (ȳ = 180 mm)</text>
<rect x="135" y="44" width="140" height="28" fill="rgba(245,158,11,.20)" stroke="#f59e0b" stroke-width="2"/>
<rect x="195" y="72" width="20" height="128" fill="rgba(56,189,248,.20)" stroke="#38bdf8" stroke-width="2"/>
${S.ln(100,86,310,86,'#22c55e',2.4,'6 3')}
<text x="100" y="78" fill="#22c55e" font-size="10.2" font-weight="700">LN (180)</text>
<circle cx="205" cy="58" r="3.5" fill="#f59e0b"/><circle cx="205" cy="136" r="3.5" fill="#38bdf8"/>
</g>
<g data-step="1">
${S.arr(296,86,296,58,'#f59e0b',2)+S.txt(306,74,'d₂ = |220−180| = 40 mm','#f59e0b',10,'start')}
${S.arr(296,86,296,136,'#38bdf8',2)+S.txt(306,118,'d₁ = |100−180| = 80 mm','#38bdf8',10,'start')}
</g>
<g data-step="2">
<rect x="445" y="42" width="255" height="74" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="572" y="62" fill="#38bdf8" font-size="10.2" font-weight="700" text-anchor="middle">Alma: 13,33 + 25,60 = 38,93×10⁶ mm⁴</text>
<text x="572" y="84" fill="#f59e0b" font-size="10.2" font-weight="700" text-anchor="middle">Mesa: 1,07 + 12,80 = 13,87×10⁶ mm⁴</text>
<text x="572" y="104" fill="#cbd5e1" font-size="9.8" text-anchor="middle">(I₀ local + A·d² de transporte)</text>
</g>
<g data-step="3">
<rect x="445" y="132" width="255" height="58" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="572" y="156" fill="#22c55e" font-size="11.5" font-weight="700" text-anchor="middle">I_x = 52,80×10⁶ mm⁴ = 5.280 cm⁴</text>
<text x="572" y="176" fill="#fde68a" font-size="10" text-anchor="middle">73% da inércia veio só do termo A·d²!</text>
</g>`,
exSteps:[
{hd:"Achar as distâncias de transporte d_1 e d_2 até a LN",why:"d_i mede quão distante cada retângulo está da Linha Neutra global (ȳ = 180 mm).",eq:"d_1 (alma) = |100 − 180| = <b>80 mm</b> | d_2 (mesa) = |220 − 180| = <b>40 mm</b>",phys:"Como d entra ao quadrado (d²), dobrar a distância multiplica por 4 o ganho de rigidez."},
{hd:"Aplicar Steiner (b·h³/12 + A·d²) em cada retângulo",why:"Somamos a rigidez própria de cada retângulo com o ganho de posição em relação à LN.",eq:"I_1 = 20·200³/12 + 4000·80² = 13,33×10⁶ + 25,60×10⁶ = <b>38,93×10⁶ mm⁴</b><br>I_2 = 200·40³/12 + 8000·40² = 1,07×10⁶ + 12,80×10⁶ = <b>13,87×10⁶ mm⁴</b>",phys:"Repare que a mesa deitada tem I_0 minúsculo (1,07), mas contribui forte graças ao A·d² (12,80)."},
{hd:"Somar as partes e converter para cm⁴",why:"Como 1 cm⁴ = 10⁴ mm⁴, dividir por 10.000 entrega o número no formato padrão de catálogo.",eq:"I_x = 38,93×10⁶ + 13,87×10⁶ = <b>52,80×10⁶ mm⁴ = 5.280 cm⁴</b>",phys:"Esse valor de I_x é o denominador direto da fórmula de tensões σ = M·y / I_x."}
]},
{t:"3. Flexão Simples (Fórmula de Navier)",
svg:S.txt(16,20,"NAVIER: σ = M·y / Ix (DISTRIBUIÇÃO LINEAR A PARTIR DA LN)",'#38bdf8',11,'start',700)+S.ln(360,42,360,158,'#475569',2)+`<polygon points="360,42 270,42 360,100" fill="rgba(244,63,94,.22)" stroke="#f43f5e" stroke-width="2"/><polygon points="360,100 450,158 360,158" fill="rgba(34,197,94,.22)" stroke="#22c55e" stroke-width="2"/>`+S.txt(260,48,"Compressão (−)",'#f43f5e',11,'end')+S.txt(460,156,"Tração (+)",'#22c55e',11,'start'),
b:`<p>A <b>Fórmula de Navier</b> traduz o momento fletor M (esforço global) em tensão normal σ (esforço por mm² do material). A tensão é <b>zero na Linha Neutra</b> e cresce em linha reta até o pico nas bordas superior e inferior.</p>
<div class="concept-box"><b>Regra de Unidades Anti-Erro (N e mm → MPa):</b><br>Multiplique M [kN·m] por <b>10⁶</b> para virar N·mm, use y em <b>mm</b> e I_x em <b>mm⁴</b>. A resposta sai direto em <b>N/mm² = MPa</b>!</div>`,
f:["σ = −M·y / I_x | W = I_x / y_max","M[kN·m]·10⁶ · y[mm] / I_x[mm⁴] = σ [MPa]"],
s:["Pegue o momento fletor crítico M (com sinal) do diagrama M(x).","Converta M para N·mm multiplicando por 10⁶.","Calcule σ nas duas bordas (y_sup e y_inf) identificando qual traciona (+) e qual comprime (−)."],
tr:"Em seções assimétricas (como o perfil T), y_sup ≠ y_inf — a tração máxima e a compressão máxima têm valores diferentes!",
en:"Viga retangular 150×300 mm submetida a M = +45 kN·m. Calcule σ_sup e σ_inf pela Fórmula de Navier.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 3 — FLEXÃO SIMPLES (150×300 mm, M = +45 kN·m)</text>
<rect x="105" y="48" width="76" height="152" fill="rgba(56,189,248,.18)" stroke="#38bdf8" stroke-width="2"/>
${S.ln(85,124,205,124,'#22c55e',2,'5 3')}
<text x="143" y="42" fill="#cbd5e1" font-size="10.2" text-anchor="middle">b = 150 mm</text>
<text x="96" y="128" fill="#cbd5e1" font-size="10.2" text-anchor="end">h = 300</text>
<text x="143" y="216" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="middle">M = +45 kN·m ("sorriso")</text>
</g>
<g data-step="1">
<rect x="230" y="54" width="210" height="72" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="335" y="76" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">I_x = 150·300³/12 = 3,375×10⁸</text>
<text x="335" y="96" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="middle">M = 45×10⁶ N·mm</text>
<text x="335" y="114" fill="#cbd5e1" font-size="10" text-anchor="middle">y_max = 300 / 2 = 150 mm</text>
</g>
<g data-step="2">
${S.ln(560,48,560,200,'#475569',1.8)}
<polygon points="560,48 485,48 560,124" fill="rgba(244,63,94,.24)" stroke="#f43f5e" stroke-width="2.2"/>
<polygon points="560,124 635,200 560,200" fill="rgba(34,197,94,.24)" stroke="#22c55e" stroke-width="2.2"/>
<text x="480" y="42" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">−20,0 MPa (C)</text>
<text x="640" y="216" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">+20,0 MPa (T)</text>
</g>
<g data-step="3">
<rect x="230" y="140" width="210" height="58" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="335" y="162" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">LN (centro): σ = 0 MPa</text>
<text x="335" y="182" fill="#cbd5e1" font-size="10" text-anchor="middle">Topo comprime | Base traciona</text>
</g>`,
exSteps:[
{hd:"Calcular I_x e converter M para N·mm",why:"Passando M para N·mm e mantendo I_x e y em mm, a resposta já sai em MPa sem fator de correção.",eq:"I_x = 150·300³ / 12 = <b>3,375×10⁸ mm⁴</b> | M = <b>45×10⁶ N·mm</b> | y_max = <b>150 mm</b>",phys:"Seção retangular é simétrica: topo e base ficam à mesma distância (150 mm) da LN."},
{hd:"Aplicar Navier σ_max = M·y_max / I_x",why:"Calcula a maior tensão que o material sofre nas fibras mais afastadas da Linha Neutra.",eq:"σ_max = (45×10⁶ × 150) / (3,375×10⁸) = <b>20,00 MPa</b>",phys:"Como M é positivo (+45 kN·m), o topo esmaga (−20 MPa) e a base estica (+20 MPa)."},
{hd:"Conferir o perfil linear de tensões na seção",why:"Ajuda a visualizar onde o material está no limite e onde quase não trabalha.",eq:"σ_sup = <b>−20,0 MPa (C)</b> | σ_LN = <b>0</b> | σ_inf = <b>+20,0 MPa (T)</b>",phys:"Se o material for concreto, a base tracionada (+20 MPa) precisa de aço para não fissurar."}
]},
{t:"4. Flexão Composta (Axial + Flexão)",
svg:S.txt(16,20,"SUPERPOSIÇÃO: TENSÃO AXIAL (N/A) + FLEXÃO (±M·y/Ix)",'#38bdf8',11,'start',700)+`<rect x="85" y="50" width="45" height="90" fill="rgba(244,63,94,.22)" stroke="#f43f5e" stroke-width="2"/>`+S.txt(165,100,"+",'#e6edf7',18)+S.ln(250,50,250,140,'#475569',2)+`<polygon points="250,50 200,50 250,95" fill="rgba(244,63,94,.22)" stroke="#f43f5e" stroke-width="2"/><polygon points="250,95 300,140 250,140" fill="rgba(34,197,94,.22)" stroke="#22c55e" stroke-width="2"/>`+S.txt(340,100,"=",'#e6edf7',18)+S.txt(530,100,"LN real se desloca do CG! Núcleo: e ≤ h/6",'#f59e0b'),
b:`<p>Quando um pilar recebe <b>força normal N e momento fletor M ao mesmo tempo</b>, somamos o retângulo uniforme da força axial (N/A) com os triângulos da flexão (±M·y/I_x). Por causa dessa soma, a <b>Linha Neutra real sai do meio (CG)</b>.</p>
<div class="concept-box"><b>Núcleo Central (Regra do Terço Médio):</b><br>Em pilares sob compressão excêntrica (M = N·e), se <b>e ≤ h/6</b>, a seção inteira fica comprimida (nenhuma borda entra em tração).</div>`,
f:["σ(y) = (N / A) ± (M·y / I_x)","Carga excêntrica: M = N·e | Núcleo central retangular: e ≤ h / 6"],
s:["Calcule a parcela axial σ_N = N/A em MPa mantendo o sinal (− compressão, + tração).","Calcule a parcela de flexão σ_M = M·y/I_x nas duas bordas.","Some algebricamente σ_N + σ_M no topo e na base."],
tr:"Esquecer o sinal negativo de compressão em N — isso faz você somar onde devia subtrair e erra a borda mais comprimida!",
en:"Pilar 200×300 mm com N = −180 kN (Compressão) e M = +24 kN·m. Calcule σ_sup e σ_inf por superposição.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 4 — FLEXÃO COMPOSTA (200×300 mm, N = −180 kN, M = +24 kN·m)</text>
<rect x="44" y="54" width="66" height="132" fill="rgba(56,189,248,.16)" stroke="#38bdf8" stroke-width="2"/>
${S.ln(34,120,120,120,'#94a3b8',1.4,'4 3')}
<text x="77" y="46" fill="#cbd5e1" font-size="10" text-anchor="middle">200×300</text>
<text x="77" y="204" fill="#f43f5e" font-size="10" font-weight="700" text-anchor="middle">N=−180 | M=+24</text>
</g>
<g data-step="1">
<text x="198" y="46" fill="#f43f5e" font-size="10.2" font-weight="700" text-anchor="middle">1. Axial (N/A)</text>
${S.ln(220,54,220,186,'#475569',1.6)}
<rect x="182" y="54" width="38" height="132" fill="rgba(244,63,94,.22)" stroke="#f43f5e" stroke-width="2"/>
<text x="198" y="204" fill="#f43f5e" font-size="10.2" font-weight="700" text-anchor="middle">−3,0 MPa</text>
</g>
<g data-step="2">
<text x="268" y="124" fill="#e6edf7" font-size="18" font-weight="700" text-anchor="middle">+</text>
<text x="372" y="46" fill="#f59e0b" font-size="10.2" font-weight="700" text-anchor="middle">2. Flexão (±M·y/Ix)</text>
${S.ln(372,54,372,186,'#475569',1.6)}
<polygon points="372,54 316,54 372,120" fill="rgba(244,63,94,.22)" stroke="#f43f5e" stroke-width="2"/>
<polygon points="372,120 428,186 372,186" fill="rgba(34,197,94,.22)" stroke="#22c55e" stroke-width="2"/>
<text x="330" y="68" fill="#f43f5e" font-size="10" font-weight="700" text-anchor="end">−8,0</text>
<text x="414" y="180" fill="#22c55e" font-size="10" font-weight="700" text-anchor="start">+8,0</text>
</g>
<g data-step="3">
<text x="478" y="124" fill="#e6edf7" font-size="18" font-weight="700" text-anchor="middle">=</text>
<text x="598" y="46" fill="#22c55e" font-size="10.2" font-weight="700" text-anchor="middle">3. Final (LN desce!)</text>
${S.ln(608,54,608,186,'#475569',1.6)}
<polygon points="608,54 530,54 608,145" fill="rgba(244,63,94,.28)" stroke="#f43f5e" stroke-width="2.2"/>
<polygon points="608,145 644,186 608,186" fill="rgba(34,197,94,.28)" stroke="#22c55e" stroke-width="2.2"/>
<circle cx="608" cy="145" r="4" fill="#fde68a"/>
<text x="526" y="68" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="end">−11,0</text>
<text x="648" y="182" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="start">+5,0</text>
<text x="598" y="206" fill="#fde68a" font-size="10" font-weight="700" text-anchor="middle">LN real deslocada p/ baixo</text>
</g>`,
exSteps:[
{hd:"Calcular a tensão axial uniforme σ_N = N / A",why:"A força normal N = −180 kN se espalha por igual em toda a área do pilar.",eq:"A = 200×300 = 60.000 mm² ⇒ σ_N = −180.000 / 60.000 = <b>−3,00 MPa</b>",phys:"Todas as fibras do pilar já começam comprimidas em −3,0 MPa."},
{hd:"Calcular a parcela de flexão σ_M = ±M·y / I_x",why:"O momento M = +24 kN·m comprime o topo e traciona a base em torno do CG.",eq:"I_x = 200·300³/12 = 4,5×10⁸ mm⁴ ⇒ σ_M = ±(24×10⁶ × 150) / 4,5×10⁸ = <b>±8,00 MPa</b>",phys:"A flexão joga −8 MPa no topo e +8 MPa na base."},
{hd:"Superpor os dois diagramas nas bordas",why:"Somando os efeitos ponto a ponto, descobrimos a tensão real de cada borda.",eq:"σ_sup = −3,0 − 8,0 = <b>−11,0 MPa (C)</b> | σ_inf = −3,0 + 8,0 = <b>+5,0 MPa (T)</b>",phys:"A compressão dominou a maior parte da seção (−11 MPa no topo) e empurrou a Linha Neutra para baixo do centro."}
]},
{t:"5. Cisalhamento na Flexão (Fórmula de Jourawski)",
svg:S.txt(16,20,"JOURAWSKI: τ = V·Q / (Ix·b) — MÁXIMO NA LINHA NEUTRA",'#38bdf8',11,'start',700)+`<rect x="120" y="45" width="60" height="105" fill="rgba(56,189,248,.18)" stroke="#38bdf8" stroke-width="2"/><path d="M210,45 Q285,97 210,150" fill="rgba(245,158,11,.22)" stroke="#f59e0b" stroke-width="2.5"/>`+S.txt(485,98,"Retangular: τ_max = 1,5·V/A | Perfil I: alma absorve V",'#22c55e'),
b:`<p>Enquanto a flexão (σ) é máxima nas bordas e zero na Linha Neutra, o cisalhamento (τ) faz o <b>exato oposto</b>: é <b>zero nas bordas livres</b> e atinge o <b>máximo na Linha Neutra</b>.</p>
<div class="concept-box"><b>Como calcular Q = A'·y' sem confundir:</b><br>1. Passe um corte horizontal na altura desejada (para τ_max, corte na LN).<br>2. Pegue <b>toda a área A' que sobrou ACIMA (ou abaixo) do corte</b>.<br>3. Multiplique A' pela distância <b>y'</b> do centro dessa área hachurada até a Linha Neutra.<br>4. Divida por I_x·b, onde <b>b é a largura exata no corte</b> (em perfis I e T, use a espessura da alma t_w!).</div>`,
f:["τ = V·Q / (I_x · b) | Q = Σ(A'_i · y'_i)","Retangular: τ_max = 1,5·V / A | Circular: τ_max = (4/3)·V / A"],
s:["Corte na LN e hachure a área A' acima (ou abaixo) do corte.","Calcule Q_LN = A'·y' (em mm³) e identifique a largura b no corte (em mm).","Aplique V em N, Q em mm³, I_x em mm⁴ e b em mm ⇒ τ sai direto em MPa."],
tr:"Usar a largura da mesa (b_f) em vez da espessura da alma (t_w) na fórmula VQ/(Ib) — isso subestima drasticamente o cisalhamento na alma!",
en:"Seção retangular 200×300 mm com V = 90 kN. Calcule τ_max na Linha Neutra por Jourawski e confira pelo atalho 1,5·V/A.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 5 — CISALHAMENTO DE JOURAWSKI (200×300 mm, V = 90 kN)</text>
<rect x="95" y="48" width="90" height="150" fill="rgba(56,189,248,.12)" stroke="#38bdf8" stroke-width="2"/>
${S.ln(75,123,205,123,'#22c55e',2,'5 3')}
<text x="140" y="42" fill="#cbd5e1" font-size="10.2" text-anchor="middle">b = 200 mm</text>
<text x="88" y="127" fill="#22c55e" font-size="10" font-weight="700" text-anchor="end">LN</text>
<text x="140" y="214" fill="#cbd5e1" font-size="10" text-anchor="middle">h = 300 mm | V = 90 kN</text>
</g>
<g data-step="1">
<rect x="95" y="48" width="90" height="75" fill="rgba(245,158,11,.28)" stroke="#f59e0b" stroke-width="2"/>
<circle cx="140" cy="85" r="3.5" fill="#fde68a"/>
${S.arr(205,123,205,85,'#fde68a',2)+S.txt(214,108,"y' = 75 mm",'#fde68a',10.2,'start')}
<text x="140" y="76" fill="#f59e0b" font-size="10" font-weight="700" text-anchor="middle">A' = 200×150</text>
<text x="352" y="88" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="middle">Q_LN = 30.000 × 75</text>
<text x="352" y="106" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="middle">= 2,25×10⁶ mm³</text>
</g>
<g data-step="2">
${S.ln(510,48,510,198,'#475569',1.8)}
<path d="M510,48 Q640,123 510,198 Z" fill="rgba(56,189,248,.22)" stroke="#38bdf8" stroke-width="2.4"/>
${S.ln(510,123,575,123,'#22c55e',2,'4 3')}
<text x="582" y="127" fill="#22c55e" font-size="11" font-weight="700" text-anchor="start">τ_max = 2,25 MPa</text>
<text x="518" y="54" fill="#94a3b8" font-size="9.8" text-anchor="start">τ = 0 (topo)</text>
<text x="518" y="196" fill="#94a3b8" font-size="9.8" text-anchor="start">τ = 0 (base)</text>
</g>
<g data-step="3">
<rect x="255" y="140" width="215" height="54" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="362" y="162" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">Atalho: 1,5·V/A = 2,25 MPa ✓</text>
<text x="362" y="181" fill="#cbd5e1" font-size="9.8" text-anchor="middle">Pico de τ fica exatamente na LN!</text>
</g>`,
exSteps:[
{hd:"Calcular o momento estático Q_LN da área acima da LN",why:"Q mede a tendência da metade superior da viga escorregar horizontalmente sobre a metade inferior.",eq:"A' = 200×150 = 30.000 mm² | y' = 75 mm ⇒ <b>Q_LN = 2,25×10⁶ mm³</b>",phys:"Na Linha Neutra, A' e y' atingem a maior combinação possível — por isso o cisalhamento é máximo ali."},
{hd:"Aplicar a Fórmula de Jourawski τ = V·Q / (I_x·b)",why:"Converte o cortante V = 90.000 N em tensão de cisalhamento (MPa) no meio da altura.",eq:"I_x = 4,5×10⁸ mm⁴ | b = 200 mm<br>τ_max = (90.000 × 2,25×10⁶) / (4,5×10⁸ × 200) = <b>2,25 MPa</b>",phys:"O diagrama τ(y) forma uma parábola: zero no topo e na base, e 2,25 MPa na LN."},
{hd:"Conferir pelo atalho da seção retangular (1,5·V / A)",why:"Para retângulos maciços, τ_max é sempre 50% maior que a tensão média V/A — ótima prova real.",eq:"τ_max = 1,5 × (90.000 / 60.000) = 1,5 × 1,50 = <b>2,25 MPa ✓</b>",phys:"Bate exato! Em vigas curtas e muito carregadas, é esse cisalhamento que define os estribos."}
]},
{t:"6. Torção em Eixos Circulares (T·c/J e φ)",
svg:S.txt(16,20,"TORÇÃO: EIXO MACIÇO VS. TUBULAR E PERFIL LINEAR τ(r)",'#38bdf8',11,'start',700)+`<circle cx="195" cy="98" r="50" fill="rgba(56,189,248,.2)" stroke="#38bdf8" stroke-width="2.5"/><circle cx="195" cy="98" r="30" fill="#0d1320" stroke="#38bdf8" stroke-width="2"/><polygon points="335,98 465,48 465,98" fill="rgba(245,158,11,.22)" stroke="#f59e0b" stroke-width="2.5"/>`+S.txt(585,98,"τ_max = Tc/J | φ = TL/(JG)",'#22c55e'),
b:`<p>Quando um eixo circular sofre <b>torque T</b>, a tensão de cisalhamento τ é <b>zero no miolo</b> e cresce em linha reta até a casca externa (raio c = d_e/2). Por isso, eixos tubulares (vazados) resistem quase igual pesando muito menos.</p>
<div class="concept-box"><b>Unidades na Torção (N e mm):</b><br>T em <b>N·mm (×10⁶)</b>, c e L em <b>mm</b>, J em <b>mm⁴</b> e G em <b>MPa (GPa × 10³)</b>. Assim τ_max sai em <b>MPa</b> e φ sai em <b>radianos</b> (multiplique por 180/π para graus).</div>`,
f:["J = (π / 32)·(d_e⁴ − d_i⁴)","τ_max = T·c / J | φ = T·L / (J·G) [em radianos]"],
s:["Converta T para N·mm (×10⁶), L para mm (×10³) e G para MPa (×10³).","Calcule o momento polar de inércia J em mm⁴.","Ache τ_max em MPa e φ em radianos (converta para graus com × 180/π)."],
tr:"Misturar a fórmula com diâmetro (π·d⁴/32) com a fórmula com raio (π·c⁴/2) — isso gera um erro de 16×!",
en:"Eixo maciço de aço d = 60 mm, L = 2 m, G = 80 GPa submetido a torque T = 1,8 kN·m. Calcule J, τ_max e o ângulo de torção φ em graus.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 6 — TORÇÃO EM EIXO MACIÇO (d = 60 mm, L = 2 m, T = 1,8 kN·m)</text>
<circle cx="155" cy="124" r="56" fill="rgba(56,189,248,.18)" stroke="#38bdf8" stroke-width="2.5"/>
<circle cx="155" cy="124" r="3" fill="#e6edf7"/>
${S.ln(155,124,211,124,'#f59e0b',2,'4 2')+S.txt(183,116,'c = 30 mm','#f59e0b',10)}
${S.mom(155,124,1,'#f43f5e')}
<text x="155" y="202" fill="#cbd5e1" font-size="10.2" text-anchor="middle">d = 60 mm | T = 1,8 kN·m</text>
</g>
<g data-step="1">
<rect x="255" y="48" width="205" height="62" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="358" y="70" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">Inércia Polar J:</text>
<text x="358" y="92" fill="#e6edf7" font-size="10.5" font-weight="700" text-anchor="middle">J = (π/32)·60⁴ = 1,272×10⁶ mm⁴</text>
</g>
<g data-step="2">
${S.ln(495,124,655,124,'#475569',1.5,'4 3')}
<polygon points="495,124 635,64 635,124" fill="rgba(245,158,11,.22)" stroke="#f59e0b" stroke-width="2.2"/>
<text x="635" y="54" fill="#f59e0b" font-size="10.8" font-weight="700" text-anchor="middle">τ_max = 42,44 MPa</text>
<text x="565" y="142" fill="#94a3b8" font-size="9.8" text-anchor="middle">0 no centro → máx. na casca</text>
</g>
<g data-step="3">
<rect x="255" y="132" width="205" height="60" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="358" y="156" fill="#22c55e" font-size="11" font-weight="700" text-anchor="middle">φ = 0,03537 rad = 2,03°</text>
<text x="358" y="176" fill="#cbd5e1" font-size="9.8" text-anchor="middle">Giro relativo em L = 2.000 mm</text>
</g>`,
exSteps:[
{hd:"Calcular o Momento Polar de Inércia J",why:"J mede a resistência geométrica da seção circular à torção (análogo ao I_x na flexão).",eq:"J = (π / 32)·d⁴ = (π / 32)·60⁴ = <b>1,272×10⁶ mm⁴</b> (= 127,2 cm⁴)",phys:"Como d está na 4ª potência, dobrar o diâmetro multiplica a rigidez à torção por 16 vezes!"},
{hd:"Calcular a tensão máxima na casca externa (τ_max = T·c / J)",why:"A maior tensão de cisalhamento ocorre na borda mais afastada do centro (r = c = 30 mm).",eq:"T = 1,8×10⁶ N·mm ⇒ τ_max = (1,8×10⁶ × 30) / (1,272×10⁶) = <b>42,44 MPa</b>",phys:"Se o eixo trincar por torção, a falha começa sempre pela superfície externa (onde τ = 42,44 MPa)."},
{hd:"Calcular o ângulo de torção φ e converter para graus",why:"φ = T·L / (J·G) mede quanto uma ponta do eixo gira em relação à outra (rigidez angular).",eq:"φ = (1,8×10⁶ × 2000) / (1,272×10⁶ × 80.000) = 0,03537 rad ⇒ <b>φ = 2,03°</b>",phys:"Um eixo de 2 m torce cerca de 2 graus sob 1,8 kN·m — deformação elástica totalmente reversível."}
]}
]});

window.MODS = window.MODS || [];
MODS.push({id:5,tag:"MÓDULO 5",title:"Hiperestáticas (Forças, Deslocamentos e Cross)",desc:"5 lições com SVG progressivo • Martha & UTFPR",lessons:[
{t:"1. Método das Forças (Martha Cap. 5 / Süssekind Vol. 2)",
svg:S.txt(16,20,"MÉTODO DAS FORÇAS: SISTEMA PRINCIPAL + COMPATIBILIDADE",'#38bdf8',11,'start',700)+S.sup(70,88,'engaste')+S.ln(70,88,210,88,'#e6edf7',4)+S.sup(210,88,'rolete')+S.txt(245,92,"=",'#f59e0b',16)+S.sup(280,88,'engaste')+S.ln(280,88,420,88,'#38bdf8',4)+S.txt(455,92,"+",'#f59e0b',16)+S.sup(490,88,'engaste')+S.ln(490,88,630,88,'#f59e0b',4)+S.arr(630,126,630,94,'#f59e0b')+S.txt(360,156,"δ_10 + f_11·X₁ = 0 ⇒ M = M₀ + M₁·X₁",'#22c55e'),
b:`<p>No <b>Método das Forças (Martha Cap. 5)</b>, você "desmonta" a hiperestática retirando g apoios sobressalentes (chamados de <b>hiperestáticos X_i</b>) para criar um <b>Sistema Principal (SP) isostático e estável</b>.</p>
<div class="concept-box"><b>A Ideia Física em 1 Equação:</b><br>• No <b>Caso 0</b> (cargas reais no SP), o ponto do apoio retirado afunda (δ_10).<br>• No <b>Caso 1</b> (força unitária X_1 = 1 no SP), esse ponto sobe (f_11).<br>• A <b>Compatibilidade</b> impõe que o ponto volte para zero: <b>δ_10 + f_11·X_1 = 0 ⇒ X_1 = −δ_10 / f_11</b>!</div>
<span class="ref-tag">Ref.: Martha Cap. 5 (Seção 5.1) • Süssekind Vol. 2 Cap. 2</span>`,
f:["Compatibilidade: δ_10 + f_11·X_1 = 0 (ou [F]{X} + {δ_0} = {0})","Superposição final: M = M_0 + M_1·X_1 + ... + M_g·X_g"],
s:["Ache o grau hiperestático g e escolha um SP isostático e ESTÁVEL.","Calcule o deslocamento δ_10 do Caso 0 e a flexibilidade f_11 do Caso 1 (via tabela ou Kurt Beyer).","Resolva X_1 = −δ_10 / f_11 e superponha as reações e momentos finais."],
tr:"Escolher um SP hipostático (instável) ou obter flexibilidade f_11 negativa — a diagonal principal f_ii é SEMPRE positiva!",
en:"Viga engastada em A e apoiada em B (L = 6 m, q = 10 kN/m). Ache B_y e M_A pelo Método das Forças usando o balanço em A como SP.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 1 — MÉTODO DAS FORÇAS (L = 6 m, q = 10 kN/m, g = 1)</text>
${S.qLoad(65,255,78,10)+S.ln(65,78,255,78,'#e6edf7',4.5)+S.sup(65,78,'engaste')+S.sup(255,78,'rolete')}
<text x="160" y="114" fill="#94a3b8" font-size="10" text-anchor="middle">Original (r = 4 ⇒ g = 1)</text>
</g>
<g data-step="1">
<text x="395" y="42" fill="#38bdf8" font-size="10.2" font-weight="700" text-anchor="middle">Caso 0 (retira B): ponta desce</text>
${S.ln(310,78,480,78,'#475569',1.4,'4 3')+S.sup(310,78,'engaste')}
<path d="M310,78 Q395,78 480,104" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
<text x="395" y="122" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="middle">δ₁₀ = −qL⁴/(8EI)</text>
</g>
<g data-step="2">
<text x="605" y="42" fill="#f59e0b" font-size="10.2" font-weight="700" text-anchor="middle">Caso 1 (X₁ = 1 ↑): ponta sobe</text>
${S.ln(520,78,690,78,'#475569',1.4,'4 3')+S.sup(520,78,'engaste')+S.arr(690,108,690,82,'#f59e0b',2.2)}
<path d="M520,78 Q605,78 690,54" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
<text x="605" y="122" fill="#f59e0b" font-size="10" font-weight="700" text-anchor="middle">f₁₁ = +L³/(3EI)</text>
</g>
<g data-step="3">
<rect x="65" y="142" width="625" height="70" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="378" y="166" fill="#22c55e" font-size="11.2" font-weight="700" text-anchor="middle">Compatibilidade: −qL⁴/(8EI) + [L³/(3EI)]·B_y = 0 ⇒ B_y = (3/8)·q·L = 22,5 kN</text>
<text x="378" y="192" fill="#f59e0b" font-size="10.8" font-weight="700" text-anchor="middle">Equilíbrio no engaste A: M_A = 22,5(6) − 60(3) = −45,0 kN·m (tração topo)</text>
</g>`,
exSteps:[
{hd:"Liberar o rolete B (SP = balanço) e achar δ_10 no Caso 0",why:"Sem o rolete B, a viga vira um balanço isostático cuja flecha na ponta sob carga uniforme q é tabelada.",eq:"δ_10 = −q·L⁴ / (8·EI) (negativo pois desce, contrário a X_1 ↑)",phys:"Sem o apoio B, a ponta direita afundaria livremente sob os 10 kN/m.",physLbl:"Na viga"},
{hd:"Aplicar X_1 = 1 ↑ na ponta B (Caso 1) e achar f_11",why:"Mede quanto 1 kN para cima em B consegue levantar a ponta do balanço.",eq:"f_11 = +L³ / (3·EI) (sempre positivo!)",phys:"A rigidez EI aparece no denominador dos dois termos e vai cancelar na divisão.",physLbl:"Na viga"},
{hd:"Impor Compatibilidade (δ_10 + f_11·B_y = 0) e fechar M_A",why:"A força B_y exata é aquela que anula o afundamento da ponta B.",eq:"B_y = (q·L⁴/8) / (L³/3) = (3/8)·q·L = <b>22,5 kN (↑)</b><br>M_A = B_y·6 − (10×6)·3 = 135 − 180 = <b>−45,0 kN·m</b>",phys:"O rolete B segura 3/8 da carga (22,5 kN) e reduz o momento do engaste de −180 para −45 kN·m.",physLbl:"Na viga"}
]},
{t:"2. Recalques de Apoio e Apoios Elásticos (Mola k)",
svg:S.txt(16,20,"RECALQUE (ρ) E MOLA (k): EI NÃO CANCELA NA EQUAÇÃO!",'#38bdf8',11,'start',700)+S.sup(80,86,'engaste')+S.ln(80,86,300,86,'#475569',1.5,'4 4')+`<path d="M80,86 C165,86 235,116 300,116" fill="none" stroke="#f43f5e" stroke-width="3"/>`+S.txt(190,145,"δ_10 + f_11·X₁ = ±ρ",'#f43f5e')+S.ln(410,86,650,86,'#38bdf8',4)+S.spring(530,86,38)+S.txt(530,145,"f_11_ef = f_11 + 1/k",'#22c55e'),
b:`<p>Em estruturas hiperestáticas, um <b>recalque de apoio ρ</b> dobra a viga à força e gera momentos proporcionais a <b>EI</b> (Lista 1 UTFPR). Já um <b>apoio elástico (mola k)</b> cede u = X_1/k e aumenta a flexibilidade do apoio.</p>
<div class="concept-box"><b>A Regra de Ouro (onde quase todo mundo erra):</b><br>Quando há recalque (ρ) ou mola (k), <b>NUNCA corte EI</b> da equação de compatibilidade! Passe tudo para <b>kN e m</b> (ρ em metros, EI em kN·m², k em kN/m).</div>
<span class="ref-tag">Ref.: Exercícios Propostos 1 (UTFPR) • Süssekind Vol. 2</span>`,
f:["Engast.-Apoiada com recalque ρ ↓ em B: ΔR_B = −3·EI·ρ / L³ | ΔM_A = +3·EI·ρ / L²","Apoio elástico (mola k): δ_10 + (f_11 + 1/k)·X_1 = 0"],
s:["Converta TUDO para kN e m (ρ = mm / 1000).","Mantenha EI explícito na equação de compatibilidade.","Calcule ΔR_B e ΔM_A e superponha com os esforços das cargas externas."],
tr:"Cortar EI da equação ou esquecer de converter ρ de mm para metros (erro de 1000×)!",
en:"Viga engastada em A e apoiada em B (L = 6 m, EI = 36.000 kN·m²) sofre recalque ρ = 10 mm ↓ em B. Qual o acréscimo ΔR_B e ΔM_A?",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 2 — RECALQUE DE APOIO (L = 6 m, EI = 36.000 kN·m², ρ = 10 mm ↓)</text>
${S.ln(95,78,435,78,'#475569',1.6,'4 4')+S.sup(95,78,'engaste')}
<g data-hide-from="2">${S.sup(435,78,'rolete')}</g>
${S.arr(465,78,465,116,'#f43f5e',2.4)+S.txt(474,102,'ρ = 10 mm ↓','#f43f5e',10.5,'start')}
</g>
<g data-step="1">
<rect x="495" y="42" width="205" height="58" rx="8" fill="#172033" stroke="#f59e0b"/>
<text x="598" y="64" fill="#f59e0b" font-size="10.2" font-weight="700" text-anchor="middle">1. Unidades em kN e m:</text>
<text x="598" y="84" fill="#e6edf7" font-size="10.2" text-anchor="middle">ρ = 0,01 m | EI = 36.000</text>
</g>
<g data-step="2">
<path d="M95,78 C210,78 330,116 435,116" fill="none" stroke="#f43f5e" stroke-width="3"/>
${S.sup(435,116,'rolete')}
<text x="598" y="130" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">ΔR_B = −5,0 kN (↓)</text>
</g>
<g data-step="3">
<text x="16" y="184" fill="#22c55e" font-size="10.2" font-weight="700">ΔM(x)</text>
${S.ln(95,172,435,172,'#475569',1.2,'4 3')}
<polygon points="95,172 95,212 435,172" fill="rgba(34,197,94,.20)" stroke="#22c55e" stroke-width="2.2"/>
<text x="104" y="206" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="start">ΔM_A = +30,0 kN·m (tração inferior)</text>
</g>`,
exSteps:[
{hd:"Converter o recalque ρ para metros (kN e m)",why:"Como EI está em kN·m² e L em m, manter ρ em mm causaria um erro de 1000 vezes.",eq:"ρ = 10 mm = <b>0,010 m</b> | L = 6 m | EI = 36.000 kN·m²",phys:"Apenas 1 cm de recalque em uma viga rígida já gera esforços pesados!",physLbl:"Na viga"},
{hd:"Calcular a variação de reação ΔR_B por compatibilidade",why:"Com f_11 = L³/(3EI) e deslocamento imposto −ρ, achamos a força necessária para puxar B para baixo.",eq:"f_11·ΔR_B = −ρ ⇒ ΔR_B = −3·EI·ρ / L³ = −3(36.000)(0,01) / 216 = <b>−5,0 kN</b>",phys:"O apoio B perde 5 kN de carga (ou puxa a ponta para baixo se não houver carga externa).",physLbl:"Na viga"},
{hd:"Calcular o acréscimo de momento no engaste ΔM_A",why:"O momento gerado no engaste é ΔM_A = +3·EI·ρ / L² (= −ΔR_B·L).",eq:"ΔM_A = +3 × 36.000 × 0,01 / 36 = <b>+30,0 kN·m</b>",phys:"Sinal positivo (+30) significa <b>tração na fibra inferior</b> — na prática, o recalque em B alivia o momento negativo de carga no engaste A.",physLbl:"Na viga"}
]},
{t:"3. Método dos Deslocamentos (Prof. João Elias UTFPR / Martha Cap. 6)",
svg:S.txt(16,20,"MÉTODO DOS DESLOCAMENTOS: 4EI/L (θ=1) • 12EI/L³ (Δ=1)",'#38bdf8',11,'start',700)+S.sup(75,86,'engaste')+S.sup(295,86,'engaste')+`<path d="M75,86 C145,48 225,86 295,86" fill="none" stroke="#f59e0b" stroke-width="3"/>`+S.txt(185,142,"θ=1 → 4EI/L e 2EI/L",'#f59e0b')+S.sup(415,76,'engaste')+S.sup(635,104,'engaste')+`<path d="M415,76 C490,76 565,104 635,104" fill="none" stroke="#38bdf8" stroke-width="3"/>`+S.txt(525,142,"Δ=1 → 12EI/L³ e 6EI/L²",'#38bdf8'),
b:`<p>No <b>Método dos Deslocamentos (Aula #9 UTFPR / Martha Cap. 6)</b>, fazemos o inverso do Método das Forças: em vez de soltar apoios, <b>travamos todas as rotações e translações livres (GDL)</b> para isolar cada barra como biengastada!</p>
<div class="concept-box"><b>O Roteiro em 4 Passos (convenção horário +):</b><br>1. <b>Travar os GDL</b> (Sistema Principal Isogeométrico).<br>2. <b>Caso 0 ({f_0}):</b> some os momentos de engastamento perfeito que chegam em cada trava.<br>3. <b>Casos unitários ([K]):</b> gire D_j = 1 e some a rigidez de todas as barras que chegam no nó (4EI/L ou 3EI/L).<br>4. <b>Equilíbrio:</b> resolva <b>[K]{D} + {f_0} = {0}</b> e superponha os momentos finais!</div>
<span class="ref-tag">Ref.: CC77E Aula #9 (Prof. João Elias / UTFPR) • Martha Cap. 6</span>`,
f:["Equações de Equilíbrio: [K]{D} + {f_0} = {0}","Biengastada: 4EI/L, 2EI/L, 6EI/L², 12EI/L³ | Rotulada: 3EI/L, 3EI/L³"],
s:["Conte o grau de hipergeometria g (rotações + translações livres).","Trave todos os GDL e ache {f_0} pelas tabelas de engastamento perfeito.","Imponha D_j = 1 para montar a matriz de rigidez [K].","Resolva {D} e superponha M = M_0 + M_1·D_1 + ..."],
tr:"Esquecer de somar a rigidez de TODAS as barras que chegam no nó (ex: k_11 = 4EI/L_1 + 4EI/L_2)!",
en:"Viga A–B–C (engastada em A e C, rolete em B), L_1 = L_2 = 4 m, q = 12 kN/m só em AB. Ache θ_B e o momento fletor em B (convenção nodal horária +).",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 3 — MÉTODO DOS DESLOCAMENTOS (g = 1: ROTAÇÃO θ_B)</text>
${S.qLoad(70,220,76,12)+S.ln(70,76,370,76,'#e6edf7',4.5)+S.sup(70,76,'engaste')+S.sup(220,76,'rolete')+S.sup(370,76,'engaste')}
<text x="145" y="108" fill="#94a3b8" font-size="10" text-anchor="middle">AB = 4 m</text>
<text x="295" y="108" fill="#94a3b8" font-size="10" text-anchor="middle">BC = 4 m (q=0)</text>
</g>
<g data-step="1">
<rect x="405" y="38" width="295" height="62" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="552" y="58" fill="#38bdf8" font-size="10.2" font-weight="700" text-anchor="middle">1. Caso 0 (trava B, horário +):</text>
<text x="552" y="78" fill="#e6edf7" font-size="10.2" text-anchor="middle">M_BA0 = +qL²/12 = +16 | M_BC0 = 0</text>
<text x="552" y="94" fill="#fde68a" font-size="10.2" font-weight="700" text-anchor="middle">⇒ f₁₀ = +16 kN·m</text>
</g>
<g data-step="2">
${S.mom(220,76,1,'#f59e0b')}
<rect x="405" y="108" width="295" height="50" rx="8" fill="#172033" stroke="#f59e0b"/>
<text x="552" y="128" fill="#f59e0b" font-size="10.2" font-weight="700" text-anchor="middle">2. Caso 1 (θ_B = 1 horário):</text>
<text x="552" y="148" fill="#e6edf7" font-size="10.2" text-anchor="middle">k₁₁ = 4EI/4 + 4EI/4 = 2·EI</text>
</g>
<g data-step="3">
<rect x="70" y="168" width="630" height="48" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="385" y="188" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">Equilíbrio: 2EI·θ_B + 16 = 0 ⇒ θ_B = −8/EI rad (anti-horário)</text>
<text x="385" y="206" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">M_BA = +16 + EI(−8/EI) = +8 (hor.) ⇒ Fletor M_B = −8,0 kN·m (tração topo)</text>
</g>`,
exSteps:[
{hd:"Travar o nó B e calcular o termo de carga f_10 (Caso 0)",why:"Com o nó B travado, AB vira uma viga biengastada isolada com q = 12 kN/m e BC fica descarregada.",eq:"M_BA0 = +q·L² / 12 = +12×16 / 12 = <b>+16 kN·m</b> (horário) | M_BC0 = 0 ⇒ <b>f_10 = +16 kN·m</b>",phys:"A chapa de trava em B sente um empurrão de +16 kN·m no sentido horário tentando girar o nó.",physLbl:"Na viga"},
{hd:"Impor rotação unitária θ_B = 1 e somar a rigidez k_11 (Caso 1)",why:"As duas barras (AB e BC) resistem ao giro do nó B — somamos 4EI/L de cada lado.",eq:"k_11 = 4EI/L_1 + 4EI/L_2 = 4EI/4 + 4EI/4 = <b>2·EI</b>",phys:"Quanto mais barras chegam no nó (ou quanto mais curtas), maior k_11 e menor a rotação θ_B.",physLbl:"Na viga"},
{hd:"Resolver k_11·θ_B + f_10 = 0 e superpor M_BA",why:"A equação de equilíbrio zera o momento na trava artificial, devolvendo o comportamento real do rolete B.",eq:"2EI·θ_B + 16 = 0 ⇒ <b>θ_B = −8 / EI rad</b> (anti-horário)<br>M_BA = +16 + (4EI/4)·(−8/EI) = +8 kN·m (hor.) ⇒ Fletor <b>M_B = −8,0 kN·m</b>",phys:"O nó B gira anti-horário aliviando metade do momento de engastamento (−16 → −8 kN·m, tração no topo).",physLbl:"Na viga"}
]},
{t:"4. Barras Inextensíveis e Grau de Hipergeometria (g)",
svg:S.txt(16,20,"BARRAS INEXTENSÍVEIS (ΔL = 0): REDUÇÃO DE GDL EM PÓRTICOS",'#38bdf8',11,'start',700)+S.ln(150,145,150,60,'#475569',1.5,'4 4')+S.ln(330,145,330,60,'#475569',1.5,'4 4')+`<path d="M150,145 C150,102 185,102 185,60 L365,60 C365,102 330,102 330,145" fill="none" stroke="#38bdf8" stroke-width="3"/>`+S.txt(275,48,"Δ único no andar",'#f59e0b')+S.txt(540,98,"Cai de 6 para 3 GDL: θ_B, θ_C, Δ!",'#22c55e'),
b:`<p>Em pórticos de edifícios, as barras quase não encurtam nem esticam axialmente (EA ≫ EI). Adotando a hipótese de <b>barras inextensíveis (ΔL = 0)</b>, reduzimos drasticamente o tamanho da matriz [K].</p>
<div class="concept-box"><b>Como contar g (Hipergeometria) sem errar:</b><br>• <b>Deslocabilidade interna:</b> conte 1 rotação θ livre por nó rígido (apoios simples externos não precisam entrar se usar 3EI/L).<br>• <b>Deslocabilidade externa:</b> conte 1 translação lateral Δ por andar livre (os pilares não encurtam e a viga arrasta todos os nós juntos!).</div>`,
f:["g = nº de rotações nodais livres + nº de translações laterais independentes","Balanços não geram GDL: transporte P e M = P·c direto para o nó adjacente"],
s:["Elimine balanços transportando suas cargas para o nó de apoio.","Conte as rotações livres nos nós rígidos internos.","Verifique quantas translações laterais independentes (Δ) o pórtico pode fazer com ΔL = 0."],
tr:"Achar que um pórtico geometricamente simétrico com carga assimétrica é indeslocável — se a carga é assimétrica, ele desloca lateralmente (tem Δ)!",
en:"Quantos graus de liberdade (g) tem um pórtico retangular plano A–B–C–D biengastado na base (A e D), considerando barras inextensíveis?",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 4 — CONTAGEM DE GDL (g) COM BARRAS INEXTENSÍVEIS (ΔL = 0)</text>
${S.ln(110,192,110,72,'#e6edf7',4.5)+S.ln(110,72,290,72,'#e6edf7',4.5)+S.ln(290,72,290,192,'#e6edf7',4.5)}
${S.ln(88,192,132,192,'#22c55e',5)+S.ln(268,192,312,192,'#22c55e',5)}
<circle cx="110" cy="72" r="5" fill="#f59e0b"/><circle cx="290" cy="72" r="5" fill="#f59e0b"/>
<text x="96" y="72" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="end">B</text>
<text x="304" y="72" fill="#f59e0b" font-size="10.5" font-weight="700" text-anchor="start">C</text>
<text x="110" y="210" fill="#94a3b8" font-size="10" text-anchor="middle">A (fixo)</text>
<text x="290" y="210" fill="#94a3b8" font-size="10" text-anchor="middle">D (fixo)</text>
</g>
<g data-step="1">
<rect x="385" y="42" width="315" height="48" rx="8" fill="#172033" stroke="#94a3b8"/>
<text x="542" y="62" fill="#cbd5e1" font-size="10.2" font-weight="700" text-anchor="middle">Sem ΔL = 0: B(u,v,θ) + C(u,v,θ) = 6 GDL</text>
<text x="542" y="80" fill="#94a3b8" font-size="9.8" text-anchor="middle">Sistema 6×6 muito trabalhoso na mão!</text>
</g>
<g data-step="2">
<rect x="385" y="102" width="315" height="52" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="542" y="122" fill="#38bdf8" font-size="10.2" font-weight="700" text-anchor="middle">Com ΔL = 0 (barras inextensíveis):</text>
<text x="542" y="142" fill="#e6edf7" font-size="10" text-anchor="middle">Pilares: v_B = v_C = 0 | Viga: u_B = u_C = Δ</text>
</g>
<g data-step="3">
${S.arr(118,52,162,52,'#38bdf8',2.4)+S.txt(200,56,'Δ único','#38bdf8',10.5)}
${S.mom(110,72,1,'#f59e0b')+S.mom(290,72,1,'#f59e0b')}
<rect x="385" y="166" width="315" height="46" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="542" y="194" fill="#22c55e" font-size="11.2" font-weight="700" text-anchor="middle">Total: g = 3 (θ_B, θ_C e Δ único) ✓</text>
</g>`,
exSteps:[
{hd:"Contar os deslocamentos totais nos nós livres (antes de ΔL = 0)",why:"Nos engastes A e D todos os deslocamentos são nulos; apenas os nós superiores B e C podem se mover.",eq:"2 nós livres (B e C) × 3 movimentos (u, v, θ) = <b>6 deslocabilidades</b>",phys:"Resolver um sistema 6×6 na mão seria inviável sem simplificação.",physLbl:"No pórtico"},
{hd:"Aplicar a hipótese de barras inextensíveis (ΔL = 0)",why:"Como os pilares não encurtam e a viga não estica, eliminamos 3 deslocamentos imediatamente.",eq:"Pilares AB e CD ⇒ v_B = v_C = 0 | Viga BC ⇒ u_B = u_C = <b>Δ</b>",phys:"A viga superior inteira anda em bloco para o lado como um corpo rígido horizontal.",physLbl:"No pórtico"},
{hd:"Somar deslocabilidades internas + externas",why:"Define a ordem exata da matriz de rigidez [K] que precisamos montar.",eq:"Internas: 2 rotações (θ_B, θ_C) + Externa: 1 translação (Δ) ⇒ <b>g = 3</b>",phys:"A matriz cai de 6×6 para 3×3 sem perda prática de precisão em estruturas usuais.",physLbl:"No pórtico"}
]},
{t:"5. Processo de Cross (Martha Cap. 8 / Süssekind Vol. 3)",
svg:S.txt(16,20,"INTERPRETAÇÃO FÍSICA DO PROCESSO DE CROSS (WHITE / MARTHA CAP. 8)",'#38bdf8',10.8,'start',700)+`<rect x="45" y="42" width="155" height="100" rx="8" fill="#172033" stroke="#38bdf8"/>`+S.txt(122,68,"1. Rigidez & FD",'#38bdf8')+S.txt(122,94,"k = 4EI/L ou 3EI/L")+S.txt(122,120,"FD = k / Σk",'#22c55e')+S.txt(222,96,"→",'#f59e0b',16)+`<rect x="245" y="42" width="185" height="100" rx="8" fill="#172033" stroke="#f59e0b"/>`+S.txt(337,68,"2. Balancear Nó",'#f59e0b')+S.txt(337,94,"ΔM = ΣM_nó")+S.txt(337,120,"Dist: (−ΔM)·FD",'#f59e0b')+S.txt(452,96,"→",'#f59e0b',16)+`<rect x="475" y="42" width="200" height="100" rx="8" fill="#172033" stroke="#22c55e"/>`+S.txt(575,68,"3. Transmitir (50%)",'#22c55e')+S.txt(575,94,"FT = 0,5 (engaste)")+S.txt(575,120,"FT = 0 (apoio 3EI/L)",'#38bdf8'),
b:`<p>O <b>Processo de Cross</b> resolve vigas contínuas e pórticos indeslocáveis <b>sem montar nem inverter matrizes</b>: você trava os nós, lança os momentos de engastamento perfeito e destrava um nó de cada vez, distribuindo o desequilíbrio e transmitindo 50% ao outro extremo.</p>
<div class="concept-box"><b>Atalho Ninja do Cross (Apoios Simples Extremos):</b><br>Quando o extremo oposto é um apoio simples (A ou C), use <b>rigidez reduzida k = 3EI/L</b> e momento perfeito <b>±qL²/8</b>. Com isso, o fator de transmissão para aquele apoio vira <b>FT = 0</b> — em vigas de 2 vãos, o Cross termina em <b>1 única iteração exata</b>!</div>
<span class="ref-tag">Ref.: Martha Cap. 8 (Seção 8.1–8.3) • Süssekind Vol. 3</span>`,
f:["Rigidez: k = 4EI/L (engaste oposto) | k = 3EI/L (apoio simples oposto)","FD_ij = k_ij / Σk_nó (soma no nó = 1,00)","Balanceamento: M_dist = −(ΣM_nó)·FD | Transmissão: FT = 0,5 (ou 0 em 3EI/L)"],
s:["Calcule k e FD em cada nó interno (use 3EI/L nas pontas simplesmente apoiadas).","Lance os momentos de engastamento perfeito M_0 (horário +).","Distribua (−ΔM)·FD e transmita 50% (onde FT = 0,5) até convergir.","Some as colunas e passe para a convenção de momento fletor (+ baixo / − topo)."],
tr:"Errar o sinal de engastamento perfeito entre o lado esquerdo (−) e o lado direito (+) na convenção horária positiva!",
en:"Viga contínua A–B–C (apoios simples em A e C), L_1 = L_2 = 4 m, q_1 = 12 kN/m em AB e q_2 = 0 em BC. Calcule M_B pelo Processo de Cross.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 5 — PROCESSO DE CROSS COM 3EI/L (1 ITERAÇÃO EXATA!)</text>
${S.qLoad(65,225,74,12)+S.ln(65,74,385,74,'#e6edf7',4.5)+S.sup(65,74,'pino')+S.sup(225,74,'rolete')+S.sup(385,74,'rolete')}
<text x="145" y="106" fill="#94a3b8" font-size="10" text-anchor="middle">AB = 4 m (q=12)</text>
<text x="305" y="106" fill="#94a3b8" font-size="10" text-anchor="middle">BC = 4 m (q=0)</text>
</g>
<g data-step="1">
<rect x="425" y="38" width="275" height="58" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="562" y="58" fill="#38bdf8" font-size="10.2" font-weight="700" text-anchor="middle">1. Rigidez Reduzida (A e C apoios):</text>
<text x="562" y="78" fill="#e6edf7" font-size="10.2" text-anchor="middle">k_BA = k_BC = 3EI/4 ⇒ FD = 0,50 | FT = 0</text>
</g>
<g data-step="2">
<rect x="425" y="106" width="275" height="92" rx="8" fill="#172033" stroke="#f59e0b"/>
<text x="562" y="126" fill="#f59e0b" font-size="10.2" font-weight="700" text-anchor="middle">2. Tabela Cross no Nó B (horário +):</text>
<text x="562" y="146" fill="#e6edf7" font-size="10" text-anchor="middle">M₀: BA = +24,0 | BC = 0,0 (Δ = +24)</text>
<text x="562" y="166" fill="#38bdf8" font-size="10" text-anchor="middle">Dist: BA = −12,0 | BC = −12,0 (FT = 0!)</text>
<text x="562" y="186" fill="#22c55e" font-size="10.2" font-weight="700" text-anchor="middle">Soma: BA = +12,0 | BC = −12,0 ✓</text>
</g>
<g data-step="3">
<text x="16" y="176" fill="#f43f5e" font-size="10.2" font-weight="700">M(x)</text>
${S.ln(65,172,385,172,'#475569',1.2,'4 3')}
<path d="M65,172 Q145,216 225,138 L385,172" fill="rgba(245,158,11,.16)" stroke="#f59e0b" stroke-width="2.4"/>
<circle cx="225" cy="138" r="4" fill="#f43f5e"/>
<text x="225" y="128" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">M_B = −12 kN·m</text>
</g>`,
exSteps:[
{hd:"Calcular rigidez reduzida (3EI/L) e fatores FD no nó B",why:"Como A e C são apoios simples, usar k = 3EI/L zera a transmissão (FT = 0) e encerra o processo em um passo.",eq:"k_BA = k_BC = 3EI/4 ⇒ <b>FD_BA = FD_BC = 0,50</b> (FT = 0 para A e C)",phys:"Os dois vãos têm a mesma rigidez e vão dividir meio a meio qualquer desequilíbrio em B.",physLbl:"Na viga"},
{hd:"Lançar M_0 (engastamento perfeito) e balancear o nó B",why:"Em viga engastada-apoiada sob q = 12 kN/m, o momento no engaste interno B vale +qL²/8.",eq:"M_BA0 = +12×16 / 8 = <b>+24 kN·m</b> | M_BC0 = 0 ⇒ ΔM = +24<br>Distribuição: d_BA = −24×0,5 = <b>−12</b> | d_BC = −24×0,5 = <b>−12</b>",phys:"Como FT = 0 para os apoios A e C, não há nenhuma transmissão de volta — acabou a tabela!",physLbl:"Na viga"},
{hd:"Somar as colunas e ler o momento fletor M_B",why:"Converte o momento nodal (horário +) para a convenção estrutural (+ fibra inferior / − fibra superior).",eq:"M_BA = +24 − 12 = +12 (hor.) | M_BC = −12 (anti-hor.) ⇒ <b>M_B = −12,0 kN·m</b>",phys:"Sinal negativo (−12 kN·m) confirma <b>tração na fibra superior</b> sobre o apoio central B.",physLbl:"Na viga"}
]}
]});

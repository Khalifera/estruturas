window.MODS = window.MODS || [];
MODS.push({id:1,tag:"MÓDULO 1",title:"Reações de Apoio e Diagramas (N, V, M) em Vigas",desc:"7 lições com DCL, testes visuais e SVG progressivo",lessons:[
{t:"1. Vínculos, Estabilidade Geométrica e DCL",
svg:S.txt(16,20,"OS 3 TIPOS DE APOIO NO PLANO (SÜSSEKIND VOL. 1 / MARTHA CAP. 2)",'#38bdf8',11,'start',700)+S.sup(130,98,'rolete')+S.arr(130,152,130,126,'#f59e0b')+S.txt(130,52,"1º Gênero (Rolete)")+S.txt(130,68,"Trava 1 direção → 1 seta (R_y)",'#94a3b8',10.5)+S.sup(360,98,'pino')+S.arr(360,152,360,122,'#f59e0b')+S.arr(314,98,346,98,'#38bdf8')+S.txt(360,52,"2º Gênero (Pino)")+S.txt(360,68,"Trava X e Y → 2 setas (R_x, R_y)",'#94a3b8',10.5)+S.sup(575,102,'engaste')+S.ln(575,102,645,102,'#e6edf7',5)+S.mom(558,102,-1)+S.txt(605,52,"3º Gênero (Engaste)")+S.txt(605,68,"Trava X, Y e giro → 3 reações",'#94a3b8',10.5),
b:`<p>Uma barra solta no plano pode se mexer de <b>3 jeitos</b>: andar para os lados (Δ_x), subir/descer (Δ_y) e girar (θ_z). Os <b>apoios</b> servem para travar esses movimentos — e cada movimento travado gera uma <b>reação de apoio</b>. Como a Estática plana só nos dá <b>3 equações</b> (ΣF_x=0, ΣF_y=0, ΣM=0), comparamos o total de reações <b>r</b> com 3:</p>
<div class="concept-box"><b>1. Classificação Estática (1 barra sem rótulas internas):</b><br>• <b>Hipostática (r &lt; 3):</b> faltam travas; a barra vira mecanismo e cai ou desliza.<br>• <b>Isostática (r = 3, bem vinculados):</b> 3 incógnitas para 3 equações. Resolve-se só pela Estática.<br>• <b>Hiperestática (r &gt; 3):</b> sobram travas (grau g = r − 3). Exige compatibilidade de deformações (Mód. 5).</div>
<p><b>Como verificar a Estabilidade Geométrica na prática?</b> Contar r ≥ 3 não basta — você precisa fazer <b>2 testes visuais</b> prolongando as setas de reação:</p>
<svg class="minisvg" viewBox="0 0 720 152" role="img" aria-label="Dois testes visuais de estabilidade geométrica">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">OS 2 TESTES VISUAIS DE ESTABILIDADE GEOMÉTRICA (QUANDO r ≥ 3 FALHA!)</text>
<rect x="16" y="28" width="332" height="114" rx="8" fill="#172033" stroke="#25324b"/>
<text x="182" y="46" fill="#f43f5e" font-size="11" font-weight="700" text-anchor="middle">Teste 1: Todas as setas PARALELAS → Instável!</text>
<line x1="60" y1="84" x2="300" y2="84" stroke="#e6edf7" stroke-width="4.5"/>
<line x1="90" y1="118" x2="90" y2="90" stroke="#f59e0b" stroke-width="2.2"/><polygon points="90,88 86,95 94,95" fill="#f59e0b"/>
<line x1="180" y1="118" x2="180" y2="90" stroke="#f59e0b" stroke-width="2.2"/><polygon points="180,88 176,95 184,95" fill="#f59e0b"/>
<line x1="270" y1="118" x2="270" y2="90" stroke="#f59e0b" stroke-width="2.2"/><polygon points="270,88 266,95 274,95" fill="#f59e0b"/>
<line x1="298" y1="68" x2="332" y2="68" stroke="#f43f5e" stroke-width="2" stroke-dasharray="4 2"/><polygon points="335,68 328,64 328,72" fill="#f43f5e"/>
<text x="182" y="134" fill="#cbd5e1" font-size="10.2" text-anchor="middle">3 roletes (r = 3), mas ninguém segura na horizontal → desliza!</text>
<rect x="372" y="28" width="332" height="114" rx="8" fill="#172033" stroke="#25324b"/>
<text x="538" y="46" fill="#f43f5e" font-size="11" font-weight="700" text-anchor="middle">Teste 2: Todas CONCORRENTES num ponto O → Instável!</text>
<line x1="425" y1="96" x2="650" y2="96" stroke="#e6edf7" stroke-width="4.5"/>
<line x1="455" y1="96" x2="538" y2="62" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="538" y1="120" x2="538" y2="62" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
<line x1="620" y1="96" x2="538" y2="62" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
<circle cx="538" cy="62" r="4.5" fill="#f43f5e"/>
<text x="556" y="65" fill="#f43f5e" font-size="10.5" font-weight="700">Ponto O</text>
<text x="538" y="134" fill="#cbd5e1" font-size="10.2" text-anchor="middle">Linhas cruzam em O → braço = 0 → gira livre em torno de O!</text>
</svg>
<p><b>Como desenhar um DCL (Diagrama de Corpo Livre) do zero?</b> É um desenho em 2 passos: você <b>apaga os apoios físicos</b> deixando a viga "flutuando" sozinha e <b>troca cada apoio pelas setas</b> das reações que ele gera:</p>
<svg class="minisvg" viewBox="0 0 720 152" role="img" aria-label="Como desenhar o DCL: Antes e Depois">
<text x="16" y="18" fill="#22c55e" font-size="11" font-weight="700">COMO MONTAR O DCL NO CADERNO: ANTES (APOIOS) → DEPOIS (SETAS DE REAÇÃO)</text>
<rect x="16" y="28" width="316" height="114" rx="8" fill="#172033" stroke="#25324b"/>
<text x="174" y="45" fill="#94a3b8" font-size="10.5" font-weight="700" text-anchor="middle">1. ESTRUTURA REAL (com apoios)</text>
<line x1="60" y1="88" x2="285" y2="88" stroke="#e6edf7" stroke-width="5"/>
<polygon points="60,88 50,106 70,106" fill="none" stroke="#22c55e" stroke-width="2"/><line x1="46" y1="106" x2="74" y2="106" stroke="#22c55e" stroke-width="2"/>
<polygon points="285,88 275,104 295,104" fill="none" stroke="#22c55e" stroke-width="2"/><circle cx="280" cy="108" r="3" fill="none" stroke="#22c55e" stroke-width="1.5"/><circle cx="290" cy="108" r="3" fill="none" stroke="#22c55e" stroke-width="1.5"/>
<line x1="172" y1="54" x2="172" y2="82" stroke="#f59e0b" stroke-width="2.4"/><polygon points="172,85 168,77 176,77" fill="#f59e0b"/><text x="184" y="66" fill="#f59e0b" font-size="10.5" font-weight="700">P</text>
<text x="358" y="92" fill="#38bdf8" font-size="20" font-weight="700" text-anchor="middle">⇒</text>
<rect x="386" y="28" width="318" height="114" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="545" y="45" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">2. DCL (apague os apoios e ponha setas!)</text>
<line x1="445" y1="88" x2="660" y2="88" stroke="#e6edf7" stroke-width="5"/>
<line x1="408" y1="88" x2="439" y2="88" stroke="#38bdf8" stroke-width="2.2"/><polygon points="442,88 434,84 434,92" fill="#38bdf8"/><text x="415" y="81" fill="#38bdf8" font-size="10.5" font-weight="700">Ax</text>
<line x1="445" y1="124" x2="445" y2="95" stroke="#22c55e" stroke-width="2.2"/><polygon points="445,92 441,100 449,100" fill="#22c55e"/><text x="445" y="136" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">Ay</text>
<line x1="660" y1="124" x2="660" y2="95" stroke="#22c55e" stroke-width="2.2"/><polygon points="660,92 656,100 664,100" fill="#22c55e"/><text x="660" y="136" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">By</text>
<line x1="552" y1="54" x2="552" y2="82" stroke="#f59e0b" stroke-width="2.4"/><polygon points="552,85 548,77 556,77" fill="#f59e0b"/><text x="564" y="66" fill="#f59e0b" font-size="10.5" font-weight="700">P</text>
</svg>
<span class="ref-tag">Ref.: Süssekind Vol. 1 Cap. 1 • Martha Cap. 2 (Seções 2.5–2.6)</span>`,
f:["Rolete (1º gênero): impede 1 translação ⇒ 1 seta ⊥ ao apoio","Pino (2º gênero): impede Δ_x e Δ_y ⇒ 2 setas (A_x e A_y)","Engaste (3º gênero): impede Δ_x, Δ_y e θ_z ⇒ 3 reações (A_x, A_y e M_A)","Grau hiperestático (sem rótulas): g = r − 3"],
s:["Some o total de reações (r): 1 por rolete, 2 por pino, 3 por engaste.","Aplique os 2 testes visuais: confirme que as setas NÃO são todas paralelas e NÃO se cruzam todas em um único ponto O.","Monte o DCL no caderno: desenhe só a barra solta, mantenha as cargas externas e troque os apoios pelas setas de reação."],
tr:"Ter r = 3 NÃO garante estabilidade! Três roletes paralelos somam r = 3, mas falham no Teste 1 porque não existe nenhuma reação horizontal para impedir a viga de escorregar.",
en:"Uma viga contínua possui um Pino em A e dois Roletes em B e C. Classifique-a estaticamente e monte o DCL para (a) a viga completa e (b) se retirarmos o Pino em A.",
exSvg:`<g data-step="0">
<text x="16" y="20" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 1 — CLASSIFICAÇÃO ESTÁTICA E DCL (AVANCE OS PASSOS ABAIXO)</text>
<line x1="72" y1="100" x2="340" y2="100" stroke="#e6edf7" stroke-width="5"/>
<text x="206" y="48" fill="#cbd5e1" font-size="11" font-weight="700" text-anchor="middle">(a) Viga Completa: Pino A + Roletes B e C</text>
<g data-hide-from="2">${S.sup(72,100,'pino')+S.sup(206,100,'rolete')+S.sup(340,100,'rolete')}</g>
<text x="72" y="84" fill="#94a3b8" font-size="10.5" text-anchor="middle">A</text><text x="206" y="84" fill="#94a3b8" font-size="10.5" text-anchor="middle">B</text><text x="340" y="84" fill="#94a3b8" font-size="10.5" text-anchor="middle">C</text>
<line x1="420" y1="100" x2="675" y2="100" stroke="#e6edf7" stroke-width="5"/>
<text x="548" y="48" fill="#cbd5e1" font-size="11" font-weight="700" text-anchor="middle">(b) Sem o Pino A: apenas B e C</text>
${S.sup(548,100,'rolete')+S.sup(675,100,'rolete')}
<text x="548" y="84" fill="#94a3b8" font-size="10.5" text-anchor="middle">B</text><text x="675" y="84" fill="#94a3b8" font-size="10.5" text-anchor="middle">C</text>
</g>
<g data-step="1" data-hide-from="2">
<text x="72" y="144" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">2 reações</text>
<text x="206" y="144" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">1 reação</text>
<text x="340" y="144" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">1 reação</text>
</g>
<g data-step="1">
<text x="206" y="176" fill="#f59e0b" font-size="11" font-weight="700" text-anchor="middle">r = 2 + 1 + 1 = 4 (&gt; 3)</text>
</g>
<g data-step="2">
${S.arr(26,100,66,100,'#38bdf8',2.2)+S.arr(72,146,72,107,'#22c55e',2.2)+S.arr(206,146,206,107,'#22c55e',2.2)+S.arr(340,146,340,107,'#22c55e',2.2)}
<text x="42" y="90" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">Ax</text>
<text x="72" y="159" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">Ay</text>
<text x="206" y="159" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">By</text>
<text x="340" y="159" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">Cy</text>
<text x="206" y="204" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">DCL montado: g = 4 − 3 = 1 (Hiperestática)</text>
</g>
<g data-step="3">
${S.arr(430,78,496,78,'#f43f5e',2.4)}
<text x="463" y="69" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">Desliza livre!</text>
<text x="548" y="176" fill="#f43f5e" font-size="11" font-weight="700" text-anchor="middle">r = 2 (&lt; 3) e paralelas</text>
<text x="548" y="204" fill="#f43f5e" font-size="10.8" font-weight="700" text-anchor="middle">Hipostática (mecanismo instável)</text>
</g>`,
exSteps:[
{hd:"Contar as reações de apoio em (a)",why:"Essa soma mede quantas incógnitas temos para comparar com as 3 equações da Estática.",eq:"Pino A (2) + Rolete B (1) + Rolete C (1) ⇒ r = 4 reações",phys:"Como r = 4 é maior que 3, temos 1 vínculo excedente (g = 4 − 3 = 1)."},
{hd:"Montar o DCL e testar estabilidade de (a)",why:"Substituímos os desenhos dos apoios por setas para enxergar se todas são paralelas ou concorrentes.",eq:"Setas no DCL: A_x (→), A_y (↑), B_y (↑), C_y (↑) ⇒ NÃO são todas paralelas nem concorrentes",phys:"A viga está bem travada nas duas direções e contra rotação: é <b>Hiperestática de grau 1</b>."},
{hd:"Analisar o caso (b) sem o Pino em A",why:"Testamos o que acontece quando removemos o único apoio que travava a direção horizontal.",eq:"Restam apenas Rolete B (1) + Rolete C (1) ⇒ r = 2 (&lt; 3)",phys:"Sem A_x, qualquer empurrão lateral faz a viga escorregar livremente: é <b>Hipostática (instável)</b>."}
]},
{t:"2. Equilíbrio 2D, Escolha do Polo e Prova Real",
svg:S.txt(16,20,"DCL E ESTRATÉGIA DO POLO: ZERAR 2 INCÓGNITAS DE UMA VEZ",'#38bdf8',11,'start',700)+S.ln(110,98,610,98,'#e6edf7',5)+S.arr(110,145,110,104,'#22c55e')+S.txt(110,160,"A_y (↑)",'#22c55e')+S.arr(65,98,104,98,'#22c55e')+S.txt(56,102,"A_x",'#22c55e',11,'end')+S.arr(610,145,610,104,'#22c55e')+S.txt(610,160,"B_y (↑)",'#22c55e')+S.arr(280,45,280,93,'#f59e0b')+S.txt(280,38,"P (braço a)",'#f59e0b')+`<circle cx="110" cy="98" r="10" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="3 2"/>`+S.txt(360,136,"Polo em A zera A_x e A_y (braço = 0) → ΣM_A = 0 isola B_y direto!",'#94a3b8'),
b:`<p>Com o DCL desenhado, usamos as <b>3 Equações de Equilíbrio</b> (ΣF_x = 0, ΣF_y = 0, ΣM = 0) para descobrir quanto cada apoio está carregando. A ordem em que você aplica as equações define se a conta sai em 3 linhas ou vira um sistema chato.</p>
<div class="concept-box"><b>Por que escolher o Polo de Momentos no Pino A?</b><br>• Momento é <b>Força × Braço</b>. Se a força passa exatamente pelo ponto escolhido como polo, o braço dela é <b>zero</b>.<br>• Como A_x e A_y passam pelo pino A, fazer <b>ΣM_A = 0</b> apaga os dois da conta e deixa só B_y para isolar!<br>• <b>Sinal de saída:</b> se uma reação der negativa (ex: B_y = −5 kN), você não errou — significa apenas que o apoio está puxando a viga no sentido contrário da seta que você desenhou.</div>
<span class="ref-tag">Ref.: Süssekind Vol. 1 Cap. 2 • Hibbeler Estática Cap. 5</span>`,
f:["ΣF_x = 0 (equilíbrio horizontal) | ΣF_y = 0 (equilíbrio vertical)","ΣM_A = 0 (soma dos momentos no polo A = 0, anti-horário +)","Carga uniforme q em vão L: resultante Q = q·L no centro (L/2)","Prova real: ΣM_B = 0 precisa zerar (0,00)"],
s:["Desenhe o DCL da barra trocando os apoios pelas setas A_x, A_y e B_y (arbitre ↑ e →).","Substitua cada carga distribuída por sua resultante Q = área do carregamento, posicionada no centro de gravidade (só para esta etapa!).","Aplique ΣM_A = 0 no pino para isolar B_y; depois use ΣF_y = 0 para achar A_y e ΣF_x = 0 para A_x.","Faça a prova real calculando ΣM_B = 0: se der 0,00, suas reações estão 100% certas."],
tr:"Usar a resultante equivalente Q da carga distribuída para traçar V(x) e M(x)! Q só serve para achar reações externas; dentro da viga a carga continua distribuída.",
en:"Viga biapoiada AB (L = 6 m) com carga pontual P = 24 kN em x = 2 m e carga uniforme q = 4 kN/m em todo o vão. Calcule A_x, A_y e B_y e faça a prova real.",
exSvg:`<g data-step="0">
<text x="16" y="20" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 2 — CÁLCULO DE REAÇÕES (L = 6 m, P = 24 kN, q = 4 kN/m)</text>
${S.qLoad(110,610,116,4)}
${S.arr(277,48,277,110,'#f59e0b',2.6)+S.txt(235,41,'P = 24 kN (x=2m)','#f59e0b',10.5)}
${S.ln(110,116,610,116,'#e6edf7',5.5)}
<g data-hide-from="1">${S.sup(110,116,'pino')+S.sup(610,116,'rolete')}</g>
${S.dim(110,277,214,'a = 2 m')+S.dim(277,610,214,'4 m (L total = 6 m)')}
</g>
<g data-step="1">
${S.arr(64,116,104,116,'#38bdf8',2.2)+S.txt(76,106,'Ax = 0','#38bdf8',10.2)}
${S.arr(110,156,110,122,'#22c55e',2.2)}
${S.arr(610,156,610,122,'#22c55e',2.2)}
${S.arr(360,48,360,110,'#c084fc',2.6)+S.txt(410,41,'Q = 24 kN (x=3m)','#c084fc',10.5)}
</g>
<g data-step="1" data-hide-from="3">
<text x="110" y="170" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">Ay</text>
</g>
<g data-step="1" data-hide-from="2">
<text x="610" y="170" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">By</text>
</g>
<g data-step="2">
<circle cx="110" cy="116" r="11" fill="none" stroke="#fde68a" stroke-width="2.2" stroke-dasharray="3 2"/>
<text x="196" y="138" fill="#fde68a" font-size="10.2" font-weight="700" text-anchor="start">← Polo A (zera Ax, Ay)</text>
<text x="610" y="170" fill="#22c55e" font-size="11" font-weight="700" text-anchor="middle">By = 20 kN ↑</text>
</g>
<g data-step="3">
<text x="110" y="170" fill="#22c55e" font-size="11" font-weight="700" text-anchor="middle">Ay = 28 kN ↑</text>
<text x="360" y="191" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">Prova real (ΣM_B): −28(6) + 24(4) + 24(3) = 0,00 ✓</text>
</g>`,
exSteps:[
{hd:"Montar o DCL e trocar q pela resultante Q",why:"Para calcular reações externas, podemos concentrar a carga uniforme q no centro do vão para facilitar o braço de alavanca.",eq:"Q = q·L = 4 × 6 = <b>24 kN</b> (aplicada no centro, em x = 3 m) | ΣF_x = 0 ⇒ <b>A_x = 0</b>",phys:"A viga recebe 24 kN de P + 24 kN de q = <b>48 kN totais para baixo</b>, e não há empuxo horizontal."},
{hd:"Fazer ΣM_A = 0 escolhendo o Polo em A",why:"Essa equação zera A_x e A_y (braço = 0) e deixa apenas B_y como incógnita.",eq:"B_y·(6) − 24·(2) − 24·(3) = 0 ⇒ 6·B_y = 48 + 72 = 120 ⇒ <b>B_y = +20 kN</b>",phys:"Sinal positivo confirma que o rolete B empurra a viga <b>para cima (↑)</b> com 20 kN."},
{hd:"Fechar A_y por ΣF_y = 0 e fazer a Prova Real em B",why:"ΣF_y = 0 encontra a reação restante; ΣM_B = 0 confirma que não houve erro de conta.",eq:"A_y + 20 − 24 − 24 = 0 ⇒ <b>A_y = +28 kN (↑)</b><br>Prova real (ΣM_B): −28·(6) + 24·(4) + 24·(3) = −168 + 96 + 72 = <b>0,00 ✓</b>",phys:"Apoio A carrega mais (28 kN > 20 kN) porque a carga pontual P = 24 kN está mais perto de A (a 2 m) do que de B (a 4 m)."}
]},
{t:"3. Esforços Internos (N, V, M) e Relações Diferenciais",
svg:S.txt(16,20,"CONVENÇÃO POSITIVA NO CORTE (MÉTODO DAS SEÇÕES — MARTHA CAP. 3)",'#38bdf8',11,'start',700)+`<rect x="90" y="68" width="205" height="34" fill="rgba(56,189,248,.12)" stroke="#e6edf7" stroke-width="2"/>`+S.txt(192,89,"Trecho Esquerdo",'#94a3b8')+S.arr(295,85,342,85,'#22c55e')+S.txt(348,78,"+N",'#22c55e')+S.arr(295,102,295,140,'#38bdf8')+S.txt(312,140,"+V (↓)",'#38bdf8')+S.mom(295,62,-1,'#f59e0b')+`<rect x="425" y="68" width="205" height="34" fill="rgba(56,189,248,.12)" stroke="#e6edf7" stroke-width="2"/>`+S.txt(527,89,"Trecho Direito",'#94a3b8')+S.arr(425,85,378,85,'#22c55e')+S.txt(372,78,"+N",'#22c55e',11,'end')+S.arr(425,68,425,30,'#38bdf8')+S.txt(442,38,"+V (↑)",'#38bdf8')+S.mom(425,62,1,'#f59e0b')+S.txt(360,164,"+M traciona a fibra INFERIOR (diagrama desenhado do lado tracionado)",'#f59e0b'),
b:`<p>Achar as reações garante que a viga não cai do apoio — mas ainda não diz se ela <b>quebra no meio</b>. Para saber o que acontece dentro da barra, fazemos um <b>corte imaginário na seção x</b> e olhamos para o equilíbrio de apenas um dos lados. Ali aparecem os 3 esforços internos:</p>
<div class="concept-box"><b>O que cada esforço faz na barra e sua relação diferencial:</b><br>• <b>Normal N:</b> estica (+ Tração) ou esmaga (− Compressão) ao longo do eixo.<br>• <b>Cortante V (dV/dx = −q):</b> tenta "tesourar" a seção verticalmente. Sua inclinação é −q.<br>• <b>Momento Fletor M (dM/dx = V):</b> enverga a viga. <b>+M</b> curva em "sorriso" (traciona embaixo); <b>−M</b> curva em "triste" (traciona em cima). <b>Onde V(x) = 0, o momento M atinge um pico!</b></div>
<span class="ref-tag">Ref.: Martha Cap. 3 (Seção 3.2) • Süssekind Vol. 1 Cap. 1</span>`,
f:["dV / dx = −q(x) | ΔV = −∫ q(x) dx","dM / dx = V(x) | ΔM = ∫ V(x) dx (Área de V)","Onde V(x) = 0 ⇒ pico local de M(x)"],
s:["Marque as singularidades (apoios, cargas pontuais P, momentos M_0 e início/fim de q). Cada intervalo entre elas é um trecho.","Faça um corte a uma distância x da origem e isole o lado com menos forças (geralmente a esquerda).","Some as forças verticais para achar V(x) e os momentos no próprio corte x para achar M(x)."],
tr:"Confundir o sinal de V e M ao olhar pela direita: na face direita, +V aponta para CIMA e +M gira no sentido HORÁRIO (sempre mantendo a fibra inferior tracionada).",
en:"Na viga do Exemplo 2 (A_y = 28 kN, q = 4 kN/m, P = 24 kN em x = 2 m), faça um corte no Trecho 1 (0 &lt; x &lt; 2 m) e encontre V(x), M(x) e seus valores em x = 2⁻ m.",
exSvg:`<g data-step="0">
<text x="16" y="20" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 3 — MÉTODO DAS SEÇÕES NO TRECHO 1 (0 &lt; x &lt; 2 m)</text>
<g data-hide-from="1">${S.qLoad(95,625,118,4)+S.arr(272,48,272,112,'#f59e0b',2.6)+S.txt(272,40,'P = 24 kN (x=2m)','#f59e0b',10.5)+S.ln(215,118,625,118,'#e6edf7',5.5)+S.arr(625,160,625,124,'#22c55e',2.2)+S.txt(625,174,'By = 20 kN','#22c55e',10.5)}</g>
${S.ln(95,118,215,118,'#e6edf7',5.5)+S.arr(95,160,95,124,'#22c55e',2.2)+S.txt(95,174,'Ay = 28 kN','#22c55e',10.5)}
</g>
<g data-step="1">
${S.qLoad(95,215,118,4)}
<line x1="215" y1="54" x2="215" y2="176" stroke="#f43f5e" stroke-width="2.4" stroke-dasharray="6 4"/>
<text x="215" y="194" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">Corte em x (lado direito descartado)</text>
${S.dim(95,215,214,'distância x')}
</g>
<g data-step="2">
${S.arr(155,54,155,86,'#c084fc',2.2)+S.txt(155,46,'q·x = 4x (braço x/2)','#c084fc',10.2)}
${S.arr(215,122,215,158,'#38bdf8',2.4)+S.txt(230,152,'+V(x)','#38bdf8',10.5,'start')}
${S.mom(215,96,-1,'#f59e0b')+S.txt(234,84,'+M(x)','#f59e0b',10.5,'start')}
</g>
<g data-step="3">
<rect x="330" y="64" width="356" height="98" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="508" y="90" fill="#38bdf8" font-size="11.5" font-weight="700" text-anchor="middle">V(x) = 28 − 4x ⇒ V(2⁻) = +20 kN</text>
<text x="508" y="118" fill="#f59e0b" font-size="11.5" font-weight="700" text-anchor="middle">M(x) = 28x − 2x² ⇒ M(2) = +48 kN·m</text>
<text x="508" y="146" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">M &gt; 0: viga enverga p/ baixo (tração inferior)</text>
</g>`,
exSteps:[
{hd:"Escolher o corte em x e descartar o lado direito",why:"Cortando antes de P = 24 kN (0 &lt; x &lt; 2 m), a força P ainda não entrou na barra — sobram apenas A_y e o pedaço de carga distribuída q·x.",eq:"Intervalo do Trecho 1: 0 &lt; x &lt; 2 m (olhando pela esquerda)",phys:"Tudo que está à direita do corte é substituído pelos esforços internos +V(x) e +M(x) na face cortada."},
{hd:"Calcular V(x) pelo equilíbrio vertical do pedaço cortado",why:"A equação ΣF_y = 0 no trecho esquerdo soma todas as forças verticais para achar o cortante.",eq:"A_y − q·x − V(x) = 0 ⇒ <b>V(x) = 28 − 4x</b><br>Em x = 2⁻ m: V(2⁻) = 28 − 4(2) = <b>+20 kN</b>",phys:"O cortante começa em +28 kN no apoio A e cai linearmente 4 kN a cada metro até chegar em +20 kN logo antes de P."},
{hd:"Calcular M(x) tomando momento na própria seção cortada x",why:"Tomar ΣM no ponto do corte zera o braço de V(x) e isola M(x) diretamente.",eq:"M(x) = A_y·x − (q·x)·(x/2) = <b>28x − 2x²</b><br>Em x = 2 m: M(2) = 28(2) − 2(2²) = 56 − 8 = <b>+48 kN·m</b>",phys:"O valor +48 kN·m (positivo) indica que em x = 2 m a viga traciona fortemente a <b>fibra inferior</b> e comprime a superior."}
]},
{t:"4. Carga Pontual, Uniforme e Método das Áreas",
svg:S.txt(16,20,"HIERARQUIA DE GRAUS (q → V → M) E MÉTODO DAS ÁREAS",'#38bdf8',11,'start',700)+`<rect x="50" y="40" width="190" height="110" rx="8" fill="#172033" stroke="#25324b"/>`+S.txt(145,62,"Carga Pontual (P)",'#f59e0b')+S.txt(145,86,"V: Constante (degrau −P)")+S.txt(145,108,"M: Linear (bico)")+S.txt(145,134,"Meio: Mmax = PL/4",'#22c55e')+`<rect x="265" y="40" width="190" height="110" rx="8" fill="#172033" stroke="#25324b"/>`+S.txt(360,62,"Uniforme (q)",'#38bdf8')+S.txt(360,86,"V: Linear (inclinado −q)")+S.txt(360,108,"M: Parábola 2º grau")+S.txt(360,134,"Biap.: Mmax = qL²/8",'#22c55e')+`<rect x="480" y="40" width="190" height="110" rx="8" fill="#172033" stroke="#25324b"/>`+S.txt(575,62,"Método das Áreas",'#c084fc')+S.txt(575,86,"ΔM = Área de V(x)")+S.txt(575,108,"V > 0 ⇒ M cresce")+S.txt(575,134,"V = 0 ⇒ x₀ = V_esq/q",'#f59e0b'),
b:`<p>Integrar graficamente economiza metade do tempo na prova. Como <b>ΔM = Área do diagrama V(x)</b>, você desenha o diagrama de momento M(x) apenas somando áreas de retângulos e triângulos de V(x), sem precisar montar dezenas de equações por trecho.</p>
<div class="concept-box"><b>Como saber a forma da curva em cada trecho:</b><br>• <b>Sem carga distribuída (q = 0):</b> V é horizontal (0º grau) e M é reta inclinada (1º grau).<br>• <b>Carga uniforme (q constante):</b> V é reta inclinada (cai −q por metro) e M é <b>parábola do 2º grau</b> com a barriga voltada para baixo.<br>• <b>Ponto crítico:</b> sempre que V cruzar o eixo zero em x_0 = V_esq / q, o momento M atinge o pico máximo!</div>
<span class="ref-tag">Ref.: Süssekind Vol. 1 Cap. 2 • Beer & Johnston</span>`,
f:["P no centro: M_max = P·L / 4 | P excêntrica: M_max = P·a·b / L","q uniforme em biapoiada: M_max = q·L² / 8","Ponto de cortante nulo (V = 0): x_0 = V_esq / q"],
s:["Calcule as reações A_y e B_y.","Desenhe V(x) andando da esquerda para a direita: suba nas reações ↑, desça degraus −P e desça em rampa −q·Δx.","Ache onde V(x) = 0 usando x_0 = V_esq / q.","Calcule a área de V(x) em cada trecho para montar M(x) e confira se fecha em M(L) = 0."],
tr:"Esquecer de calcular x_0 = V_esq / q quando o cortante cruza o zero no meio de uma carga distribuída — o pico máximo da parábola fica exatamente nesse x_0!",
en:"Viga biapoiada L = 8 m com carga uniforme q = 6 kN/m. Ache V_max, o ponto x_0 (onde V = 0) e M_max usando o Método das Áreas.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 4 — MÉTODO DAS ÁREAS (L = 8 m, q = 6 kN/m)</text>
${S.qLoad(90,630,62,6)+S.ln(90,62,630,62,'#e6edf7',4)+S.sup(90,62,'pino')+S.sup(630,62,'rolete')}
</g>
<g data-step="1">
<text x="90" y="98" fill="#22c55e" font-size="10.2" font-weight="700" text-anchor="middle">RA = 24 kN</text>
<text x="630" y="98" fill="#22c55e" font-size="10.2" font-weight="700" text-anchor="middle">RB = 24 kN</text>
</g>
<g data-step="2">
<text x="16" y="126" fill="#38bdf8" font-size="10.2" font-weight="700">V(x)</text>
${S.ln(90,132,630,132,'#475569',1.2,'4 3')}
<polygon points="90,132 90,110 360,132" fill="rgba(56,189,248,.22)" stroke="#38bdf8" stroke-width="2"/>
<polygon points="360,132 630,154 630,132" fill="rgba(56,189,248,.12)" stroke="#38bdf8" stroke-width="2"/>
<circle cx="360" cy="132" r="4" fill="#fde68a"/>
<text x="200" y="125" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="middle">Área + = +48</text>
<text x="360" y="116" fill="#fde68a" font-size="10" font-weight="700" text-anchor="middle">x₀ = 4 m (V=0)</text>
</g>
<g data-step="3">
<text x="16" y="180" fill="#f59e0b" font-size="10.2" font-weight="700">M(x)</text>
${S.ln(90,174,630,174,'#475569',1.2,'4 3')}
<path d="M90,174 Q360,224 630,174" fill="rgba(245,158,11,.18)" stroke="#f59e0b" stroke-width="2.5"/>
<text x="360" y="218" fill="#f59e0b" font-size="10.8" font-weight="700" text-anchor="middle">M_max = +48 kN·m (parábola p/ baixo)</text>
</g>`,
exSteps:[
{hd:"Achar as reações por simetria",why:"Como a carga q = 6 kN/m é igual no vão inteiro, cada apoio divide exatamente metade da carga total.",eq:"Q = q·L = 6 × 8 = 48 kN ⇒ <b>R_A = R_B = 24 kN (↑)</b>",phys:"Os dois apoios recebem 24 kN cada; portanto o cortante já começa saltando para +24 kN em A."},
{hd:"Traçar V(x) e achar onde V cruza o zero (x_0)",why:"A fórmula x_0 = V_esq / q mede quantos metros a carga q precisa para zerar o cortante inicial.",eq:"V(0) = +24 kN → desce 6 kN/m → V(8) = −24 kN<br>x_0 = V_esq / q = 24 / 6 = <b>4,0 m</b>",phys:"Em x = 4,0 m (meio do vão), o cortante muda de sinal — é exatamente aí que a viga sofre a maior flexão."},
{hd:"Somar a área do triângulo de V(x) para achar M_max",why:"Pelo Método das Áreas, a área positiva do triângulo de cortante é diretamente o salto de momento de 0 até M_max.",eq:"M_max = Área_tri = (base × altura) / 2 = (4 × 24) / 2 = <b>+48 kN·m</b><br>Conferência: q·L² / 8 = 6 × 64 / 8 = <b>+48 kN·m ✓</b>",phys:"A parábola desce até +48 kN·m no meio (máxima tração na fibra inferior) e a área negativa (−48) fecha M(8) = 0."}
]},
{t:"5. Carga Distribuída Triangular (0 → q_tri)",
svg:S.txt(16,20,"CARGA TRIANGULAR (0 → q_tri): BARICENTRO EM 2L/3 E PICO EM L/√3",'#c084fc',11,'start',700)+S.qTri(90,410,108,'q')+S.ln(90,110,410,110,'#e6edf7',5)+S.arr(303,42,303,104,'#f59e0b')+S.txt(303,35,"Q = qL/2 (a 2L/3 de A)",'#f59e0b')+S.txt(90,132,"RA = qL/6",'#22c55e')+S.txt(410,132,"RB = qL/3",'#22c55e')+S.txt(570,76,"V(x): 2º grau (parábola)",'#38bdf8')+S.txt(570,100,"M(x): 3º grau (cúbica)",'#f59e0b')+S.txt(570,124,"x_max = L/√3 ≈ 0,577L",'#22c55e'),
b:`<p>Quando a carga cresce linearmente de 0 até q_tri (1º grau), cada integração sobe um grau na curva: <b>q(x) é reta (1º grau) → V(x) é parábola (2º grau) → M(x) é cúbica (3º grau)</b>.</p>
<div class="concept-box"><b>Por que o apoio do lado alto carrega o dobro (R_B = 2·R_A)?</b><br>A área do triângulo de carga vale Q = q_tri·L/2 e seu centro de gravidade fica a <b>2L/3 da ponta zero</b> (ou 1/3 do lado alto). Como Q está duas vezes mais perto de B do que de A, o apoio B segura 2/3 da carga (qL/3) e o apoio A segura apenas 1/3 (qL/6).</div>
<span class="ref-tag">Ref.: Süssekind Vol. 1 Cap. 2 (Seção 2.3)</span>`,
f:["Resultante: Q = q_tri·L / 2 (a 2L/3 da ponta zero)","R_A = q_tri·L / 6 | R_B = q_tri·L / 3","V(x) = R_A − q_tri·x² / (2L) | M(x) = R_A·x − q_tri·x³ / (6L)","x_max = L / √3 ≈ 0,5774·L | M_max = q_tri·L² / (9·√3)"],
s:["Calcule Q = q_tri·L/2 e posicione em 2L/3 da ponta zero para achar R_A e R_B.","Use semelhança de triângulos q(x) = (q_tri/L)·x para montar V(x).","Iguale V(x) = 0 para encontrar x_max = L/√3 e substitua em M(x)."],
tr:"Achar que M_max ocorre no meio (L/2) ou no baricentro da carga (2L/3) — ele ocorre exatamente em x = L/√3 ≈ 0,577·L!",
en:"Viga biapoiada L = 6 m com carga triangular de 0 em A até q_tri = 12 kN/m em B. Ache R_A, R_B, x_max e M_max.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#c084fc" font-size="11" font-weight="700">EXEMPLO 5 — CARGA TRIANGULAR (L = 6 m, 0 → 12 kN/m)</text>
${S.qTri(90,610,88,12)+S.ln(90,88,610,88,'#e6edf7',5)+S.sup(90,88,'pino')+S.sup(610,88,'rolete')}
<text x="350" y="106" fill="#94a3b8" font-size="10" text-anchor="middle">L = 6 m</text>
</g>
<g data-step="1">
${S.arr(437,38,437,83,'#f59e0b',2.5)+S.txt(437,31,'Q = 36 kN (x = 2L/3 = 4 m)','#f59e0b',10.2)}
<text x="90" y="126" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">RA = 12 kN</text>
<text x="610" y="126" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">RB = 24 kN</text>
</g>
<g data-step="2">
<line x1="390" y1="88" x2="390" y2="210" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="4 3"/>
<circle cx="390" cy="88" r="4" fill="#38bdf8"/>
<text x="390" y="142" fill="#38bdf8" font-size="10.5" font-weight="700" text-anchor="middle">V = 0 em x_max = 3,46 m</text>
</g>
<g data-step="3">
<text x="16" y="168" fill="#f59e0b" font-size="10.2" font-weight="700">M(x)</text>
${S.ln(90,162,610,162,'#475569',1.2,'4 3')}
<path d="M90,162 Q390,224 610,162" fill="rgba(245,158,11,.16)" stroke="#f59e0b" stroke-width="2.4"/>
<text x="390" y="216" fill="#f59e0b" font-size="10.8" font-weight="700" text-anchor="middle">M_max = +27,71 kN·m</text>
</g>`,
exSteps:[
{hd:"Achar a resultante Q no baricentro e as reações R_A e R_B",why:"A área do triângulo dá a carga total Q, e sua posição em 2L/3 define quanto vai para cada apoio.",eq:"Q = (12 × 6)/2 = <b>36 kN</b> em x = (2/3)·6 = 4 m<br>R_A = Q/3 = <b>12 kN (↑)</b> | R_B = 2Q/3 = <b>24 kN (↑)</b>",phys:"O apoio B carrega o dobro de A porque a carga se concentra do lado direito."},
{hd:"Igualar V(x) = 0 para localizar o pico de momento",why:"Como V(x) é uma parábola, precisamos igualar V(x) = 0 para achar onde o momento para de crescer.",eq:"V(x) = 12 − (12 / 12)·x² = 12 − x² = 0 ⇒ x_max = √12 = <b>3,464 m</b> (= 6/√3)",phys:"O pico fica deslocado para a direita do centro (3,46 m > 3,0 m), mas antes do baricentro (4,0 m)."},
{hd:"Substituir x_max em M(x)",why:"A equação cúbica M(x) avaliada em x_max entrega o momento fletor máximo de dimensionamento.",eq:"M(3,464) = 12(3,464) − (12/36)(3,464)³ = 41,57 − 13,86 = <b>+27,71 kN·m</b>",phys:"Momento positivo (+27,71 kN·m) significa tração máxima na fibra inferior em x = 3,46 m."}
]},
{t:"6. Momento Concentrado Externo (M_0)",
svg:S.txt(16,20,"EFEITO DO MOMENTO CONCENTRADO M₀ (BINÁRIO PURO)",'#f43f5e',11,'start',700)+S.ln(70,72,330,72,'#e6edf7',4)+S.mom(200,72,1)+S.txt(200,45,"M₀ (horário)",'#f43f5e')+S.txt(200,104,"RA = −M₀/L | RB = +M₀/L",'#94a3b8')+S.ln(390,92,650,92,'#475569',1.5,'4 4')+`<polyline points="390,92 520,56 520,128 650,92" fill="none" stroke="#f59e0b" stroke-width="2.5"/>`+S.txt(520,38,"Salto vertical ΔM = M₀",'#f59e0b')+S.txt(520,152,"V(x) NÃO sofre salto sob M₀!",'#38bdf8'),
b:`<p>Um momento concentrado M_0 (binário) é uma torção pura no plano: ele <b>não empurra a viga para baixo nem para cima</b> (não entra em ΣF_y = 0), mas tenta girar a viga inteira. Por isso ele entra <b>puro em ΣM = 0</b>, sem multiplicar por nenhuma distância.</p>
<div class="concept-box"><b>O que M_0 faz nos diagramas (Süssekind Vol. 1):</b><br>• <b>Reações em binário:</b> um apoio empurra para baixo (−M_0/L) e o outro puxa para cima (+M_0/L) para segurar o giro.<br>• <b>Cortante V(x):</b> passa <b>reto, sem degrau</b>, pois M_0 não é força vertical.<br>• <b>Momento M(x):</b> sofre um <b>salto vertical brusco de amplitude M_0</b> exatamente no ponto de aplicação.</div>
<span class="ref-tag">Ref.: Süssekind Vol. 1 Cap. 2 (Seção 2.4)</span>`,
f:["Reações (M_0 horário): R_A = −M_0 / L (↓) | R_B = +M_0 / L (↑)","V(x_M⁻) = V(x_M⁺) (sem degrau sob M_0)","Salto em M: M(x_M⁺) − M(x_M⁻) = +M_0 (horário)"],
s:["Coloque M_0 puro (sem multiplicar por x!) na equação ΣM_A = 0.","Trace V(x) constante passando direto pelo ponto x_M.","Calcule M imediatamente antes (x_M⁻) e some/subtraia M_0 para achar M(x_M⁺)."],
tr:"Multiplicar M_0 pela distância até o apoio na equação ΣM = 0 — isso dá unidade errada (kN·m² em vez de kN·m)!",
en:"Viga biapoiada L = 6 m com momento concentrado M_0 = 30 kN·m (horário) aplicado em x = 3 m. Calcule as reações, V(x) e o salto em M(3 m).",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#f43f5e" font-size="11" font-weight="700">EXEMPLO 6 — MOMENTO CONCENTRADO (L = 6 m, M₀ = 30 kN·m horário)</text>
${S.ln(105,66,615,66,'#e6edf7',5)+S.sup(105,66,'pino')+S.sup(615,66,'rolete')+S.mom(360,66,1,'#f43f5e')}
<text x="360" y="40" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">M₀ = 30 kN·m (x = 3 m)</text>
</g>
<g data-step="1">
${S.arr(105,72,105,108,'#f43f5e',2.2)+S.txt(56,102,'Ay = −5 kN ↓','#f43f5e',10)}
${S.arr(615,108,615,74,'#22c55e',2.2)+S.txt(664,102,'By = +5 kN ↑','#22c55e',10)}
</g>
<g data-step="2">
<text x="16" y="137" fill="#38bdf8" font-size="10.2" font-weight="700">V(x)</text>
<rect x="105" y="124" width="510" height="18" fill="rgba(56,189,248,.16)" stroke="#38bdf8" stroke-width="1.8"/>
<text x="360" y="137" fill="#38bdf8" font-size="10.2" font-weight="700" text-anchor="middle">V(x) = −5 kN constante (sem salto em x = 3 m!)</text>
</g>
<g data-step="3">
<text x="16" y="192" fill="#f59e0b" font-size="10.2" font-weight="700">M(x)</text>
${S.ln(105,188,615,188,'#475569',1.2,'4 3')}
<polyline points="105,188 360,164 360,212 615,188" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
<text x="348" y="168" fill="#f43f5e" font-size="10.2" font-weight="700" text-anchor="end">M(3⁻) = −15</text>
<text x="372" y="214" fill="#22c55e" font-size="10.2" font-weight="700" text-anchor="start">M(3⁺) = +15 (Δ = +30)</text>
</g>`,
exSteps:[
{hd:"Achar o binário de reações com ΣM_A = 0 e ΣF_y = 0",why:"M_0 entra puro em ΣM_A = 0 para equilibrar o giro, e ΣF_y = 0 mostra que as duas reações têm módulos iguais e sentidos opostos.",eq:"B_y·6 − 30 = 0 ⇒ <b>B_y = +5 kN (↑)</b><br>A_y + 5 = 0 ⇒ <b>A_y = −5 kN (↓)</b>",phys:"O sinal negativo em A_y significa que o pino A segura a viga <b>puxando para baixo</b> para impedir que ela levante."},
{hd:"Traçar o cortante V(x)",why:"Como não existe força vertical no meio da viga, o cortante mantém o valor da reação inicial A_y do começo ao fim.",eq:"<b>V(x) = −5 kN</b> constante em 0 &lt; x &lt; 6 m",phys:"A viga sofre cisalhamento uniforme de −5 kN; o momento M_0 não causa nenhum degrau no cortante."},
{hd:"Calcular o salto no diagrama de Momento Fletor M(3 m)",why:"Integramos V = −5 kN até x = 3⁻ m e então somamos o salto horário (+30 kN·m).",eq:"M(3⁻) = (−5)·3 = <b>−15 kN·m</b><br>M(3⁺) = −15 + 30 = <b>+15 kN·m</b>",phys:"Antes de x = 3 m a fibra tracionada está <b>em cima (−15)</b>; logo depois do momento M_0, a curvatura inverte e traciona <b>embaixo (+15)</b>."}
]},
{t:"7. Balanços e Superposição de Diagramas (Martha Cap. 4)",
svg:S.txt(16,20,"SUPERPOSIÇÃO EM BARRAS: PENDURAR M_II SOBRE A RETA M_I",'#38bdf8',11,'start',700)+S.ln(80,86,620,86,'#475569',1.5,'4 4')+S.ln(80,86,460,48,'#94a3b8',2,'5 4')+S.ln(460,48,620,86,'#f59e0b',2.5)+`<path d="M80,86 Q270,162 460,48" fill="rgba(245,158,11,.18)" stroke="#f59e0b" stroke-width="2.5"/>`+S.ln(270,67,270,115,'#22c55e',2)+S.txt(325,98,"qL²/8 pendurado",'#22c55e')+S.txt(460,38,"M_B negativo (tração topo)",'#f43f5e'),
b:`<p>Quando uma viga tem balanço (ou vários vãos no Módulo 5), existe um atalho muito mais rápido que montar equações por trecho: a <b>Superposição de Diagramas (Martha Cap. 4)</b>.</p>
<div class="concept-box"><b>Como funciona o truque de "Pendurar a Parábola":</b><br>1. Ache os momentos nas pontas da barra (M_A e M_B). No balanço, você acha M_B direto olhando pela ponta livre, sem nem precisar das reações!<br>2. Ligue M_A até M_B com uma <b>reta tracejada (M_I)</b>.<br>3. A partir do meio dessa reta, <b>pendure para baixo</b> a flecha do diagrama biapoiado (qL²/8 para carga uniforme ou PL/4 para pontual no meio).</div>
<span class="ref-tag">Ref.: Martha Cap. 4 (Seção 4.1, Fig. 4.1–4.2)</span>`,
f:["Balanço de comprimento c: M_B = −P·c − q·c² / 2","Superposição no vão AB: M(x) = M_I (reta dos extremos) + M_II (biapoiada)"],
s:["Olhe pela ponta livre do balanço e calcule M_B diretamente (sem precisar de A_y ou B_y).","Desenhe a reta tracejada M_I ligando M_A até M_B.","No meio do vão, some a ordenada da reta M_I com +q·L²/8 (pendurado para baixo)."],
tr:"O pico máximo positivo da parábola inclinada NÃO fica em L/2 quando M_A ≠ M_B — ele continua exatamente onde V(x) = 0!",
en:"Vão AB = 4 m com q = 5 kN/m e balanço direito BC = 2 m com P = 10 kN na ponta C. Ache M_B e o momento no meio do vão M(2 m) por superposição.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 7 — SUPERPOSIÇÃO COM BALANÇO (AB = 4 m, BC = 2 m)</text>
${S.qLoad(80,450,74,5)+S.arr(635,30,635,70,'#f59e0b',2.6)+S.txt(635,24,'P = 10 kN','#f59e0b',10.5)}
${S.ln(80,74,635,74,'#e6edf7',5)+S.sup(80,74,'pino')+S.sup(450,74,'rolete')}
<text x="265" y="96" fill="#94a3b8" font-size="10" text-anchor="middle">Vão AB = 4 m</text>
<text x="542" y="96" fill="#94a3b8" font-size="10" text-anchor="middle">Balanço c = 2 m</text>
</g>
<g data-step="1">
<text x="16" y="176" fill="#f59e0b" font-size="10.2" font-weight="700">M(x)</text>
${S.ln(80,172,635,172,'#475569',1.2,'4 3')}
<line x1="450" y1="134" x2="635" y2="172" stroke="#f43f5e" stroke-width="2.4"/>
<circle cx="450" cy="134" r="4" fill="#f43f5e"/>
<text x="450" y="124" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">M_B = −20 kN·m</text>
</g>
<g data-step="2">
<line x1="80" y1="172" x2="450" y2="134" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="265" cy="153" r="3.5" fill="#cbd5e1"/>
<text x="265" y="143" fill="#cbd5e1" font-size="10" text-anchor="middle">Reta M_I(2) = −10</text>
</g>
<g data-step="3">
<path d="M80,172 Q265,192 450,134" fill="rgba(245,158,11,.18)" stroke="#f59e0b" stroke-width="2.5"/>
${S.arr(265,153,265,170,'#22c55e',2)}
<text x="358" y="212" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">Pendura +qL²/8 = +10 ⇒ M(2 m) = −10 + 10 = 0,00 kN·m!</text>
</g>`,
exSteps:[
{hd:"Achar M_B olhando direto pela ponta livre C",why:"Olhando pela direita do apoio B, só existe a força P = 10 kN na ponta — achamos M_B em uma conta sem calcular reações.",eq:"M_B = −P·c = −10 × 2 = <b>−20 kN·m</b>",phys:"O balanço puxa a ponta C para baixo e traciona a <b>fibra superior</b> sobre o apoio B (momento negativo)."},
{hd:"Traçar a reta tracejada M_I entre M_A e M_B",why:"Essa reta representa o momento no vão AB se não houvesse carga sobre ele; no meio do vão, ela vale a média dos extremos.",eq:"M_A = 0 e M_B = −20 ⇒ M_I(2 m) = (0 + (−20)) / 2 = <b>−10 kN·m</b>",phys:"Se o vão AB estivesse vazio, o peso no balanço levantaria o centro de AB com −10 kN·m."},
{hd:"Pendurar a parábola biapoiada M_II = +qL²/8 no meio",why:"Somamos o efeito da carga uniforme q = 5 kN/m sobre a reta M_I para obter o momento real em x = 2 m.",eq:"M_II(2 m) = +q·L² / 8 = +(5 × 4²) / 8 = <b>+10 kN·m</b><br>M(2 m) = M_I + M_II = −10 + 10 = <b>0,00 kN·m</b>",phys:"O balanço funcionou como contrapeso e zerou o momento no centro do vão!"}
]}
]});

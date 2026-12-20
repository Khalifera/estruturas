window.MODS = window.MODS || [];
MODS.push({id:2,tag:"MÓDULO 2",title:"Vigas Gerber, Treliças Isostáticas e Pórticos Simples",desc:"7 lições com Viga sobre Pilar, Ritter e nós rígidos",lessons:[
{t:"1. Vigas Gerber e Decomposição Estrutural",
svg:S.txt(16,20,"DECOMPOSIÇÃO GERBER: SECUNDÁRIO SOBRE PRINCIPAL (SÜSSEKIND VOL. 1)",'#38bdf8',10.8,'start',700)+S.ln(65,64,265,64,'#f59e0b',4)+S.sup(65,64,'pino')+`<circle cx="265" cy="64" r="5" fill="#0d1320" stroke="#f59e0b" stroke-width="2"/>`+S.arr(265,98,265,71,'#22c55e')+S.txt(165,48,"1º Secundário (AR)",'#f59e0b')+S.ln(325,118,645,118,'#38bdf8',4)+`<circle cx="325" cy="118" r="5" fill="#0d1320" stroke="#f59e0b" stroke-width="2"/>`+S.arr(325,80,325,110,'#f43f5e')+S.txt(385,94,"R_v invertida (↓)",'#f43f5e')+S.sup(475,118,'rolete')+S.sup(645,118,'rolete')+S.txt(500,158,"2º Principal (r = 3 + 1 rótula = 4)",'#38bdf8'),
b:`<p>Vigas Gerber são vigas contínuas onde colocamos <b>rótulas internas</b> para torná-las isostáticas. Cada rótula libera a rotação e garante <b>M_R = 0</b>, permitindo resolver 4 ou mais apoios só com a Estática (r = 3 + nº de rótulas).</p>
<div class="concept-box"><b>Como saber quem é Secundário e quem é Principal?</b><br>• <b>Teste mental:</b> corte a viga na rótula. O pedaço que <b>fica em pé sozinho</b> (ex: tem 2 apoios e um balanço) é o <b>Principal</b>.<br>• O pedaço que <b>cairia sem a rótula</b> (ex: só tem 1 pino) é o <b>Secundário</b> — ele se apoia na ponta do principal.<br>• <b>Regra de ouro:</b> resolva o <b>Secundário primeiro</b>, ache R_v na rótula (↑) e jogue essa força <b>invertida (↓)</b> na ponta do Principal!</div>
<svg class="minisvg" viewBox="0 0 720 152" role="img" aria-label="Regra de camadas na Viga Gerber: Secundário em cima, Principal embaixo">
<text x="16" y="18" fill="#22c55e" font-size="11" font-weight="700">MÉTODO DAS CAMADAS: SEPARE NA RÓTULA E INVERTA R_v (AÇÃO E REAÇÃO)</text>
<rect x="16" y="28" width="328" height="114" rx="8" fill="#172033" stroke="#f59e0b"/>
<text x="180" y="46" fill="#f59e0b" font-size="10.8" font-weight="700" text-anchor="middle">1º Resolva o SECUNDÁRIO (cairia sem a rótula)</text>
<line x1="65" y1="84" x2="285" y2="84" stroke="#f59e0b" stroke-width="4.5"/>
<polygon points="65,84 56,100 74,100" fill="none" stroke="#22c55e" stroke-width="2"/>
<circle cx="285" cy="84" r="5" fill="#0d1320" stroke="#f59e0b" stroke-width="2"/>
<line x1="285" y1="120" x2="285" y2="92" stroke="#22c55e" stroke-width="2.4"/><polygon points="285,89 281,97 289,97" fill="#22c55e"/>
<text x="285" y="133" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">R_v (↑) sustenta AR</text>
<text x="360" y="92" fill="#38bdf8" font-size="20" font-weight="700" text-anchor="middle">⇒</text>
<rect x="376" y="28" width="328" height="114" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="540" y="46" fill="#38bdf8" font-size="10.8" font-weight="700" text-anchor="middle">2º Transfira p/ o PRINCIPAL (estável sozinho)</text>
<line x1="425" y1="98" x2="665" y2="98" stroke="#38bdf8" stroke-width="4.5"/>
<circle cx="425" cy="98" r="5" fill="#0d1320" stroke="#f59e0b" stroke-width="2"/>
<line x1="425" y1="60" x2="425" y2="89" stroke="#f43f5e" stroke-width="2.4"/><polygon points="425,92 421,84 429,84" fill="#f43f5e"/>
<text x="478" y="75" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">R_v invertida (↓)</text>
<polygon points="535,98 526,114 544,114" fill="none" stroke="#22c55e" stroke-width="2"/>
<polygon points="665,98 656,114 674,114" fill="none" stroke="#22c55e" stroke-width="2"/>
<text x="540" y="133" fill="#cbd5e1" font-size="10.2" text-anchor="middle">Agora o Principal é uma viga comum com balanço!</text>
</svg>
<span class="ref-tag">Ref.: Süssekind Vol. 1 Cap. 2 (Seção 5)</span>`,
f:["Isostaticidade com rótulas: r = 3 + nº de rótulas","Na rótula R: M_R = 0 (mas transmite cortante R_v)","Transferência: R_v(principal) = −R_v(secundário)"],
s:["Confirme que r = 3 + nº de rótulas.","Separe na rótula colocando o trecho secundário ACIMA do principal (esquema de camadas).","Calcule as reações do trecho secundário e ache R_v na rótula.","Aplique R_v invertida (↓) na ponta do principal e resolva o equilíbrio global."],
tr:"Esquecer de inverter o sentido de R_v ao passar do secundário para o principal — se a rótula empurra o secundário para CIMA (↑), o secundário empurra o principal para BAIXO (↓)!",
en:"Viga Gerber: trecho secundário AR (3 m, pino em A, rótula em R) com P = 12 kN no meio, apoiado sobre o principal RBC (roletes em B e C). Ache A_y, R_v e a carga transferida ao principal.",
exSvg:`<g data-step="0">
<text x="16" y="20" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 1 — DECOMPOSIÇÃO DA VIGA GERBER (AR = 3 m, P = 12 kN)</text>
<g data-hide-from="1">
${S.arr(195,48,195,104,'#f59e0b',2.6)+S.txt(195,40,'P = 12 kN (meio AR)','#f59e0b',10.5)}
${S.ln(85,110,305,110,'#f59e0b',5)+S.ln(305,110,635,110,'#38bdf8',5)}
${S.sup(85,110,'pino')+S.sup(455,110,'rolete')+S.sup(635,110,'rolete')}
<circle cx="305" cy="110" r="6" fill="#0d1320" stroke="#22c55e" stroke-width="2.5"/>
<text x="305" y="96" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">R (M=0)</text>
${S.dim(85,305,176,'AR = 3 m (Secundário)')+S.dim(305,635,176,'RBC (Principal)')}
</g>
</g>
<g data-step="1">
<text x="195" y="42" fill="#f59e0b" font-size="10.8" font-weight="700" text-anchor="middle">1º Trecho Secundário AR (isolado)</text>
${S.arr(195,50,195,82,'#f59e0b',2.4)+S.txt(234,64,'P = 12 kN','#f59e0b',10)}
${S.ln(85,88,305,88,'#f59e0b',5)+S.sup(85,88,'pino')}
<circle cx="305" cy="88" r="5.5" fill="#0d1320" stroke="#22c55e" stroke-width="2.2"/>
${S.arr(85,128,85,108,'#22c55e',2.2)+S.arr(305,128,305,96,'#22c55e',2.2)}
<g data-hide-from="2"><text x="85" y="142" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">Ay</text><text x="305" y="142" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">Rv (↑)</text></g>
</g>
<g data-step="2">
<text x="85" y="142" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">Ay = 6 kN ↑</text>
<text x="305" y="142" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">Rv = 6 kN ↑</text>
<text x="195" y="166" fill="#cbd5e1" font-size="10.2" text-anchor="middle">Simetria em AR: metade vai p/ A, metade p/ R</text>
</g>
<g data-step="3">
<text x="515" y="112" fill="#38bdf8" font-size="10.8" font-weight="700" text-anchor="middle">2º Trecho Principal RBC</text>
${S.ln(365,168,645,168,'#38bdf8',5)+S.sup(495,168,'rolete')+S.sup(645,168,'rolete')}
<circle cx="365" cy="168" r="5.5" fill="#0d1320" stroke="#22c55e" stroke-width="2.2"/>
${S.arr(365,124,365,160,'#f43f5e',2.6)}
<text x="365" y="116" fill="#f43f5e" font-size="10.8" font-weight="700" text-anchor="middle">Rv = 6 kN ↓ (invertida!)</text>
<text x="515" y="216" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">Pronto! Agora RBC resolve-se como viga comum</text>
</g>`,
exSteps:[
{hd:"Separar o trecho secundário AR na rótula R",why:"Como o trecho AR só tem o pino A, ele precisa da rótula R para não cair — por isso resolvemos AR primeiro como uma viga biapoiada comum.",eq:"Trecho AR isolado: vão = 3 m, P = 12 kN no meio, apoios A e R (M_R = 0)",phys:"A rótula R funciona como um rolete virtual segurando a ponta direita de AR."},
{hd:"Calcular A_y e R_v no trecho secundário AR",why:"Como a carga P = 12 kN está exatamente no meio de AR, as duas pontas dividem a carga ao meio.",eq:"A_y = R_v = P / 2 = 12 / 2 = <b>6,0 kN (↑)</b>",phys:"O trecho principal precisa empurrar o secundário para cima com 6 kN na rótula R."},
{hd:"Transferir R_v invertida para o trecho principal RBC",why:"Pela 3ª Lei de Newton (Ação e Reação), o peso que o secundário descarrega sobre a ponta R do principal aponta para BAIXO.",eq:"Carga na ponta R do principal RBC: <b>R_v = 6,0 kN (↓)</b>",phys:"O balanço RB do trecho principal passa a ser puxado para baixo por 6 kN na ponta R, gerando momento negativo em B."}
]},
{t:"2. Diagramas V(x) e M(x) na Viga Gerber",
svg:S.txt(16,20,"COMPORTAMENTO DOS DIAGRAMAS NA RÓTULA (M_R = 0, V_R ≠ 0)",'#f59e0b',11,'start',700)+S.ln(70,92,650,92,'#475569',1.5,'4 4')+`<path d="M70,92 Q175,150 280,92" fill="rgba(245,158,11,.18)" stroke="#f59e0b" stroke-width="2.5"/><path d="M280,92 Q380,42 480,42 L650,92" fill="rgba(244,63,94,.18)" stroke="#f43f5e" stroke-width="2.5"/><circle cx="280" cy="92" r="5" fill="#0d1320" stroke="#22c55e" stroke-width="2.5"/>`+S.txt(280,118,"M = 0 na rótula R!",'#22c55e'),
b:`<p>Depois de achar as reações externas, você traça V(x) e M(x) continuamente de uma ponta à outra como em uma viga comum. A rótula funciona como uma <b>prova real visual</b> no meio do diagrama.</p>
<div class="concept-box"><b>O que conferir na rótula R:</b><br>• <b>Momento M(x_R) = 0:</b> a curva de momento <b>tem que cruzar o eixo zero</b> exatamente em R. Se não cruzar, há erro nas reações!<br>• <b>Cortante V(x_R) ≠ 0:</b> o cortante passa contínuo pela rótula valendo −R_v (a rótula não transmite momento, mas transmite força vertical!).</div>`,
f:["M(x_R) = 0 (prova real obrigatória do diagrama)","|V(x_R)| = R_v (passa contínuo pela rótula)","M_B = −R_v·d_RB − q_p·d_RB² / 2"],
s:["Com todas as reações achadas, trace V(x) continuamente de x = 0 até x = L.","Integre as áreas de V(x) e confirme que M(x_R) = 0 na rótula.","Calcule o pico negativo sobre o apoio B olhando o balanço RB pela rótula R."],
tr:"Achar que o esforço cortante também zera na rótula — apenas o momento fletor é nulo na rótula!",
en:"Em uma viga Gerber, a rótula R está em x = 3 m (recebendo R_v = 6 kN ↓), o apoio B em x = 5 m e há q = 4 kN/m no trecho RB. Calcule V(B⁻) e o momento M_B sobre o apoio B.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#f59e0b" font-size="11" font-weight="700">EXEMPLO 2 — TRECHO EM BALANÇO RB DA GERBER (R em 3 m, B em 5 m)</text>
${S.qLoad(140,460,72,4,'#38bdf8')}
${S.arr(140,34,140,68,'#f43f5e',2.6)+S.txt(140,28,'Rv = 6 kN ↓','#f43f5e',10.5)}
${S.ln(140,72,620,72,'#e6edf7',5)+S.sup(460,72,'rolete')}
<circle cx="140" cy="72" r="5.5" fill="#0d1320" stroke="#22c55e" stroke-width="2.2"/>
<text x="140" y="92" fill="#22c55e" font-size="10.2" font-weight="700" text-anchor="middle">R (x=3m, M=0)</text>
<text x="460" y="106" fill="#94a3b8" font-size="10.2" font-weight="700" text-anchor="middle">B (x=5m)</text>
</g>
<g data-step="1">
${S.dim(140,460,118,'d_RB = 5 − 3 = 2 m')}
${S.arr(300,34,300,68,'#c084fc',2.4)+S.txt(300,28,'Q = 4×2 = 8 kN (braço 1 m de B)','#c084fc',10)}
</g>
<g data-step="2">
<text x="16" y="152" fill="#38bdf8" font-size="10.2" font-weight="700">V(x)</text>
${S.ln(140,140,460,140,'#475569',1.2,'4 3')}
<polygon points="140,140 140,152 460,168 460,140" fill="rgba(56,189,248,.18)" stroke="#38bdf8" stroke-width="2"/>
<text x="148" y="164" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="start">V(R) = −6 kN</text>
<text x="454" y="164" fill="#38bdf8" font-size="10" font-weight="700" text-anchor="end">V(B⁻) = −14 kN</text>
</g>
<g data-step="3">
<text x="16" y="204" fill="#f43f5e" font-size="10.2" font-weight="700">M(x)</text>
${S.ln(140,214,460,214,'#475569',1.2,'4 3')}
<path d="M140,214 Q300,206 460,178 L460,214 Z" fill="rgba(244,63,94,.20)" stroke="#f43f5e" stroke-width="2.4"/>
<text x="468" y="186" fill="#f43f5e" font-size="10.8" font-weight="700" text-anchor="start">M_B = −20 kN·m (tração topo)</text>
</g>`,
exSteps:[
{hd:"Medir o balanço d_RB e a resultante da carga q",why:"Olhando pela rótula R (onde M = 0), o trecho RB funciona exatamente como um balanço de comprimento d_RB.",eq:"d_RB = 5 − 3 = <b>2,0 m</b> | Q = q·d_RB = 4 × 2 = <b>8 kN</b> (no centro, a 1 m de B)",phys:"Tanto R_v quanto Q puxam o balanço RB para baixo à esquerda do apoio B."},
{hd:"Calcular o cortante V(B⁻) chegando no apoio B",why:"O cortante começa em −R_v na rótula e desce mais q·d_RB até chegar em B.",eq:"V(R) = −6 kN ⇒ V(B⁻) = −6 − 4(2) = <b>−14 kN</b>",phys:"A rótula transmite cisalhamento contínuo (−6 kN) — só o momento é zero em R."},
{hd:"Calcular o momento fletor M_B sobre o apoio B",why:"Somamos o momento de R_v (braço 2 m) com o de Q (braço 1 m) em torno de B (ou calculamos a área do trapézio de V).",eq:"M_B = −R_v·d_RB − q·d_RB²/2 = −6(2) − 4(4)/2 = −12 − 8 = <b>−20 kN·m</b>",phys:"Sinal negativo (−20 kN·m) significa <b>tração na fibra superior</b> sobre o apoio B."}
]},
{t:"3. Treliças: Estabilidade e Barras de Força Nula",
svg:S.txt(16,20,"INSPEÇÃO DE BARRAS DE FORÇA NULA (N = 0)",'#38bdf8',11.5,'start',700)+S.ln(110,128,210,128,'#64748b',4,'6 4')+S.ln(210,128,210,60,'#64748b',4,'6 4')+`<circle cx="210" cy="128" r="5" fill="#f59e0b"/>`+S.txt(175,46,"Nó em L sem carga ⇒ ambas = 0",'#f59e0b')+S.ln(410,128,610,128,'#22c55e',4)+S.ln(510,128,510,60,'#64748b',4,'6 4')+`<circle cx="510" cy="128" r="5" fill="#f59e0b"/>`+S.txt(510,46,"Nó em T sem carga ⇒ haste = 0",'#f59e0b'),
b:`<p>Em uma <b>treliça ideal</b>, as barras são biarticuladas e as cargas só entram nos nós. Consequência direta: <b>não existe cortante (V=0) nem momento fletor (M=0)</b> — cada barra só estica (<b>+ Tração</b>) ou esmaga (<b>− Compressão</b>).</p>
<div class="concept-box"><b>Como achar barras nulas em 5 segundos (antes de fazer qualquer conta):</b><br>• <b>Nó em L (2 barras não colineares) sem carga e sem apoio:</b> as duas barras têm <b>N = 0</b>.<br>• <b>Nó em T (2 barras alinhadas + 1 barra chegando de lado) sem carga e sem apoio:</b> a barra lateral tem <b>N = 0</b>, porque ninguém pode equilibrar a componente perpendicular dela!</div>`,
f:["Condição de isostaticidade: b + r = 2·j (b=barras, r=reações, j=nós)","Nó em L sem carga/apoio ⇒ ambas N = 0","Nó em T sem carga/apoio ⇒ barra lateral N = 0"],
s:["Conte barras (b), reações (r) e nós (j) para checar se b + r = 2j.","Procure nós em L e em T sem carga externa nem apoio e marque N = 0 no desenho.","Só depois calcule as reações globais e entre nos nós."],
tr:"Se houver uma carga externa ou reação de apoio aplicada exatamente no nó T, a barra perpendicular NÃO é nula — ela absorve exatamente aquela força!",
en:"Treliça triangular com 4 nós (A, B, C na base; D no topo) e 5 barras, biapoiada em A e C, com P = 30 kN apenas no topo D. Verifique a isostaticidade e identifique a barra nula por inspeção.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 3 — INSPEÇÃO DE BARRA NULA E ISOSTATICIDADE (5 BARRAS)</text>
${S.arr(360,26,360,64,'#f59e0b',2.6)+S.txt(412,44,'P = 30 kN','#f59e0b',10.5)}
${S.ln(180,170,360,170,'#e6edf7',3.5)+S.ln(360,170,540,170,'#e6edf7',3.5)+S.ln(180,170,360,70,'#e6edf7',3.5)+S.ln(540,170,360,70,'#e6edf7',3.5)}
<g data-hide-from="2">${S.ln(360,170,360,70,'#e6edf7',3.5)}</g>
${S.sup(180,170,'pino')+S.sup(540,170,'rolete')}
<circle cx="180" cy="170" r="4.5" fill="#e6edf7"/><circle cx="360" cy="170" r="4.5" fill="#e6edf7"/><circle cx="540" cy="170" r="4.5" fill="#e6edf7"/><circle cx="360" cy="70" r="4.5" fill="#e6edf7"/>
<text x="162" y="174" fill="#94a3b8" font-size="10.5" font-weight="700">A</text>
<text x="360" y="190" fill="#94a3b8" font-size="10.5" font-weight="700" text-anchor="middle">B</text>
<text x="556" y="174" fill="#94a3b8" font-size="10.5" font-weight="700">C</text>
<text x="360" y="60" fill="#94a3b8" font-size="10.5" font-weight="700" text-anchor="middle">D</text>
</g>
<g data-step="1">
<circle cx="360" cy="170" r="16" fill="none" stroke="#fde68a" stroke-width="2.2" stroke-dasharray="4 3"/>
<text x="470" y="152" fill="#fde68a" font-size="10.2" font-weight="700" text-anchor="start">Nó B em "T" (sem carga)</text>
</g>
<g data-step="2">
${S.ln(360,170,360,70,'#64748b',3.5,'6 4')}
<text x="404" y="124" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="start">N_BD = 0 ✓</text>
</g>
<g data-step="3">
<text x="360" y="216" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">Conferência: b + r = 5 + 3 = 8 | 2·j = 2×4 = 8 ⇒ Isostática!</text>
</g>`,
exSteps:[
{hd:"Identificar o Nó B em formato de 'T'",why:"Antes de fazer contas, procuramos nós com 2 barras alinhadas e 1 lateral sem carga externa.",eq:"Nó B: barras AB e BC são colineares (horizontais); barra BD é perpendicular (vertical); carga em B = 0",phys:"Nenhuma força externa empurra o nó B para cima ou para baixo."},
{hd:"Aplicar ΣF_y = 0 no Nó B",why:"Como AB e BC são 100% horizontais, a barra BD é a única que tem componente vertical no nó B.",eq:"ΣF_y = 0 no nó B ⇒ <b>N_BD = 0</b>",phys:"A barra BD não sofre tração nem compressão neste carregamento (barra de força nula)."},
{hd:"Verificar isostaticidade com b + r = 2·j",why:"Essa equação compara o total de incógnitas (barras + reações) com o total de equações disponíveis (2 por nó).",eq:"b = 5 barras, r = 3 reações (Pino A + Rolete C), j = 4 nós ⇒ 5 + 3 = 2×4 = <b>8 ✓</b>",phys:"A treliça é <b>isostática</b> e pode ser resolvida integralmente pela Estática."}
]},
{t:"4. Treliças: Método dos Nós",
svg:S.txt(16,20,"EQUILÍBRIO DO NÓ: ASSUMIR BARRAS SAINDO = TRAÇÃO (+)",'#38bdf8',11,'start',700)+`<circle cx="200" cy="128" r="6" fill="#e6edf7"/>`+S.arr(200,165,200,136,'#22c55e')+S.arr(207,128,330,128,'#f59e0b')+S.arr(205,123,295,52,'#38bdf8')+S.txt(525,98,"Setas SAINDO do nó: (+) Tração | (−) Compressão",'#22c55e'),
b:`<p>Como todas as forças em um nó passam pelo mesmo ponto, ΣM = 0 não ajuda — temos apenas <b>2 equações por nó (ΣF_x = 0 e ΣF_y = 0)</b>. Por isso, você sempre começa por um nó que tenha <b>no máximo 2 barras desconhecidas</b>.</p>
<div class="concept-box"><b>Truque anti-erro de sinal (use sempre!):</b><br>Desenhe todas as barras desconhecidas <b>SAINDO do nó</b> (como se puxassem o pino = Tração). Se a conta der <b>positiva (+)</b>, a barra está em <b>Tração (T)</b>; se der <b>negativa (−)</b>, está em <b>Compressão (C)</b> — zero chance de confundir o sentido!</div>`,
f:["ΣF_x = 0 | ΣF_y = 0 (2 equações por nó)","cos θ = Δx / d | sen θ = Δy / d | d = √(Δx² + Δy²)"],
s:["Calcule as reações externas globais da treliça.","Escolha um nó com ≤ 2 barras desconhecidas (quase sempre um apoio).","Resolva primeiro a equação com 1 só incógnita (ex: ΣF_y = 0 isola a diagonal).","Leve o valor achado com o sinal correto para o próximo nó."],
tr:"Trocar seno por cosseno ao decompor diagonais! Evite arredondar ângulos em graus: use direto as frações Δx/d (horizontal) e Δy/d (vertical).",
en:"No nó A (A_y = 15 kN ↑, A_x = 0) chegam a barra horizontal AB e a diagonal AD (Δx = 3 m, Δy = 3 m). Calcule N_AD e N_AB pelo Método dos Nós.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 4 — EQUILÍBRIO DO NÓ A (Ay = 15 kN ↑, Δx = 3 m, Δy = 3 m)</text>
<circle cx="170" cy="154" r="6" fill="#e6edf7"/>
<text x="150" y="158" fill="#cbd5e1" font-size="11" font-weight="700" text-anchor="end">Nó A</text>
${S.arr(170,204,170,162,'#22c55e',2.5)+S.txt(170,218,'Ay = 15 kN ↑','#22c55e',10.5)}
<g data-hide-from="2">${S.arr(175,149,265,64,'#38bdf8',2.5)+S.txt(238,80,'N_AD (saindo)','#38bdf8',10.2,'start')}</g>
<g data-hide-from="3">${S.arr(177,154,305,154,'#f59e0b',2.5)+S.txt(245,172,'N_AB (saindo)','#f59e0b',10.2)}</g>
</g>
<g data-step="1">
<rect x="435" y="42" width="250" height="72" rx="8" fill="#172033" stroke="#38bdf8"/>
<text x="560" y="64" fill="#38bdf8" font-size="10.8" font-weight="700" text-anchor="middle">Triângulo da Diagonal AD (3 × 3 m)</text>
<text x="560" y="84" fill="#e6edf7" font-size="10.5" text-anchor="middle">d = √(3² + 3²) = 4,243 m</text>
<text x="560" y="102" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="middle">cos θ = sen θ = 3 / 4,243 = 0,7071</text>
</g>
<g data-step="2">
${S.arr(265,64,176,148,'#f43f5e',2.8)}
<text x="242" y="76" fill="#f43f5e" font-size="10.8" font-weight="700" text-anchor="start">N_AD = −21,21 kN (C)</text>
</g>
<g data-step="3">
${S.arr(177,154,315,154,'#22c55e',2.8)}
<text x="250" y="172" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">N_AB = +15,00 kN (T)</text>
<rect x="435" y="132" width="250" height="58" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="560" y="156" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">AD empurra o nó (Compressão)</text>
<text x="560" y="176" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">AB puxa o nó (Tração)</text>
</g>`,
exSteps:[
{hd:"Calcular a geometria da diagonal AD (sen θ e cos θ)",why:"Precisamos decompor a força inclinada N_AD em horizontal (cos θ) e vertical (sen θ).",eq:"d = √(3² + 3²) = 4,243 m ⇒ <b>cos θ = sen θ = 3 / 4,243 = 0,7071</b>",phys:"Como Δx = Δy, a diagonal está a 45° e divide sua força igualmente entre X e Y."},
{hd:"Aplicar ΣF_y = 0 para isolar a diagonal N_AD",why:"Como N_AB é horizontal, ela não entra em ΣF_y = 0 — assim achamos N_AD em uma única conta.",eq:"+15 + N_AD·(0,7071) = 0 ⇒ <b>N_AD = −21,21 kN</b>",phys:"Sinal negativo indica <b>Compressão (C)</b>: a barra AD empurra o pino A para baixo e para a esquerda."},
{hd:"Aplicar ΣF_x = 0 para achar a horizontal N_AB",why:"Com N_AD conhecida (levando o sinal negativo junto!), ΣF_x = 0 entrega N_AB direto.",eq:"N_AB + (−21,21)·(0,7071) = 0 ⇒ N_AB − 15 = 0 ⇒ <b>N_AB = +15,00 kN</b>",phys:"Sinal positivo indica <b>Tração (T)</b>: a barra AB segura o nó A puxando para a direita."}
]},
{t:"5. Treliças: Método das Seções (Ritter)",
svg:S.txt(16,20,"CORTE DE RITTER: ISOLAR 1 BARRA EM 1 LINHA COM ΣM_polo = 0",'#38bdf8',11,'start',700)+S.ln(90,132,390,132,'#e6edf7',3)+S.ln(90,132,210,58,'#e6edf7',3)+S.ln(210,58,360,58,'#f59e0b',3)+S.ln(290,132,360,58,'#38bdf8',3)+S.ln(325,35,325,155,'#f43f5e',2.5,'6 4')+S.txt(535,98,"Corte ≤ 3 barras → ΣM_polo = 0 isola a 3ª!",'#f59e0b'),
b:`<p>Quando o exercício pede o esforço em <b>1 barra lá no meio da treliça</b>, resolver nó por nó demora demais. No <b>Método de Ritter</b>, você corta a treliça inteira em duas metades atravessando <b>no máximo 3 barras</b> e aplica ΣM = 0 na metade mais simples.</p>
<div class="concept-box"><b>O segredo do Polo de Ritter:</b><br>Olhe para as <b>2 barras cortadas que você NÃO quer calcular</b> e ache o ponto O onde as linhas delas se cruzam. Fazendo <b>ΣM_O = 0</b>, essas 2 barras têm braço zero e somem da equação — sobrando apenas a 3ª barra para isolar!</div>`,
f:["Máximo de 3 barras cortadas por seção","Banzos: ΣM_polo = 0 | Diagonais (banzos paralelos): ΣF_y = 0"],
s:["Calcule as reações externas globais.","Passe um corte atravessando a barra desejada (máx. 3 barras desconhecidas).","Isole a metade mais simples com TODAS as cargas externas que estão nela.","Aplique ΣM = 0 no ponto onde as outras 2 barras cortadas se cruzam."],
tr:"Esquecer de incluir uma carga externa P aplicada em um nó que ficou dentro da metade cortada!",
en:"Treliça de altura h = 3 m, A_y = 30 kN em x = 0 e P = 20 kN em x = 3 m. Um corte entre 3 e 6 m atravessa o banzo superior N_sup, a diagonal e o banzo inferior (que se cruzam no polo O em x = 6 m, y = 0). Ache N_sup.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 5 — CORTE DE RITTER (ISOLAR N_sup EM 1 EQUAÇÃO)</text>
${S.ln(90,156,370,156,'#e6edf7',3.5)+S.ln(90,156,230,68,'#e6edf7',3.5)+S.ln(230,68,370,68,'#f59e0b',3.5)+S.ln(230,156,230,68,'#e6edf7',3)+S.ln(230,68,370,112,'#38bdf8',3)}
${S.arr(90,198,90,162,'#22c55e',2.4)+S.txt(90,212,'Ay = 30 kN (x=0)','#22c55e',10.2)}
${S.arr(230,28,230,62,'#f59e0b',2.4)+S.txt(230,24,'P = 20 kN (x=3m)','#f59e0b',10.2)}
<line x1="355" y1="42" x2="355" y2="178" stroke="#f43f5e" stroke-width="2.4" stroke-dasharray="6 4"/>
<text x="355" y="194" fill="#f43f5e" font-size="10" font-weight="700" text-anchor="middle">Corte</text>
</g>
<g data-step="1">
${S.ln(370,156,470,156,'#94a3b8',1.8,'4 3')+S.ln(370,112,470,156,'#38bdf8',1.8,'4 3')}
<circle cx="470" cy="156" r="10" fill="none" stroke="#fde68a" stroke-width="2.2" stroke-dasharray="3 2"/>
<circle cx="470" cy="156" r="3.5" fill="#fde68a"/>
<text x="486" y="160" fill="#fde68a" font-size="10.5" font-weight="700" text-anchor="start">Polo O (6, 0) — zera diag. e inf.!</text>
</g>
<g data-step="2">
${S.arr(370,68,430,68,'#f59e0b',2.5)+S.txt(438,72,'N_sup (braço h = 3 m)','#f59e0b',10.2,'start')}
${S.dim(90,470,224,'braço Ay = 6 m | braço P = 3 m')}
</g>
<g data-step="3">
<rect x="440" y="92" width="260" height="44" rx="8" fill="#172033" stroke="#f43f5e"/>
<text x="570" y="110" fill="#f43f5e" font-size="11" font-weight="700" text-anchor="middle">N_sup = −40 kN (Compressão)</text>
<text x="570" y="128" fill="#cbd5e1" font-size="10" text-anchor="middle">Resolvido em 1 linha sem passar por nós!</text>
</g>`,
exSteps:[
{hd:"Escolher o Polo O no cruzamento das 2 barras indesejadas",why:"Prolongando a diagonal e o banzo inferior, eles se cruzam em O (6, 0) — lá, o braço dessas 2 barras é zero.",eq:"Polo O = (6 m, 0 m) ⇒ N_diag·(0) = 0 e N_inf·(0) = 0",phys:"Fica apenas N_sup como incógnita na equação de momentos."},
{hd:"Listar os braços das forças da parte esquerda até o Polo O",why:"Cada força da metade esquerda gira em torno de O: horário (−) ou anti-horário (+).",eq:"A_y = 30 kN (braço 6 m, horário −) | P = 20 kN (braço 3 m, anti-horário +) | N_sup (braço h = 3 m, horário −)",phys:"Não esqueça da carga P = 20 kN: ela está dentro da parte esquerda isolada!"},
{hd:"Resolver ΣM_O = 0 para achar N_sup",why:"A soma de momentos no polo O igualada a zero isola N_sup diretamente.",eq:"−30·(6) + 20·(3) − N_sup·(3) = 0 ⇒ −120 = 3·N_sup ⇒ <b>N_sup = −40 kN</b>",phys:"Sinal negativo confirma <b>Compressão (C)</b> no banzo superior (como esperado em treliça biapoiada sob carga p/ baixo)."}
]},
{t:"6. Pórticos Simples e Nós Rígidos",
svg:S.txt(16,20,"TROCA DE ESFORÇOS NO NÓ RÍGIDO (N ↔ V e M CONTÍNUO)",'#38bdf8',11,'start',700)+S.ln(170,150,170,56,'#e6edf7',5)+S.ln(170,56,350,56,'#e6edf7',5)+S.ln(145,150,195,150,'#22c55e',5)+`<circle cx="170" cy="56" r="5" fill="#f59e0b"/>`+S.txt(530,96,"V da viga → N de compressão no pilar! M_B contínuo!",'#f59e0b'),
b:`<p>Em pórticos planos, o encontro entre viga e pilar é um <b>nó rígido</b> (mantém 90° mesmo deformado). Isso faz os esforços mudarem de nome ao virar a esquina:</p>
<div class="concept-box"><b>O que acontece no Nó Rígido em "L":</b><br>1. O <b>cortante V da viga</b> (vertical) vira <b>esforço normal N de compressão no pilar</b>.<br>2. A <b>força horizontal H</b> no pilar gera cortante no pilar e momento crescente até a base.<br>3. O <b>momento fletor M_B</b> contorna a esquina com o <b>mesmo valor e tracionando o mesmo lado</b> (fora com fora, ou dentro com dentro).</div>
<span class="ref-tag">Ref.: Martha Cap. 4 (Fig. 4.3) • Süssekind Vol. 1</span>`,
f:["A_x = −H | A_y = P + q·L_v","M_B = −(P·L_v + q·L_v² / 2) | M_A = M_B − H·h","N_pilar = −(P + q·L_v) (Compressão)"],
s:["Resolva primeiro a barra com ponta livre (viga BC) achando V e M no nó B.","Transfira V da viga como N de compressão no pilar e mantenha M_B contínuo na esquina.","Desça pelo pilar AB somando o efeito de H·h para fechar M_A no engaste."],
tr:"Desenhar o diagrama de momento M_B mudando de lado (do lado externo da viga para o lado interno do pilar) na esquina!",
en:"Pórtico em L engastado em A (pilar h = 4 m, viga L_v = 3 m) com H = 10 kN (→) no nó B e P = 15 kN (↓) na ponta C. Ache N_pilar, M_B e M_A.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#38bdf8" font-size="11" font-weight="700">EXEMPLO 6 — PÓRTICO EM L (h = 4 m, Lv = 3 m, H = 10 kN, P = 15 kN)</text>
${S.ln(210,196,210,72,'#e6edf7',5)+S.ln(210,72,390,72,'#e6edf7',5)+S.ln(184,196,236,196,'#22c55e',5)}
<circle cx="210" cy="72" r="5" fill="#f59e0b"/>
${S.arr(148,72,202,72,'#38bdf8',2.5)+S.txt(142,76,'H = 10 kN','#38bdf8',10.2,'end')}
${S.arr(390,30,390,66,'#f59e0b',2.5)+S.txt(390,25,'P = 15 kN','#f59e0b',10.2)}
<text x="194" y="212" fill="#94a3b8" font-size="10.2" text-anchor="end">A (Engaste)</text>
<text x="220" y="64" fill="#f59e0b" font-size="10.2" font-weight="700">B</text>
<text x="402" y="76" fill="#94a3b8" font-size="10.2">C</text>
</g>
<g data-step="1">
<polygon points="210,72 210,44 390,72" fill="rgba(244,63,94,.22)" stroke="#f43f5e" stroke-width="2.2"/>
<text x="295" y="46" fill="#f43f5e" font-size="10.5" font-weight="700" text-anchor="middle">Viga BC: M_B = −45 kN·m</text>
</g>
<g data-step="2">
<rect x="445" y="54" width="250" height="62" rx="8" fill="#172033" stroke="#f59e0b"/>
<text x="570" y="76" fill="#f59e0b" font-size="10.8" font-weight="700" text-anchor="middle">Troca no Nó Rígido B:</text>
<text x="570" y="96" fill="#e6edf7" font-size="10.2" text-anchor="middle">V_viga (15) → N_pilar = −15 kN (C)</text>
<text x="570" y="110" fill="#f43f5e" font-size="10.2" font-weight="700" text-anchor="middle">M_B = −45 kN·m contorna p/ fora!</text>
</g>
<g data-step="3">
<polygon points="210,72 174,72 142,196 210,196" fill="rgba(244,63,94,.18)" stroke="#f43f5e" stroke-width="2.2"/>
<text x="134" y="192" fill="#f43f5e" font-size="10.8" font-weight="700" text-anchor="end">M_A = −85 kN·m</text>
<rect x="445" y="132" width="250" height="54" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="570" y="154" fill="#22c55e" font-size="10.8" font-weight="700" text-anchor="middle">Base A: M_A = −45 − 10(4) = −85</text>
<text x="570" y="174" fill="#cbd5e1" font-size="10" text-anchor="middle">Tração externa contínua de C até A!</text>
</g>`,
exSteps:[
{hd:"Resolver a viga BC olhando direto pela ponta livre C",why:"Começando pela ponta livre C, achamos V e M no nó B sem precisar calcular nenhuma reação do engaste.",eq:"V_BC = +15 kN | M_B = −P·L_v = −15 × 3 = <b>−45 kN·m</b>",phys:"A ponta C abaixa e traciona a <b>face superior (externa)</b> da viga em B."},
{hd:"Transferir os esforços pela esquina rígida B para o pilar AB",why:"No nó rígido B, o cortante vertical da viga vira força axial no pilar e o momento fletor passa contínuo.",eq:"<b>N_pilar = −15 kN (Compressão)</b> | V_pilar = +10 kN | M_B(pilar) = <b>−45 kN·m</b>",phys:"O pilar é esmagado por 15 kN e já começa no topo sendo envergado para fora com −45 kN·m."},
{hd:"Fechar o momento na base engastada A",why:"A força horizontal H = 10 kN empurra o topo do pilar com braço h = 4 m, somando mais −40 kN·m na base.",eq:"M_A = M_B − H·h = −45 − 10×4 = <b>−85 kN·m</b>",phys:"O engaste A é a seção crítica do pórtico, com máxima tração na face esquerda (externa) do pilar."}
]},
{t:"7. Viga Apoiada em Pilar + Apoio Comum (Clássico de Prova!)",
svg:S.txt(16,20,"VIGA APOIADA EM PILAR + ROLETE: PINO NA BASE (ISOST.) VS. ENGASTE (HIPER.)",'#c084fc',10.6,'start',700)+S.ln(95,62,285,62,'#e6edf7',5)+S.ln(95,62,95,134,'#c084fc',5)+S.sup(95,134,'pino')+S.sup(285,62,'rolete')+S.arr(48,62,88,62,'#38bdf8',2.2)+S.txt(190,158,"Pino na base (r=3) ⇒ ISOSTÁTICO!",'#22c55e',10.5)+S.ln(425,62,625,62,'#e6edf7',5)+S.ln(425,62,425,134,'#c084fc',5)+S.sup(425,134,'eng_h')+S.sup(625,62,'rolete')+S.txt(525,158,"Engaste na base (r=4) ⇒ HIPERESTÁTICO (g=1)",'#f59e0b',10.5),
b:`<p>Clássico absoluto nas provas de <b>Análise Estrutural 1</b>: em vez de dois apoios simples na viga, a professora coloca um <b>pilar vertical</b> ligado rigidamente à viga de um lado e um <b>apoio comum (rolete ou pino)</b> do outro. O comportamento muda totalmente conforme a base do pilar:</p>
<div class="concept-box"><b>Os 3 Casos de Prova (teste todos no Laboratório Livre com ▮ + Pilar!):</b><br>• <b>1. Pilar com Pino na Base + Rolete na Viga:</b> r = 2 + 1 = 3 ⇒ <b>Isostático!</b> A força horizontal H gera momento <b>M_B = H·h</b> na esquina, que entra direto na viga! Sem H (só carga vertical), o pilar atua como apoio simples (M = 0).<br>• <b>2. Pilar Engastado na Base + Rolete na Viga:</b> r = 3 + 1 = 4 ⇒ <b>Hiperestático deslocável (g=1)</b>. A viga gira e o pilar resiste com rigidez efetiva <b>k_θ = EI/h</b>.<br>• <b>3. Pilar Biarticulado (Biela):</b> rótula no topo e na base — só transmite carga vertical (compressão N), momento sempre zero.</div>
<span class="ref-tag">Ref.: Análise Estrutural 1 (UTFPR) • Süssekind Vol. 1 Cap. 3</span>`,
f:["Pilar Pino-Base + Rolete: r = 3 (Isostático) | ΣM_baseA = 0 (braço vertical h de H!)","No nó rígido B (pilar pino): |M_B| = |A_x| · h","Normal no pilar: N_AB = −A_y (Compressão quando A_y ↑)"],
s:["Conte as reações externas totais (base do pilar + apoio na viga) para saber se é isostático (r=3) ou hiperestático (r=4).","No caso isostático (Pino na base A + Rolete em C), faça ΣF_x = 0 para achar A_x e depois ΣM_A = 0 NA BASE DO PILAR (não esqueça o braço vertical h da força H!).","Suba pelo pilar de A até B: o momento cresce linearmente de 0 (base A) até M_B = |A_x|·h no topo B, e contorna o nó rígido entrando na viga BC."],
tr:"Fazer ΣM = 0 no topo B em vez da base A e esquecer que A_x passa a uma distância vertical h de B — ou esquecer que M_B do pilar entra como momento inicial na viga BC!",
en:"Viga BC (L = 6 m, q = 8 kN/m) ligada rigidamente no nó B ao pilar vertical AB (h = 3 m, pino na base A) e apoiada em rolete em C, com força lateral H = 10 kN (→) em B. Ache A_x, C_y, A_y e o momento no nó rígido B.",
exSvg:`<g data-step="0">
<text x="16" y="18" fill="#c084fc" font-size="11" font-weight="700">EXEMPLO 7 — VIGA SOBRE PILAR (PINO NA BASE A + ROLETE C • ISOSTÁTICO)</text>
${S.qLoad(145,445,74,8,'#38bdf8')}
${S.ln(145,74,445,74,'#e6edf7',5)+S.ln(145,74,145,174,'#c084fc',5)+S.sup(145,174,'pino')+S.sup(445,74,'rolete')}
<rect x="140" y="69" width="10" height="10" fill="#c084fc"/>
${S.arr(85,74,138,74,'#f59e0b',2.5)+S.txt(80,78,'H=10 kN','#f59e0b',10,'end')}
<text x="132" y="178" fill="#94a3b8" font-size="10.2" text-anchor="end">A (Pino)</text>
<text x="158" y="92" fill="#c084fc" font-size="10.2" font-weight="700">B (nó rígido)</text>
<text x="458" y="78" fill="#94a3b8" font-size="10.2">C</text>
<text x="134" y="128" fill="#cbd5e1" font-size="9.8" text-anchor="end">h=3m</text>
<text x="295" y="96" fill="#cbd5e1" font-size="9.8" text-anchor="middle">L = 6 m</text>
</g>
<g data-step="1">
${S.arr(196,174,152,174,'#38bdf8',2.2)+S.txt(202,178,'Ax = −10 kN (←)','#38bdf8',10,'start')}
<circle cx="145" cy="174" r="10" fill="none" stroke="#fde68a" stroke-width="2" stroke-dasharray="3 2"/>
<text x="202" y="196" fill="#fde68a" font-size="10" font-weight="700" text-anchor="start">Polo na base A: H tem braço h = 3 m!</text>
</g>
<g data-step="2">
<text x="445" y="114" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">Cy = +29 kN ↑</text>
<text x="145" y="214" fill="#22c55e" font-size="10.5" font-weight="700" text-anchor="middle">Ay = +19 kN ↑ (N_pilar = −19 C)</text>
</g>
<g data-step="3">
<rect x="478" y="42" width="224" height="148" rx="8" fill="#172033" stroke="#22c55e"/>
<text x="590" y="64" fill="#c084fc" font-size="10.5" font-weight="700" text-anchor="middle">Nó Rígido B (subindo de A):</text>
<text x="590" y="86" fill="#f59e0b" font-size="11" font-weight="700" text-anchor="middle">|M_B| = 10 × 3 = 30 kN·m</text>
<text x="590" y="110" fill="#e6edf7" font-size="9.8" text-anchor="middle">Na viga BC: M(0⁺) = +30 kN·m</text>
<text x="590" y="130" fill="#cbd5e1" font-size="9.6" text-anchor="middle">M_A = 0 (pino) → linear até B</text>
<text x="590" y="156" fill="#22c55e" font-size="9.8" font-weight="700" text-anchor="middle">Teste no Laboratório Livre:</text>
<text x="590" y="174" fill="#38bdf8" font-size="9.8" font-weight="700" text-anchor="middle">Preset "Pilar(Pino)+Rol." ✓</text>
</g>`,
exSteps:[
{hd:"Equilíbrio horizontal (ΣF_x = 0) e escolha do Polo na base A",why:"O pino A é o único apoio que segura na horizontal; escolher o polo em A zera A_x e A_y de uma vez.",eq:"ΣF_x = 0 ⇒ <b>A_x = −10,0 kN (←)</b> | Polo em A (x=0, y=−3 m)",phys:"A força H = 10 kN no topo B está 3 m acima da base A — ela cria um momento horário de 10×3 = 30 kN·m em torno de A!"},
{hd:"Calcular C_y (ΣM_A = 0) e A_y (ΣF_y = 0)",why:"ΣM_A = 0 isola C_y considerando tanto o peso da viga (Q = 48 kN) quanto o tombamento de H·h.",eq:"C_y·6 − (8×6)·3 − 10·3 = 0 ⇒ 6·C_y = 144 + 30 = 174 ⇒ <b>C_y = +29,0 kN (↑)</b><br>A_y = 48 − 29 = <b>+19,0 kN (↑)</b> ⇒ <b>N_pilar = −19,0 kN (Compressão)</b>",phys:"Repare: sem a força H, cada apoio pegaria 24 kN. A força H 'empurrou' +5 kN extras para o rolete C e aliviou −5 kN do pilar A!"},
{hd:"Achar o momento fletor no nó rígido B e na viga BC",why:"Subindo pelo pilar da base rotulada A (M_A = 0) até o topo B, achamos o momento que contorna o nó rígido e entra na viga.",eq:"M_pilar(B) = |A_x|·h = 10 × 3 = <b>30,0 kN·m</b> ⇒ na viga BC: <b>M(0⁺) = +30,0 kN·m</b>",phys:"O pilar transfere 30 kN·m direto para a ponta esquerda da viga BC — abra o Laboratório Livre no preset 'Pilar(Pino)+Rol.' para ver o diagrama completo!"}
]}
]});

# Hub de Estruturas — v31.0 (Modular • 100% Client-Side)

Plataforma web interativa modular para estudo, visualização e conferência de **Estática**, **Resistência dos Materiais 1 e 2** e **Análise Estrutural 1 e 2**, calibrada para a grade de Engenharia Civil da **UTFPR** e pronta para rodar localmente ou na Vercel sem backend.

## Estrutura de Arquivos
- `index.html` — Estrutura semântica, navegação acessível (ARIA) e carregamento ordenado dos módulos.
- `styles.css` — Design system unificado com tema Escuro/Claro, responsividade mobile e folha de impressão em PDF.
- `js/core.js` — Motor matemático/SVG (`S`), formatador de equações (`eq`), gerador de malha crítica (`mkXs`), helpers de formulário (`inp`/`sel`), simulado com correção automática ($\pm 2\%$) e dicionário de 47 variáveis no SI (`VARS`).
- `js/lessons-mod1.js` a `js/lessons-mod5.js` — Conteúdo didático completo de cada módulo com diagramas SVG progressivos passo a passo.
- `js/solver-mod1.js` a `js/solver-mod5.js` — Simuladores interativos de cada módulo (Vigas, L.I., Gerber, Treliça/Ritter, Pórtico L, Seções/Jourawski, Torção, Mohr 3D, Euler, Hooke 3D, Deslocamentos $[K]$, Cross, Recalque e Mola).
- `js/lab-solver.js`, `js/lab-render.js` e `js/lab.js` — **Laboratório Livre (Mini-Ftool MEF 1D)** modularizado em motor numérico, camada SVG/inspetor e orquestração de eventos.
- `js/bank.js` e `js/practice.js` — Banco de questões e sub-aba **Praticar** com exercícios de fixação (±2%) por assunto (Fatia 1: 7 exercícios completos do Módulo 1).
- `js/tools.js` — Atlas visual, Kurt Beyer, tabelas vivas de flechas e engastamento perfeito, conversor universal, calculadora $EI$/$EA$, materiais NBR e checklist salvo no navegador.
- `obsoletos/` — Histórico de versões anteriores preservadas para backup.

## Destaques da v31.0
1. **Laboratório Livre (MEF 1D — `js/lab.js`):**
   - Montagem livre por arrastar e soltar na viga: forças pontuais $P$, cargas distribuídas trapezoidais $q_1 \to q_2$ (positivas e negativas), momentos concentrados $M_0$, apoios (Pino, Rolete, Engaste), **Rótulas Internas (Gerber)**, **Apoios Elásticos (Mola $k$)** e **Pilares de Apoio**.
   - **Pilares de Apoio completos:** 3 vínculos (Base Rotulada + Nó Rígido, Base Engastada + Nó Rígido e Biela/Biarticulado), edição de altura $h$, rigidez $EI_p$, força lateral pontual $H$ no topo e **carga distribuída lateral $w$ (vento/empuxo)** com detecção automática de instabilidade horizontal.
   - Presets de 1 clique: Biapoiada, Balanço, `Pilar(Pino)+Rol.`, `Pilar(Eng)+Rol.`, `Pilar c/ Vento w`, Viga Gerber, Apoio Mola $k$ e Vigas Contínuas de 2 e 3 vãos.
   - Calcula reações, esforços no pilar ($N$, $R_{x,\text{base}}$, $V_{\text{topo}}$, $M_{\text{topo}}$, $M_{\text{base}}$, $\Delta_H$), diagramas $V(x)$, $M(x)$ e Linha Elástica $y(x)$ com slider interativo.
2. **Módulos 1 a 5 (Teoria + Simulador + Ferramentas):**
   - **Mód. 1:** Vínculos, DCL, Vigas Clássicas (com $P_1, P_2$, trapezoidal parcial, $M_0$ e Linha Elástica) e Linhas de Influência (Müller-Breslau).
   - **Mód. 2:** Vigas Gerber, Treliças (Método dos Nós + Corte de Ritter), Pórtico L (diagramas $N, V, M$) e lição dedicada de Viga sobre Pilar.
   - **Mód. 3:** Centróide $\bar{y}$, Steiner ($I_x$), Flexão Composta $\sigma(y)$, Cisalhamento de Jourawski $\tau(y)$ (perfis Retangular, T, I, U e presets comerciais) e Torção.
   - **Mód. 4:** Linha Elástica, Mohr 3D (Von Mises e Tresca), Flambagem de Euler, Hooke 3D e Calculadora Kurt Beyer.
   - **Mód. 5:** Método das Forças, Método dos Deslocamentos ($[K]$, $g=2$), Processo de Cross iterativo (2 e 3 vãos, até 12 iterações), Recalque de Apoio ($\rho$) e Apoio Elástico ($k$).
3. **Qualidade & Estudo:** Modo Simulado ($\pm 2\%$) com suporte a separador de milhar brasileiro e diagnóstico de erros comuns (sinal, fator $10^3$/$10^6$, fator $2\times$), tema Claro/Escuro e exportação limpa via `Ctrl+P` / botão PDF.

## Como Rodar / Deploy na Vercel
- **Local:** mantenha `index.html`, `styles.css` e a pasta `js/` juntos e abra `index.html` no navegador (ou via servidor estático simples).
- **Vercel:** faça deploy da raiz contendo `index.html`, `styles.css` e `js/` — zero configuração de build ou backend.

## Referências Bibliográficas
- **Süssekind, J. C.** *Curso de Análise Estrutural*, Vols. 1, 2 e 3.
- **Martha, L. F.** *Métodos Básicos da Análise de Estruturas* (PUC-Rio / Elsevier).
- **Abdalla Filho, J. E.** Notas de Aula e Listas de Exercícios — *CC77E Teoria das Estruturas 2* (UTFPR).
- **Hibbeler, R. C.** *Estática* e *Resistência dos Materiais*.
- **Beer, F. P. & Johnston, E. R.** *Resistência dos Materiais*.
- **Gere, J. M. & Goodno, B. J.** *Mecânica dos Materiais*.

# Hub de Estruturas — v30.4 (Modular • 100% Client-Side)

Plataforma web interativa modular para estudo, visualização e conferência de **Estática**, **Resistência dos Materiais 1 e 2** e **Análise Estrutural 1 e 2**, calibrada para a grade de Engenharia Civil da **UTFPR** e pronta para rodar localmente ou na Vercel sem backend.

## Estrutura de Arquivos
- `index.html` — Estrutura semântica, navegação acessível (ARIA tablist/drawer/dialog) e carregamento ordenado dos módulos.
- `styles.css` — Design system **Linear Precision** com tema Escuro/Claro, contraste WCAG AA/AAA, responsividade mobile e folha de impressão em PDF.
- `js/core.js` — Motor matemático/SVG (`S`), formatador de equações (`eq`), gerador de malha crítica (`mkXs`), helpers de formulário (`inp`/`sel`), simulado com correção automática (±2%) e dicionário de 47 variáveis no SI (`VARS`).
- `js/lessons-mod1.js` a `js/lessons-mod5.js` — Conteúdo didático completo de cada módulo com diagramas SVG progressivos passo a passo.
- `js/solver-mod1.js` a `js/solver-mod5.js` — Simuladores interativos de cada módulo (Vigas, L.I., Gerber, Treliça/Ritter, Pórtico L, Seções/Jourawski, Torção, Mohr 3D, Euler, Hooke 3D, Deslocamentos `[K]`, Cross, Recalque e Mola).
- `js/lab.js` — **Laboratório Livre (Mini-Ftool MEF 1D)** com arrastar e soltar.
- `js/bank.js` — Banco de questões clássicas UTFPR/Süssekind/Martha com dicas progressivas, controle de navegação/lições, fechamento por `Esc` e retorno de foco no drawer.
- `js/tools.js` — Atlas visual, Kurt Beyer, tabelas vivas de flechas e engastamento perfeito, conversor universal, calculadora `EI`/`EA`, materiais NBR e checklist salvo no navegador.
- `obsoletos/` — Histórico de versões anteriores, relatórios de auditoria e capturas de tela preservadas para backup (ignorada pelo Git).

## Destaques da v30.4
1. **Design System Linear Precision & Acessibilidade:**
   - Tokens centralizados (`--scrim`, `--shadow-xs`, `--shadow-md`) com paridade Escuro/Claro e `@media print`.
   - Contraste corrigido em textos semânticos verdes (`--ok-tx`), `--mt` e separador `.bar-sep` usando `var(--mt)`.
   - Remoção de `style="..."` inline no `index.html` e `js/bank.js`, botões nativos em etapas clicáveis e suporte completo a `aria-expanded`, `aria-pressed`, `aria-current` e `role="tablist"`.
2. **Correção de Navegação Mobile:**
   - `pointer-events: none` no drawer fechado e no backdrop `.nav-bd` (evitando interceptação de toques), `pointer-events: auto` apenas quando abertos.
   - `z-index` elevado em `.bar-left`, área de toque confortável no `#navTrigger` (`min-height: 36px`) e retorno automático de foco ao fechar o drawer.
3. **Laboratório Livre (MEF 1D — `js/lab.js`):**
   - Montagem livre por arrastar e soltar na viga: forças pontuais `P`, cargas distribuídas trapezoidais `q1 -> q2`, momentos concentrados `M0`, apoios (Pino, Rolete, Engaste), Rótulas Internas (Gerber), Apoios Elásticos (Mola `k`) e Pilares de Apoio.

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

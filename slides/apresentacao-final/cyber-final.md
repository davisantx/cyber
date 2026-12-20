---
marp: true
theme: gaia
class: invert
paginate: true
html: true
style: |
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@300;400;500&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

  :root {
    --bg-dark:    #0D0D0F;
    --bg-card:    #131317;
    --bg-mid:     #1A1A22;
    --accent:     #A78BFA;
    --accent-2:   #34D399;
    --accent-3:   #F472B6;
    --text-main:  #F0EEF8;
    --text-muted: #7B7A8E;
    --border:     rgba(167,139,250,0.15);
    --color-background: #0D0D0F;
    --color-background-code: #131317;
    --color-background-paginate: #0D0D0F;
    --color-foreground: #F0EEF8;
    --color-highlight: #A78BFA;
    --color-highlight-hover: #C4B5FD;
  }
 

  /* ── Força fundo escuro em TUDO — anula qualquer herança do tema ── */
  section,
  section *,
  section *::before,
  section *::after {
    box-sizing: border-box !important;
  }

  section {
    font-family: 'DM Sans', sans-serif !important;
    font-size: 30px !important;
    background-color: #0D0D0F !important;
    color: #F0EEF8 !important;
    padding: 44px 60px !important;
    overflow: visible !important;
    position: relative !important;
  }
  
  section::before {
    content: '' !important;
    position: absolute !important;
    inset: 0 !important;
    background:
      radial-gradient(ellipse 70% 50% at 85% 10%, rgba(167,139,250,0.08) 0%, transparent 60%),
      radial-gradient(ellipse 50% 40% at 10% 90%, rgba(52,211,153,0.06) 0%, transparent 55%) !important;
    pointer-events: none !important;
    z-index: 0 !important;
  }

  section::after {
    font-family: 'DM Mono', monospace !important;
    font-size: 10px !important;
    color: #7B7A8E !important;
    bottom: 18px !important;
    right: 60px !important;
    background: transparent !important;
  }

  /* ── Zera backgrounds brancos do tema em todos os elementos ── */
  section div, section span, section p,
  section ul, section ol, section li,
  section h1, section h2, section h3, section h4,
  section table, section thead, section tbody,
  section tr, section td, section th,
  section blockquote, section pre, section code,
  section figure, section figcaption, section header, section footer {
    background-color: transparent !important;
    background: transparent !important;
  }

  /* ── Headings ── */
  section h1, section h2, section h3 {
    font-family: 'Syne', sans-serif !important;
    letter-spacing: -0.03em !important;
    margin: 0 0 0.3em !important;
    color: #F0EEF8 !important;
  }

  section h1 { font-size: 3rem !important;    font-weight: 800 !important; line-height: 1.08 !important; }
  section h2 { font-size: 1.65rem !important; font-weight: 700 !important; }
  section h3 { font-size: 0.95rem !important; font-weight: 600 !important; color: #A78BFA !important; margin-bottom: 0.2em !important; }

  section p {
    font-size: 0.95rem !important;
    font-weight: 300 !important;
    line-height: 1.6 !important;
    color: #C2BFDA !important;
    margin: 0 0 0.55em !important;
  }

  section strong { color: #F0EEF8 !important; font-weight: 600 !important; }
  section em     { color: #34D399 !important; font-style: normal !important; font-weight: 400 !important; }

  section code {
    font-family: 'DM Mono', monospace !important;
    font-size: 0.82em !important;
    background-color: rgba(167,139,250,0.15) !important;
    border: 1px solid rgba(167,139,250,0.25) !important;
    border-radius: 5px !important;
    padding: 1px 5px !important;
    color: #C4B5FD !important;
  }

  section pre {
    background-color: #131317 !important;
    border: 1px solid rgba(167,139,250,0.15) !important;
    border-radius: 10px !important;
    padding: 14px 18px !important;
    font-family: 'DM Mono', monospace !important;
    font-size: 0.76rem !important;
    line-height: 1.55 !important;
    color: #A0E8C0 !important;
    overflow: hidden !important;
    margin: 0 !important;
  }

  section pre code {
    background: transparent !important;
    border: none !important;
    padding: 0 !important;
    color: #A0E8C0 !important;
    font-size: 1em !important;
  }

  section ul {
    list-style: none !important;
    padding: 0 !important;
    margin: 0 !important;
  }

  section ul li {
    padding: 0.28em 0 0.28em 1.4em !important;
    position: relative !important;
    font-size: 0.9rem !important;
    font-weight: 300 !important;
    color: #C2BFDA !important;
    line-height: 1.45 !important;
  }

  section ul li::before {
    content: '▸' !important;
    position: absolute !important;
    left: 0 !important;
    color: #A78BFA !important;
    font-size: 0.72em !important;
    top: 0.48em !important;
  }

  section hr {
    border: none !important;
    height: 1px !important;
    background: linear-gradient(90deg, #A78BFA 0%, transparent 100%) !important;
    margin: 0.9em 0 !important;
    opacity: 0.35 !important;
  }

  /* ── Tabelas de conteúdo (markdown) ── */
  section table:not(.cols) {
    width: 100% !important;
    border-collapse: collapse !important;
    font-size: 0.84rem !important;
  }

  section table:not(.cols) th {
    font-family: 'Syne', sans-serif !important;
    font-size: 0.72rem !important;
    font-weight: 700 !important;
    text-transform: uppercase !important;
    letter-spacing: 0.08em !important;
    color: #A78BFA !important;
    border-bottom: 1px solid rgba(167,139,250,0.15) !important;
    padding: 8px 12px !important;
    text-align: left !important;
    background: transparent !important;
  }
  
  section table:not(.cols) td {
    padding: 8px 12px !important;
    border-bottom: 1px solid rgba(255,255,255,0.01) !important;
    color: #C2BFDA !important;
    font-weight: 300 !important;
    background: transparent !important;
  }
  
  section table:not(.cols) {
    outline: 1px solid rgba(255,255,255,0.04) !important;
    outline-offset: 0px !important;
  }

  section table:not(.cols) td {
    padding: 8px 12px !important;
    border-bottom: none !important;        /* remove borda por linha */
    color: #C2BFDA !important;
    font-weight: 300 !important;
    background: transparent !important;
  }
  
  section table:not(.cols) th {
    border-bottom: 1px solid rgba(167,139,250,0.4) !important;  /* só o cabeçalho */
    padding: 8px 12px !important;
    /* resto igual */
  }
  
  section table:not(.cols) tbody tr {
    border-bottom: 1px solid rgba(255,255,255,0.04) !important;
  }

  .table-wrap {
    border: 1px solid rgba(255,255,255,1) !important;
    border-radius: 8px !important;
    overflow: overflow !important;
  }


  /* ── Blockquote ── */
  section blockquote {
    background-color: #131317 !important;
    border: 1px solid rgba(167,139,250,0.15) !important;
    border-left: 3px solid #A78BFA !important;
    border-radius: 10px !important;
    padding: 12px 18px !important;
    margin: 0.7em 0 0.7em !important;
    font-size: 0.9rem !important;
    color: #C2BFDA !important;
    font-style: normal !important;
  }

  section blockquote p      { margin: 0 !important; color: #C2BFDA !important; font-size: 0.9rem !important; }
  section blockquote strong { color: #A78BFA !important; }

  /* ════ SLIDE CLASSES ════ */

  section.hero {
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    font-size: 26px !important;
    padding: 56px 68px !important;
    background-color: #0D0D0F !important;
  }

  section.hero h1 {
    font-size: 3.8rem !important;
    background: linear-gradient(135deg, #fff 30%, #A78BFA 70%, #34D399 100%) !important;
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
    background-clip: text !important;
    margin-bottom: 0.15em !important;
  }

  section.hero .subtitle {
    font-family: 'DM Mono', monospace !important;
    font-size: 0.88rem !important;
    color: #A78BFA !important;
    letter-spacing: 0.1em !important;
    text-transform: uppercase !important;
    margin-bottom: 1.2em !important;
    background: transparent !important;
  }

  section.hero p { max-width: 560px !important; font-size: 1rem !important; color: #A09EC0 !important; }

  section.divider {
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    font-size: 25px !important;
    background-color: #1A1A22 !important;
  }

  section.divider h2 {
    font-family: 'Syne', sans-serif !important;
    font-size: 2.8rem !important;
    font-weight: 800 !important;
    letter-spacing: -0.04em !important;
    background: linear-gradient(120deg, #fff 0%, #A78BFA 100%) !important;
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
    background-clip: text !important;
    margin: 0 !important;
  }

  section.divider .label {
    font-family: 'DM Mono', monospace !important;
    font-size: 0.9rem !important;
    letter-spacing: 0.14em !important;
    text-transform: uppercase !important;
    color: #7B7A8E !important;
    margin-bottom: 0.5em !important;
    background: transparent !important;
  }

  section.closing {
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    text-align: center !important;
    align-items: center !important;
    font-size: 25px !important;
    background-color: #0D0D0F !important;
  }

  section.closing h1 {
    font-size: 3.2rem !important;
    background: linear-gradient(135deg, #fff 20%, #A78BFA 60%, #34D399 100%) !important;
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
    background-clip: text !important;
  }

  section.closing p { max-width: 480px !important; text-align: center !important; }

  section table.cols {
    display: table !important;
    width: 100% !important;
    max-width: 100% !important;
    table-layout: fixed !important; /* extra: garante que os % sejam respeitados */
  }
  
  section img { max-width: 100% !important; }
  
  section ul li { font-size: 0.75rem !important; } /* ou o tamanho que couber */
  
  /* ════ COMPONENTS ════ */

  .card {
    background-color: #131317 !important;
    border: 1px solid rgba(167,139,250,0.15) !important;
    border-radius: 12px !important;
    padding: 16px 18px !important;
  }

  .card .num {
    font-family: 'Syne', sans-serif !important;
    font-size: 2.2rem !important;
    font-weight: 800 !important;
    color: #A78BFA !important;
    line-height: 1 !important;
    margin-bottom: 4px !important;
    background: transparent !important;
  }

  .card .label {
    font-family: 'DM Mono', monospace !important;
    font-size: 0.7rem !important;
    letter-spacing: 0.1em !important;
    text-transform: uppercase !important;
    color: #7B7A8E !important;
    background: transparent !important;
  }

  .card p { font-size: 0.82rem !important; margin: 6px 0 0 !important; color: #7B7A8E !important; line-height: 1.4 !important; }

  .tag {
    display: inline-block !important;
    font-family: 'DM Mono', monospace !important;
    font-size: 0.68rem !important;
    letter-spacing: 0.07em !important;
    text-transform: uppercase !important;
    padding: 3px 9px !important;
    border-radius: 100px !important;
    background-color: rgba(167,139,250,0.12) !important;
    border: 1px solid rgba(167,139,250,0.25) !important;
    color: #A78BFA !important;
    margin-right: 5px !important;
    margin-bottom: 5px !important;
  }

  .tag.green { background-color: rgba(52,211,153,0.1) !important;  border-color: rgba(52,211,153,0.25) !important;  color: #34D399 !important; }
  .tag.pink  { background-color: rgba(244,114,182,0.1) !important; border-color: rgba(244,114,182,0.25) !important; color: #F472B6 !important; }

  .feat {
    display: flex !important;
    align-items: flex-start !important;
    gap: 13px !important;
    padding: 12px 0 12px 0!important;
    border-bottom: 1px solid rgba(255,255,255,0.05) !important;
    background: transparent !important;
  }

  .feat:last-child { border-bottom: none !important; }

  .feat-icon {
    width: 34px !important;
    height: 34px !important;
    min-width: 34px !important;
    border-radius: 9px !important;
    background-color: rgba(167,139,250,0.12) !important;
    border: 1px solid rgba(167,139,250,0.2) !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    font-size: 1rem !important;
    margin-top: 1px !important;
  }

  .feat-body h3 { font-size: 0.88rem !important; color: #F0EEF8 !important; margin: 0 0 3px !important; background: transparent !important; }
  .feat-body p  { font-size: 0.8rem !important;  color: #7B7A8E !important; margin: 0 !important; line-height: 1.45 !important; }

  /* ── Tabela de layout de colunas (não-conteúdo) ── */
  table.cols, table.cols tr,
  table.cols td, table.cols th {
    border: none !important;
    background: transparent !important;
    padding: 0 12px 0px 12px !important;
    vertical-align: top !important;
    border-bottom: none !important;
  }

  
  .compare-col {
    background-color: #131317 !important;
    border: 1px solid rgba(167,139,250,0.15) !important;
    border-radius: 12px !important;
    padding: 16px 18px !important;
  }

  .compare-col.hl {
    border-color: rgba(167,139,250,0.4) !important;
    background-color: rgba(167,139,250,0.06) !important;
  }

  .compare-col h3 {
    font-size: 0.92rem !important;
    margin-bottom: 10px !important;
    padding-bottom: 10px !important;
    border-bottom: 1px solid rgba(167,139,250,0.15) !important;
    color: #F0EEF8 !important;
    background: transparent !important;
  }
  /* ── Tabelas de conteúdo (markdown) ── */
    section table:not(.cols) {
      width: 100% !important;
      border-collapse: collapse !important;
      font-size: 0.84rem !important;
    }
  
    /* Estilo do cabeçalho SEM bordas */
    section table:not(.cols) th {
      font-family: 'Syne', sans-serif !important;
      font-size: 0.72rem !important;
      font-weight: 700 !important;
      text-transform: uppercase !important;
      letter-spacing: 0.08em !important;
      color: #A78BFA !important;
      background: transparent !important;
      text-align: left !important;
      padding: 12px 12px !important;
      border: none !important; /* Remove a borda inferior do cabeçalho */
    }
    
    /* Estilo das células SEM bordas */
    section table:not(.cols) td {
      padding: 8px 12px !important;
      color: #C2BFDA !important;
      font-weight: 300 !important;
      background: transparent !important;
      border: none !important; /* Remove as bordas entre as linhas */
    }
  
    /* Garantia extra para remover qualquer borda aplicada diretamente na linha */
    section table:not(.cols) tr {
      border: none !important;
    }
  
    /* Mantém APENAS a borda externa do wrapper */
    .table-wrap {
      /* Usei 0.15 de opacidade para a borda branca ficar sutilmente visível. 
         Se quiser mais apagado, volte para 0.04 */
      border: 1px solid rgba(255, 255, 255, 0.15) !important; 
      border-radius: 8px !important;
      overflow: hidden !important; /* Impede que o fundo da tabela vaze pelas bordas arredondadas */
    }

    section p.caption {
      font-size: 14px !important;
      line-height: 1.3 !important;
      color: #7B7A8E !important;
      margin: 8px 0 0 !important;
    }
  
---

<!-- _class: hero -->

# Cyber
<h2> Apresentação final</h2>

<p></p>

<!--<div style="margin-top:1.4em">
  <span class="tag">Cidadania Digital</span>
  <span class="tag green"><i>Fake-News</i></span>
  <span class="tag pink">Redes Sociais</span>
</div>

<br>

<br>

<div class="subtitle">Apresentação + Jogo Digital Interativo</div>-->

---

<!-- _class: divider -->

<div class="label">01 — Apresentação do tema</div>

## Fake news e desinformação

<p style="max-width:520px;color:#A09EC0;margin-top:0.4em">Uma breve explanação do tema abordado e sua relação com Cidadania Digital</p>

---

## Porquê Fake-news e desinformação?

<p style="font-size: 25px !important"> O Digital Inteliggence Framework (DK Framework) do Institute of Electrical and Electronics Engineers (IEEE), elenca 8 competências para Cidadania Digital, uma delas é: </p>

- **Letramento midiático e informacional: possuir meios de encontrar, organizar, avaliar e analisar as informações e conteúdos de mídias consumidos, exercendo postura crítica diante deles**.

<br>

## Ideia central

A ideia central da nossa apresentação é promover o Letramento midiático informacional por meio do combate a desinformação, promovendo, por fim, a Cidadania Digital ao público jovem das escolas de Itapipoca-CE.

---

<!-- _class: divider -->

<div class="label">02 — Apresentação da ideia inicial</div>

## O que pensamos?

<p style="max-width:520px;color:#A09EC0;margin-top:0.4em"></p>

---

## Proposta

Conteúdo informátivo sobre a problemática **(slides)** e um **jogo interativo digital** simples e didático onde os alunos avaliaram cada situação e tentariam, a partir dos conhecimentos em fake-news e desinformação, escolher a opção mais adequada no contexto do letramento midiático e informacional.

## Características

- Estilo RPG;
- Separado em capítulos;
- Cada capitúlo um enredo diferente;
- Escolhas devem ser feitas ao longo da história com base nos conhecimentos obtidos e reforçados na ação.

---
<!-- _class: divider -->

<div class="label">03 — Produtos gerados</div>

## Slides + Jogo

<p style="max-width:520px;color:#A09EC0;margin-top:0.4em"></p>

---


## Tópicos centrais abordados no slide elaborado

<table class="cols">
<tr>
<td width="40%">

- O que é Cidadania Digital?
- Fake-news e desinformação
- Como identificar informações falsas

<br>

</td>
<td width="60%">

<img src="assets/slide-cyber.png">

</td>
</tr>
</table>



---

## Jogo Cyber e seu processo de desenvolvimento

<table class="cols">
<tr>
<td width="50%">

Processo de desenvolvimento:

- Inicialmente, membros da equipe propuseram características do jogo e possíveis enredos.
- Selecionamos 3 dos enredos propostos.
- Utilizamos IA para desenvolver o jogo conforme as especificações pensadas.

<br>

</td>
<td width="50%">

Detalhes sobre o uso de IA:

- Ferramenta de agente de IA: Antigravity CLI
- Principais modelos utilizados:
  - Gemini 3.8 flash
  - Gemini 4 argon

<br>

<div style="display: flex; justify-content: center;">

<img src="assets/agy-logo.png" style="margin: auto; height: 120px;">

</div>

</td>
</tr>
</table>

---

<img src="assets/jogo-cyber.png"> </img>

---

## Tecnologias envolvidas

<table class="cols">
<tr>
<td width="50%">

- HTML, CSS, JavaScript
- React 19
- Vite 6
- Custom engine (em JS Puro)
- Web Storage API
- Fullscreen API
- MatchMedia API

<br>

De modo geral:

- 100% Web e Client-side (**sem backend**)


<br>

</td>
<td width="50%">

<img src="assets/linguagens-proj.png"> </img>

</td>
</tr>
</table>

---

<!-- _class: divider -->

<div class="label">04 — Execuções nas escolas</div>

## Ação na prática...

<p style="max-width:520px;color:#A09EC0;margin-top:0.4em"></p>


---

## CEJA Padre Luiz Gonzaga Xavier de Lima


<table class="cols">
<tr>
<td width="60%">

- Ação realizada na data: 04/11/2026.
- Iniciou às 18:30 e terminou às 19:40.
- Público atento
- Realizaram 5 questões ao fim da apresentação, a pedido do próprio CEJA.
- Extendemos um pouco o conteúdo do slide para que todos apresentassem. 
- Slides + 1 capítulo do jogo.

<br>

Apresentaram:

- Todos os membros da equipe.

<br>

</td>
<td width="40%">

<img src="assets/ceja-01.jpeg"> </img>

</td>
</tr>
</table>

<br>

---

## CEITEC Itapipoca

<table class="cols">
<tr>
<td width="60%">

- Ação realizada na data: 10/11/2026.
- Iniciou às 07:45 e terminou às 8:30.
- Turma do Oitavo ano do ensino fundamental.
- Público atento e extremamemente partipativo.
- Slides + 3 capítulos do jogo.

<br>

Apresentaram:

- Davi Santos
- Pedro Ryan
- Lucas Vinicius

<br>

</td>
<td width="40%">

<img src="assets/ceitec-02.jpeg"> </img>

</td>
</tr>
</table>


<br>

---

## Francisca de Moraes

<table class="cols">
<tr>
<td width="60%">

- Ação realizada na data: 10/11/2026.
- Iniciou às 15:45 e terminou às 16:35.
- Público desatento.
- Marcado por interrupções.
- Slides + 2 capítulos do jogo.

<br>

Apresentaram:

- Davi Santos
- Pedro Ryan
- Lucas Vinicius

<br>

</td>
<td width="40%">

<img src="assets/fran-moraes-01.jpeg"> </img>

</td>
</tr>
</table>

---

## EEM Anastácio Alves Braga

<table class="cols">
<tr>
<td width="60%">

- Ação realizada na data: 12/11/2026.
- Iniciou às 13:40 e terminou às 14:20.
- Turma de primeiro ano do ensino médio.
- Público um pouco desatento ou desinteressado.
- Slides + 2 capítulos do jogo.

<br>

Apresentaram:

- Davi Santos
- Pedro Antônio
- Lucas Vinicius

<br>

</td>
<td width="40%">

<img src="assets/anastacio-01.jpeg"> </img>

</td>
</tr>
</table>

---

<!-- _class: divider -->

<div class="label">05 — Dificuldades e aprendizados</div>

## O que observamos?

<p style="max-width:52Ação na prática...0px;color:#A09EC0;margin-top:0.4em"></p>

---

## Metodologia esperada

<br> <br>

<img src="assets/t.svg"> </img>

---


<img src="assets/a.svg" style="height: 60vh; width: 100%; object-fit: contain; display: block;"> </img>

---


<!-- _class: divider -->

<div class="label">06 — Contribuições do projeto</div>

## Contribuições

<p style="max-width:520px;color:#A09EC0;margin-top:0.4em"></p>

---

## Considerações

Embora não tenha tido avaliação com a aplicação de algum tipo de questionário para mensurar o quão proveitoso a ação foi para a aquisição de conhecimentos sobre o assunto, considera-se que a ação conseguiu cumprir bem o seu papel, especialmente, na promoção dos seguintes pontos:

- Capacidade de identificar informações potencialmente falsas ou enganosas
- Compreensão da importância de verificar uma informação antes de compartilhá-la;
- Reconhecimento de atitudes responsáveis no uso das redes sociais;
- Capacidade de analisar as consequências das próprias decisões no ambiente digital;
- Compreensão dos princípios básicos da Cidadania Digital.

---

<!-- _class: closing -->

# Cyber
## No combate à desinformação

<div style="margin-top:1.6em;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
  <span class="tag">IFCE Campus Itapipoca</span>
  <span class="tag green">Bytes para Cidadania</span>
</div>

---

## Fontes

<br>

- <a href="./"> Documento de especificação: "AÇÃO DE EXTENSÃO: Cyber"</a>
- <a href="./">Documento: "PROJETO DE CURRICULARIZAÇÃO DA EXTENSÃO
“Bytes para Cidadania”"</a>
- <a href="https://www.educamaisbrasil.com.br/educacao/dicas/o-que-sao-fake-news"> O QUE são fake news? Educa Mais Brasil, [S. l.], 2019. Dicas de Educação. Disponível em: https://www.educamaisbrasil.com.br/educacao/dicas/o-que-sao-fake-news. Acesso em: 16 set. 2026.</a>
- <a href="https://doi.org/10.1590/SciELOPreprints.3294"> FORSTER, Renê et al. Fake News: O que é, como se faz e por que funciona? SciELO Preprints, 7 dez. 2021. DOI: https://doi.org/10.1590/SciELOPreprints.3294. Acesso em: 19 set. 2026. </a>
- <a href="https://rm.coe.int/information-disorder-toward-an-interdisciplinary-framework-for-researc/1680762703"> WARDLE, Claire; DERAKHSHAN, Hossein. Information Disorder: Toward an interdisciplinary framework for research and policymaking. Strasbourg: Council of Europe, 2017. Disponível em: https://rm.coe.int/information-disorder-toward-an-interdisciplinary-framework-for-researc/1680762703. Acesso em: 20 set. 2026. </a>



<script>
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('img[src$=".svg"]').forEach(img => {
    let scale = 1, panX = 0, panY = 0, isDragging = false, startX, startY;
    img.style.cursor = 'zoom-in';
    img.style.transformOrigin = '0 0';

    img.addEventListener('wheel', e => {
      e.preventDefault();
      const rect = img.getBoundingClientRect();
      const mouseX = (e.clientX - rect.left) / scale;
      const mouseY = (e.clientY - rect.top) / scale;

      const prevScale = scale;
      scale = Math.min(Math.max(1, scale + (e.deltaY < 0 ? 0.3 : -0.3)), 6);

      if (scale === 1) {
        panX = 0;
        panY = 0;
        img.style.cursor = 'zoom-in';
      } else {
        panX -= mouseX * (scale - prevScale);
        panY -= mouseY * (scale - prevScale);
        img.style.cursor = 'grab';
      }
      img.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    }, { passive: false });

    img.addEventListener('mousedown', e => {
      if (scale === 1) return;
      isDragging = true;
      startX = e.clientX - panX;
      startY = e.clientY - panY;
      img.style.cursor = 'grabbing';
      e.preventDefault();
    });

    window.addEventListener('mousemove', e => {
      if (!isDragging) return;
      panX = e.clientX - startX;
      panY = e.clientY - startY;
      img.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) { isDragging = false; img.style.cursor = 'grab'; }
    });

    img.addEventListener('dblclick', () => {
      scale = 1; panX = 0; panY = 0;
      img.style.cursor = 'zoom-in';
      img.style.transform = 'translate(0px, 0px) scale(1)';
    });
  });
});
</script>

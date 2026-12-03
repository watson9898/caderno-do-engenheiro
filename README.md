# Caderno do Engenheiro

App de exercícios de matemática para engenharia, do básico até Cálculo 3 e Análise de Sinais, com visual preto e branco de caderno.

- **67 tópicos em 7 módulos**, cada um com **5 níveis**: números e frações, álgebra, funções e gráficos, matrizes/vetores/geometria analítica, Cálculo 1, Cálculo 2 e 3 (séries, várias variáveis, EDO), complexos e Análise de Sinais (Fourier, Laplace, convolução).
- Questões **geradas na hora** (milhares de enunciados diferentes).
- Cada tópico tem **lição do zero**; cada questão tem **dica** e **passo a passo** com os números dela.
- **Guia de estudo em todos os tópicos:**
  - **Formulário** com as fórmulas do tópico, quando usar cada uma e um roteiro de **como usar o formulário**;
  - **Por onde começar?** em cada nível: objetivo do nível e passos para quem travou (não tira ponto);
  - **Decorar**: cartões das fórmulas para treinar a memória (vira o cartão e marca se lembrou).
- **Derivadas e integrais em trilha do zero:** ideia de derivada (inclinação e taxa), derivadas básicas, polinômios, tabela (eˣ, ln, sen, cos), produto/quociente, cadeia e um treino misturado "qual regra usar?"; ideia de integral (desfazer a derivada), potências, tabela, integral definida, substituição, partes e o treino "qual técnica usar?".
- Respostas em **quadradinhos** (fração com numerador e denominador, raízes x₁/x₂, matrizes, expressões com prévia).
- **Gráficos prontos**: o aluno desenha retas (2 toques) e curvas (caneta), e o app corrige o traço.
- Progressão: 8 acertos concluem um nível; o nível 2 de um tópico libera o próximo; prova de nivelamento para pular.
- **Anotações**: caderno geral e anotação "como cheguei na resposta" em cada questão; rascunho à mão.
- Funciona **offline**; o progresso fica salvo só no aparelho.

## Estrutura

- `web/` — o app (HTML/CSS/JS puro, sem dependências): `math.js` (gerador aleatório, frações, leitor de expressões, corretores), `topics1.js` e `topics2.js` (conteúdo e geradores de questões), `guia1.js` e `guia2.js` (formulários e roteiros por nível), `app.js` (telas).
- `android/` — app Android (WebView) que empacota a pasta `web/`.

## Usar

- No PC: abra `web/index.html` no navegador.
- Android: baixe o APK em **Releases** ou gere com `cd android && ./gradlew :app:assembleRelease`.

## Testes

```
node web/test/gerar_todas.js 150     # gera questões de todos os tópicos/níveis e confere as respostas
node web/test/ui_test.js <pasta>     # testa a interface no Chrome headless
node web/test/perf_test.js           # mede desempenho com CPU 6x mais lenta
```

## Versão web (iPhone, Android e computador)

Link: https://caderno-do-engenheiro.app-rotina.workers.dev

- **iPhone (Safari):** abrir o link → Compartilhar → Adicionar à Tela de Início.
- **Android (Chrome):** abrir o link → 3 pontinhos → Instalar aplicativo.
- Funciona sem internet depois da primeira abertura e se atualiza sozinho.
- Publicar: `npx wrangler deploy` (publica a pasta `web/`; subir `VERSION` em `web/sw.js` a cada mudança).

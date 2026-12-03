// ===== Guia de estudo — Módulos 1 a 4 =====
// Para cada tópico:
//   f   = formulário: [fórmula (lado que você reconhece), resultado/regra, quando usar]
//   how = como usar este formulário (específico do tópico)
//   lv  = por nível: [objetivo, 'passo 1|passo 2|passo 3'] → "Por onde começar?"
'use strict';
const GUIA = {};
function G(id, g) { GUIA[id] = g; }

// =================== MÓDULO 1 ===================
G('int-soma', {
  f: [['sinais iguais: (+a) + (+b) ou (−a) + (−b)', 'some e mantenha o sinal', 'os dois números têm o mesmo sinal'],
    ['sinais diferentes: (+a) + (−b)', 'subtraia e fique com o sinal do maior (sem sinal)', 'um positivo e um negativo'],
    ['a − (+b)', 'a + (−b)', 'subtração de positivo'],
    ['a − (−b)', 'a + b', '"menos com menos" vira mais']],
  how: 'Primeiro troque toda subtração por "soma do oposto" (linhas 3 e 4). Depois só sobra soma: veja se os sinais são iguais ou diferentes e use a linha 1 ou 2.',
  lv: [['Somar números pequenos com sinal', 'Olhe o sinal dos dois números.|Iguais? Some e repita o sinal.|Diferentes? Faça o maior menos o menor e use o sinal do maior.'],
    ['Somar dois negativos ou um positivo com um negativo', 'Marque o sinal de cada número.|Sinais iguais → some; diferentes → subtraia.|Confira na reta numérica: + anda para a direita, − para a esquerda.'],
    ['Números até 50, com subtração', 'Se tiver "− (número)", troque por "+ (oposto)".|Agora é uma soma: aplique a regra dos sinais.'],
    ['Números até 100', 'Mesmo método do nível 3.|Faça a conta sem sinal no rascunho e só no fim decida o sinal.'],
    ['Três números em sequência', 'Troque cada "− (número)" por "+ (oposto)".|Resolva da esquerda para a direita, dois de cada vez.|Escreva o resultado parcial antes de seguir.']] });

G('int-mult', {
  f: [['(+)·(+) ou (−)·(−)', '+', 'sinais iguais'], ['(+)·(−) ou (−)·(+)', '−', 'sinais diferentes'],
    ['divisão', 'mesma regra da multiplicação', 'a ÷ b com sinal'], ['vários fatores', 'conte os negativos: par → +, ímpar → −', 'três ou mais números multiplicando']],
  how: 'Faça a conta sempre SEM sinal. Depois use o formulário só para decidir o sinal: dois números → linhas 1 e 2; vários → linha 4.',
  lv: [['Multiplicar dois números com sinal', 'Multiplique sem sinal.|Sinais iguais → +; diferentes → −.'],
    ['Dividir com sinal', 'Divida sem sinal.|Mesma regra de sinais da multiplicação.'],
    ['Três fatores', 'Multiplique os números sem sinal.|Conte os negativos: par → +, ímpar → −.'],
    ['Quatro fatores', 'Multiplique de dois em dois sem sinal.|Conte os negativos no fim.'],
    ['Quatro fatores maiores', 'Mesmo método; use o rascunho para a conta.|Decida o sinal contando os negativos.']] });

G('ordem', {
  f: [['1º', '( ) depois [ ] depois { }', 'de dentro para fora'], ['2º', 'potências e raízes', ''],
    ['3º', '× e ÷, da esquerda para a direita', 'na ordem em que aparecem'], ['4º', '+ e −, da esquerda para a direita', 'por último']],
  how: 'O formulário é uma fila: resolva tudo do 1º antes de passar para o 2º, e assim por diante. Reescreva a expressão inteira a cada passo, trocando só o pedaço que você calculou.',
  lv: [['Multiplicação antes da soma', 'Ache o × e faça primeiro.|Depois a soma.'],
    ['Parênteses', 'Resolva o que está dentro do ( ).|Depois ×, por fim + e −.'],
    ['Parênteses, potência e sinais', 'Parêntese → potência → × → + e −.|Atenção ao sinal na frente do parêntese.'],
    ['Colchetes', 'Primeiro o ( ) de dentro do [ ].|Depois o resto do [ ].|Por fim, o que está fora.'],
    ['Expressão completa', 'Resolva todo o [ ] (com seus parênteses).|Depois a potência de fora.|× e ÷ da esquerda para a direita; + e − por último.']] });

G('frac-simp', {
  f: [[frac('a', 'b'), frac('a ÷ k', 'b ÷ k'), 'k divide os dois (simplificar)'], ['MDC(a, b)', 'maior número que divide a e b', 'simplificar de uma vez só'],
    ['divisível por 2', 'termina em 0, 2, 4, 6, 8', ''], ['divisível por 3', 'soma dos algarismos divisível por 3', ''], ['divisível por 5', 'termina em 0 ou 5', '']],
  how: 'Use os testes de divisibilidade (linhas 3 a 5) para achar um k que divide em cima e embaixo. Divida e repita até não ter mais divisor comum.',
  lv: [['Simplificar frações pequenas', 'Os dois são pares? Divida por 2.|Repita até não dar mais.'],
    ['Simplificar por 3', 'Teste 2, depois 3 (soma dos algarismos).|Divida em cima e embaixo pelo mesmo número.'],
    ['Fração maior que 1', 'Simplifique igual: a fração imprópria continua sendo fração.|Teste 2, 3, 5, 7, 11.'],
    ['Números maiores', 'Divida aos poucos: por 2, por 3, por 3 de novo…|Ou ache o MDC e divida de uma vez.'],
    ['Divisores menos óbvios', 'Teste 3, 7, 11, 13.|Se nenhum divide os dois, a fração já está simplificada.']] });

G('frac-soma', {
  f: [[`${frac('a', 'c')} + ${frac('b', 'c')}`, frac('a + b', 'c'), 'denominadores iguais'], [`${frac('a', 'b')} + ${frac('c', 'd')}`, 'tire o MMC(b, d) e converta as duas', 'denominadores diferentes'],
    ['converter para o MMC', 'divide o MMC pelo de baixo e multiplica pelo de cima', 'cada fração'], ['no fim', 'simplifique', 'sempre']],
  how: 'Olhe os denominadores. Iguais → linha 1. Diferentes → calcule o MMC (linha 2), converta cada fração (linha 3), some os numeradores e simplifique.',
  lv: [['Mesmo denominador', 'Some só os de cima.|Repita o de baixo.|Simplifique.'],
    ['Um denominador é múltiplo do outro', 'O MMC é o maior deles.|Converta só a outra fração.'],
    ['Denominadores diferentes', 'MMC dos dois de baixo.|MMC ÷ de baixo × de cima, em cada fração.|Some os de cima.'],
    ['Denominadores primos entre si', 'O MMC é o produto dos dois.|Converta e some.'],
    ['Três frações com sinais', 'MMC dos três.|Converta cada uma com seu sinal.|Some e subtraia os numeradores; simplifique.']] });

G('frac-mult', {
  f: [[`${frac('a', 'b')} × ${frac('c', 'd')}`, frac('a·c', 'b·d'), 'multiplicar'], [`${frac('a', 'b')} ÷ ${frac('c', 'd')}`, `${frac('a', 'b')} × ${frac('d', 'c')}`, 'dividir: conserva a 1ª, inverte a 2ª'],
    ['k (inteiro)', frac('k', '1'), 'inteiro no meio de frações'], ['cortar antes', 'simplifique um de cima com um de baixo', 'deixa a conta menor']],
  how: 'Se for divisão, primeiro transforme em multiplicação (linha 2). Depois linha 1: em cima × em cima, embaixo × embaixo. Simplifique no fim (ou corte antes, linha 4).',
  lv: [['Multiplicar frações', 'Cima × cima, baixo × baixo.|Simplifique.'],
    ['Dividir frações', 'Conserve a primeira, inverta a segunda.|Multiplique e simplifique.'],
    ['Multiplicar e simplificar', 'Corte fatores comuns antes de multiplicar.|Multiplique o que sobrou.'],
    ['Dividir com sinal', 'Resolva o sinal pela regra dos sinais.|Conserva, inverte, multiplica.'],
    ['Inteiro, multiplicação e divisão', 'Escreva o inteiro como k/1.|Troque a divisão pelo inverso.|Multiplique tudo e simplifique.']] });

G('potencias', {
  f: [['aⁿ', 'a·a·…·a (n vezes)', 'definição'], ['a⁰', '1', 'a ≠ 0'], ['a⁻ⁿ', frac(1, 'aⁿ'), 'expoente negativo'],
    ['aᵐ·aⁿ', 'aᵐ⁺ⁿ', 'mesma base multiplicando'], ['aᵐ ÷ aⁿ', 'aᵐ⁻ⁿ', 'mesma base dividindo'], ['(aᵐ)ⁿ', 'aᵐ·ⁿ', 'potência de potência'],
    ['(−a)ⁿ', 'n par → positivo; n ímpar → negativo', 'base negativa com parêntese'], [`(${frac('a', 'b')})⁻ⁿ`, `(${frac('b', 'a')})ⁿ`, 'fração com expoente negativo']],
  how: 'Ache a linha cujo formato é igual ao da questão (mesma base? expoente negativo? parêntese?). Troque a, m e n pelos números da questão e faça a conta.',
  lv: [['Calcular potência', 'Multiplique a base por ela mesma n vezes.'],
    ['Sinal e parêntese', '(−a)ⁿ: o sinal entra. −aⁿ: o sinal fica de fora.|Expoente par deixa positivo.'],
    ['Expoente negativo', 'Inverta a base.|Troque o sinal do expoente e calcule.'],
    ['Propriedades', 'Mesma base multiplicando → some expoentes.|Dividindo → subtraia (cuidado com o sinal).'],
    ['Fração com expoente negativo', 'Inverta a fração.|Eleve cima e baixo ao expoente positivo.']] });

G('raizes', {
  f: [['√a = b', 'b² = a', 'raiz quadrada'], ['∛a = b', 'b³ = a', 'raiz cúbica (aceita negativo)'], ['√(a·b)', '√a·√b', 'separar ou juntar raízes'],
    ['√(k²·m)', 'k√m', 'simplificar: tirar quadrado perfeito'], [frac('a', '√b'), frac('a√b', 'b'), 'racionalizar'], ['quadrados perfeitos', '4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144', 'decorar']],
  how: 'Para simplificar: procure na lista de quadrados perfeitos (última linha) o maior que divide o número e use a linha 4. Para racionalizar: linha 5.',
  lv: [['Raiz quadrada exata', 'Pergunte: que número vezes ele mesmo dá isso?'],
    ['Raiz cúbica', 'Que número ao cubo dá isso? Negativo dá negativo.'],
    ['Simplificar raiz', 'Ache o maior quadrado perfeito que divide.|Separe: √(k²·m) = k√m.'],
    ['Multiplicar raízes', 'Junte numa raiz só.|Simplifique o resultado.'],
    ['Racionalizar', 'Multiplique em cima e embaixo pela raiz de baixo.|Embaixo, √b·√b = b.']] });

G('porcent', {
  f: [['p% de N', frac('p', 100) + '·N', 'quanto é'], ['aumento de p%', 'N·(1 + p/100)', 'novo valor maior'], ['desconto de p%', 'N·(1 − p/100)', 'novo valor menor'],
    ['parte é quantos % do todo', frac('parte', 'todo') + '·100', 'achar a porcentagem'], ['regra de três direta', 'multiplica cruzado', 'uma cresce, a outra cresce'], ['regra de três inversa', 'multiplica reto', 'uma cresce, a outra diminui']],
  how: 'Leia a pergunta e escolha a linha: "quanto é" → 1; "aumentou/desconto" → 2 ou 3; "quantos por cento" → 4; proporção → 5 ou 6 (decida se é direta ou inversa).',
  lv: [['Porcentagem de um número', 'Escreva p/100.|Multiplique pelo número.'],
    ['Aumento e desconto', 'Aumento: × (1 + p/100). Desconto: × (1 − p/100).'],
    ['Quantos por cento', 'Parte ÷ todo.|× 100.'],
    ['Regra de três direta', 'Monte a tabela com as duas grandezas.|Mais de um → mais do outro? Direta: multiplique cruzado.'],
    ['Regra de três inversa', 'Mais de um → menos do outro? Inversa.|Multiplique reto (lado a lado) e iguale.']] });

// =================== MÓDULO 2 ===================
G('val-num', {
  f: [['troca', 'x → (número)', 'sempre com parênteses'], ['(−a)²', 'positivo', 'quadrado de negativo'], ['(−a)³', 'negativo', 'cubo de negativo'], ['ordem', 'potência → × → + −', 'depois de trocar']],
  how: 'Linha 1 primeiro (troque com parênteses), depois resolva seguindo a ordem da linha 4, usando as linhas 2 e 3 para o sinal das potências.',
  lv: [['Expressão do 1º grau', 'Troque x pelo número entre parênteses.|Multiplique e some.'],
    ['Número negativo no lugar de x', 'Use parênteses: −2·(−4).|Regra dos sinais.'],
    ['Com x²', 'Calcule x² primeiro (negativo ao quadrado fica positivo).|Depois as multiplicações e somas.'],
    ['Polinômio do 2º grau', 'Faça termo por termo no rascunho.|Some no final.'],
    ['Com x³', 'x³ de negativo é negativo.|Calcule cada termo separado e some.']] });

G('prod-not', {
  f: [['(a + b)²', 'a² + 2ab + b²', 'quadrado da soma'], ['(a − b)²', 'a² − 2ab + b²', 'quadrado da diferença'], ['(a + b)(a − b)', 'a² − b²', 'soma vezes diferença'],
    ['(a + b)³', 'a³ + 3a²b + 3ab² + b³', 'cubo'], ['(a + b)(c + d)', 'ac + ad + bc + bd', 'distributiva (chuveirinho)']],
  how: 'Compare o formato da questão com a coluna da esquerda. Se encaixar em 1 a 4, troque a e b. Se não encaixar, use sempre a linha 5: cada termo do 1º vezes cada termo do 2º.',
  lv: [['Quadrado da soma ou diferença', 'a = primeiro termo, b = segundo.|a² ± 2ab + b².'],
    ['Soma vezes diferença', 'Mesmos termos, sinais trocados → a² − b².'],
    ['Distributiva geral', 'Cada termo do 1º vezes cada termo do 2º (4 produtos).|Junte os termos com x.'],
    ['Com coeficientes', 'Mesmo chuveirinho, cuidado com 3x·3x = 9x².'],
    ['Cubo', 'Use (a + b)³ = a³ + 3a²b + 3ab² + b³.|Ou faça (a + b)²·(a + b).']] });

G('eq1', {
  f: [['a + x = b', 'x = b − a', 'número passa trocando o sinal'], ['a·x = b', 'x = b ÷ a', 'número multiplicando passa dividindo'], [`${frac('x', 'a')} = b`, 'x = a·b', 'dividindo passa multiplicando'],
    ['k(x + m)', 'kx + km', 'tirar parênteses'], ['meta', 'x sozinho de um lado', 'tudo que fizer de um lado, faça do outro']],
  how: 'Use as linhas em ordem: tire parênteses (4), junte x de um lado e números do outro (1), e por último divida (2) ou multiplique (3).',
  lv: [['Duas etapas', 'Passe o número sozinho para o outro lado.|Divida pelo número do x.'],
    ['x dos dois lados', 'Leve os x para a esquerda, números para a direita.|Junte e divida.'],
    ['Com parênteses', 'Distributiva primeiro.|Depois isole x.'],
    ['x dividido', 'Isole x/a.|Multiplique pelos dois lados.'],
    ['Resposta em fração', 'Isole x normalmente.|Se não der inteiro, deixe a fração simplificada.']] });

G('sist', {
  f: [['adição', 'some (ou subtraia) as equações para sumir uma letra', 'coeficientes iguais ou opostos'], ['multiplicar uma equação', 'k·(equação inteira)', 'para igualar coeficientes'],
    ['substituição', 'isole uma letra e coloque na outra equação', 'quando uma letra tem coeficiente 1'], ['voltar', 'com x achado, substitua numa equação para achar y', 'sempre no fim']],
  how: 'Olhe os coeficientes. Um deles é ±1? Linha 3. Senão, multiplique (linha 2) para ficarem opostos e some (linha 1). Termine com a linha 4.',
  lv: [['Sistema simples', 'Some as duas equações: y some.|Ache x, depois y.'],
    ['Coeficiente 1', 'Some as equações (y tem +1 e −1).|Substitua para achar a outra.'],
    ['Precisa multiplicar', 'Multiplique uma (ou as duas) para y ficar com coeficientes opostos.|Some.'],
    ['Com negativos', 'Mesmo método; cuidado ao multiplicar a equação inteira.'],
    ['Coeficientes diferentes', 'Multiplique as duas equações (cruzado).|Some, ache uma letra, depois a outra.']] });

G('ineq', {
  f: [['resolver', 'como equação', 'isolar x'], ['× ou ÷ por negativo', 'INVERTA o sinal (< vira >)', 'regra mais importante'], ['< e >', 'aberto (não inclui)', ''], ['≤ e ≥', 'fechado (inclui)', '']],
  how: 'Resolva como equação (linha 1). No passo de dividir, olhe: o número é negativo? Então aplique a linha 2.',
  lv: [['Isolar x', 'Passe o número, depois divida.'],
    ['Dividir por negativo', 'Na divisão por número negativo, inverta o sinal da desigualdade.'],
    ['Resultado negativo', 'Isole x; o resultado pode ser negativo sem inverter nada (só inverte se DIVIDIR por negativo).'],
    ['Com ≥', 'Mesmo método; mantenha o "ou igual".'],
    ['≥ com coeficiente negativo', 'Isole −kx.|Ao dividir por −k, inverta: ≥ vira ≤.']] });

// =================== MÓDULO 3 ===================
G('afim', {
  f: [['f(x) = ax + b', 'a: inclinação; b: onde corta o eixo y', 'função do 1º grau'], ['a > 0', 'crescente', ''], ['a < 0', 'decrescente', ''], ['no gráfico', 'a = quanto sobe ao andar 1 para a direita', 'ler a do desenho']],
  how: 'Para ler a e b da fórmula, use a linha 1. Para crescente/decrescente, linhas 2 e 3. No gráfico: b é onde a reta corta o eixo y, e a vem da linha 4.',
  lv: [['Identificar a e b', 'a: número junto do x (sem número = 1; só "−x" = −1).|b: número sozinho (sem número = 0).'],
    ['Calcular f(k)', 'Troque x pelo número.'],
    ['Ler a reta no gráfico', 'b = altura onde corta o eixo y.|Ande 1 para a direita: quanto subiu (ou desceu) é a.'],
    ['Crescente ou decrescente', 'Olhe só o sinal de a.'],
    ['Achar x para um valor', 'Monte ax + b = valor.|Resolva a equação.']] });

G('afim2', {
  f: [['raiz', 'x = −b/a', 'onde f(x) = 0'], ['a por dois pontos', frac('y₂ − y₁', 'x₂ − x₁'), 'inclinação'], ['b', 'b = y₁ − a·x₁', 'depois de achar a']],
  how: 'Raiz: linha 1. Reta por dois pontos: primeiro a (linha 2), depois b (linha 3) usando qualquer um dos pontos.',
  lv: [['Raiz', 'Iguale ax + b = 0.|Isole x.'], ['Raiz com negativos', 'Mesmo método; atenção aos sinais.'],
    ['Reta por 2 pontos', 'a = Δy/Δx.|b = y − a·x num dos pontos.'], ['Reta decrescente', 'Mesmo método; Δy negativo dá a negativo.'], ['Reta qualquer', 'Calcule a.|Use um ponto para b.|Confira com o outro ponto.']] });

G('draw-reta', {
  f: [['ponto 1', '(0, b)', 'onde corta o eixo y'], ['ponto 2', 'x = 1 → y = a + b', 'ande 1 para a direita'], ['a fracionário p/q', 'ande q para a direita, suba p', 'para cair na grade']],
  how: 'Marque o ponto 1, depois o ponto 2 (ou linha 3 se a for fração) e use a ferramenta Reta com esses dois toques.',
  lv: [['Reta pela origem', 'Ponto (0, 0).|x = 1 → y = a.'], ['Reta com b', '(0, b).|(1, a + b).'], ['a e b quaisquer', 'Mesmo método; se a for negativo, desça.'],
    ['a fracionário', 'Ande o denominador para a direita e suba o numerador.'], ['Fração com b', 'Comece em (0, b), depois ande q e suba p.']] });

G('bhaskara', {
  f: [['ax² + bx + c = 0', 'identifique a, b, c', 'sempre primeiro'], ['Δ', 'b² − 4ac', 'discriminante'], ['x', frac('−b ± √Δ', '2a'), 'raízes'],
    ['Δ > 0 / = 0 / < 0', '2 raízes / 1 raiz / nenhuma real', 'quantas raízes'], ['b = 0', 'x² = −c/a', 'atalho: incompleta']],
  how: 'Linha 1 (ache a, b, c com sinal), linha 2 (Δ), linha 4 (quantas raízes) e linha 3 (as raízes). Se faltar o b, a linha 5 é mais rápida.',
  lv: [['Incompleta (sem b)', 'Isole x².|Tire a raiz: ±.'], ['Incompleta de novo', 'x² = número → x = ±√número.'], ['Completa', 'a, b, c com sinal.|Δ = b² − 4ac.|x = (−b ± √Δ)/2a.'],
    ['Com a ≠ 1', 'Mesmo método; cuidado com 2a no denominador.'], ['Só o Δ', 'Calcule Δ.|Positivo: 2, zero: 1, negativo: 0 raízes reais.']] });

G('vertice', {
  f: [['xᵥ', frac('−b', '2a'), 'x do vértice'], ['yᵥ', 'f(xᵥ)', 'troque x por xᵥ'], ['a > 0', 'abre para cima → vértice é mínimo', ''], ['a < 0', 'abre para baixo → vértice é máximo', '']],
  how: 'Ache xᵥ (linha 1), depois substitua na função (linha 2). O sinal de a (linhas 3 e 4) diz se é máximo ou mínimo.',
  lv: [['Vértice com a = 1', 'xᵥ = −b/2.|yᵥ = f(xᵥ).'], ['Mesmo tipo', 'Repita: xᵥ e depois yᵥ.'], ['a negativo', 'xᵥ = −b/(2a) com a negativo.|Cuidado com os sinais.'],
    ['a = 2 ou 3', 'Divida por 2a.|Substitua com cuidado.'], ['Máximo ou mínimo', 'Sinal de a decide.|O valor é yᵥ.']] });

G('draw-parab', {
  f: [['y = a(x − h)² + k', 'vértice (h, k)', 'forma canônica'], ['a > 0 / a < 0', 'abre para cima / para baixo', ''], ['y = (x − r₁)(x − r₂)', 'raízes r₁ e r₂, vértice no meio', 'forma fatorada'], ['|a| < 1', 'mais aberta', '|a| > 1: mais fechada']],
  how: 'Descubra o vértice (linha 1 ou 3) e para onde abre (linha 2). Marque mais um ponto de cada lado (x = h ± 1) e desenhe com a caneta.',
  lv: [['y = x² + k', 'Vértice (0, k).|Abre para cima.'], ['y = (x − h)²', 'Vértice (h, 0).|Atenção: (x − 2) → h = 2; (x + 3) → h = −3.'], ['Com sinal de menos', 'Vértice (h, k).|a negativo: abre para baixo.'],
    ['a = ½', 'Mais aberta: em x = h ± 2, y muda 2.'], ['Forma fatorada', 'Raízes nos parênteses.|Vértice no meio delas.']] });

G('compos', {
  f: [['f(g(k))', 'calcule g(k) primeiro, depois f do resultado', 'composição com número'], ['f(g(x))', 'em f, troque x por g(x) inteira', 'composição com x'], ['f⁻¹(y)', 'o x tal que f(x) = y', 'inversa']],
  how: 'Sempre de dentro para fora: a função de dentro é calculada primeiro (linhas 1 e 2). Para a inversa, monte f(x) = y e resolva para x (linha 3).',
  lv: [['f(g(número))', 'Calcule g(k).|Coloque o resultado em f.'], ['Com x²', 'Mesmo método.'], ['g(f(número))', 'Agora f é a de dentro.'], ['f(g(x))', 'Troque o x de f por (g(x)).'], ['Inversa', 'Faça f(x) = valor.|Resolva para x.']] });

G('expo', {
  f: [['aˣ = aⁿ', 'x = n', 'mesma base: iguale os expoentes'], ['fatorar', 'escreva os números como potência de um primo', '8 = 2³, 16 = 2⁴…'], [frac(1, 'aⁿ'), 'a⁻ⁿ', 'fração com 1 em cima'], ['crescimento', 'P(t) = P₀·2<sup>t/T</sup>', 'dobra a cada T']],
  how: 'Use a linha 2 para deixar os dois lados com a mesma base, e a linha 1 para igualar os expoentes. Frações: linha 3.',
  lv: [['Base igual', 'Escreva o número como potência da base.|Iguale expoentes.'], ['Expoente com soma', 'Mesma base.|Iguale e resolva a equação.'], ['Base fracionária', '1/2 = 2⁻¹.|Mesma base, iguale.'],
    ['Bases diferentes', 'Escreva 8 e 16 como potências de 2.|Iguale expoentes.'], ['Aplicação', 'Calcule t/T.|P₀ × 2 elevado a isso.']] });

G('log-def', {
  f: [['log_b a = x', 'bˣ = a', 'definição: logaritmo é um expoente'], ['log a (sem base)', 'base 10', ''], ['ln a', 'base e', ''], ['log_b 1', '0', ''], ['log_b b', '1', '']],
  how: 'Use a linha 1 para trocar a pergunta "log_b a = ?" por "b elevado a quanto dá a?".',
  lv: [['Log exato', 'b elevado a quanto dá a?'], ['Log de fração', '1/16 = 4⁻² → expoente negativo.'], ['Bases diferentes', 'Escreva base e número como potência do mesmo primo.|Divida os expoentes.'],
    ['Base 10', 'Conte as casas decimais: 0,001 = 10⁻³.'], ['Equação', 'log_b x = n → x = bⁿ.']] });

G('log-prop', {
  f: [['log a + log b', 'log(a·b)', 'soma vira produto'], ['log a − log b', 'log(a/b)', 'diferença vira divisão'], ['k·log a', 'log(aᵏ)', 'número na frente vira expoente'],
    ['log_b a', frac('log_c a', 'log_c b'), 'mudança de base']],
  how: 'Ache o formato na coluna da esquerda e reescreva como a coluna do meio; depois use a definição de log.',
  lv: [['Soma de logs', 'Calcule cada log ou junte num só.'], ['Diferença', 'log(a/b) e calcule.'], ['Coeficiente', 'k·log a = log aᵏ.'], ['Mudança de base', 'Passe para base 2 (ou 10).|Divida.'], ['Equação com logs', 'Junte num log só.|Volte para exponencial.|Descarte x que deixa log de negativo.']] });

G('trig', {
  f: [['sen 30°, 45°, 60°', '½, √2/2, √3/2', 'decorar'], ['cos 30°, 45°, 60°', '√3/2, √2/2, ½', 'é o seno ao contrário'], ['tg', 'sen ÷ cos', ''],
    ['graus → rad', '× π/180', ''], ['rad → graus', 'troque π por 180°', ''], ['quadrantes', 'sen + no 1º e 2º; cos + no 1º e 4º', 'sinal']],
  how: 'Ângulos notáveis: linhas 1 a 3. Conversão: linhas 4 e 5. Ângulo maior que 90°: ache o ângulo de referência e o sinal pela linha 6.',
  lv: [['Notável', 'Tabela: sen sobe ½ → √2/2 → √3/2; cos desce.'], ['45°', '√2/2 para sen e cos.'], ['Graus para rad', 'Divida por 180 e simplifique.'], ['Rad para graus', 'Troque π por 180.'], ['Outros quadrantes', 'Ângulo de referência.|Sinal pelo quadrante.']] });

G('senoide', {
  f: [['y = A·sen(Bx)', 'amplitude |A|', 'altura máxima'], ['período', 'T = 2π/B', 'tamanho de uma onda'], ['+ D', 'sobe a onda D', 'deslocamento vertical'], ['sen 0 = 0, cos 0 = 1', 'onde começa', '']],
  how: 'Leia A, B e D da fórmula e use as linhas para saber altura, largura e onde a onda começa.',
  lv: [['Amplitude', 'Número na frente do sen/cos.'], ['Período', 'T = 2π/B.'], ['Desenhar A·sen x', 'Zeros em 0 e ±π; picos ±A em ±π/2.'], ['Desenhar com + D', 'Desenhe e suba D.'], ['Desenhar com B', 'Período 2π/B: a onda fica mais apertada.']] });

// =================== MÓDULO 4 ===================
G('matriz', {
  f: [['A + B', 'soma posição a posição', 'mesmo tamanho'], ['k·A', 'multiplica cada elemento', ''], ['A·B', 'linha de A × coluna de B, somando', 'colunas de A = linhas de B'],
    ['inversa 2×2', frac('1', 'det') + '·[d −b; −c a]', 'troca a e d, troca sinal de b e c']],
  how: 'Escolha a linha da operação pedida. No produto, para cada posição (i, j): linha i da 1ª com coluna j da 2ª.',
  lv: [['Somar', 'Mesma posição com mesma posição.'], ['Escalar', 'Multiplique todos.'], ['Produto 2×2', 'Linha × coluna, somando os produtos.'], ['Produto maior', 'Confira tamanhos; repita linha × coluna.'], ['Inversa', 'det = ad − bc.|Troca, troca sinal, divide pelo det.']] });

G('determ', {
  f: [['2×2', 'ad − bc', 'principal menos secundária'], ['3×3 (Sarrus)', 'repete 2 colunas; soma ↘ menos soma ↗', ''], ['det = 0', 'matriz sem inversa', '']],
  how: '2×2: linha 1. 3×3: copie as duas primeiras colunas à direita e use a linha 2.',
  lv: [['2×2', 'ad − bc.'], ['2×2 com negativos', 'Cuidado: menos com menos.'], ['3×3', 'Sarrus: 3 diagonais ↘ menos 3 diagonais ↗.'], ['3×3 com zeros', 'Diagonais com zero valem 0.'], ['Achar k', 'Monte ad − bc = 0 e isole k.']] });

G('vetor', {
  f: [['u + v', '(x₁ + x₂, y₁ + y₂)', 'soma'], ['k·u', '(k·x, k·y)', 'escalar'], ['|u|', '√(x² + y²) ou √(x² + y² + z²)', 'módulo (tamanho)'],
    ['u·v', 'x₁x₂ + y₁y₂ (+ z₁z₂)', 'produto escalar'], ['u ⊥ v', 'u·v = 0', 'perpendiculares']],
  how: 'Escolha a linha pelo que foi pedido e troque as coordenadas.',
  lv: [['Soma e escalar', 'Multiplique v pelo número.|Some coordenada a coordenada.'], ['Módulo', '√(x² + y²).'], ['Produto escalar', 'x com x, y com y, some.'], ['Módulo 3D', 'Inclua z².'], ['Perpendicular', 'u·v = 0 e isole k.']] });

G('geoan', {
  f: [['distância', '√(Δx² + Δy²)', 'entre dois pontos'], ['ponto médio', '((x₁ + x₂)/2, (y₁ + y₂)/2)', ''], ['inclinação', 'Δy/Δx', ''],
    ['ponto–reta', frac('|ax₀ + by₀ + c|', '√(a² + b²)'), 'reta ax + by + c = 0'], ['circunferência', 'x² + y² + Dx + Ey + F = 0 → centro (−D/2, −E/2), r² = xc² + yc² − F', '']],
  how: 'Leia o que se pede e use a linha correspondente, trocando as coordenadas com sinal.',
  lv: [['Distância', 'Δx e Δy.|Raiz da soma dos quadrados.'], ['Ponto médio', 'Média dos x, média dos y.'], ['Inclinação', 'Δy/Δx.'], ['Ponto à reta', 'Substitua o ponto em ax + by + c.|Módulo ÷ √(a² + b²).'], ['Circunferência', 'Centro = (−D/2, −E/2).|r² = xc² + yc² − F.']] });

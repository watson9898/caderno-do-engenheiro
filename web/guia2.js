// ===== Guia de estudo — Módulos 5 a 7 (formato em guia1.js) =====
'use strict';

// =================== MÓDULO 5 · limites ===================
G('lim1', {
  f: [['lim f(x) com f contínua', 'f(a): substitua direto', 'polinômio, eˣ, sen, cos, fração com denominador ≠ 0'], ['lim (f ± g)', 'lim f ± lim g', ''], ['lim (f/g)', 'lim f ÷ lim g', 'se lim g ≠ 0']],
  how: 'Sempre tente a linha 1 primeiro: troque x pelo número. Se der um número normal, acabou. Se der 0/0, é assunto do próximo tópico.',
  lv: [['Polinômio do 1º grau', 'Troque x pelo número.'], ['Polinômio do 2º grau', 'Substitua com parênteses e faça a conta.'], ['Fração', 'Confira que o denominador não dá 0.|Substitua em cima e embaixo.'], ['Fração com negativos', 'Mesmo método.'], ['Com eˣ e cos', 'e⁰ = 1, cos 0 = 1, sen 0 = 0.']] });

G('lim00', {
  f: [['0/0', 'indeterminação: simplifique antes', 'substituir deu 0/0'], ['x² − a²', '(x − a)(x + a)', 'diferença de quadrados'], ['x² + bx + c', '(x − r₁)(x − r₂)', 'fatorar pelas raízes'],
    ['√x − r', 'multiplique pelo conjugado √x + r', 'raiz no limite'], [`lim ${frac('sen(kx)', 'x')}`, 'k', 'limite fundamental (x → 0)']],
  how: 'Se substituir deu 0/0, o número a é raiz de cima e de baixo: então (x − a) é fator dos dois. Fatore (linhas 2 e 3), corte (x − a) e substitua de novo.',
  lv: [['Diferença de quadrados', 'Fatore o de cima.|Corte o fator igual ao de baixo.|Substitua.'], ['Trinômio', 'Um fator é (x − a).|Ache o outro e corte.'], ['Fatorar os dois', 'Fatore em cima e embaixo.|Corte (x − a).'],
    ['Raiz', 'Multiplique pelo conjugado.|Simplifique e substitua.'], ['Seno', 'sen(kx)/(mx) → k/m.']] });

G('liminf', {
  f: [['grau de cima = grau de baixo', 'razão dos coeficientes líderes', 'x → ∞'], ['grau de cima < grau de baixo', '0', ''], ['grau de cima > grau de baixo', '±∞', 'sinal pelos líderes'],
    ['(1 + k/x)ˣ', 'eᵏ', 'limite exponencial'], ['√(…) − x', 'multiplique pelo conjugado', '∞ − ∞']],
  how: 'Para frações de polinômios, compare só os maiores expoentes de cima e de baixo (linhas 1 a 3).',
  lv: [['Mesmo grau', 'Divida os coeficientes dos maiores expoentes.'], ['Graus diferentes', 'Embaixo maior → 0.'], ['Em cima maior', 'Vai a infinito; sinal = sinal dos líderes.'], ['Exponencial', '(1 + k/x)ˣ → eᵏ.'], ['Conjugado', 'Multiplique e divida pelo conjugado; divida tudo por x.']] });

// =================== MÓDULO 5 · derivadas ===================
const DER_FORM = [['(c)\'', '0', 'número sozinho'], ['(x)\'', '1', ''], ['(k·x)\'', 'k', 'reta'], ['(xⁿ)\'', 'n·xⁿ⁻¹', 'desce o expoente e tira 1'],
  ['(c·f)\'', 'c·f\'', 'número da frente fica'], ['(f ± g)\'', 'f\' ± g\'', 'termo a termo'], [`(${frac(1, 'xⁿ')})'`, '(x⁻ⁿ)\' = −n·x⁻ⁿ⁻¹', 'reescreva antes'], ['(√x)\'', `(x<sup>1/2</sup>)' = ${frac(1, '2√x')}`, 'reescreva antes']];
const TAB_FORM = [['(eˣ)\'', 'eˣ', 'ela mesma'], ['(ln x)\'', frac(1, 'x'), ''], ['(sen x)\'', 'cos x', ''], ['(cos x)\'', '−sen x', 'sinal troca'], ['(tg x)\'', 'sec² x', '']];
const REGRAS_FORM = [['(u·v)\'', 'u\'·v + u·v\'', 'produto'], [`(${frac('u', 'v')})'`, frac("u'·v − u·v'", 'v²'), 'quociente'], ['[f(g(x))]\'', 'f\'(g(x))·g\'(x)', 'cadeia: fora × dentro'],
  ['(uⁿ)\'', 'n·uⁿ⁻¹·u\'', 'cadeia com potência'], ['(eᵘ)\'', 'eᵘ·u\'', 'cadeia com exponencial'], ['(ln u)\'', frac("u'", 'u'), 'cadeia com ln'], ['(sen u)\'', 'cos u · u\'', ''], ['(√u)\'', frac("u'", '2√u'), '']];
const DER_HOW = 'Olhe o formato da função e procure na coluna da esquerda a linha com o mesmo "desenho" (é potência? é eˣ? é produto? tem algo dentro?). Troque as letras (n, c, u, v) pelo que está na sua questão, faça a conta e simplifique. Termo a termo: use uma linha para cada termo.';

G('der-ideia', {
  f: [['inclinação entre 2 pontos', frac('y₂ − y₁', 'x₂ − x₁'), 'reta por dois pontos'], ['taxa média de f entre a e b', frac('f(b) − f(a)', 'b − a'), 'quanto f muda por unidade de x'],
    ['f\'(a) (definição)', `lim<sub>h→0</sub> ${frac('f(a + h) − f(a)', 'h')}`, 'inclinação exata no ponto'], ['reta f(x) = mx + q', 'f\'(x) = m', 'inclinação constante'], ['constante f(x) = c', 'f\'(x) = 0', 'reta deitada'],
    ['velocidade', 'v(t) = s\'(t)', 'derivada da posição'], ['corrente', 'i(t) = q\'(t)', 'derivada da carga']],
  how: 'Este formulário mostra o SIGNIFICADO da derivada. Dois pontos → linha 1 ou 2. "Use a definição" → linha 3: monte o quociente, simplifique o h e só então faça h = 0. Velocidade e corrente são taxas: derive.',
  lv: [['Inclinação de uma reta por dois pontos', 'Calcule Δy = y₂ − y₁ (quanto subiu).|Calcule Δx = x₂ − x₁ (quanto andou).|m = Δy ÷ Δx.'],
    ['Taxa média de variação', 'Calcule f(a) e f(b) trocando x pelos números.|Faça [f(b) − f(a)] ÷ (b − a).|É a inclinação da reta que liga os dois pontos da curva.'],
    ['Derivada de reta e de constante', 'É reta (mx + q)? A derivada é m, o número que multiplica x.|É só um número? Derivada 0.'],
    ['Derivada pela definição', 'Escreva f(a + h) trocando x por (a + h).|Desenvolva o quadrado: (a + h)² = a² + 2ah + h².|Subtraia f(a): sobram só termos com h.|Divida por h e depois troque h por 0.'],
    ['Aplicação: velocidade', 'Velocidade = derivada da posição.|(at² + bt + c)\' = 2at + b.|Troque t pelo instante pedido.']] });

G('der-basicas', {
  f: DER_FORM,
  how: DER_HOW + ' Lembre a frase: "desce o expoente multiplicando e tira 1". Raiz e x no denominador: escreva como potência ANTES (linhas 7 e 8).',
  lv: [['Constante e reta', 'Só um número? Derivada 0.|kx? Derivada k.|Soma: derive cada parte (o número sozinho vira 0).'],
    ['Potência xⁿ', 'Desça o expoente para a frente.|Tire 1 do expoente.|Ex.: (x⁴)\' = 4x³.'],
    ['Número vezes potência', 'O número da frente fica esperando.|Derive xⁿ → n·xⁿ⁻¹.|Multiplique o número da frente por n.'],
    ['x no denominador', 'Reescreva c/xⁿ como c·x⁻ⁿ.|Desça o −n e tire 1: o expoente fica −n − 1 (mais negativo).|Pode voltar para fração no fim.'],
    ['Raiz', 'Reescreva √x = x<sup>1/2</sup> e ∛x = x<sup>1/3</sup>.|Desça a fração e tire 1: 1/2 − 1 = −1/2.|x<sup>−1/2</sup> = 1/√x.']] });

G('der-pot', {
  f: DER_FORM,
  how: DER_HOW,
  lv: [['Polinômio do 2º grau', 'Separe os termos pelos sinais.|ax² → 2ax; bx → b; número sozinho → 0.|Junte.'],
    ['Polinômio do 3º grau', 'Um termo por vez: desce e tira 1.|Não esqueça o sinal de cada termo.'],
    ['Polinômio grande', 'Faça uma linha no rascunho para cada termo.|Junte no fim.'],
    ['Com fração e raiz', 'Reescreva b/x = b·x⁻¹ e √x = x<sup>1/2</sup>.|Derive cada termo pela potência.|Volte para fração no fim.'],
    ['Derivada num ponto', 'Primeiro derive (fica uma fórmula com x).|Depois troque x pelo número.|Nunca troque antes de derivar!']] });

G('der-tab', {
  f: [...TAB_FORM, ['(c·f)\'', 'c·f\'', 'número da frente fica'], ['(f ± g)\'', 'f\' ± g\'', 'termo a termo'], ['ciclo', 'sen → cos → −sen → −cos → sen', 'cada seta é uma derivada']],
  how: DER_HOW + ' Aqui o x aparece puro (sem nada dentro): use a tabela direto.',
  lv: [['eˣ', '(eˣ)\' = eˣ.|O número da frente fica; número sozinho some.'],
    ['sen e cos', 'sen → cos.|cos → −sen (o sinal troca!).|Multiplique pelo número da frente.'],
    ['ln x', '(ln x)\' = 1/x.|c·ln x → c/x.'],
    ['Soma de três funções', 'Uma linha da tabela para cada termo.|Cuidado com o sinal do cos.'],
    ['Potência + tabela', 'xⁿ pela potência, ln e sen pela tabela.|Junte mantendo os sinais.']] });

G('der-prod', {
  f: REGRAS_FORM.slice(0, 2).concat(DER_FORM.slice(3, 6)),
  how: DER_HOW + ' Antes de usar a fórmula, monte o "quadrinho": u = …, u\' = …, v = …, v\' = …. Depois é só encaixar.',
  lv: [['Produto x·(reta)', 'u = x (u\' = 1); v = a reta (v\' = coeficiente do x).|u\'v + uv\'.|Pode distribuir e juntar no fim.'],
    ['Produto x²·(reta)', 'u = x² (u\' = 2x).|Monte o quadrinho e aplique u\'v + uv\'.'],
    ['Produto (x² + c)·(reta)', 'u\' = 2x; v\' = coeficiente.|Aplique a fórmula; não precisa simplificar.'],
    ['Quociente de retas', 'u = de cima, v = de baixo.|(u\'v − uv\') ÷ v².|Cuidado com a ordem: começa com u\' (derivada de cima).'],
    ['Quociente x²/(reta)', 'u = x², u\' = 2x; v = reta, v\' = coeficiente.|(u\'v − uv\')/v².']] });

G('der-cadeia', {
  f: REGRAS_FORM.slice(2),
  how: DER_HOW + ' Na cadeia, identifique "o de fora" (potência, raiz, sen, e^…) e "o de dentro" (u). Derive o de fora mantendo o de dentro igual e multiplique por u\'.',
  lv: [['(reta)ⁿ', 'Fora: potência n. Dentro: u = a reta.|n·uⁿ⁻¹ (u copiado igual).|Multiplique pela derivada da reta.'],
    ['(x² + c)ⁿ', 'Mesmo esquema; u\' = 2x.'],
    ['Raiz de algo', '(√u)\' = u\'/(2√u).|u\' = derivada do que está dentro da raiz.'],
    ['sen de algo', 'cos(mesma coisa) × derivada de dentro.'],
    ['e elevado a algo', 'eᵘ fica igual, multiplicado por u\' (derivada do expoente).']] });

G('der-trans', {
  f: [...TAB_FORM, ...REGRAS_FORM],
  how: DER_HOW + ' Aqui as funções da tabela vêm com algo dentro (cadeia) ou multiplicando (produto). Decida a regra primeiro, depois use a tabela para cada pedaço.',
  lv: [['e<sup>kx</sup>', 'Cadeia: e<sup>kx</sup> fica igual × k.|Número da frente multiplica também.'], ['sen(kx) e cos(kx)', 'Tabela + cadeia: × k.|cos → −sen.'],
    ['ln de algo', '(ln u)\' = u\'/u.|Derivada de dentro em cima, o de dentro embaixo.'], ['Produto com eˣ ou sen', 'u\'v + uv\', usando a tabela em cada pedaço.'], ['Misturado', 'Pergunte: produto? cadeia? soma?|Aplique uma regra por vez.']] });

G('der-mix', {
  f: [['soma de termos simples', 'termo a termo', 'xⁿ, eˣ, ln x, sen x, cos x com x puro'], ['f·g', 'produto: u\'v + uv\'', 'duas funções de x multiplicando'], ['f/g', 'quociente: (u\'v − uv\')/v²', 'divisão de funções de x'],
    ['f(algo que não é só x)', 'cadeia: fora × dentro', 'parêntese, raiz, expoente ou sen com algo dentro'], ['última operação', 'decide a regra', 'pense em calcular f(2) na calculadora']],
  how: 'Este formulário é um "mapa de decisão". Imagine calcular f(2) na calculadora: a ÚLTIMA operação que você faria aponta a linha. Soma → linha 1; vezes → 2; divisão → 3; aplicar potência/raiz/sen/exp num resultado → 4.',
  lv: [['Escolher a regra', 'Procure × entre duas funções de x → produto.|Fração com x embaixo → quociente.|Algo diferente de x dentro de ( ), √, sen, e^ → cadeia.|Senão → termo a termo.'],
    ['Regras básicas', 'Decida: é só soma de termos simples?|Use potência e tabela termo a termo.'],
    ['Produto ou cadeia simples', 'Produto: quadrinho u, u\', v, v\'.|Cadeia: fora × dentro.'],
    ['Quociente ou cadeia', 'Fração → quociente.|Raiz/sen/ln de algo → cadeia.'],
    ['Misturado difícil', 'Ache a última operação.|Aplique essa regra e, dentro dela, as outras.']] });

G('tangente', {
  f: [['inclinação no ponto', 'm = f\'(x₀)', 'derive e substitua'], ['ponto de tangência', '(x₀, f(x₀))', 'calcule f no ponto'], ['reta', 'y − f(x₀) = m(x − x₀)', 'equação da tangente'], ['forma final', 'y = mx + q', 'isole y']],
  how: 'São sempre 3 passos: ponto (linha 2), inclinação (linha 1), reta (linha 3 → 4).',
  lv: [['Só a inclinação', 'Derive f.|Troque x por x₀: m = f\'(x₀).'], ['Equação da tangente', 'f(x₀) e m.|y − f(x₀) = m(x − x₀).|Isole y para achar q.'], ['Com fração', 'Mesmo método; cuidado com ½.'],
    ['Desenhar a tangente', 'Ache o ponto e m.|Desenhe a reta passando no ponto com essa inclinação.'], ['Desenhar com fração', 'Mesmo método.']] });

G('maxmin', {
  f: [['ponto crítico', 'f\'(x) = 0', 'tangente horizontal'], ['f\'\'(x₀) > 0', 'mínimo local (∪)', ''], ['f\'\'(x₀) < 0', 'máximo local (∩)', ''], ['valor máximo/mínimo', 'f(x₀)', 'substitua na f original'],
    ['otimização', 'escreva a grandeza em função de 1 variável, derive e iguale a 0', 'problemas']],
  how: 'Linha 1 acha onde pode ser máximo/mínimo; linhas 2 e 3 decidem qual; linha 4 dá o valor. Problema escrito: linha 5.',
  lv: [['Ponto crítico', 'Derive.|Iguale a zero e resolva.'], ['Valor extremo', 'Ache x crítico.|Calcule f nesse x.'], ['Dois pontos críticos', 'f\'(x) = 3x² − k = 0.|x² = k/3 → ±.'],
    ['Máximo ou mínimo', 'Calcule f\'\'(x₀).|Positivo → mínimo; negativo → máximo.'], ['Otimização', 'Lados x e (P/2 − x).|A(x) = x(P/2 − x).|A\' = 0.']] });

// =================== MÓDULO 5 · integrais ===================
const INT_FORM = [['∫k dx', 'kx + C', 'número sozinho'], ['∫xⁿ dx', frac('xⁿ⁺¹', 'n + 1') + ' + C', 'soma 1 e divide (n ≠ −1)'], ['∫c·f dx', 'c·∫f dx', 'número da frente fica'], ['∫(f ± g)dx', '∫f dx ± ∫g dx', 'termo a termo'],
  [`∫${frac(1, 'xⁿ')} dx`, '∫x⁻ⁿ dx', 'reescreva antes'], ['∫√x dx', `∫x<sup>1/2</sup> dx = ${frac(2, 3)}x<sup>3/2</sup>`, 'reescreva antes']];
const INT_TAB = [['∫eˣ dx', 'eˣ + C', ''], [`∫${frac(1, 'x')} dx`, 'ln|x| + C', 'o caso n = −1'], ['∫cos x dx', 'sen x + C', ''], ['∫sen x dx', '−cos x + C', 'sinal!'],
  ['∫e<sup>kx</sup> dx', frac('e<sup>kx</sup>', 'k') + ' + C', 'divide por k'], ['∫cos(kx) dx', frac('sen(kx)', 'k') + ' + C', ''], ['∫sen(kx) dx', '−' + frac('cos(kx)', 'k') + ' + C', '']];
const INT_HOW = 'Procure na coluna da esquerda a linha com o mesmo formato da sua integral, troque as letras (n, k, c) pelos números da questão e escreva o resultado. Termo a termo: uma linha para cada termo. NO FIM, CONFIRA DERIVANDO: a derivada da sua resposta tem que dar o que estava dentro da integral.';

G('int-ideia', {
  f: [['∫f(x) dx = F(x) + C', 'significa F\'(x) = f(x)', 'integral desfaz a derivada'], ['+ C', 'qualquer constante (some ao derivar)', 'no app não precisa digitar'], ...INT_FORM],
  how: INT_HOW + ' A ideia central: derivar "desce e tira 1"; integrar faz o contrário, "soma 1 e divide".',
  lv: [['Reconhecer a antiderivada', 'Derive cada opção.|A que der exatamente a função do enunciado é a certa.|Opções que "desceram o expoente" estão derivando, não integrando.'],
    ['Integral de constante', '∫k dx = kx: que função tem derivada k? Uma reta.'],
    ['Integral de xⁿ', 'Some 1 no expoente.|Divida pelo novo expoente.|Confira derivando.'],
    ['Número vezes xⁿ', 'O número fica esperando.|Integre xⁿ e multiplique.'],
    ['x no denominador ou raiz', 'Reescreva: c/xⁿ = c·x⁻ⁿ; √x = x<sup>1/2</sup>.|Some 1 ao expoente (−3 + 1 = −2; 1/2 + 1 = 3/2).|Divida pelo novo expoente.']] });

G('int-pot', {
  f: INT_FORM, how: INT_HOW,
  lv: [['Reta', '∫ax dx = a·x²/2.|∫b dx = bx.|Junte.'], ['Polinômio', 'Cada termo: soma 1 e divide.|Junte com + C.'], ['Com 1/x²', 'Reescreva 1/x² = x⁻².|Integre: x⁻¹/(−1) = −1/x.'],
    ['Com raiz', '√x = x<sup>1/2</sup> → x<sup>3/2</sup>·2/3.|Integre o resto termo a termo.'], ['Produto de parênteses', 'Não existe regra do produto para integral simples: distribua primeiro.|Depois termo a termo.']] });

G('int-tab', {
  f: INT_TAB, how: INT_HOW + ' Se dentro tem kx (número vezes x), use as linhas com k: divida por k.',
  lv: [['eˣ', '∫eˣ dx = eˣ.|Número da frente fica.'], ['sen e cos', '∫cos = sen.|∫sen = −cos (o menos aparece na integral do seno).'], ['1/x', '∫c/x dx = c·ln|x|.'],
    ['Com kx dentro', 'Integre como se fosse x.|Divida por k.|Confira derivando: a cadeia devolve o k.'], ['Misturado', 'Termo a termo, uma linha da tabela por termo.']] });

G('int-def', {
  f: [['∫ₐᵇ f(x) dx', 'F(b) − F(a)', 'Teorema Fundamental'], ['∫ₐᵇ k dx', 'k·(b − a)', 'área de retângulo'], ['área abaixo do eixo', 'conta negativo', ''], ...INT_FORM.slice(1, 2), ['∫sen x dx', '−cos x', ''], ['∫eˣ dx', 'eˣ', '']],
  how: 'Primeiro ache F (a antiderivada, sem + C) com as linhas de integral. Depois calcule F no limite de cima, F no limite de baixo, e subtraia (linha 1).',
  lv: [['Constante', 'É um retângulo: altura k × base (b − a).|Ou F(x) = kx e F(b) − F(a).'], ['Reta', 'Ache F.|F(b) − F(a), com parênteses nos negativos.'], ['Parábola', 'F com x³/3.|Calcule F(b) e F(a) separadamente.'],
    ['Cúbica ou seno', 'Ache F termo a termo.|Para sen: −cos π = 1, −cos 0 = −1.'], ['Exponencial', 'F = eˣ.|eᵇ − eᵃ (e⁰ = 1).']] });

G('int-subst', {
  f: [['∫f(g(x))·g\'(x) dx', '∫f(u) du com u = g(x)', 'função + derivada dela'], ['u', 'a parte "de dentro"', 'escolha'], ['du', 'u\'·dx', 'derive u'], ['dx', 'du ÷ u\'', 'quando sobra um número'],
    [`∫${frac("u'", 'u')} dx`, 'ln|u| + C', 'numerador = derivada do denominador'], ['no fim', 'volte de u para x', 'não deixe u na resposta']],
  how: 'Procure uma função E a derivada dela multiplicando (linha 1). Chame a de dentro de u, calcule du (linha 3), troque tudo para u, integre pela tabela e volte para x (linha 6).',
  lv: [['2x·(x² + c)ⁿ', 'u = x² + c, du = 2x dx.|∫uⁿ du = uⁿ⁺¹/(n + 1).|Volte para x.'], ['cos(kx)', 'u = kx, dx = du/k.|∫cos u du/k.'], ['x·e<sup>kx²</sup>', 'u = kx², du = 2kx dx.|x dx = du/(2k).'],
    ['Fração (derivada em cima)', 'u = denominador.|∫du/u = ln|u|.'], ['senⁿ x·cos x', 'u = sen x, du = cos x dx.|∫uⁿ du.']] });

G('int-partes', {
  f: [['∫u dv', 'u·v − ∫v du', 'produto de tipos diferentes'], ['LIATE', 'Log, Inversa trig., Algébrica, Trig., Exponencial', 'quem vem primeiro é o u'], ['du', 'derive u', ''], ['v', 'integre dv', ''], ['∫ln x dx', 'x ln x − x + C', 'u = ln x, dv = dx']],
  how: 'Escolha u pela lista LIATE (linha 2): o que aparecer primeiro é o u, o resto é dv. Monte o quadro u, du, v, dv e aplique a linha 1. A integral que sobra (∫v du) tem que ficar mais fácil.',
  lv: [['x·e<sup>kx</sup>', 'u = x (A), dv = e<sup>kx</sup>dx (E).|du = dx, v = e<sup>kx</sup>/k.|uv − ∫v du.'], ['x·cos ou x·sen', 'u = x, dv = trig.|v pela tabela; cuidado com sinais.'], ['ln x sozinho', 'u = ln x, dv = dx → v = x.|x ln x − ∫1 dx.'],
    ['xⁿ·ln x', 'L vem antes de A: u = ln x.|v = xⁿ⁺¹/(n + 1).'], ['x²·eˣ', 'Partes duas vezes: primeiro u = x², depois u = x.']] });

G('int-mix', {
  f: [['dá para simplificar?', 'distribua / divida antes', '(x + 1)(x − 2), (x³ + x)/x'], ['está na tabela?', 'termo a termo', 'xⁿ, eˣ, 1/x, sen, cos, com x ou kx'], ['função + derivada dela?', 'substituição (u = de dentro)', '2x com x² + 1, cos x com sen x'],
    ['produto de tipos diferentes?', 'por partes (LIATE)', 'x·eˣ, x·cos x, ln x'], ['teste', 'derive a "parte de dentro": aparece no resto? → substituição; senão → partes', 'dúvida entre as duas']],
  how: 'Este formulário é um roteiro de perguntas: responda em ordem, de cima para baixo. A primeira pergunta com "sim" diz a técnica.',
  lv: [['Escolher a técnica', 'Dá para simplificar? Está na tabela? Tem função + derivada? É produto de tipos diferentes?|A primeira resposta "sim" é a técnica.'],
    ['Tabela ou substituição simples', 'Tem kx dentro? Divide por k.|2x junto de (x² + c)? Substituição.'], ['Substituição ou partes', 'Derive a parte de dentro: aparece fora? Substituição.|Senão, partes com LIATE.'],
    ['Casos especiais', 'Numerador = derivada do denominador → ln|u|.|ln x sozinho → partes com dv = dx.'], ['Mais difíceis', 'Partes duas vezes ou u = sen x.']] });

G('area', {
  f: [['área entre f e g', '∫ₐᵇ [f(x) − g(x)] dx', 'f em cima, g embaixo'], ['limites a e b', 'resolva f(x) = g(x)', 'onde se cruzam'], ['quem está em cima', 'teste um x do meio', ''], ['área com o eixo x', 'g(x) = 0', '']],
  how: 'Linha 2 (cruzamentos) → linha 3 (quem está em cima) → linha 1 (integre de cima menos de baixo).',
  lv: [['Reta e parábola', 'Iguale kx = x² → x = 0 e x = k.|∫(kx − x²)dx.'], ['Mesmo tipo', 'Repita os passos.'], ['Parábola e eixo x', 'Raízes = limites.|∫(c − x²)dx.'], ['Mesmo tipo', 'Use simetria: 2 × ∫ de 0 até r.'], ['Parábola e reta inclinada', 'Iguale e resolva a equação do 2º grau.|∫(reta − parábola).']] });

// =================== MÓDULO 6 ===================
G('serie-geo', {
  f: [['Σ a·rⁿ (n de 0 a ∞)', frac('a', '1 − r'), 'se |r| < 1'], ['soma de n termos', frac('a(rⁿ − 1)', 'r − 1'), 'finita'], ['converge', '|r| < 1', ''], ['razão r', 'termo ÷ termo anterior', '']],
  how: 'Identifique a (primeiro termo) e r (razão). Infinita → linha 1 (confira linha 3). Finita → linha 2.',
  lv: [['Soma infinita', 'a = primeiro termo, r = razão.|a/(1 − r).'], ['Outra infinita', 'Mesmo método.'], ['Soma finita', 'Ache r.|a(rⁿ − 1)/(r − 1).'], ['Dízima', 'a = 6/10, r = 1/10.|a/(1 − r).'], ['Convergência', 'Converge se |r| < 1.']] });

G('taylor', {
  f: [['f(x) ≈', 'Σ f⁽ⁿ⁾(0)·xⁿ/n!', 'Maclaurin'], ['eˣ', '1 + x + x²/2! + x³/3! + …', ''], ['sen x', 'x − x³/3! + x⁵/5! − …', ''], ['cos x', '1 − x²/2! + x⁴/4! − …', ''], ['e<sup>kx</sup>', 'troque x por kx', '']],
  how: 'Ache a série básica (linhas 2 a 4) e, se tiver kx, substitua (linha 5). Coeficiente de xⁿ = número que multiplica xⁿ.',
  lv: [['Coeficiente em eˣ', 'Na série de eˣ, o termo xⁿ vem dividido por n!.|Coeficiente = 1/n! (ex.: x² → 1/2).'], ['e<sup>kx</sup>', 'kⁿ/n!.'], ['sen e cos', 'Sinais alternados, fatoriais.'], ['Derivadas em 0', 'Todas as derivadas de eˣ valem 1 em 0.'], ['Aproximar', 'Substitua x nos primeiros termos.']] });

G('parcial', {
  f: [['∂f/∂x', 'derive em x; y é constante', ''], ['∂f/∂y', 'derive em y; x é constante', ''], ['∂²f/∂x∂y', 'derive em x, depois em y', ''], ['cadeia', '∂/∂x e<sup>kxy</sup> = ky·e<sup>kxy</sup>', '']],
  how: 'Escolha a variável; trate a outra como número e use as regras de derivada normais.',
  lv: [['∂/∂x', 'y vira número.|Derive cada termo em x.'], ['∂/∂y', 'x vira número.'], ['No ponto', 'Derive, depois substitua x e y.'], ['Exponencial', 'Cadeia: derivada do expoente em x.'], ['Segunda ordem', 'Derive em x; derive o resultado em y.']] });

G('int-dupla', {
  f: [['∫∫ k dA', 'k × área', 'constante'], ['ordem', 'integral de dentro primeiro', 'dy antes de dx em ∫∫…dy dx'], ['∫∫ f(x)g(y)', '(∫f dx)(∫g dy)', 'separável, limites fixos'], ['limite com x', 'substitua o x no resultado de dentro', '']],
  how: 'Resolva a integral de dentro tratando a outra variável como número, depois a de fora.',
  lv: [['Constante', 'k × (base × altura).'], ['xy', 'Separe: (∫x dx)(∫y dy).'], ['x + y', 'Separe em duas integrais.'], ['Limite variável', 'Dentro: ∫₀ˣ k dy = kx.|Depois ∫kx dx.'], ['xy com limite x', 'Dentro: x·y²/2 de 0 a x.|Integre em x.']] });

G('int-tripla', {
  f: [['∭ k dV', 'k × volume', ''], ['∭ xyz', '(∫x)(∫y)(∫z)', 'caixa'], ['tetraedro x + y + z ≤ a', 'a³/6', 'volume']],
  how: 'Na caixa, separe nas três variáveis. Em regiões inclinadas, integre de dentro para fora.',
  lv: [['Constante', 'k × volume da caixa.'], ['xyz', 'Produto das três integrais.'], ['xyz de novo', 'Mesmo método.'], ['x + y + z', 'Some as três partes.'], ['Tetraedro', 'Volume a³/6.']] });

G('edo', {
  f: [['y\' = ky', 'y = y(0)·e<sup>kt</sup>', 'crescimento/decaimento'], ['dy/dx = f(x)', 'y = ∫f dx + C', 'integre'], ['meia-vida T', 'k = ln2/T', ''], ['circuito RC', 'v = V(1 − e<sup>−t/RC</sup>)', 'carga do capacitor']],
  how: 'Veja o formato da equação na coluna da esquerda e use a condição inicial para achar a constante.',
  lv: [['y\' = ky', 'y = y₀e<sup>kt</sup>.'], ['Calcular y(1)', 'Monte y(t) e troque t.'], ['Integrar', 'y = ∫f dx + C.|C pela condição inicial.'], ['Meia-vida', 'k = ln2/T.'], ['RC', 't = nτ → e<sup>−n</sup>.']] });

// =================== MÓDULO 7 ===================
G('cpx1', {
  f: [['(a + bj) ± (c + dj)', '(a ± c) + (b ± d)j', ''], ['j²', '−1', ''], ['(a + bj)(c + dj)', 'distributiva com j² = −1', ''], ['divisão', 'multiplique pelo conjugado de baixo', 'conjugado: troca o sinal de j'], ['jⁿ', 'resto de n ÷ 4: j, −1, −j, 1', '']],
  how: 'Operação pedida → linha correspondente. Sempre troque j² por −1.',
  lv: [['Somar', 'Real com real, j com j.'], ['Escalar e subtrair', 'Distribua o número e junte.'], ['Multiplicar', 'Chuveirinho; j² = −1.'], ['Dividir', 'Conjugado em cima e embaixo.'], ['Potência de j', 'Resto da divisão por 4.']] });

G('cpx2', {
  f: [['|a + bj|', '√(a² + b²)', 'módulo'], ['ângulo', 'atan(b/a), conferindo o quadrante', ''], ['r∠θ', 'r·cos θ + r·sen θ·j', 'polar → retangular'], ['(r₁∠θ₁)(r₂∠θ₂)', 'r₁r₂∠(θ₁ + θ₂)', ''], ['z·z̄', 'a² + b²', '']],
  how: 'Retangular → polar: linhas 1 e 2. Polar → retangular: linha 3. Multiplicar fasores: linha 4.',
  lv: [['Módulo', '√(a² + b²).'], ['Ângulo', 'Desenhe o ponto; confira o quadrante.'], ['Polar → retangular', 'a = r cos θ, b = r sen θ.'], ['Multiplicar fasores', 'Multiplica módulos, soma ângulos.'], ['z·z̄', 'a² + b².']] });

G('sinal-sen', {
  f: [['x(t) = A·cos(ωt + φ)', 'A amplitude, ω frequência angular, φ fase', ''], ['ω', '2πf', ''], ['T', '1/f', 'período'], ['graus', 'φ·180/π', '']],
  how: 'Compare o sinal com a linha 1 para ler A, ω e φ; use as outras para converter.',
  lv: [['Amplitude', 'Número na frente do cos.'], ['Frequência', 'f = ω/(2π).'], ['Período', 'T = 1/f (×1000 para ms).'], ['ω', 'Use ω = 2πf.|Deixe o π na resposta (digite pi).'], ['Fase em graus', 'π rad = 180°.']] });

G('sinal-op', {
  f: [['u(t − a)', 'degrau que liga em t = a', ''], ['k·u(t)', 'altura k', ''], ['u(t + a) − u(t − b)', 'pulso de −a até b', ''], ['r(t − a)', 'rampa que começa em a', ''], ['x(−t)', 'espelha no eixo vertical', '']],
  how: 'Ache onde o sinal "liga" igualando o argumento a zero e desenhe a forma básica deslocada.',
  lv: [['Degrau deslocado', 'Argumento = 0 → onde liga.'], ['Com altura', 'Multiplique a altura.'], ['Pulso', 'Liga em um, desliga no outro.'], ['Rampa', '0 até a, depois inclinação 1.'], ['Espelhado', '−t + 1 ≥ 0 → t ≤ 1.']] });

G('energia', {
  f: [['energia', '∫|x(t)|² dt', ''], ['pulso A, duração T', 'A²T', ''], ['A·e<sup>−at</sup>u(t)', 'A²/(2a)', ''], ['potência de A·cos', 'A²/2', ''], ['C + A·cos', 'C² + A²/2', ''], ['RMS', 'pico/√2', '']],
  how: 'Identifique o tipo de sinal na coluna da esquerda e use a fórmula pronta.',
  lv: [['Pulso', 'A² × T.'], ['Exponencial', 'A²/(2a).'], ['Potência senoidal', 'Ache a amplitude A (número na frente do cos).|P = A²/2.'], ['DC + senoide', 'C² + A²/2.'], ['RMS', 'Pico ÷ √2.']] });

G('fourier-s', {
  f: [['valor médio', 'a₀/2 = termo constante', ''], ['onda quadrada ímpar', 'bₙ = 4A/(nπ) (n ímpar), 0 (n par)', ''], ['dente de serra f(t) = t', 'bₙ = 2(−1)ⁿ⁺¹/n', ''], ['harmônico n', 'n·f₀', '']],
  how: 'Reconheça o tipo de onda e use a fórmula de coeficiente pronta.',
  lv: [['Valor médio', 'Só o termo constante conta.'], ['b₁ da quadrada', 'Use bₙ = 4A/(nπ) com n = 1.|Resposta: 4A/π.'], ['Harmônico par', 'Pares somem na quadrada.'], ['Dente de serra', '2(−1)ⁿ⁺¹/n.'], ['Frequência', 'n × f₀.']] });

G('laplace', {
  f: [['ℒ{1}', '1/s', ''], ['ℒ{tⁿ}', 'n!/sⁿ⁺¹', ''], ['ℒ{e<sup>at</sup>}', '1/(s − a)', ''], ['ℒ{sen ωt}', 'ω/(s² + ω²)', ''], ['ℒ{cos ωt}', 's/(s² + ω²)', ''], ['ℒ{e<sup>at</sup>f(t)}', 'F(s − a)', 'deslocamento']],
  how: 'Transforme termo a termo (linearidade), achando cada termo na tabela.',
  lv: [['Exponencial', 'k/(s − a).'], ['Potência', 'k·n!/sⁿ⁺¹.'], ['Seno', 'ω/(s² + ω²).'], ['Soma', 'Um termo por vez.'], ['Deslocamento', 'Troque s por (s − a).']] });

G('laplace-inv', {
  f: [['1/(s − a)', 'e<sup>at</sup>', ''], ['s/(s² + ω²)', 'cos ωt', ''], ['ω/(s² + ω²)', 'sen ωt', ''], ['n!/sⁿ⁺¹', 'tⁿ', ''], ['frações parciais', 'K/((s − a)(s − b)) = A/(s − a) + B/(s − b)', '']],
  how: 'Leia a tabela da direita para a esquerda. Denominador fatorado → frações parciais (tampe o fator e substitua a raiz).',
  lv: [['Exponencial', 'k/(s + a) → k·e<sup>−at</sup>.'], ['Cosseno', 's/(s² + ω²).'], ['Potência', 'k/s² → k·t.'], ['Frações parciais', 'A e B pela "tampa".'], ['Degrau de 1ª ordem', 'Tampa em s = 0 e s = −a.']] });

G('convol', {
  f: [['u * u', 't·u(t)', ''], ['δ(t − t₀) * x', 'x(t − t₀)', 'desloca'], ['u * e<sup>−at</sup>u', '(1/a)(1 − e<sup>−at</sup>)', ''], ['convolução', 'produto em Laplace', '']],
  how: 'Use os pares prontos; nos difíceis, passe para Laplace, multiplique e volte.',
  lv: [['u * u', 't·u(t).'], ['Impulso', 'Desloca o sinal.'], ['Degrau e exponencial', '(1/a)(1 − e<sup>−at</sup>).'], ['Pulsos', 'Triângulo; pico = área de sobreposição.'], ['Via Laplace', 'Multiplique as transformadas e use frações parciais.']] });

G('fourier-t', {
  f: [['ℱ{δ(t)}', '1', ''], ['X(0)', 'área do sinal', ''], ['e<sup>−at</sup>u(t)', '1/(a + jω)', '|X| = 1/√(a² + ω²)'], ['pulso largura T', '1º zero em ω = 2π/T', ''], ['x(t − t₀)', 'mesmo |X|, só muda a fase', '']],
  how: 'Identifique o sinal e use o par pronto ou a propriedade.',
  lv: [['Impulso', 'O impulso tem todas as frequências com o mesmo peso.|X(ω) = 1.'], ['X(0)', 'Área = amplitude × largura.'], ['Módulo', '1/√(a² + ω²).'], ['Primeiro zero', 'O espectro do pulso zera pela 1ª vez em ω = 2π/T.|Troque T pela largura.'], ['Atraso', '|X| não muda.']] });

// Frase inspiradora de onde cada assunto é útil no mundo real
const REAL_WORLD = {
  'int-soma': 'Controlar saldo de energia em baterias solares, temperaturas abaixo de zero e extratos bancários.',
  'int-mult': 'Calcular perdas e ganhos em circuitos, contas de luz e escalas de sensores industriais.',
  'ordem': 'É exatamente assim que computadores, calculadoras e planilhas leem qualquer fórmula de engenharia.',
  'frac-simp': 'Simplificar medidas de peças mecânicas, engrenagens e proporções de receitas ou misturas.',
  'frac-soma': 'Somar resistores em paralelo, tempos de ciclos de máquinas e frações de carga em projetos.',
  'frac-mult': 'Converter unidades, calcular escalas de mapas/plantas baixas e dividir potência entre circuitos.',
  'potencias': 'Expressar números gigantes ou minúsculos da eletrônica, como megawatts (10⁶) e nanofarads (10⁻⁹).',
  'raizes': 'Calcular o valor eficaz (RMS) da tensão da tomada (127 V / 220 V) e distâncias em projetos.',
  'porcent': 'Medir rendimento de motores, perdas em cabos, descontos e juros em orçamentos de obra.',
  'val-num': 'Testar fórmulas de física e eletrônica colocando os valores reais medidos no multímetro.',
  'prod-not': 'Acelerar contas algébricas em projetos de estruturas, sinais e simplificação de equações.',
  'eq1': 'Descobrir exatamente quanto falta de corrente, material ou tempo para atingir uma meta num projeto.',
  'sist': 'Resolver circuitos com várias malhas (Leis de Kirchhoff) e equilibrar forças em estruturas.',
  'ineq': 'Definir limites de segurança: "a corrente tem que ser menor que 10 A para o fio não derreter".',
  'afim': 'Calibrar sensores de temperatura e pressão onde o sinal sobe em linha reta.',
  'afim2': 'Comparar dois planos de custo, tarifas de energia ou encontrar o ponto de cruzamento de duas retas.',
  'draw-reta': 'Visualizar gráficos de velocidade constante, rampas e curvas de calibração de sensores.',
  'bhaskara': 'Calcular o tempo de queda de objetos, alcance de projéteis e raízes de circuitos de 2ª ordem.',
  'vertice': 'Achar o ponto de lucro máximo, altura máxima ou menor consumo de energia de um sistema.',
  'draw-parab': 'Projetar refletores parabólicos, antenas de satélite e arcos de pontes.',
  'compos': 'Conectar um sensor a um amplificador e depois a um conversor: a saída de um entra no outro!',
  'expo': 'Modelar carga de baterias, aquecimento de motores e crescimento de redes de comunicação.',
  'log-def': 'Medir intensidade sonora e potência de sinais em decibéis (dB) sem precisar de números gigantes.',
  'log-prop': 'Transformar multiplicações complicadas de ganhos em somas simples em projetos de áudio e RF.',
  'trig': 'Calcular forças em treliças, ângulos de robôs e defasagem em sistemas de energia elétrica.',
  'senoide': 'É a forma exata da energia elétrica da tomada, das ondas de rádio, Wi-Fi e música.',
  'matriz': 'Armazenar imagens digitais, treinar redes neurais de IA e resolver grandes redes elétricas.',
  'determ': 'Verificar se um sistema de equações ou um robô tem solução única e estável.',
  'vetor': 'Representar força, velocidade, vento e campos magnéticos com direção e sentido em 3D.',
  'geoan': 'Guiar drones, GPS, braços robóticos e gráficos 3D por coordenadas exatas.',
  'lim1': 'Prever o comportamento de um sistema quando ele chega bem pertinho de um ponto crítico.',
  'lim00': 'Remover "buracos" em fórmulas de engenharia para descobrir o valor real num instante exato.',
  'liminf': 'Descobrir o comportamento de um circuito ou algoritmo depois de muito tempo funcionando (regime permanente).',
  'der-ideia': 'Medir a velocidade instantânea de um veículo, a corrente num capacitor e a taxa de variação de qualquer processo.',
  'der-basicas': 'Base de toda a física e engenharia para transformar posição em velocidade e velocidade em aceleração.',
  'der-pot': 'Analisar rapidamente curvas de custo, potência e movimento em projetos de engenharia.',
  'der-tab': 'Derivar sinais de áudio, ondas de rádio (seno/cosseno) e decaimentos térmicos (exponencial).',
  'der-prod': 'Calcular a taxa de variação da potência elétrica p(t) = v(t)·i(t) e áreas que mudam no tempo.',
  'der-cadeia': 'Indispensável para derivar funções compostas de sensores, controle automático e redes neurais (backpropagation)!',
  'der-trans': 'Analisar circuitos RLC, amortecimento de molas e resposta de filtros eletrônicos.',
  'der-mix': 'Permite olhar para qualquer fórmula de prova ou projeto e saber na hora qual ferramenta usar.',
  'tangente': 'Fazer aproximações lineares rápidas de sensores não-lineares em microcontroladores.',
  'maxmin': 'Otimizar projetos: máximo rendimento com mínimo custo, menor peso e maior potência!',
  'int-ideia': 'Recuperar a distância percorrida a partir do velocímetro ou a carga elétrica a partir da corrente.',
  'int-pot': 'Calcular áreas, trabalho mecânico de forças variáveis e energia em molas.',
  'int-tab': 'Calcular o valor médio e RMS de ondas senoidais e energia em circuitos de corrente alternada.',
  'int-def': 'Medir o consumo total de energia (kWh) ao longo do dia somando a potência instante a instante.',
  'int-subst': 'Resolver integrais de sinais modulados e circuitos com mudança de variável.',
  'int-partes': 'Base matemática para calcular coeficientes de séries de Fourier e transformadas de sinais.',
  'int-mix': 'Habilidade-chave para destravar qualquer integral nas provas de Cálculo e Engenharia.',
  'area': 'Calcular área de terrenos curvos, seções de peças e energia total entre dois sinais.',
  'serie-geo': 'Analisar filtros digitais, parcelas financeiras e sinais que se repetem atenuados.',
  'taylor': 'É assim que calculadoras e chips calculam sen(x), cos(x) e eˣ usando apenas somas e multiplicações!',
  'parcial': 'Analisar como a temperatura ou a tensão varia ao mesmo tempo no espaço (x, y) e no tempo (t).',
  'int-dupla': 'Calcular massa de chapas, centro de gravidade e fluxo de campo em superfícies.',
  'int-tripla': 'Calcular volume, massa e momento de inércia de peças sólidas 3D.',
  'edo': 'A linguagem da natureza: descreve circuitos RC/RL, suspensão de carros, temperatura e controle de drones.',
  'cpx1': 'Representar fasores de corrente alternada (módulo e ângulo) de forma simples.',
  'cpx2': 'Multiplicar e dividir impedâncias de motores e transformadores com facilidade.',
  'sinal-sen': 'Ajustar frequência, amplitude e fase de sinais de áudio, 5G e energia elétrica.',
  'sinal-op': 'Simular atraso, eco, ganho e inversão de sinais em processadores digitais (DSP).',
  'energia': 'Classificar sinais de bateria finita vs. transmissão contínua e dimensionar amplificadores.',
  'fourier-s': 'Decompor qualquer onda quadrada ou som em frequências puras (é o que o equalizador do som faz!).',
  'laplace': 'Transformar equações diferenciais difíceis de circuitos em álgebra simples do 1º grau!',
  'laplace-inv': 'Voltar do domínio da frequência para o tempo e ver exatamente como o circuito reage ao ligar.',
  'convol': 'Prever a saída de qualquer filtro, alto-falante ou sistema linear para qualquer sinal de entrada.',
  'fourier-t': 'Base de Wi-Fi, 4G/5G, MP3, JPEG e análise de vibração de máquinas industriais!'
};
Object.keys(REAL_WORLD).forEach(id => { if (GUIA[id]) GUIA[id].real = REAL_WORLD[id]; });

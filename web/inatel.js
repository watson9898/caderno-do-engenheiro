// ===== Formulário Inatel (M003) + 20 questões por passo/regra =====
'use strict';

// Cada item representa 1 linha/regra do Formulário de M003 (Inatel) com:
// - f: fórmula oficial Inatel
// - eye: como bater o olho e reconhecer qual regra usar
// - kid: explicação bem simples (como para uma criança de 7 anos)
// - real: onde isso é útil no mundo real (inspiração)
// - gen(qIdx, R): gera 20 questões progressivas (qIdx = 0..19)
const INATEL_FORM = [
  // ================= DERIVADAS (1 a 18) =================
  {
    id: 'd1', cat: 'Derivadas', num: 1,
    title: 'Potência de função: [f(x)]ⁿ',
    f: `y = [f(x)]ⁿ ⇒ y' = n·[f(x)]ⁿ⁻¹·f'(x)`,
    eye: 'Tem um parêntese (ou x) elevado a um número? Bata o olho no expoente lá em cima!',
    kid: 'Imagine uma escadinha: o número que está lá em cima (o expoente) desce para a frente multiplicando, e lá em cima você tira 1 dele. Se tiver algo dentro do parêntese, no fim você multiplica pela derivada do que está dentro!',
    real: 'Usada para calcular o quanto a energia de um motor ou a velocidade de um carro muda a cada segundo.',
    gen(q, R) {
      if (q < 3) {
        const n = R.i(2, 6), a = R.i(2, 5);
        return {
          html: `Bata o olho na função <b>y = (${a}x + 1)<sup>${n}</sup></b>. Qual regra do Formulário Inatel usar?`,
          ans: A.choice(R, ['Regra 1 · Potência [f(x)]ⁿ', 'Regra 2 · Produto f(x)·g(x)', 'Regra 4 · Exponencial a^{f(x)}', 'Regra 6 · Seno'], 0),
          hint: 'Olhe o que envolve tudo: há um parêntese elevado a um número fixo n.',
          steps: [`A base (${a}x + 1) tem x e o expoente ${n} é um número fixo.`, 'Portanto, o formato é [f(x)]ⁿ → <b>Regra 1</b>.']
        };
      }
      if (q < 9) {
        const c = R.nz(-5, 6), n = R.i(2, 6);
        return {
          html: `Derive usando a Regra 1: <b>y = ${c === 1 ? '' : c === -1 ? '−' : fmtN(c)}x<sup>${n}</sup></b>`,
          ans: A.expr(`${c * n}*x^(${n - 1})`, "y' ="),
          hint: `Desça o ${n} multiplicando o ${fmtN(c)} e tire 1 do expoente (${n} − 1 = ${n - 1}).`,
          steps: [`Expoente ${n} desce multiplicando: ${fmtN(c)}·${n} = ${fmtN(c * n)}.`, `Novo expoente: ${n} − 1 = ${n - 1}.`, `Resposta: <b>${fmtN(c * n)}x${n - 1 === 1 ? '' : `<sup>${n - 1}</sup>`}</b>`]
        };
      }
      const a = R.i(2, 5), b = R.nz(-6, 6), n = R.i(2, 5);
      const ans = `${n * a}*(${a}*x${b >= 0 ? '+' + b : b})^(${n - 1})`;
      return {
        html: `Derive pela Regra 1: <b>y = (${linH(a, b)})<sup>${n}</sup></b>`,
        ans: A.expr(ans, "y' ="),
        hint: `Aqui f(x) = ${linH(a, b)}, então f'(x) = ${a}. Desça o ${n}, copie o parêntese com expoente ${n - 1} e multiplique por ${a}.`,
        steps: [`Identifique f(x) = ${linH(a, b)} e n = ${n}.`, `f'(x) = ${a}.`, `y' = ${n}·(${linH(a, b)})<sup>${n - 1}</sup>·${a} = <b>${n * a}(${linH(a, b)})<sup>${n - 1}</sup></b>`]
      };
    }
  },
  {
    id: 'd2', cat: 'Derivadas', num: 2,
    title: 'Produto: f(x)·g(x)',
    f: `y = f(x)·g(x) ⇒ y' = f'(x)·g(x) + f(x)·g'(x)`,
    eye: 'Tem duas coisas com x se multiplicando? Pense: "deriva a 1ª × copia a 2ª + copia a 1ª × deriva a 2ª".',
    kid: 'É como cuidar de dois irmãos: primeiro você dá atenção ao 1º irmão (deriva ele) enquanto o 2º espera quietinho; depois você soma com o 1º esperando e o 2º ganhando atenção!',
    real: 'Essencial na engenharia elétrica para calcular a potência instantânea p(t) = v(t)·i(t) quando tensão e corrente variam juntas.',
    gen(q, R) {
      if (q < 3) {
        const a = R.i(2, 5);
        return {
          html: `Bata o olho: <b>y = x<sup>${a}</sup>·sen(x)</b>. Qual regra do Formulário Inatel aplicar?`,
          ans: A.choice(R, ['Regra 2 · Produto f(x)·g(x)', 'Regra 1 · Potência [f(x)]ⁿ', 'Regra 3 · Quociente f(x)/g(x)', 'Regra 6 · Seno'], 0),
          hint: 'Veja o sinal de multiplicação (·) entre duas funções que têm x.',
          steps: [`Temos f(x) = x<sup>${a}</sup> multiplicando g(x) = sen(x).`, 'Duas funções de x multiplicando → <b>Regra 2 (Produto)</b>.']
        };
      }
      if (q < 11) {
        const a = R.i(1, 5), b = R.nz(-5, 5), c = R.i(1, 4), d = R.nz(-5, 5);
        const ans = `${a}*(${c}*x${d >= 0 ? '+' + d : d})+(${a}*x${b >= 0 ? '+' + b : b})*${c}`;
        return {
          html: `Derive usando a Regra 2: <b>y = (${linH(a, b)})·(${linH(c, d)})</b>`,
          ans: A.expr(ans, "y' ="),
          hint: `Monte o quadrinho: f = ${linH(a, b)} (f' = ${a}) e g = ${linH(c, d)} (g' = ${c}). Depois aplique f'·g + f·g'.`,
          steps: [`f(x) = ${linH(a, b)} ⇒ f'(x) = ${a}`, `g(x) = ${linH(c, d)} ⇒ g'(x) = ${c}`, `y' = ${a}·(${linH(c, d)}) + (${linH(a, b)})·${c} = <b>${linH(2 * a * c, a * d + b * c)}</b>`]
        };
      }
      const n = R.i(2, 4), k = R.i(1, 4);
      const ans = `${n}*x^(${n - 1})*exp(${k}*x)+x^(${n})*${k}*exp(${k}*x)`;
      return {
        html: `Derive pela Regra 2: <b>y = x<sup>${n}</sup>·e<sup>${k === 1 ? '' : k}x</sup></b>`,
        ans: A.expr(ans, "y' ="),
        hint: `f(x) = x<sup>${n}</sup> (f' = ${n}x<sup>${n - 1}</sup>) e g(x) = e<sup>${k === 1 ? '' : k}x</sup> (g' = ${k}e<sup>${k === 1 ? '' : k}x</sup>).`,
        steps: [`f' = ${n}x<sup>${n - 1}</sup>, g' = ${k}e<sup>${k === 1 ? '' : k}x</sup>`, `y' = f'·g + f·g' = <b>${n}x<sup>${n - 1}</sup>e<sup>${k === 1 ? '' : k}x</sup> + ${k === 1 ? '' : k}x<sup>${n}</sup>e<sup>${k === 1 ? '' : k}x</sup></b>`]
      };
    }
  },
  {
    id: 'd3', cat: 'Derivadas', num: 3,
    title: 'Quociente: f(x)/g(x)',
    f: `y = ${frac('f(x)', 'g(x)')} ⇒ y' = ${frac("f'(x)·g(x) − f(x)·g'(x)", '[g(x)]²')}`,
    eye: 'Tem uma fração com x em cima E x embaixo? É a Regra 3 (Quociente)!',
    kid: 'Pense num sanduíche: deriva o pão de cima × copia o de baixo, MENOS copia o de cima × deriva o de baixo. Tudo isso dividido pelo de baixo ao quadrado!',
    real: 'Usada em telecomunicações para achar como a razão sinal-ruído varia conforme ajustamos a frequência de uma antena.',
    gen(q, R) {
      if (q < 3) {
        return {
          html: `Bata o olho em <b>y = ${frac('x + 2', 'x − 1')}</b>. Qual regra usar?`,
          ans: A.choice(R, ['Regra 3 · Quociente f(x)/g(x)', 'Regra 2 · Produto', 'Regra 5 · Logaritmo', 'Regra 1 · Potência'], 0),
          hint: 'Há x no numerador e x no denominador dividindo.',
          steps: ['Divisão entre duas funções de x → <b>Regra 3 (Quociente)</b>.']
        };
      }
      const a = R.i(1, 5), c = R.i(1, 4), d = R.nz(-4, 4);
      let b = R.nz(-5, 5);
      if (a * d - b * c === 0) b += (b > 0 ? -1 : 1) || 1;
      const numVal = a * d - b * c;
      const ans = `(${a}*(${c}*x${d >= 0 ? '+' + d : d})-(${a}*x${b >= 0 ? '+' + b : b})*${c})/((${c}*x${d >= 0 ? '+' + d : d})^2)`;
      return {
        html: `Derive pela Regra 3: <b>y = ${frac(linH(a, b), linH(c, d))}</b>`,
        ans: A.expr(ans, "y' =", ['x'], false, [5, 6, 7]),
        hint: `f = ${linH(a, b)} (f' = ${a}), g = ${linH(c, d)} (g' = ${c}). Cuidado: começa com f'·g − f·g'!`,
        steps: [`f'·g − f·g' = ${a}(${linH(c, d)}) − (${linH(a, b)})·${c} = ${fmtN(numVal)}`, `Embaixo fica (${linH(c, d)})²`, `y' = <b>${frac(fmtN(numVal), `(${linH(c, d)})²`)}</b>`]
      };
    }
  },
  {
    id: 'd4', cat: 'Derivadas', num: 4,
    title: 'Exponencial: a^{f(x)}',
    f: `y = a<sup>f(x)</sup> ⇒ y' = a<sup>f(x)</sup>·ln(a)·f'(x)`,
    eye: 'O x está lá em cima no expoente? É exponencial! Copia ela mesma, multiplica por ln(base) e pela derivada do expoente.',
    kid: 'A exponencial é preguiçosa: quando você deriva ela, ela se copia igualzinha! Só pede um "carimbo" ln(a) (se a base for "e", ln(e)=1 e some!) e a derivada do expoente.',
    real: 'Modela carga e descarga de capacitores, crescimento de bactérias e juros compostos em engenharia econômica.',
    gen(q, R) {
      if (q < 3) {
        const a = R.pick([2, 3, 5, 'e']);
        return {
          html: `Bata o olho: <b>y = ${a}<sup>3x</sup></b>. Qual regra do Formulário Inatel usar?`,
          ans: A.choice(R, ['Regra 4 · Exponencial a^{f(x)}', 'Regra 1 · Potência [f(x)]ⁿ', 'Regra 5 · Logaritmo', 'Regra 18 · f(x)^{g(x)}'], 0),
          hint: 'A base é um número fixo e a letra x está no expoente.',
          steps: ['Base constante elevada a uma função de x → <b>Regra 4</b>.']
        };
      }
      if (q < 12) {
        const k = R.nz(-5, 6), a = R.i(1, 4);
        return {
          html: `Derive pela Regra 4 (lembre que ln(e) = 1): <b>y = ${a === 1 ? '' : a + '·'}e<sup>${k === 1 ? '' : k === -1 ? '−' : k}x</sup></b>`,
          ans: A.expr(`${a * k}*exp(${k}*x)`, "y' ="),
          hint: `Copie e<sup>${k}x</sup> e multiplique pela derivada do expoente (${k}).`,
          steps: [`Base é e (ln(e) = 1). Derivada do expoente ${k}x é ${k}.`, `y' = <b>${fmtN(a * k)}e<sup>${k === 1 ? '' : k === -1 ? '−' : k}x</sup></b>`]
        };
      }
      const base = R.pick([2, 3, 5, 10]), k = R.i(2, 5);
      return {
        html: `Derive pela Regra 4: <b>y = ${base}<sup>${k}x</sup></b>`,
        ans: A.expr(`${base}^(${k}*x)*ln(${base})*${k}`, "y' ="),
        hint: `Copie ${base}<sup>${k}x</sup>, multiplique por ln(${base}) e pela derivada de ${k}x (que é ${k}).`,
        steps: [`y' = ${base}<sup>${k}x</sup> · ln(${base}) · (${k}x)'`, `y' = <b>${k}·${base}<sup>${k}x</sup>·ln(${base})</b>`]
      };
    }
  },
  {
    id: 'd5', cat: 'Derivadas', num: 5,
    title: 'Logaritmo: logₐ[f(x)] e ln[f(x)]',
    f: `y = logₐ[f(x)] ⇒ y' = ${frac("f'(x)", 'f(x)·ln(a)')}`,
    eye: 'Viu ln(...) ou log(...)? O que está dentro vai para BAIXO, e a derivada dele vai para CIMA!',
    kid: 'É a regra da fração rápida: pegue o recheio do log e jogue no andar de baixo; derive o recheio e coloque no andar de cima!',
    real: 'Fundamental na escala de decibéis (dB) em áudio e telecomunicações para medir ganho de amplificadores.',
    gen(q, R) {
      if (q < 3) {
        return {
          html: `Bata o olho: <b>y = ln(5x + 2)</b>. Qual regra do Formulário Inatel usar?`,
          ans: A.choice(R, ['Regra 5 · Logaritmo logₐ[f(x)]', 'Regra 4 · Exponencial', 'Regra 3 · Quociente', 'Regra 1 · Potência'], 0),
          hint: 'A função principal é um logaritmo natural (ln = log na base e).',
          steps: ['Logaritmo de uma função de x → <b>Regra 5</b> (com ln(e) = 1).']
        };
      }
      if (q < 12) {
        const a = R.i(2, 6), b = R.i(1, 7);
        return {
          html: `Derive pela Regra 5: <b>y = ln(${a}x + ${b})</b>`,
          ans: A.expr(`${a}/(${a}*x+${b})`, "y' =", ['x'], false, [1, 2, 3]),
          hint: `Embaixo fica (${a}x + ${b}). Em cima fica a derivada de (${a}x + ${b}), que é ${a}.`,
          steps: [`f(x) = ${a}x + ${b} ⇒ f'(x) = ${a}`, `y' = <b>${frac(a, `${a}x + ${b}`)}</b>`]
        };
      }
      const a = R.pick([2, 3, 10]), k = R.i(2, 5);
      return {
        html: `Derive pela Regra 5: <b>y = log<sub>${a}</sub>(${k}x)</b>`,
        ans: A.expr(`1/(x*ln(${a}))`, "y' =", ['x'], false, [1, 2, 3]),
        hint: `f'(x) = ${k}, f(x) = ${k}x. Simplificando ${k}/(${k}x·ln(${a})), corta o ${k}!`,
        steps: [`y' = ${k} / (${k}x · ln(${a}))`, `Cortando ${k}: y' = <b>${frac(1, `x·ln(${a})`)}</b>`]
      };
    }
  },
  {
    id: 'd6', cat: 'Derivadas', num: 6,
    title: 'Seno: sen[f(x)]',
    f: `y = sen[f(x)] ⇒ y' = cos[f(x)]·f'(x)`,
    eye: 'Seno vira Cosseno (com o mesmo recheio) × a derivada do que está dentro!',
    kid: 'Seno e Cosseno são melhores amigos que se revezam: quando você deriva o Seno, ele vira Cosseno (mantendo tudo que estava dentro) e multiplica pela derivada do recheio.',
    real: 'Descreve ondas de som, corrente alternada (60 Hz da tomada) e vibração de pontes e motores.',
    gen(q, R) {
      if (q < 3) {
        return {
          html: `Bata o olho: <b>y = sen(4x)</b>. Qual o resultado direto pela Regra 6?`,
          ans: A.choice(R, ['4·cos(4x)', '−4·cos(4x)', 'cos(4x)', '4·sen(4x)'], 0),
          hint: 'sen vira cos, mantém 4x dentro e multiplica por (4x)\' = 4.',
          steps: ['(sen[f(x)])\' = cos[f(x)]·f\'(x)', 'Aqui f(x) = 4x, f\'(x) = 4 → <b>4·cos(4x)</b>.']
        };
      }
      const a = R.i(2, 7), c = R.i(1, 5);
      const ans = `${c * a}*cos(${a}*x)`;
      return {
        html: `Derive pela Regra 6: <b>y = ${c === 1 ? '' : c}sen(${a}x)</b>`,
        ans: A.expr(ans, "y' ="),
        hint: `sen(${a}x) vira cos(${a}x) × ${a}. Multiplique também pelo ${c} da frente.`,
        steps: [`f(x) = ${a}x ⇒ f'(x) = ${a}`, `y' = ${c}·cos(${a}x)·${a} = <b>${c * a}cos(${a}x)</b>`]
      };
    }
  },
  {
    id: 'd7', cat: 'Derivadas', num: 7,
    title: 'Cosseno: cos[f(x)]',
    f: `y = cos[f(x)] ⇒ y' = −sen[f(x)]·f'(x)`,
    eye: 'Cosseno vira MENOS Seno! Atenção ao sinal de menos que aparece na frente!',
    kid: 'Toda função trigonométrica que começa com "co" (cosseno, cotangente, cossecante) ganha um sinal de MENOS quando é derivada! Então cos vira −sen.',
    real: 'Usada para calcular a velocidade de um pistão de motor ou de um pêndulo oscilando.',
    gen(q, R) {
      if (q < 3) {
        return {
          html: `Bata o olho: <b>y = cos(3x)</b>. Qual é a derivada pela Regra 7?`,
          ans: A.choice(R, ['−3·sen(3x)', '3·sen(3x)', '−sen(3x)', '3·cos(3x)'], 0),
          hint: 'Começa com "co" → ganha sinal negativo! cos vira −sen, vezes derivada de 3x.',
          steps: ['(cos[f(x)])\' = −sen[f(x)]·f\'(x)', 'y\' = −sen(3x)·3 = <b>−3·sen(3x)</b>.']
        };
      }
      const a = R.i(2, 7), c = R.i(1, 4);
      return {
        html: `Derive pela Regra 7: <b>y = ${c === 1 ? '' : c}cos(${a}x)</b>`,
        ans: A.expr(`-${c * a}*sen(${a}*x)`, "y' ="),
        hint: `cos vira −sen(${a}x) × ${a}. Não esqueça o sinal negativo!`,
        steps: [`y' = ${c}·(−sen(${a}x))·${a} = <b>−${c * a}sen(${a}x)</b>`]
      };
    }
  },
  {
    id: 'd8', cat: 'Derivadas', num: 8,
    title: 'Tangente: tg[f(x)]',
    f: `y = tg[f(x)] ⇒ y' = sec²[f(x)]·f'(x)`,
    eye: 'Viu tg(...)? A derivada é sec²(...) vezes a derivada do que está dentro!',
    kid: 'A tangente sempre anda de mãos dadas com a secante ao quadrado: derivou tg, aparece sec² na hora!',
    real: 'Aparece na análise de inclinação de rampas, trajetórias e controle de ângulo de robôs.',
    gen(q, R) {
      if (q < 3) {
        return {
          html: `Bata o olho: <b>y = tg(5x)</b>. Qual é a derivada pela Regra 8?`,
          ans: A.choice(R, ['5·sec²(5x)', 'sec²(5x)', '−5·sec²(5x)', '5·cotg(5x)'], 0),
          hint: 'tg vira sec² e multiplica pela derivada de 5x (que é 5).',
          steps: ['(tg[f(x)])\' = sec²[f(x)]·f\'(x) → <b>5·sec²(5x)</b>.']
        };
      }
      const a = R.i(2, 6);
      return {
        html: `Derive pela Regra 8: <b>y = tg(${a}x)</b>`,
        ans: A.expr(`${a}*(sec(${a}*x))^2`, "y' =", ['x'], false, [0.1, 0.2, 0.25]),
        hint: `No campo de resposta você pode escrever ${a}*sec(${a}x)^2.`,
        steps: [`f(x) = ${a}x ⇒ f'(x) = ${a}`, `y' = <b>${a}·sec²(${a}x)</b>`]
      };
    }
  },
  {
    id: 'd9', cat: 'Derivadas', num: 9,
    title: 'Cotangente: cotg[f(x)]',
    f: `y = cotg[f(x)] ⇒ y' = −cossec²[f(x)]·f'(x)`,
    eye: 'Começa com "co" (cotg): ganha sinal de MENOS e vira −cossec²(...) · f\'(x)!',
    kid: 'Se tg vira sec², a prima "co" dela (cotg) ganha um menos e vira −cossec²!',
    real: 'Usada em problemas de geometria de antenas e óptica geométrica.',
    gen(q, R) {
      const a = R.i(2, 6);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>y = cotg(${a}x)</b>. Qual é a derivada pela Regra 9?`,
          ans: A.choice(R, [`−${a}·cossec²(${a}x)`, `${a}·cossec²(${a}x)`, `−${a}·sec²(${a}x)`, `−cossec²(${a}x)`], 0),
          hint: 'Começa com "co" → sinal negativo! cotg vira −cossec², multiplicado por f\'(x).',
          steps: [`f(x) = ${a}x ⇒ f'(x) = ${a}`, `y' = <b>−${a}·cossec²(${a}x)</b>`]
        };
      }
      return {
        html: `Derive pela Regra 9: <b>y = cotg(${a}x)</b>`,
        ans: A.expr(`-${a}*(cossec(${a}*x))^2`, "y' =", ['x'], false, [0.15, 0.2, 0.25]),
        hint: `Escreva -${a}*cossec(${a}x)^2.`,
        steps: [`y' = −cossec²(${a}x) · ${a} = <b>−${a}·cossec²(${a}x)</b>`]
      };
    }
  },
  {
    id: 'd10', cat: 'Derivadas', num: 10,
    title: 'Secante: sec[f(x)]',
    f: `y = sec[f(x)] ⇒ y' = sec[f(x)]·tg[f(x)]·f'(x)`,
    eye: 'Derivou sec? Ela repete sec e chama a amiga tg: sec·tg·f\'(x)!',
    kid: 'A secante não gosta de ir sozinha: quando deriva, ela vai ela mesma junto com a tangente!',
    real: 'Aparece no cálculo de comprimentos de arco e estruturas de pontes suspensas.',
    gen(q, R) {
      const a = R.i(2, 6);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>y = sec(${a}x)</b>. Qual é a derivada pela Regra 10?`,
          ans: A.choice(R, [`${a}·sec(${a}x)·tg(${a}x)`, `${a}·tg²(${a}x)`, `−${a}·sec(${a}x)·tg(${a}x)`, `sec(${a}x)·tg(${a}x)`], 0),
          hint: 'sec vira sec·tg vezes a derivada de dentro.',
          steps: [`y' = sec(${a}x)·tg(${a}x)·${a} = <b>${a}·sec(${a}x)·tg(${a}x)</b>`]
        };
      }
      return {
        html: `Derive pela Regra 10: <b>y = sec(${a}x)</b>`,
        ans: A.expr(`${a}*sec(${a}*x)*tg(${a}*x)`, "y' =", ['x'], false, [0.1, 0.15, 0.2]),
        hint: `Use ${a}*sec(${a}x)*tg(${a}x).`,
        steps: [`y' = <b>${a}·sec(${a}x)·tg(${a}x)</b>`]
      };
    }
  },
  {
    id: 'd11', cat: 'Derivadas', num: 11,
    title: 'Cossecante: cossec[f(x)]',
    f: `y = cossec[f(x)] ⇒ y' = −cossec[f(x)]·cotg[f(x)]·f'(x)`,
    eye: 'Começa com "co" (cossec): ganha sinal de MENOS e chama a cotg: −cossec·cotg·f\'(x)!',
    kid: 'Igual à secante, só que versão "co": ganha um menos na frente e anda junto com a cotangente!',
    real: 'Útil em problemas de ondas eletromagnéticas e antenas direcionais.',
    gen(q, R) {
      const a = R.i(2, 6);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>y = cossec(${a}x)</b>. Qual é a derivada pela Regra 11?`,
          ans: A.choice(R, [`−${a}·cossec(${a}x)·cotg(${a}x)`, `${a}·cossec(${a}x)·cotg(${a}x)`, `−${a}·sec(${a}x)·tg(${a}x)`, `−cossec²(${a}x)`], 0),
          hint: 'Começa com "co" → sinal negativo! cossec vira −cossec·cotg·f\'(x).',
          steps: [`y' = <b>−${a}·cossec(${a}x)·cotg(${a}x)</b>`]
        };
      }
      return {
        html: `Derive pela Regra 11: <b>y = cossec(${a}x)</b>`,
        ans: A.expr(`-${a}*cossec(${a}*x)*cotg(${a}*x)`, "y' =", ['x'], false, [0.1, 0.15, 0.2]),
        hint: `Escreva -${a}*cossec(${a}x)*cotg(${a}x).`,
        steps: [`y' = <b>−${a}·cossec(${a}x)·cotg(${a}x)</b>`]
      };
    }
  },
  {
    id: 'd12', cat: 'Derivadas', num: 12,
    title: 'Arco-seno: arcsen[f(x)]',
    f: `y = arcsen[f(x)] ⇒ y' = ${frac("f'(x)", '√(1 − [f(x)]²)')}`,
    eye: 'Viu arcsen(...)? Vira uma fração com √(1 − [f(x)]²) embaixo e f\'(x) em cima!',
    kid: 'O arco-seno desfaz o seno, e quando você deriva ele, não sobra mais seno nenhum — vira só uma fração com raiz de (1 − quadrado) embaixo!',
    real: 'Usado para calcular ângulos de robôs e câmeras quando o sensor mede distância.',
    gen(q, R) {
      const a = R.i(2, 5);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>y = arcsen(${a}x)</b>. Qual regra usar?`,
          ans: A.choice(R, ['Regra 12 · arcsen[f(x)]', 'Regra 13 · arccos[f(x)]', 'Regra 14 · arctg[f(x)]', 'Regra 6 · sen[f(x)]'], 0),
          hint: 'Tem "arcsen" na frente.',
          steps: ['Formato arcsen[f(x)] → <b>Regra 12</b>.']
        };
      }
      return {
        html: `Derive pela Regra 12: <b>y = arcsen(${a}x)</b>`,
        ans: A.expr(`${a}/sqrt(1-(${a}*x)^2)`, "y' =", ['x'], false, [0.05, 0.1, 0.12]),
        hint: `f(x) = ${a}x ⇒ f'(x) = ${a} e [f(x)]² = (${a}x)² = ${a * a}x².`,
        steps: [`y' = <b>${frac(a, `√(1 − ${a * a}x²)`)}</b>`]
      };
    }
  },
  {
    id: 'd13', cat: 'Derivadas', num: 13,
    title: 'Arco-cosseno: arccos[f(x)]',
    f: `y = arccos[f(x)] ⇒ y' = ${frac("−f'(x)", '√(1 − [f(x)]²)')}`,
    eye: 'Igualzinho ao arcsen, só que com sinal de MENOS em cima (porque começa com "co")!',
    kid: 'É o irmão gêmeo do arcsen, mas como começa com "co", ganha um sinal de menos lá em cima!',
    real: 'Aparece em cálculos de ângulo entre dois vetores em gráficos 3D e radar.',
    gen(q, R) {
      const a = R.i(2, 5);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>y = arccos(${a}x)</b>. Qual é a derivada?`,
          ans: A.choice(R, [`−${a} / √(1 − ${a * a}x²)`, `${a} / √(1 − ${a * a}x²)`, `−${a} / (1 + ${a * a}x²)`, `−1 / √(1 − ${a}x)`], 0),
          hint: 'arccos é igual ao arcsen, mas com sinal negativo!',
          steps: [`y' = <b>${frac(`−${a}`, `√(1 − ${a * a}x²)`)}</b>`]
        };
      }
      return {
        html: `Derive pela Regra 13: <b>y = arccos(${a}x)</b>`,
        ans: A.expr(`-${a}/sqrt(1-(${a}*x)^2)`, "y' =", ['x'], false, [0.05, 0.1, 0.12]),
        hint: `Use -${a}/sqrt(1-(${a}x)^2).`,
        steps: [`y' = <b>${frac(`−${a}`, `√(1 − ${a * a}x²)`)}</b>`]
      };
    }
  },
  {
    id: 'd14', cat: 'Derivadas', num: 14,
    title: 'Arco-tangente: arctg[f(x)]',
    f: `y = arctg[f(x)] ⇒ y' = ${frac("f'(x)", '1 + [f(x)]²')}`,
    eye: 'Viu arctg(...)? NÃO tem raiz! Embaixo é 1 + [f(x)]² (com sinal de MAIS) e em cima f\'(x).',
    kid: 'O arco-tangente é o mais bonzinho dos arcos: não tem raiz nem sinal de menos! É só f\'(x) em cima e 1 + [f(x)]² embaixo.',
    real: 'Super famoso na engenharia de controle e filtros eletrônicos para calcular a fase de um sinal!',
    gen(q, R) {
      const a = R.i(2, 6);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>y = arctg(${a}x)</b>. Qual é a derivada pela Regra 14?`,
          ans: A.choice(R, [`${a} / (1 + ${a * a}x²)`, `${a} / √(1 − ${a * a}x²)`, `−${a} / (1 + ${a * a}x²)`, `1 / (1 + ${a}x)`], 0),
          hint: 'arctg não tem raiz e tem + embaixo: f\'(x) / (1 + [f(x)]²).',
          steps: [`f(x) = ${a}x ⇒ f'(x) = ${a}`, `y' = <b>${frac(a, `1 + ${a * a}x²`)}</b>`]
        };
      }
      return {
        html: `Derive pela Regra 14: <b>y = arctg(${a}x)</b>`,
        ans: A.expr(`${a}/(1+(${a}*x)^2)`, "y' =", ['x'], false, [0.5, 1, 1.5]),
        hint: `Escreva ${a}/(1+(${a}x)^2).`,
        steps: [`y' = <b>${frac(a, `1 + ${a * a}x²`)}</b>`]
      };
    }
  },
  {
    id: 'd15', cat: 'Derivadas', num: 15,
    title: 'Arco-cotangente: arccotg[f(x)]',
    f: `y = arccotg[f(x)] ⇒ y' = ${frac("−f'(x)", '1 + [f(x)]²')}`,
    eye: 'Igual ao arctg, só que com sinal de MENOS em cima!',
    kid: 'Mesma receita do arctg, mas como começa com "co", ganha um menos lá em cima!',
    real: 'Usada em cálculos de ângulos complementares em navegação e topografia.',
    gen(q, R) {
      const a = R.i(2, 6);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>y = arccotg(${a}x)</b>. Qual é a derivada?`,
          ans: A.choice(R, [`−${a} / (1 + ${a * a}x²)`, `${a} / (1 + ${a * a}x²)`, `−${a} / √(1 − ${a * a}x²)`, `−1 / (1 + ${a}x)`], 0),
          hint: 'arccotg = −arctg na derivada.',
          steps: [`y' = <b>${frac(`−${a}`, `1 + ${a * a}x²`)}</b>`]
        };
      }
      return {
        html: `Derive pela Regra 15: <b>y = arccotg(${a}x)</b>`,
        ans: A.expr(`-${a}/(1+(${a}*x)^2)`, "y' =", ['x'], false, [0.5, 1, 1.5]),
        hint: `Escreva -${a}/(1+(${a}x)^2).`,
        steps: [`y' = <b>${frac(`−${a}`, `1 + ${a * a}x²`)}</b>`]
      };
    }
  },
  {
    id: 'd16', cat: 'Derivadas', num: 16,
    title: 'Arco-secante: arcsec[f(x)]',
    f: `y = arcsec[f(x)] ⇒ y' = ${frac("f'(x)", '|f(x)|·√([f(x)]² − 1)')}`,
    eye: 'Viu arcsec(...)? Embaixo tem |f(x)| fora da raiz e √([f(x)]² − 1) dentro!',
    kid: 'É o mais detalhado: o |f(x)| fica na porta da raiz segurando √([f(x)]² − 1), e f\'(x) vai em cima.',
    real: 'Aparece em integrais de campos magnéticos ao redor de fios condutores.',
    gen(q, R) {
      const a = R.i(2, 5);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>y = arcsec(${a}x)</b> (para |${a}x| > 1). Qual regra usar?`,
          ans: A.choice(R, ['Regra 16 · arcsec[f(x)]', 'Regra 17 · arccossec[f(x)]', 'Regra 12 · arcsen[f(x)]', 'Regra 14 · arctg[f(x)]'], 0),
          hint: 'A função começa com arcsec.',
          steps: ['Formato arcsec[f(x)] → <b>Regra 16</b>.']
        };
      }
      return {
        html: `Derive pela Regra 16 (para x > 1): <b>y = arcsec(${a}x)</b>`,
        ans: A.expr(`${a}/(abs(${a}*x)*sqrt((${a}*x)^2-1))`, "y' =", ['x'], false, [2, 3, 4]),
        hint: `Em cima: ${a}. Embaixo: abs(${a}x)*sqrt((${a}x)^2 - 1).`,
        steps: [`y' = <b>${frac(a, `|${a}x|·√(${a * a}x² − 1)`)}</b>`]
      };
    }
  },
  {
    id: 'd17', cat: 'Derivadas', num: 17,
    title: 'Arco-cossecante: arccossec[f(x)]',
    f: `y = arccossec[f(x)] ⇒ y' = ${frac("−f'(x)", '|f(x)|·√([f(x)]² − 1)')}`,
    eye: 'Igual ao arcsec, só que com sinal de MENOS em cima!',
    kid: 'Mesma fórmula do arcsec, mas como começa com "co", ganha o sinal de menos lá em cima!',
    real: 'Usada em problemas avançados de eletromagnetismo e geometria.',
    gen(q, R) {
      const a = R.i(2, 5);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>y = arccossec(${a}x)</b> (x > 1). Qual é a derivada?`,
          ans: A.choice(R, [`−${a} / (|${a}x|·√(${a * a}x² − 1))`, `${a} / (|${a}x|·√(${a * a}x² − 1))`, `−${a} / (1 + ${a * a}x²)`, `−${a} / √(1 − ${a * a}x²)`], 0),
          hint: 'Igual à Regra 16, mas com sinal negativo em cima.',
          steps: [`y' = <b>${frac(`−${a}`, `|${a}x|·√(${a * a}x² − 1)`)}</b>`]
        };
      }
      return {
        html: `Derive pela Regra 17 (para x > 1): <b>y = arccossec(${a}x)</b>`,
        ans: A.expr(`-${a}/(abs(${a}*x)*sqrt((${a}*x)^2-1))`, "y' =", ['x'], false, [2, 3, 4]),
        hint: `Escreva -${a}/(abs(${a}x)*sqrt((${a}x)^2 - 1)).`,
        steps: [`y' = <b>${frac(`−${a}`, `|${a}x|·√(${a * a}x² − 1)`)}</b>`]
      };
    }
  },
  {
    id: 'd18', cat: 'Derivadas', num: 18,
    title: 'Função elevada a função: [f(x)]^{g(x)}',
    f: `y = [f(x)]<sup>g(x)</sup> ⇒ y' = g(x)·[f(x)]<sup>g(x)−1</sup>·f'(x) + [f(x)]<sup>g(x)</sup>·ln[f(x)]·g'(x)`,
    eye: 'Tem x na base E x no expoente (tipo xˣ)? Não é Regra 1 nem Regra 4 — é a Regra 18 (as duas juntas)!',
    kid: 'Quando tem x embaixo E x em cima, a regra soma dois pedaços: primeiro finge que o expoente é número (Regra 1), depois soma fingindo que a base é número (Regra 4)!',
    real: 'Aparece em otimização de sistemas e análise assintótica de algoritmos.',
    gen(q, R) {
      if (q < 4) {
        return {
          html: `Bata o olho: <b>y = x<sup>x</sup></b>. Por que NÃO podemos usar só a Regra 1 nem só a Regra 4?`,
          ans: A.choice(R, ['Porque tem x na base E no expoente → usar Regra 18', 'Porque xˣ não tem derivada', 'Basta usar a Regra 1', 'Basta usar a Regra 4'], 0),
          hint: 'Regra 1 exige expoente fixo; Regra 4 exige base fixa. Aqui os dois variam com x!',
          steps: ['Base e expoente dependem de x → <b>Regra 18</b>.']
        };
      }
      const a = R.i(1, 4);
      const ans = a === 1
        ? `x^x*(1+ln(x))`
        : `${a}*x*(x)^(${a}*x-1)+(x)^(${a}*x)*ln(x)*${a}`;
      return {
        html: `Derive pela Regra 18 (para x > 0): <b>y = x<sup>${a === 1 ? '' : a}x</sup></b>`,
        ans: A.expr(ans, "y' =", ['x'], false, [1.5, 2, 3]),
        hint: `Use f(x) = x (f'=1) e g(x) = ${a === 1 ? 'x' : a + 'x'} (g'=${a}). Fica ${a === 1 ? '' : a + '*'}x^(${a === 1 ? '' : a}x)*(1 + ln(x)).`,
        steps: [`1ª parte (potência): ${a}x·x<sup>${a === 1 ? '' : a}x−1</sup>·1 = ${a}x<sup>${a === 1 ? '' : a}x</sup>`, `2ª parte (exponencial): x<sup>${a === 1 ? '' : a}x</sup>·ln(x)·${a}`, `y' = <b>${a === 1 ? '' : a}x<sup>${a === 1 ? '' : a}x</sup>·(1 + ln(x))</b>`]
      };
    }
  },

  // ================= INTEGRAIS PRINCIPAIS (Inatel M003) =================
  {
    id: 'i1', cat: 'Integrais', num: 1,
    title: 'Integral da potência: ∫[f(x)]ⁿ·f\'(x) dx',
    f: `∫[f(x)]ⁿ·f'(x) dx = ${frac('[f(x)]ⁿ⁺¹', 'n + 1')} + C`,
    eye: 'Tem uma potência e a derivada do recheio multiplicando? Soma 1 no expoente e divide pelo novo expoente!',
    kid: 'A integral é a máquina do tempo ao contrário da derivada: em vez de descer o expoente e tirar 1, você SOMA 1 lá em cima e DIVIDE por esse novo número!',
    real: 'Calcula a distância percorrida a partir da velocidade ou a energia armazenada num capacitor.',
    gen(q, R) {
      if (q < 3) {
        const n = R.i(2, 5);
        return {
          html: `Bata o olho: <b>∫x<sup>${n}</sup> dx</b>. O que você faz com o expoente ${n}?`,
          ans: A.choice(R, [`Soma 1 (vira ${n + 1}) e divide por ${n + 1}`, `Desce o ${n} e tira 1`, `Multiplica por ln(${n})`, `Troca por cos(x)`], 0),
          hint: 'Integral desfaz a derivada: em vez de tirar 1, soma 1 e divide!',
          steps: [`∫x<sup>${n}</sup> dx = <b>${frac(`x<sup>${n + 1}</sup>`, n + 1)} + C</b>`]
        };
      }
      const n = R.i(2, 5), c = R.i(1, 5) * (n + 1);
      return {
        html: `Integre (sem escrever + C): <b>∫${c}x<sup>${n}</sup> dx</b>`,
        ans: A.expr(`${c / (n + 1)}*x^(${n + 1})`, 'F(x) =', ['x'], true),
        hint: `Some 1 no expoente (${n + 1}) e divida ${c} por ${n + 1}.`,
        steps: [`${c} · x<sup>${n + 1}</sup> / ${n + 1} = <b>${c / (n + 1)}x<sup>${n + 1}</sup> + C</b>`]
      };
    }
  },
  {
    id: 'i2', cat: 'Integrais', num: 2,
    title: 'Integral que dá ln: ∫f\'(x)/f(x) dx',
    f: `∫${frac("f'(x)", 'f(x)')} dx = ln|f(x)| + C`,
    eye: 'Tem uma fração onde o de CIMA é a derivada do de BAIXO? A resposta é ln|de baixo| + C!',
    kid: 'Lembra que derivar ln(algo) dá a derivada em cima e o algo embaixo? Então quando você vê isso na integral, volta direto para o ln!',
    real: 'Aparece na descarga exponencial de circuitos RC e no decaimento de sinais.',
    gen(q, R) {
      const a = R.i(2, 6);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>∫${frac(a, 'x')} dx</b>. Qual regra do Formulário Inatel usar?`,
          ans: A.choice(R, ['Integral 2 · dá ln|f(x)| + C', 'Integral 1 · soma 1 no expoente', 'Integral 4 · seno', 'Integral 14 · arctg'], 0),
          hint: 'Aqui o expoente de x embaixo é 1 (x⁻¹): se somar 1 dá 0 e não pode dividir por 0!',
          steps: ['∫(1/x) dx é o caso especial que dá <b>ln|x| + C</b> (Integral 2).']
        };
      }
      return {
        html: `Integre (para x > 0, sem + C): <b>∫${frac(a, 'x')} dx</b>`,
        ans: A.expr(`${a}*ln(x)`, 'F(x) =', ['x'], true, [1, 2, 3]),
        hint: `Tire o ${a} para fora: ${a}·∫(1/x) dx = ${a}·ln(x).`,
        steps: [`∫(${a}/x) dx = <b>${a}·ln|x| + C</b>`]
      };
    }
  },
  {
    id: 'i4', cat: 'Integrais', num: 4,
    title: 'Integral do seno: ∫sen[f(x)]·f\'(x) dx',
    f: `∫sen[f(x)]·f'(x) dx = −cos[f(x)] + C`,
    eye: 'Integral de seno dá MENOS cosseno! (Ao contrário da derivada, na integral o menos aparece no seno.)',
    kid: 'Cuidado para não confundir com derivada: na integral, quem ganha o sinal de menos é o SENO (vira −cos)!',
    real: 'Usada para calcular o valor médio e a energia de ondas senoidais na rede elétrica.',
    gen(q, R) {
      const a = R.i(2, 6);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>∫sen(${a}x)·${a} dx</b>. Qual é o resultado?`,
          ans: A.choice(R, [`−cos(${a}x) + C`, `cos(${a}x) + C`, `${a}·cos(${a}x) + C`, `−sen(${a}x) + C`], 0),
          hint: '∫sen(u) du = −cos(u) + C.',
          steps: [`f(x) = ${a}x, f'(x) = ${a}.`, `Resultado: <b>−cos(${a}x) + C</b>`]
        };
      }
      return {
        html: `Integre (sem + C): <b>∫${a}·sen(${a}x) dx</b>`,
        ans: A.expr(`-cos(${a}*x)`, 'F(x) =', ['x'], true),
        hint: `Como ${a} já é a derivada de ${a}x, aplique direto −cos(${a}x).`,
        steps: [`∫sen(${a}x)·${a} dx = <b>−cos(${a}x) + C</b>`]
      };
    }
  },
  {
    id: 'i5', cat: 'Integrais', num: 5,
    title: 'Integral do cosseno: ∫cos[f(x)]·f\'(x) dx',
    f: `∫cos[f(x)]·f'(x) dx = sen[f(x)] + C`,
    eye: 'Integral de cosseno dá +seno (sem sinal de menos)!',
    kid: 'Como a derivada de +seno é +cosseno, voltar do cosseno na integral dá +seno direto!',
    real: 'Fundamental na Transformada de Fourier para decompor músicas e sinais de rádio.',
    gen(q, R) {
      const a = R.i(2, 6);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>∫cos(${a}x)·${a} dx</b>. Qual é o resultado?`,
          ans: A.choice(R, [`sen(${a}x) + C`, `−sen(${a}x) + C`, `cos(${a}x) + C`, `${a}·sen(${a}x) + C`], 0),
          hint: '∫cos(u) du = +sen(u) + C.',
          steps: [`Resultado: <b>sen(${a}x) + C</b>`]
        };
      }
      return {
        html: `Integre (sem + C): <b>∫${a}·cos(${a}x) dx</b>`,
        ans: A.expr(`sen(${a}*x)`, 'F(x) =', ['x'], true),
        hint: `Como ${a} já é a derivada de ${a}x, aplique direto sen(${a}x).`,
        steps: [`∫cos(${a}x)·${a} dx = <b>sen(${a}x) + C</b>`]
      };
    }
  },
  {
    id: 'i14', cat: 'Integrais', num: 14,
    title: 'Integral que dá arctg: ∫f\'(x)/([f(x)]² + a²) dx',
    f: `∫${frac("f'(x)", '[f(x)]² + a²')} dx = ${frac(1, 'a')}·arctg(${frac('f(x)', 'a')}) + C`,
    eye: 'Fração com SOMA de quadrados embaixo (x² + a², sem raiz)? Dá arctg!',
    kid: 'Viu um "+" separando dois quadrados lá embaixo sem raiz? Pense na hora: é a família do arctg!',
    real: 'Aparece direto na Transformada de Laplace inversa de circuitos RLC e sistemas de controle!',
    gen(q, R) {
      const a = R.i(2, 5);
      if (q < 4) {
        return {
          html: `Bata o olho: <b>∫${frac(1, `x² + ${a * a}`)} dx</b>. Qual regra do Formulário Inatel usar?`,
          ans: A.choice(R, ['Integral 14 · dá (1/a)·arctg(x/a)', 'Integral 15 · dá arcsen', 'Integral 2 · dá ln', 'Integral 1 · potência'], 0),
          hint: `Embaixo temos x² + ${a}² (soma de quadrados, sem raiz).`,
          steps: [`a² = ${a * a} ⇒ a = ${a}`, `Resultado: <b>${frac(1, a)}·arctg(${frac('x', a)}) + C</b>`]
        };
      }
      return {
        html: `Integre (sem + C): <b>∫${frac(1, `x² + ${a * a}`)} dx</b>`,
        ans: A.expr(`(1/${a})*arctg(x/${a})`, 'F(x) =', ['x'], true),
        hint: `Aqui a = ${a} (pois ${a}² = ${a * a}). Use (1/${a})*arctg(x/${a}).`,
        steps: [`∫ 1/(x² + ${a}²) dx = <b>${frac(1, a)}·arctg(${frac('x', a)}) + C</b>`]
      };
    }
  }
];

function inatelById(id) {
  return INATEL_FORM.find(r => r.id === id);
}

// Gera 20 questões determinísticas para qualquer linha [l, r, u] do Formulário de um tópico (GUIA[t.id].f)
function genTopicFormDrill(t, rowIdx, qIdx, R) {
  const g = GUIA[t.id];
  const [l, r, u] = g.f[rowIdx];
  // Primeiras 4 questões: bater o olho e reconhecer a regra no formulário do tópico
  if (qIdx < 4) {
    const others = g.f.filter((_, k) => k !== rowIdx).slice(0, 3).map(x => `${x[0]} → ${x[1]}`);
    const correct = `${l} → ${r}`;
    if (others.length >= 1) {
      const opts = [correct, ...others];
      return {
        html: `<b>Bata o olho!</b> No tópico <i>${t.title}</i>, qual linha do formulário resolve o caso:<br><div class="eq-fit" style="margin-top:8px"><b>${l}</b>${u ? ` <span class="small muted">(${u})</span>` : ''}</div>`,
        ans: A.choice(R, opts, 0),
        hint: `Procure no formulário o formato igual a "${stripTags(l)}".`,
        steps: [`Regra certa: <b>${l} → ${r}</b>${u ? ` (${u})` : ''}.`, g.how]
      };
    }
  }
  // Demais questões: prática guiada do tópico focada no nível correspondente
  const lv = Math.min(LEVELS, Math.max(1, Math.ceil(((qIdx - 3) / 16) * LEVELS)));
  const q = t.gen(lv, R);
  q.hint = `Fórmula desta etapa (${stripTags(l)} → ${stripTags(r)}): ${q.hint}`;
  return q;
}

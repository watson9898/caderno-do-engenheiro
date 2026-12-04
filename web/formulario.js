// ===== Formulário de Cálculo — 20 cálculos práticos por regra =====
'use strict';

// Cada item representa 1 regra do Formulário de Cálculo:
// - f: fórmula
// - eye: como identificar na expressão
// - real: aplicação no mundo real
// - gen(qIdx, R): gera 20 cálculos progressivos (qIdx = 0..19) — sem múltipla escolha, só cálculo real
const CALC_FORM = [
  // ================= DERIVADAS (1 a 18) =================
  {
    id: 'd1', cat: 'Derivadas', num: 1,
    title: 'Potência de função: [f(x)]ⁿ',
    f: `y = [f(x)]ⁿ ⇒ y' = n·[f(x)]ⁿ⁻¹·f'(x)`,
    eye: 'Base com x elevada a um expoente numérico fixo n.',
    real: 'Calcula como a velocidade de um veículo ou a potência de um motor muda a cada instante.',
    gen(q, R) {
      if (q < 6) {
        const c = q < 3 ? 1 : R.nz(-5, 6), n = R.i(2, 6);
        return {
          html: `Calcule a derivada: <b>y = ${c === 1 ? '' : c === -1 ? '−' : fmtN(c)}x<sup>${n}</sup></b>`,
          ans: A.expr(`${c * n}*x^(${n - 1})`, "y' ="),
          hint: `Desça o expoente ${n} multiplicando ${fmtN(c)} e subtraia 1 do expoente.`,
          steps: [
            `Fórmula: (c·xⁿ)' = c·n·xⁿ⁻¹ (aqui c = ${fmtN(c)} e n = ${n})`,
            `Desça o expoente multiplicando o coeficiente: ${fmtN(c)}·${n} = ${fmtN(c * n)}`,
            `Subtraia 1 do expoente: ${n} − 1 = ${n - 1}`,
            `Valor final: y' = <b>${fmtN(c * n)}x${n - 1 === 1 ? '' : `<sup>${n - 1}</sup>`}</b>`
          ]
        };
      }
      if (q < 9) {
        const a = R.i(2, 5), b = R.nz(-5, 5), n = R.i(2, 4);
        const fExpr = `${a}*x${b >= 0 ? '+' + b : b}`;
        return {
          html: `Substituição guiada — <b>y = (${linH(a, b)})<sup>${n}</sup></b>. Preencha cada parte e monte a derivada:`,
          ans: A.guided([
            { lab: 'f(x) =', v: fExpr },
            { lab: "f'(x) =", v: String(a) },
            { lab: "y'(x) =", v: `${n * a}*(${fExpr})^(${n - 1})` }
          ]),
          hint: `Identifique o que está dentro dos parênteses como f(x), derive para achar f'(x) e aplique n·[f(x)]ⁿ⁻¹·f'(x).`,
          steps: [`f(x) = ${linH(a, b)}`, `f'(x) = ${a}`, `y'(x) = ${n}·(${linH(a, b)})<sup>${n - 1}</sup>·${a} = <b>${n * a}(${linH(a, b)})<sup>${n - 1}</sup></b>`]
        };
      }
      if (q < 15) {
        const a = R.i(2, 5), b = R.nz(-6, 6), n = R.i(2, 5);
        return {
          html: `Derive usando [f(x)]ⁿ: <b>y = (${linH(a, b)})<sup>${n}</sup></b>`,
          ans: A.expr(`${n * a}*(${a}*x${b >= 0 ? '+' + b : b})^(${n - 1})`, "y' ="),
          hint: `f(x) = ${linH(a, b)}, f'(x) = ${a}. Aplique n·[f(x)]ⁿ⁻¹·f'(x).`,
          steps: [
            `Identifique a função interna f(x) = ${linH(a, b)} e o expoente n = ${n}`,
            `Derive a função interna: f'(x) = ${a}`,
            `Substitua na fórmula y' = n·[f(x)]ⁿ⁻¹·f'(x): y' = ${n}·(${linH(a, b)})<sup>${n - 1}</sup>·${a}`,
            `Multiplique os números (${n}·${a} = ${n * a}) → Valor final: <b>${n * a}(${linH(a, b)})<sup>${n - 1}</sup></b>`
          ]
        };
      }
      // Substituição no ponto após derivar
      const a = R.i(1, 3), b = R.i(-2, 3), n = R.i(2, 3), x0 = R.i(0, 2);
      const val = n * a * Math.pow(a * x0 + b, n - 1);
      return {
        html: `Sendo <b>y = (${linH(a, b)})<sup>${n}</sup></b>, derive e substitua para calcular <b>y'(${x0})</b>:`,
        ans: A.num(val, `y'(${x0}) =`),
        hint: `Primeiro derive: y' = ${n * a}·(${linH(a, b)})<sup>${n - 1}</sup>. Depois troque x por ${x0}.`,
        steps: [
          `1) Derive primeiro usando y' = n·[f(x)]ⁿ⁻¹·f'(x): f(x) = ${linH(a, b)}, f'(x) = ${a}`,
          `2) Monte a derivada: y'(x) = ${n}·(${linH(a, b)})<sup>${n - 1}</sup>·${a} = ${n * a}(${linH(a, b)})<sup>${n - 1}</sup>`,
          `3) Substitua x = ${x0} dentro dos parênteses: ${a}·${x0} ${b >= 0 ? '+ ' + b : '− ' + Math.abs(b)} = ${a * x0 + b}`,
          `4) Calcule a potência e multiplique: ${n * a}·(${a * x0 + b})<sup>${n - 1}</sup> = <b>${fmtN(val)}</b>`
        ]
      };
    }
  },
  {
    id: 'd2', cat: 'Derivadas', num: 2,
    title: 'Produto: f(x)·g(x)',
    f: `y = f(x)·g(x) ⇒ y' = f'(x)·g(x) + f(x)·g'(x)`,
    eye: 'Duas funções de x multiplicando uma pela outra.',
    real: 'Calcula a variação da potência elétrica p(t) = v(t)·i(t) quando tensão e corrente variam juntas.',
    gen(q, R) {
      if (q < 4) {
        const a = R.i(1, 5), b = R.nz(-5, 5), c = R.i(1, 4), d = R.nz(-5, 5);
        const ans = `${a}*(${c}*x${d >= 0 ? '+' + d : d})+(${a}*x${b >= 0 ? '+' + b : b})*${c}`;
        return {
          html: `Substituição guiada (Produto) — <b>y = (${linH(a, b)})·(${linH(c, d)})</b>.<br>Monte o quadrinho de derivadas e aplique <b>f'·g + f·g'</b>:`,
          ans: A.guided([
            { lab: "f'(x) =", v: String(a) },
            { lab: "g'(x) =", v: String(c) },
            { lab: "y'(x) =", v: ans }
          ]),
          hint: `f(x) = ${linH(a, b)} ⇒ f'(x) = ${a}; g(x) = ${linH(c, d)} ⇒ g'(x) = ${c}. Depois encaixe em f'·g + f·g'.`,
          steps: [`f'(x) = ${a}`, `g'(x) = ${c}`, `y'(x) = ${a}(${linH(c, d)}) + (${linH(a, b)})·${c} = <b>${linH(2 * a * c, a * d + b * c)}</b>`]
        };
      }
      if (q < 10) {
        const a = R.i(1, 5), b = R.nz(-5, 5), c = R.i(1, 4), d = R.nz(-5, 5);
        const ans = `${a}*(${c}*x${d >= 0 ? '+' + d : d})+(${a}*x${b >= 0 ? '+' + b : b})*${c}`;
        return {
          html: `Derive pelo produto: <b>y = (${linH(a, b)})·(${linH(c, d)})</b>`,
          ans: A.expr(ans, "y' ="),
          hint: `f = ${linH(a, b)} (f' = ${a}), g = ${linH(c, d)} (g' = ${c}). Aplique f'·g + f·g'.`,
          steps: [
            `Identifique f(x) = ${linH(a, b)} e g(x) = ${linH(c, d)}`,
            `Derive cada uma: f'(x) = ${a} e g'(x) = ${c}`,
            `Substitua em y' = f'·g + f·g': y' = ${a}(${linH(c, d)}) + (${linH(a, b)})·${c}`,
            `Faça a distributiva e some os termos semelhantes → Valor final: <b>${linH(2 * a * c, a * d + b * c)}</b>`
          ]
        };
      }
      if (q < 16) {
        const n = R.i(2, 4), k = R.i(1, 4);
        return {
          html: `Derive pelo produto: <b>y = x<sup>${n}</sup>·e<sup>${k === 1 ? '' : k}x</sup></b>`,
          ans: A.expr(`${n}*x^(${n - 1})*exp(${k}*x)+x^(${n})*${k}*exp(${k}*x)`, "y' ="),
          hint: `f = x<sup>${n}</sup> (f' = ${n}x<sup>${n - 1}</sup>), g = e<sup>${k === 1 ? '' : k}x</sup> (g' = ${k}e<sup>${k === 1 ? '' : k}x</sup>).`,
          steps: [`y' = ${n}x<sup>${n - 1}</sup>e<sup>${k === 1 ? '' : k}x</sup> + ${k === 1 ? '' : k}x<sup>${n}</sup>e<sup>${k === 1 ? '' : k}x</sup>`]
        };
      }
      const a = R.i(1, 4), b = R.nz(-4, 4), c = R.i(1, 3), d = R.nz(-4, 4), x0 = R.i(0, 2);
      const val = 2 * a * c * x0 + a * d + b * c;
      return {
        html: `Sendo <b>y = (${linH(a, b)})·(${linH(c, d)})</b>, derive e calcule <b>y'(${x0})</b>:`,
        ans: A.num(val, `y'(${x0}) =`),
        hint: `Aplique f'·g + f·g' e depois substitua x = ${x0}.`,
        steps: [`y'(x) = ${linH(2 * a * c, a * d + b * c)}`, `y'(${x0}) = <b>${fmtN(val)}</b>`]
      };
    }
  },
  {
    id: 'd3', cat: 'Derivadas', num: 3,
    title: 'Quociente: f(x)/g(x)',
    f: `y = ${frac('f(x)', 'g(x)')} ⇒ y' = ${frac("f'(x)·g(x) − f(x)·g'(x)", '[g(x)]²')}`,
    eye: 'Fração com variável x no numerador e no denominador.',
    real: 'Analisa como a relação sinal-ruído varia conforme ajustamos a frequência em telecomunicações.',
    gen(q, R) {
      const a = R.i(1, 5), c = R.i(1, 4), d = R.nz(-4, 4);
      let b = R.nz(-5, 5);
      if (a * d - b * c === 0) b += (b > 0 ? -1 : 1) || 1;
      const numVal = a * d - b * c;
      if (q < 4) {
        const ans = `(${a}*(${c}*x${d >= 0 ? '+' + d : d})-(${a}*x${b >= 0 ? '+' + b : b})*${c})/((${c}*x${d >= 0 ? '+' + d : d})^2)`;
        return {
          html: `Substituição guiada (Quociente) — <b>y = ${frac(linH(a, b), linH(c, d))}</b>.<br>Encontre f', g' e monte <b>(f'·g − f·g') / g²</b>:`,
          ans: A.guided([
            { lab: "f'(x) =", v: String(a) },
            { lab: "g'(x) =", v: String(c) },
            { lab: "y'(x) =", v: ans }
          ], ['x'], [5, 6, 7]),
          hint: `f = ${linH(a, b)} (f' = ${a}), g = ${linH(c, d)} (g' = ${c}).`,
          steps: [`f'(x) = ${a}, g'(x) = ${c}`, `y'(x) = <b>${frac(fmtN(numVal), `(${linH(c, d)})²`)}</b>`]
        };
      }
      if (q < 15) {
        const ans = `(${a}*(${c}*x${d >= 0 ? '+' + d : d})-(${a}*x${b >= 0 ? '+' + b : b})*${c})/((${c}*x${d >= 0 ? '+' + d : d})^2)`;
        return {
          html: `Derive pelo quociente: <b>y = ${frac(linH(a, b), linH(c, d))}</b>`,
          ans: A.expr(ans, "y' =", ['x'], false, [5, 6, 7]),
          hint: `f = ${linH(a, b)} (f' = ${a}), g = ${linH(c, d)} (g' = ${c}). Use (f'·g − f·g') / g².`,
          steps: [
            `Identifique f(x) = ${linH(a, b)} (f' = ${a}) e g(x) = ${linH(c, d)} (g' = ${c})`,
            `Substitua no numerador f'·g − f·g': ${a}(${linH(c, d)}) − (${linH(a, b)})·${c}`,
            `Simplifique o numerador (os termos com x se cancelam): ${a * d} − (${b * c}) = ${fmtN(numVal)}`,
            `Mantenha [g(x)]² embaixo → Valor final: <b>${frac(fmtN(numVal), `(${linH(c, d)})²`)}</b>`
          ]
        };
      }
      // Substituição com resultado exato em fração
      const x0 = 5;
      const denVal = (c * x0 + d) ** 2;
      const fr = new Fr(numVal, denVal);
      return {
        html: `Sendo <b>y = ${frac(linH(a, b), linH(c, d))}</b>, derive e calcule a fração <b>y'(${x0})</b>:`,
        ans: A.frac(fr, `y'(${x0}) =`),
        hint: `Derive primeiro: y' = ${fmtN(numVal)}/(${linH(c, d)})². Depois troque x por ${x0}.`,
        steps: [
          `1) Identifique f(x) = ${linH(a, b)} (f' = ${a}) e g(x) = ${linH(c, d)} (g' = ${c})`,
          `2) Aplique a regra do quociente: y'(x) = ${frac(fmtN(numVal), `(${linH(c, d)})²`)}`,
          `3) Substitua x = ${x0} no denominador: (${c}·${x0} ${d >= 0 ? '+ ' + d : '− ' + Math.abs(d)})² = (${c * x0 + d})² = ${denVal}`,
          `4) Simplifique a fração ${fmtN(numVal)}/${denVal} → Valor final: <b>${fr.html()}</b>`
        ]
      };
    }
  },
  {
    id: 'd4', cat: 'Derivadas', num: 4,
    title: 'Exponencial: a^{f(x)}',
    f: `y = a<sup>f(x)</sup> ⇒ y' = a<sup>f(x)</sup>·ln(a)·f'(x)`,
    eye: 'Base numérica fixa elevada a uma expressão com x no expoente.',
    real: 'Modela carga e descarga de capacitores, resfriamento térmico e juros compostos.',
    gen(q, R) {
      if (q < 11) {
        const k = R.nz(-5, 6), a = R.i(1, 4);
        return {
          html: `Derive (lembre que ln(e) = 1): <b>y = ${a === 1 ? '' : a + '·'}e<sup>${k === 1 ? '' : k === -1 ? '−' : k}x</sup></b>`,
          ans: A.expr(`${a * k}*exp(${k}*x)`, "y' ="),
          hint: `Copie e<sup>${k}x</sup> e multiplique pela derivada do expoente (${k}).`,
          steps: [`Derivada do expoente ${k}x é ${k}.`, `y' = <b>${fmtN(a * k)}e<sup>${k === 1 ? '' : k === -1 ? '−' : k}x</sup></b>`]
        };
      }
      if (q < 16) {
        const base = R.pick([2, 3, 5, 10]), k = R.i(2, 5);
        return {
          html: `Derive: <b>y = ${base}<sup>${k}x</sup></b>`,
          ans: A.expr(`${base}^(${k}*x)*ln(${base})*${k}`, "y' ="),
          hint: `Aplique a<sup>f(x)</sup>·ln(a)·f'(x) com a = ${base} e f(x) = ${k}x.`,
          steps: [`y' = ${base}<sup>${k}x</sup> · ln(${base}) · ${k} = <b>${k}·${base}<sup>${k}x</sup>·ln(${base})</b>`]
        };
      }
      const a = R.i(2, 5), k = R.nz(-4, 5);
      return {
        html: `Sendo <b>y = ${a}e<sup>${k === 1 ? '' : k === -1 ? '−' : k}x</sup></b>, derive e calcule <b>y'(0)</b>:`,
        ans: A.num(a * k, "y'(0) ="),
        hint: `Derive para achar y'(x) = ${fmtN(a * k)}e<sup>${k}x</sup> e lembre que e⁰ = 1.`,
        steps: [`y'(x) = ${fmtN(a * k)}e<sup>${k}x</sup>`, `Em x = 0: e⁰ = 1 ⇒ y'(0) = <b>${fmtN(a * k)}</b>`]
      };
    }
  },
  {
    id: 'd5', cat: 'Derivadas', num: 5,
    title: 'Logaritmo: logₐ[f(x)] e ln[f(x)]',
    f: `y = logₐ[f(x)] ⇒ y' = ${frac("f'(x)", 'f(x)·ln(a)')}`,
    eye: 'Função ln(...) ou logₐ(...) contendo uma expressão de x.',
    real: 'Usada na escala de decibéis (dB) em áudio e telecomunicações para medir ganho de sinal.',
    gen(q, R) {
      if (q < 3) {
        const a = R.i(2, 6), b = R.i(1, 7);
        return {
          html: `Substituição guiada (Logaritmo) — <b>y = ln(${a}x + ${b})</b>. Preencha f(x), f'(x) e monte <b>f'(x)/f(x)</b>:`,
          ans: A.guided([
            { lab: 'f(x) =', v: `${a}*x+${b}` },
            { lab: "f'(x) =", v: String(a) },
            { lab: "y'(x) =", v: `${a}/(${a}*x+${b})` }
          ], ['x'], [1, 2, 3]),
          hint: `O que está dentro de ln(...) é f(x) = ${a}x + ${b}.`,
          steps: [`f(x) = ${a}x + ${b}`, `f'(x) = ${a}`, `y'(x) = <b>${frac(a, `${a}x + ${b}`)}</b>`]
        };
      }
      if (q < 10) {
        const a = R.i(2, 6), b = R.i(1, 7);
        return {
          html: `Derive: <b>y = ln(${a}x + ${b})</b>`,
          ans: A.expr(`${a}/(${a}*x+${b})`, "y' =", ['x'], false, [1, 2, 3]),
          hint: `Embaixo vai (${a}x + ${b}); em cima vai a derivada (${a}).`,
          steps: [`f(x) = ${a}x + ${b} ⇒ f'(x) = ${a}`, `y' = <b>${frac(a, `${a}x + ${b}`)}</b>`]
        };
      }
      if (q < 16) {
        const a = R.pick([2, 3, 10]), k = R.i(2, 5);
        return {
          html: `Derive: <b>y = log<sub>${a}</sub>(${k}x)</b>`,
          ans: A.expr(`1/(x*ln(${a}))`, "y' =", ['x'], false, [1, 2, 3]),
          hint: `y' = f'(x) / (f(x)·ln(${a})) = ${k}/(${k}x·ln(${a})).`,
          steps: [`y' = ${k} / (${k}x·ln(${a})) = <b>${frac(1, `x·ln(${a})`)}</b>`]
        };
      }
      const a = R.i(2, 5), b = R.i(1, 5);
      const fr = new Fr(a, b);
      return {
        html: `Sendo <b>y = ln(${a}x + ${b})</b>, derive e calcule a fração <b>y'(0)</b>:`,
        ans: A.frac(fr, "y'(0) ="),
        hint: `Derive: y'(x) = ${a}/(${a}x + ${b}) e substitua x = 0.`,
        steps: [`y'(x) = ${frac(a, `${a}x + ${b}`)}`, `y'(0) = ${frac(a, b)} = <b>${fr.html()}</b>`]
      };
    }
  },
  {
    id: 'd6', cat: 'Derivadas', num: 6,
    title: 'Seno: sen[f(x)]',
    f: `y = sen[f(x)] ⇒ y' = cos[f(x)]·f'(x)`,
    eye: 'Função seno aplicada a uma expressão f(x).',
    real: 'Descreve ondas de som, corrente alternada (60 Hz) e vibração de máquinas.',
    gen(q, R) {
      const a = R.i(2, 7), c = q < 6 ? 1 : R.i(1, 5);
      if (q < 2) {
        return {
          html: `Substituição guiada — <b>y = sen(${a}x)</b>. Preencha f(x), f'(x) e monte <b>cos[f(x)]·f'(x)</b>:`,
          ans: A.guided([
            { lab: 'f(x) =', v: `${a}*x` },
            { lab: "f'(x) =", v: String(a) },
            { lab: "y'(x) =", v: `${a}*cos(${a}*x)` }
          ]),
          hint: `O que está dentro do seno é f(x) = ${a}x.`,
          steps: [`f(x) = ${a}x`, `f'(x) = ${a}`, `y'(x) = <b>${a}cos(${a}x)</b>`]
        };
      }
      if (q < 15) {
        return {
          html: `Derive: <b>y = ${c === 1 ? '' : c}sen(${a}x)</b>`,
          ans: A.expr(`${c * a}*cos(${a}*x)`, "y' ="),
          hint: `sen(${a}x) vira cos(${a}x) vezes a derivada de ${a}x (${a}).`,
          steps: [`f(x) = ${a}x ⇒ f'(x) = ${a}`, `y' = ${c}·cos(${a}x)·${a} = <b>${c * a}cos(${a}x)</b>`]
        };
      }
      return {
        html: `Sendo <b>y = ${c === 1 ? '' : c}sen(${a}x)</b>, derive e calcule <b>y'(0)</b>:`,
        ans: A.num(c * a, "y'(0) ="),
        hint: `Derive: y'(x) = ${c * a}cos(${a}x). Lembre que cos(0) = 1.`,
        steps: [`y'(x) = ${c * a}cos(${a}x)`, `y'(0) = ${c * a}·cos(0) = <b>${c * a}</b>`]
      };
    }
  },
  {
    id: 'd7', cat: 'Derivadas', num: 7,
    title: 'Cosseno: cos[f(x)]',
    f: `y = cos[f(x)] ⇒ y' = −sen[f(x)]·f'(x)`,
    eye: 'Função cosseno aplicada a f(x); ganha sinal negativo ao derivar.',
    real: 'Calcula a velocidade de um pistão de motor ou de um pêndulo oscilando.',
    gen(q, R) {
      const a = R.i(2, 7), c = q < 6 ? 1 : R.i(1, 4);
      if (q < 15) {
        return {
          html: `Derive: <b>y = ${c === 1 ? '' : c}cos(${a}x)</b>`,
          ans: A.expr(`-${c * a}*sen(${a}*x)`, "y' ="),
          hint: `cos(${a}x) vira −sen(${a}x) vezes ${a}. Atenção ao sinal negativo.`,
          steps: [`y' = ${c}·(−sen(${a}x))·${a} = <b>−${c * a}sen(${a}x)</b>`]
        };
      }
      const b = R.i(2, 5);
      return {
        html: `Derive: <b>y = cos(${a}x + ${b})</b>`,
        ans: A.expr(`-${a}*sen(${a}*x+${b})`, "y' ="),
        hint: `f(x) = ${a}x + ${b}, logo f'(x) = ${a}.`,
        steps: [`y' = −sen(${a}x + ${b})·${a} = <b>−${a}sen(${a}x + ${b})</b>`]
      };
    }
  },
  {
    id: 'd8', cat: 'Derivadas', num: 8,
    title: 'Tangente: tg[f(x)]',
    f: `y = tg[f(x)] ⇒ y' = sec²[f(x)]·f'(x)`,
    eye: 'Função tangente aplicada a f(x); resulta em sec²[f(x)]·f\'(x).',
    real: 'Aparece no cálculo de inclinações, trajetórias e controle angular de robôs.',
    gen(q, R) {
      const a = R.i(2, 6), c = q < 8 ? 1 : R.i(2, 4);
      if (q < 15) {
        return {
          html: `Derive: <b>y = ${c === 1 ? '' : c}tg(${a}x)</b>`,
          ans: A.expr(`${c * a}*(sec(${a}*x))^2`, "y' =", ['x'], false, [0.1, 0.2, 0.25]),
          hint: `Use ${c * a}*sec(${a}x)^2.`,
          steps: [`f(x) = ${a}x ⇒ f'(x) = ${a}`, `y' = <b>${c * a}·sec²(${a}x)</b>`]
        };
      }
      return {
        html: `Sendo <b>y = ${c === 1 ? '' : c}tg(${a}x)</b>, derive e calcule <b>y'(0)</b> (lembre: sec(0) = 1):`,
        ans: A.num(c * a, "y'(0) ="),
        hint: `Derive: y'(x) = ${c * a}sec²(${a}x). Como sec(0) = 1, 1² = 1.`,
        steps: [`y'(x) = ${c * a}sec²(${a}x)`, `y'(0) = ${c * a}·1² = <b>${c * a}</b>`]
      };
    }
  },
  {
    id: 'd9', cat: 'Derivadas', num: 9,
    title: 'Cotangente: cotg[f(x)]',
    f: `y = cotg[f(x)] ⇒ y' = −cossec²[f(x)]·f'(x)`,
    eye: 'Função cotg aplicada a f(x); ganha sinal negativo e vira −cossec².',
    real: 'Usada em cálculos de geometria de antenas e óptica.',
    gen(q, R) {
      const a = R.i(2, 6), c = q < 10 ? 1 : R.i(2, 4);
      return {
        html: `Derive: <b>y = ${c === 1 ? '' : c}cotg(${a}x)</b>`,
        ans: A.expr(`-${c * a}*(cossec(${a}*x))^2`, "y' =", ['x'], false, [0.15, 0.2, 0.25]),
        hint: `Escreva -${c * a}*cossec(${a}x)^2.`,
        steps: [`f(x) = ${a}x ⇒ f'(x) = ${a}`, `y' = <b>−${c * a}·cossec²(${a}x)</b>`]
      };
    }
  },
  {
    id: 'd10', cat: 'Derivadas', num: 10,
    title: 'Secante: sec[f(x)]',
    f: `y = sec[f(x)] ⇒ y' = sec[f(x)]·tg[f(x)]·f'(x)`,
    eye: 'Função secante aplicada a f(x); resulta em sec·tg·f\'(x).',
    real: 'Aparece no cálculo de comprimentos de arco e estruturas de pontes.',
    gen(q, R) {
      const a = R.i(2, 6), c = q < 10 ? 1 : R.i(2, 4);
      return {
        html: `Derive: <b>y = ${c === 1 ? '' : c}sec(${a}x)</b>`,
        ans: A.expr(`${c * a}*sec(${a}*x)*tg(${a}*x)`, "y' =", ['x'], false, [0.1, 0.15, 0.2]),
        hint: `Escreva ${c * a}*sec(${a}x)*tg(${a}x).`,
        steps: [`y' = ${c}·sec(${a}x)·tg(${a}x)·${a} = <b>${c * a}·sec(${a}x)·tg(${a}x)</b>`]
      };
    }
  },
  {
    id: 'd11', cat: 'Derivadas', num: 11,
    title: 'Cossecante: cossec[f(x)]',
    f: `y = cossec[f(x)] ⇒ y' = −cossec[f(x)]·cotg[f(x)]·f'(x)`,
    eye: 'Função cossec aplicada a f(x); resulta em −cossec·cotg·f\'(x).',
    real: 'Útil em problemas de ondas eletromagnéticas e antenas direcionais.',
    gen(q, R) {
      const a = R.i(2, 6), c = q < 10 ? 1 : R.i(2, 4);
      return {
        html: `Derive: <b>y = ${c === 1 ? '' : c}cossec(${a}x)</b>`,
        ans: A.expr(`-${c * a}*cossec(${a}*x)*cotg(${a}*x)`, "y' =", ['x'], false, [0.1, 0.15, 0.2]),
        hint: `Escreva -${c * a}*cossec(${a}x)*cotg(${a}x).`,
        steps: [`y' = <b>−${c * a}·cossec(${a}x)·cotg(${a}x)</b>`]
      };
    }
  },
  {
    id: 'd12', cat: 'Derivadas', num: 12,
    title: 'Arco-seno: arcsen[f(x)]',
    f: `y = arcsen[f(x)] ⇒ y' = ${frac("f'(x)", '√(1 − [f(x)]²)')}`,
    eye: 'Função arcsen[f(x)]; gera fração com √(1 − [f(x)]²) no denominador.',
    real: 'Calcula ângulos de robôs e câmeras a partir de medidas de distância.',
    gen(q, R) {
      const a = R.i(2, 5);
      if (q < 15) {
        return {
          html: `Derive: <b>y = arcsen(${a}x)</b>`,
          ans: A.expr(`${a}/sqrt(1-(${a}*x)^2)`, "y' =", ['x'], false, [0.05, 0.1, 0.12]),
          hint: `f(x) = ${a}x ⇒ f'(x) = ${a}. Use ${a}/sqrt(1-(${a}x)^2).`,
          steps: [`y' = <b>${frac(a, `√(1 − ${a * a}x²)`)}</b>`]
        };
      }
      return {
        html: `Sendo <b>y = arcsen(${a}x)</b>, derive e calcule <b>y'(0)</b>:`,
        ans: A.num(a, "y'(0) ="),
        hint: `Derive: y'(x) = ${a}/√(1 − ${a * a}x²) e troque x por 0.`,
        steps: [`y'(0) = ${a}/√(1 − 0) = <b>${a}</b>`]
      };
    }
  },
  {
    id: 'd13', cat: 'Derivadas', num: 13,
    title: 'Arco-cosseno: arccos[f(x)]',
    f: `y = arccos[f(x)] ⇒ y' = ${frac("−f'(x)", '√(1 − [f(x)]²)')}`,
    eye: 'Mesma estrutura do arcsen, mas com sinal negativo no numerador.',
    real: 'Calcula ângulos entre vetores em gráficos 3D e sistemas de radar.',
    gen(q, R) {
      const a = R.i(2, 5);
      if (q < 15) {
        return {
          html: `Derive: <b>y = arccos(${a}x)</b>`,
          ans: A.expr(`-${a}/sqrt(1-(${a}*x)^2)`, "y' =", ['x'], false, [0.05, 0.1, 0.12]),
          hint: `Use -${a}/sqrt(1-(${a}x)^2).`,
          steps: [`y' = <b>${frac(`−${a}`, `√(1 − ${a * a}x²)`)}</b>`]
        };
      }
      return {
        html: `Sendo <b>y = arccos(${a}x)</b>, derive e calcule <b>y'(0)</b>:`,
        ans: A.num(-a, "y'(0) ="),
        hint: `Derive: y'(x) = −${a}/√(1 − ${a * a}x²) e troque x por 0.`,
        steps: [`y'(0) = −${a}/√1 = <b>−${a}</b>`]
      };
    }
  },
  {
    id: 'd14', cat: 'Derivadas', num: 14,
    title: 'Arco-tangente: arctg[f(x)]',
    f: `y = arctg[f(x)] ⇒ y' = ${frac("f'(x)", '1 + [f(x)]²')}`,
    eye: 'Função arctg[f(x)]; denominador é 1 + [f(x)]² (sem raiz).',
    real: 'Calcula a resposta em fase de filtros eletrônicos e sistemas de controle.',
    gen(q, R) {
      const a = R.i(2, 6);
      if (q < 2) {
        return {
          html: `Substituição guiada — <b>y = arctg(${a}x)</b>. Preencha f(x), f'(x) e aplique <b>f'(x)/(1 + [f(x)]²)</b>:`,
          ans: A.guided([
            { lab: 'f(x) =', v: `${a}*x` },
            { lab: "f'(x) =", v: String(a) },
            { lab: "y'(x) =", v: `${a}/(1+(${a}*x)^2)` }
          ], ['x'], [0.5, 1, 1.5]),
          hint: `Dentro do arctg está f(x) = ${a}x.`,
          steps: [`f(x) = ${a}x`, `f'(x) = ${a}`, `y'(x) = <b>${frac(a, `1 + ${a * a}x²`)}</b>`]
        };
      }
      if (q < 15) {
        return {
          html: `Derive: <b>y = arctg(${a}x)</b>`,
          ans: A.expr(`${a}/(1+(${a}*x)^2)`, "y' =", ['x'], false, [0.5, 1, 1.5]),
          hint: `Escreva ${a}/(1+(${a}x)^2).`,
          steps: [`f(x) = ${a}x ⇒ f'(x) = ${a}`, `y' = <b>${frac(a, `1 + ${a * a}x²`)}</b>`]
        };
      }
      const fr = new Fr(a, 1 + a * a);
      return {
        html: `Sendo <b>y = arctg(${a}x)</b>, derive e calcule a fração <b>y'(1)</b>:`,
        ans: A.frac(fr, "y'(1) ="),
        hint: `y'(x) = ${a}/(1 + ${a * a}x²). Troque x por 1.`,
        steps: [`y'(1) = ${a}/(1 + ${a * a}) = <b>${fr.html()}</b>`]
      };
    }
  },
  {
    id: 'd15', cat: 'Derivadas', num: 15,
    title: 'Arco-cotangente: arccotg[f(x)]',
    f: `y = arccotg[f(x)] ⇒ y' = ${frac("−f'(x)", '1 + [f(x)]²')}`,
    eye: 'Mesma estrutura do arctg, mas com sinal negativo no numerador.',
    real: 'Usada em cálculos de ângulos complementares em navegação e topografia.',
    gen(q, R) {
      const a = R.i(2, 6);
      if (q < 2) {
        return {
          html: `Substituição guiada — <b>y = arccotg(${a}x)</b>. Preencha f(x), f'(x) e aplique <b>−f'(x)/(1 + [f(x)]²)</b>:`,
          ans: A.guided([
            { lab: 'f(x) =', v: `${a}*x` },
            { lab: "f'(x) =", v: String(a) },
            { lab: "y'(x) =", v: `-${a}/(1+(${a}*x)^2)` }
          ], ['x'], [0.5, 1, 1.5]),
          hint: `Dentro do arccotg está f(x) = ${a}x. Lembre do sinal negativo em cima!`,
          steps: [`f(x) = ${a}x`, `f'(x) = ${a}`, `y'(x) = <b>${frac(`−${a}`, `1 + ${a * a}x²`)}</b>`]
        };
      }
      if (q < 15) {
        return {
          html: `Derive: <b>y = arccotg(${a}x)</b>`,
          ans: A.expr(`-${a}/(1+(${a}*x)^2)`, "y' =", ['x'], false, [0.5, 1, 1.5]),
          hint: `Escreva -${a}/(1+(${a}x)^2).`,
          steps: [`y' = <b>${frac(`−${a}`, `1 + ${a * a}x²`)}</b>`]
        };
      }
      const fr = new Fr(-a, 1 + a * a);
      return {
        html: `Sendo <b>y = arccotg(${a}x)</b>, derive e calcule a fração <b>y'(1)</b>:`,
        ans: A.frac(fr, "y'(1) ="),
        hint: `y'(x) = −${a}/(1 + ${a * a}x²). Troque x por 1.`,
        steps: [`y'(1) = −${a}/(1 + ${a * a}) = <b>${fr.html()}</b>`]
      };
    }
  },
  {
    id: 'd16', cat: 'Derivadas', num: 16,
    title: 'Arco-secante: arcsec[f(x)]',
    f: `y = arcsec[f(x)] ⇒ y' = ${frac("f'(x)", '|f(x)|·√([f(x)]² − 1)')}`,
    eye: 'Função arcsec[f(x)]; denominador tem |f(x)|·√([f(x)]² − 1).',
    real: 'Aparece em cálculos de campos magnéticos ao redor de condutores elétricos.',
    gen(q, R) {
      const a = R.i(2, 5);
      return {
        html: `Derive (para x > 1): <b>y = arcsec(${a}x)</b>`,
        ans: A.expr(`${a}/(abs(${a}*x)*sqrt((${a}*x)^2-1))`, "y' =", ['x'], false, [2, 3, 4]),
        hint: `Use ${a}/(abs(${a}x)*sqrt((${a}x)^2-1)).`,
        steps: [`f(x) = ${a}x ⇒ f'(x) = ${a}`, `y' = <b>${frac(a, `|${a}x|·√(${a * a}x² − 1)`)}</b>`]
      };
    }
  },
  {
    id: 'd17', cat: 'Derivadas', num: 17,
    title: 'Arco-cossecante: arccossec[f(x)]',
    f: `y = arccossec[f(x)] ⇒ y' = ${frac("−f'(x)", '|f(x)|·√([f(x)]² − 1)')}`,
    eye: 'Igual à arcsec, mas com sinal negativo no numerador.',
    real: 'Usada em problemas de eletromagnetismo e geometria espacial.',
    gen(q, R) {
      const a = R.i(2, 5);
      return {
        html: `Derive (para x > 1): <b>y = arccossec(${a}x)</b>`,
        ans: A.expr(`-${a}/(abs(${a}*x)*sqrt((${a}*x)^2-1))`, "y' =", ['x'], false, [2, 3, 4]),
        hint: `Use -${a}/(abs(${a}x)*sqrt((${a}x)^2-1)).`,
        steps: [`y' = <b>${frac(`−${a}`, `|${a}x|·√(${a * a}x² − 1)`)}</b>`]
      };
    }
  },
  {
    id: 'd18', cat: 'Derivadas', num: 18,
    title: 'Função elevada a função: [f(x)]^{g(x)}',
    f: `y = [f(x)]<sup>g(x)</sup> ⇒ y' = g(x)·[f(x)]<sup>g(x)−1</sup>·f'(x) + [f(x)]<sup>g(x)</sup>·ln[f(x)]·g'(x)`,
    eye: 'Variável x aparece tanto na base quanto no expoente.',
    real: 'Aparece em otimização de sistemas e análise de complexidade de algoritmos.',
    gen(q, R) {
      const a = q < 5 ? 1 : R.i(1, 4);
      if (q < 16) {
        const ans = a === 1
          ? `x^x*(1+ln(x))`
          : `${a}*x*(x)^(${a}*x-1)+(x)^(${a}*x)*ln(x)*${a}`;
        return {
          html: `Derive (para x > 0): <b>y = x<sup>${a === 1 ? '' : a}x</sup></b>`,
          ans: A.expr(ans, "y' =", ['x'], false, [1.5, 2, 3]),
          hint: `f(x) = x (f' = 1), g(x) = ${a === 1 ? 'x' : a + 'x'} (g' = ${a}). Fica ${a === 1 ? '' : a + '*'}x^(${a === 1 ? '' : a}x)*(1 + ln(x)).`,
          steps: [`1ª parcela: ${a}x·x<sup>${a === 1 ? '' : a}x−1</sup>·1 = ${a}x<sup>${a === 1 ? '' : a}x</sup>`, `2ª parcela: x<sup>${a === 1 ? '' : a}x</sup>·ln(x)·${a}`, `y' = <b>${a === 1 ? '' : a}x<sup>${a === 1 ? '' : a}x</sup>·(1 + ln(x))</b>`]
        };
      }
      return {
        html: `Sendo <b>y = x<sup>${a === 1 ? '' : a}x</sup></b>, derive e calcule <b>y'(1)</b> (lembre: ln(1) = 0):`,
        ans: A.num(a, "y'(1) ="),
        hint: `y'(x) = ${a}x<sup>${a}x</sup>(1 + ln(x)). Em x = 1, 1<sup>${a}</sup> = 1 e ln(1) = 0.`,
        steps: [`y'(1) = ${a}·1·(1 + 0) = <b>${a}</b>`]
      };
    }
  },

  // ================= INTEGRAIS PRINCIPAIS =================
  {
    id: 'i1', cat: 'Integrais', num: 1,
    title: 'Integral da potência: ∫[f(x)]ⁿ·f\'(x) dx',
    f: `∫[f(x)]ⁿ·f'(x) dx = ${frac('[f(x)]ⁿ⁺¹', 'n + 1')} + C`,
    eye: 'Potência de x ou [f(x)]ⁿ multiplicada por f\'(x) (com n ≠ −1).',
    real: 'Calcula distância a partir da velocidade e energia armazenada em capacitores.',
    gen(q, R) {
      const n = R.i(1, 5), mult = q < 5 ? 1 : R.i(1, 5);
      const c = mult * (n + 1);
      return {
        html: `Calcule a integral (sem + C): <b>∫${c}x<sup>${n}</sup> dx</b>`,
        ans: A.expr(`${mult}*x^(${n + 1})`, 'F(x) =', ['x'], true),
        hint: `Some 1 no expoente (${n + 1}) e divida ${c} por ${n + 1}.`,
        steps: [
          `Regra da integral da potência: ∫c·xⁿ dx = c·xⁿ⁺¹/(n + 1) + C`,
          `Some 1 no expoente: ${n} + 1 = ${n + 1}`,
          `Divida o coeficiente pelo novo expoente: ${c} ÷ ${n + 1} = ${mult}`,
          `Valor final: <b>${mult === 1 ? '' : mult}x<sup>${n + 1}</sup> + C</b>`
        ]
      };
    }
  },
  {
    id: 'i2', cat: 'Integrais', num: 2,
    title: 'Integral que dá ln: ∫f\'(x)/f(x) dx',
    f: `∫${frac("f'(x)", 'f(x)')} dx = ln|f(x)| + C`,
    eye: 'Fração onde o numerador é (ou é múltiplo de) a derivada do denominador.',
    real: 'Aparece na descarga exponencial de circuitos RC e decaimento de sinais.',
    gen(q, R) {
      const a = R.i(1, 7);
      if (q < 12) {
        return {
          html: `Integre (x > 0, sem + C): <b>∫${frac(a, 'x')} dx</b>`,
          ans: A.expr(`${a}*ln(x)`, 'F(x) =', ['x'], true, [1, 2, 3]),
          hint: `Retire a constante ${a}: ${a}·∫(1/x) dx = ${a}·ln(x).`,
          steps: [`∫(${a}/x) dx = <b>${a === 1 ? '' : a + '·'}ln|x| + C</b>`]
        };
      }
      const b = R.i(1, 6);
      return {
        html: `Integre (x > 0, sem + C): <b>∫${frac(a, `${a}x + ${b}`)} dx</b>`,
        ans: A.expr(`ln(${a}*x+${b})`, 'F(x) =', ['x'], true, [1, 2, 3]),
        hint: `Note que ${a} é exatamente a derivada de (${a}x + ${b})!`,
        steps: [`f(x) = ${a}x + ${b} ⇒ f'(x) = ${a}`, `∫ f'(x)/f(x) dx = <b>ln|${a}x + ${b}| + C</b>`]
      };
    }
  },
  {
    id: 'i4', cat: 'Integrais', num: 4,
    title: 'Integral do seno: ∫sen[f(x)]·f\'(x) dx',
    f: `∫sen[f(x)]·f'(x) dx = −cos[f(x)] + C`,
    eye: 'Integral de seno gera −cos (atenção ao sinal negativo).',
    real: 'Calcula o valor médio e a energia de ondas senoidais na rede elétrica.',
    gen(q, R) {
      const a = R.i(2, 6), k = q < 10 ? 1 : R.i(2, 4);
      return {
        html: `Integre (sem + C): <b>∫${k * a}·sen(${a}x) dx</b>`,
        ans: A.expr(`-${k}*cos(${a}*x)`, 'F(x) =', ['x'], true),
        hint: `Como (${a}x)' = ${a}, sobra ${k} fora: −${k}·cos(${a}x).`,
        steps: [`${k}·∫sen(${a}x)·${a} dx = <b>−${k === 1 ? '' : k}cos(${a}x) + C</b>`]
      };
    }
  },
  {
    id: 'i5', cat: 'Integrais', num: 5,
    title: 'Integral do cosseno: ∫cos[f(x)]·f\'(x) dx',
    f: `∫cos[f(x)]·f'(x) dx = sen[f(x)] + C`,
    eye: 'Integral de cosseno gera +seno.',
    real: 'Fundamental na Transformada de Fourier para decompor sinais de rádio e áudio.',
    gen(q, R) {
      const a = R.i(2, 6), k = q < 10 ? 1 : R.i(2, 4);
      return {
        html: `Integre (sem + C): <b>∫${k * a}·cos(${a}x) dx</b>`,
        ans: A.expr(`${k}*sen(${a}*x)`, 'F(x) =', ['x'], true),
        hint: `Como (${a}x)' = ${a}, sobra ${k} fora: ${k}·sen(${a}x).`,
        steps: [`${k}·∫cos(${a}x)·${a} dx = <b>${k === 1 ? '' : k}sen(${a}x) + C</b>`]
      };
    }
  },
  {
    id: 'i14', cat: 'Integrais', num: 14,
    title: 'Integral que dá arctg: ∫f\'(x)/([f(x)]² + a²) dx',
    f: `∫${frac("f'(x)", '[f(x)]² + a²')} dx = ${frac(1, 'a')}·arctg(${frac('f(x)', 'a')}) + C`,
    eye: 'Fração com soma de quadrados no denominador (x² + a², sem raiz).',
    real: 'Aparece na Transformada de Laplace inversa de circuitos RLC e controle.',
    gen(q, R) {
      const a = R.i(2, 6), c = q < 10 ? 1 : R.i(2, 5);
      return {
        html: `Integre (sem + C): <b>∫${frac(c, `x² + ${a * a}`)} dx</b>`,
        ans: A.expr(`(${c}/${a})*arctg(x/${a})`, 'F(x) =', ['x'], true),
        hint: `Aqui a = ${a} (pois ${a}² = ${a * a}). Use (${c}/${a})*arctg(x/${a}).`,
        steps: [`${c}·∫ 1/(x² + ${a}²) dx = <b>${frac(c, a)}·arctg(${frac('x', a)}) + C</b>`]
      };
    }
  }
];

function calcFormById(id) {
  return CALC_FORM.find(r => r.id === id);
}

// Gera 20 cálculos práticos progressivos para qualquer fórmula de um tópico (GUIA[t.id].f)
function genTopicFormDrill(t, rowIdx, qIdx, R) {
  const g = GUIA[t.id];
  const [l, r] = g.f[rowIdx];
  const lv = Math.min(LEVELS, Math.floor(qIdx / 4) + 1);
  const q = t.gen(lv, R);
  q.hint = `Fórmula em prática (${stripTags(l)} → ${stripTags(r)}): ${q.hint}`;
  return q;
}

// ===== Conteúdo — Módulos 1 a 3 (base numérica, álgebra, funções) =====
'use strict';
const TOPICS = [];
const MODULES = [
  { id: 'm1', title: 'Módulo 1 · Números e operações' },
  { id: 'm2', title: 'Módulo 2 · Álgebra' },
  { id: 'm3', title: 'Módulo 3 · Funções e gráficos' },
  { id: 'm4', title: 'Módulo 4 · Matrizes, vetores e geometria analítica' },
  { id: 'm5', title: 'Módulo 5 · Cálculo 1 (limites, derivadas, integrais)' },
  { id: 'm6', title: 'Módulo 6 · Cálculo 2 e 3 (séries, várias variáveis, EDO)' },
  { id: 'm7', title: 'Módulo 7 · Complexos e Análise de Sinais' },
];
function topic(t) { TOPICS.push(t); }
// construtores de resposta
const A = {
  num: (v, lab) => ({ t: 'num', v, lab }),
  frac: (fr, lab) => ({ t: 'frac', n: fr.n, d: fr.d, lab }),
  fields: (f, unordered = false) => ({ t: 'fields', f, unordered }),
  expr: (v, lab, vars = ['x'], anti = false, domain) => ({ t: 'expr', v, lab, vars, anti, domain }),
  choice: (R, opts, correct) => { const idx = R.shuffle(opts.map((_, i) => i)); return { t: 'choice', o: idx.map(i => opts[i]), c: idx.indexOf(correct) }; },
  draw: (f, view, kind = 'curve', dom) => ({ t: 'draw', f, view, kind, dom }),
  mat: (v) => ({ t: 'mat', r: v.length, c: v[0].length, v }),
};
const V6 = { x0: -6, x1: 6, y0: -6, y1: 6 };
const X = '×';

// =================== MÓDULO 1 ===================
topic({ id: 'int-soma', mod: 'm1', title: 'Somar e subtrair (do básico aos sinais)',
  lesson: `<div class="kid-box"><b>💡 Começando do zero:</b><br>
  <b>Somar (+)</b> é juntar: se você tem 4 e ganha 3, fica com <b>7</b>.<br>
  <b>Subtrair (−)</b> é tirar: se você tem 8 e tira 3, sobram <b>5</b>.<br>
  Quando aparecer <b>número negativo (−)</b> nos níveis seguintes, pense em dever/andar para trás na reta numérica: positivo (+) anda para a direita, negativo (−) anda para a esquerda.</div>
  <p>Pense na <b>reta numérica</b>: à direita do zero ficam os positivos, à esquerda os negativos.</p>
  <p><b>Somar</b> um positivo = andar para a direita. <b>Somar um negativo</b> = andar para a esquerda.</p>
  <p class="rule">Regra prática (com sinais): sinais iguais → <b>some</b> e mantenha o sinal. Sinais diferentes → <b>subtraia</b> e fique com o sinal do maior (em módulo).</p>
  <p>Subtrair é somar o oposto: 5 − (−3) = 5 + 3 = 8.</p>
  <p class="ex">Exemplo: −7 + 3 → sinais diferentes → 7 − 3 = 4, o maior é o 7 (negativo) → <b>−4</b>.</p>`,
  gen(L, R) {
    if (L === 1 || L === 2) {
      const hi = L === 1 ? 10 : 30;
      const sub = R.f() < 0.45;
      let a = R.i(1, hi), b = R.i(1, hi);
      if (sub && b > a) [a, b] = [b, a];
      const r = sub ? a - b : a + b;
      return {
        html: `${a} ${sub ? '−' : '+'} ${b} = ?`,
        ans: A.num(r),
        hint: sub ? `Comece no ${a} e conte ${b} para trás.` : `Junte ${a} com ${b} (pode contar nos dedos ou no rascunho).`,
        steps: [sub ? `Tirando ${b} de ${a}: ${a} − ${b} = <b>${r}</b>` : `Juntando ${a} com ${b}: ${a} + ${b} = <b>${r}</b>`]
      };
    }
    const m = [10, 30, 15, 60, 100][L - 1];
    const a = R.nz(-m, m), b = R.nz(-m, m);
    if (L < 5) {
      const sub = R.f() < 0.5;
      const r = sub ? a - b : a + b;
      const html = `${fmtN(a)} ${sub ? '−' : '+'} ${par(b)} = ?`;
      const steps = [];
      if (sub) steps.push(`Subtrair é somar o oposto: ${fmtN(a)} − ${par(b)} = ${fmtN(a)} + ${par(-b)}`);
      const bb = sub ? -b : b;
      if (Math.sign(a) === Math.sign(bb)) steps.push(`Sinais iguais: some ${Math.abs(a)} + ${Math.abs(bb)} = ${Math.abs(r)} e mantenha o sinal ${a < 0 ? '(−)' : '(+)'}`);
      else steps.push(`Sinais diferentes: subtraia ${Math.max(Math.abs(a), Math.abs(bb))} − ${Math.min(Math.abs(a), Math.abs(bb))} = ${Math.abs(r)}; fica o sinal do maior em módulo`);
      steps.push(`Resposta: <b>${fmtN(r)}</b>`);
      return { html, ans: A.num(r), hint: 'Desenhe a reta numérica: comece no primeiro número e ande para a direita (+) ou esquerda (−).', steps };
    }
    const c = R.nz(-m, m); const r = a - b + c;
    return { html: `${fmtN(a)} − ${par(b)} + ${par(c)} = ?`, ans: A.num(r),
      hint: 'Troque cada "− (número)" por "+ (oposto)" e some da esquerda para a direita.',
      steps: [`${fmtN(a)} − ${par(b)} = ${fmtN(a - b)}`, `${fmtN(a - b)} + ${par(c)} = <b>${fmtN(r)}</b>`] };
  } });

topic({ id: 'int-mult', mod: 'm1', title: 'Multiplicar e dividir (da tabuada aos sinais)',
  lesson: `<div class="kid-box"><b>💡 Começando do zero:</b><br>
  <b>Multiplicar (×)</b> é somar o mesmo número várias vezes: <b>3 × 4</b> é 4 + 4 + 4 = <b>12</b>.<br>
  <b>Dividir (÷)</b> é repartir em partes iguais: <b>12 ÷ 3 = 4</b> (porque 3 × 4 = 12).<br>
  A partir do nível 3 entram os sinais: sinais iguais dão <b>+</b>, sinais diferentes dão <b>−</b>.</div>
  <p class="rule">Regra de sinais: <b>(+)·(+) = +</b>, <b>(−)·(−) = +</b>, <b>(+)·(−) = −</b>, <b>(−)·(+) = −</b>. Vale igual para a divisão.</p>
  <p>Faça a conta com os números sem sinal e depois decida o sinal.</p>
  <p>Com vários fatores: <b>conte os negativos</b>. Quantidade par → resultado positivo; ímpar → negativo.</p>
  <p class="ex">Exemplo: (−6)·(−4)·(−1) → três negativos (ímpar) → 6·4·1 = 24 → <b>−24</b>.</p>`,
  gen(L, R) {
    if (L === 1) {
      const a = R.i(1, 9), b = R.i(1, 9);
      return {
        html: `${a} ${X} ${b} = ?`,
        ans: A.num(a * b),
        hint: `Pense em somar ${b} um total de ${a} vezes (ou use a tabuada do ${a}).`,
        steps: [`${a} ${X} ${b} = <b>${a * b}</b>`]
      };
    }
    if (L === 2) {
      const a = R.i(1, 10), b = R.i(2, 9);
      const p = a * b;
      return {
        html: `${p} ÷ ${b} = ?`,
        ans: A.num(a),
        hint: `Pergunte: que número vezes ${b} dá ${p}?`,
        steps: [`Como ${a} ${X} ${b} = ${p}, temos ${p} ÷ ${b} = <b>${a}</b>`]
      };
    }
    if (L === 3) {
      const a = R.nz(-12, 12), b = R.nz(-12, 12);
      if (R.f() < 0.5) {
        const p = a * b;
        return { html: `${fmtN(p)} ÷ ${par(b)} = ?`, ans: A.num(a), hint: 'Divida sem sinal; sinais iguais → +, diferentes → −.', steps: [`${Math.abs(p)} ÷ ${Math.abs(b)} = ${Math.abs(a)}`, `Sinais ${Math.sign(p) === Math.sign(b) ? 'iguais → +' : 'diferentes → −'}`, `Resposta: <b>${fmtN(a)}</b>`] };
      }
      return { html: `${par(a)} ${X} ${par(b)} = ?`, ans: A.num(a * b), hint: 'Multiplique sem sinal e depois aplique a regra de sinais.', steps: [`${Math.abs(a)} ${X} ${Math.abs(b)} = ${Math.abs(a * b)}`, `Sinais ${Math.sign(a) === Math.sign(b) ? 'iguais → +' : 'diferentes → −'}`, `Resposta: <b>${fmtN(a * b)}</b>`] };
    }
    const n = L === 4 ? 3 : 4; const fs = []; for (let i = 0; i < n; i++) fs.push(R.nz(-6, 6));
    const p = fs.reduce((s, x) => s * x, 1); const neg = fs.filter(x => x < 0).length;
    return { html: fs.map(par).join(` ${X} `) + ' = ?', ans: A.num(p), hint: 'Conte quantos fatores são negativos.',
      steps: [`Sem sinal: ${fs.map(x => Math.abs(x)).join(' · ')} = ${Math.abs(p)}`, `${neg} fator(es) negativo(s) → ${neg % 2 ? 'ímpar → −' : 'par → +'}`, `Resposta: <b>${fmtN(p)}</b>`] };
  } });

topic({ id: 'ordem', mod: 'm1', title: 'Expressões: ordem das operações',
  lesson: `<div class="kid-box"><b>💡 Em palavras simples:</b><br>
  Uma conta grande segue sempre a mesma fila: primeiro o que está dentro dos <b>parênteses ( )</b>, depois <b>potências</b>, depois <b>multiplicar e dividir</b>, e só no final <b>somar e subtrair</b>.</div>
  <p>Uma expressão é resolvida sempre na mesma ordem:</p>
  <ol><li><b>Parênteses</b> ( ), depois colchetes [ ] e chaves { } — de dentro para fora;</li><li><b>Potências e raízes</b>;</li><li><b>Multiplicação e divisão</b> (na ordem em que aparecem, da esquerda para a direita);</li><li><b>Soma e subtração</b> (da esquerda para a direita).</li></ol>
  <p class="ex">Exemplo: 2 + 3 × 4 = 2 + 12 = <b>14</b> (não 20!). Já (2 + 3) × 4 = 5 × 4 = 20.</p>
  <p>Dica de caderno: reescreva a expressão inteira a cada passo, resolvendo <b>uma</b> operação por vez.</p>`,
  gen(L, R) {
    const a = R.i(1, 12), b = R.i(2, 9), c = R.i(2, 9), d = R.i(1, 9);
    if (L === 1) { const r = a + b * c; return { html: `${a} + ${b} ${X} ${c} = ?`, ans: A.num(r), hint: 'Multiplicação vem antes da soma.', steps: [`Multiplicação primeiro: ${b} ${X} ${c} = ${b * c}`, `${a} + ${b * c} = <b>${r}</b>`] }; }
    if (L === 2) { const r = (a + b) * c - d; return { html: `(${a} + ${b}) ${X} ${c} − ${d} = ?`, ans: A.num(r), hint: 'Comece pelo parêntese.', steps: [`Parêntese: ${a} + ${b} = ${a + b}`, `Multiplicação: ${a + b} ${X} ${c} = ${(a + b) * c}`, `Subtração: ${(a + b) * c} − ${d} = <b>${r}</b>`] }; }
    if (L === 3) { const e = R.i(2, 5); const r = a - b * (c - d) + e * e; return { html: `${a} − ${b} ${X} (${c} − ${d}) + ${sup(e, 2)} = ?`, ans: A.num(r), hint: 'Parêntese → potência → multiplicação → soma/subtração.', steps: [`Parêntese: ${c} − ${d} = ${c - d}`, `Potência: ${sup(e, 2)} = ${e * e}`, `Multiplicação: ${b} ${X} ${par(c - d)} = ${fmtN(b * (c - d))}`, `${a} − ${par(b * (c - d))} + ${e * e} = <b>${fmtN(r)}</b>`] }; }
    // nível 4/5: divisão exata com colchetes
    const e = R.pick([2, 3, 4, 5]); let inner = a + (b - c) * d; let aa = a - (((inner % e) + e) % e); inner = aa + (b - c) * d;
    if (L === 4) { const r = inner / e; return { html: `[${aa} + (${b} − ${c}) ${X} ${d}] ÷ ${e} = ?`, ans: A.num(r), hint: 'Resolva de dentro para fora: ( ) depois [ ].', steps: [`( ): ${b} − ${c} = ${b - c}`, `Dentro do [ ]: multiplicação ${par(b - c)} ${X} ${d} = ${fmtN((b - c) * d)}`, `[ ]: ${aa} + ${par((b - c) * d)} = ${fmtN(inner)}`, `Divisão: ${fmtN(inner)} ÷ ${e} = <b>${fmtN(r)}</b>`] }; }
    const f = R.i(2, 4); const r = f ** 3 - inner / e * 2;
    return { html: `${sup(f, 3)} − 2 ${X} [${aa} + (${b} − ${c}) ${X} ${d}] ÷ ${e} = ?`, ans: A.num(r), hint: 'Primeiro tudo dentro do colchete; depois potência; depois × e ÷ da esquerda para a direita.',
      steps: [`( ): ${b} − ${c} = ${b - c}`, `[ ]: ${aa} + ${par(b - c)}${X}${d} = ${fmtN(inner)}`, `Potência: ${sup(f, 3)} = ${f ** 3}`, `Da esquerda p/ direita: 2 ${X} ${par(inner)} = ${fmtN(2 * inner)}; ÷ ${e} = ${fmtN(2 * inner / e)}`, `${f ** 3} − ${par(2 * inner / e)} = <b>${fmtN(r)}</b>`] };
  } });

topic({ id: 'frac-simp', mod: 'm1', title: 'Frações: o que são e como simplificar',
  lesson: `<p>Uma fração ${frac('a', 'b')} é "a partes de um todo dividido em b". O de cima é o <b>numerador</b>, o de baixo o <b>denominador</b>.</p>
  <p>Comer 3 de 8 fatias de pizza = ${frac(3, 8)} da pizza.</p>
  <p class="rule"><b>Simplificar</b>: divida numerador e denominador pelo <b>mesmo número</b> até não dar mais. O atalho é dividir pelo <b>MDC</b> (maior divisor comum).</p>
  <p class="ex">Exemplo: ${frac(18, 24)} → ambos divisíveis por 6 → ${frac(3, 4)}.</p>
  <p>No app: escreva o numerador no quadrado de cima e o denominador no de baixo.</p>`,
  gen(L, R) {
    let p, q; do { p = R.i(1, [5, 9, 12, 15, 20][L - 1]); q = R.i(2, [6, 10, 13, 16, 21][L - 1]); } while (gcd(p, q) !== 1 || p === q);
    const k = R.i(2, [4, 6, 9, 12, 15][L - 1]); const sg = L >= 4 && R.f() < 0.4 ? -1 : 1;
    const n = sg * p * k, d = q * k;
    return { html: `Simplifique ao máximo: ${n < 0 ? '−' : ''}${frac(Math.abs(n), d)}`, ans: { ...A.frac(new Fr(n, d)), simp: true },
      hint: `Procure um número que divida ${Math.abs(n)} e ${d} ao mesmo tempo (tente 2, 3, 5...).`,
      steps: [`Divisores comuns de ${Math.abs(n)} e ${d}: o maior (MDC) é ${k * gcd(p, q)}`, `${Math.abs(n)} ÷ ${k} = ${p}  e  ${d} ÷ ${k} = ${q}`, `Resposta: <b>${new Fr(n, d).html()}</b>`] };
  } });

topic({ id: 'frac-soma', mod: 'm1', title: 'Frações: somar e subtrair',
  lesson: `<p class="rule">Só dá para somar frações com o <b>mesmo denominador</b>: aí soma-se os numeradores e mantém o denominador.</p>
  <p>${frac(2, 7)} + ${frac(3, 7)} = ${frac(5, 7)}.</p>
  <p>Denominadores diferentes? Encontre o <b>MMC</b> (mínimo múltiplo comum) e transforme cada fração: <i>divide pelo de baixo, multiplica pelo de cima</i>.</p>
  <p class="ex">${frac(1, 4)} + ${frac(1, 6)}: MMC(4,6) = 12 → ${frac(3, 12)} + ${frac(2, 12)} = ${frac(5, 12)}.</p>
  <p>No fim, sempre simplifique.</p>`,
  gen(L, R) {
    const mk = () => { let b; if (L === 1) b = 0; return b; }; mk();
    const sgn = L >= 4 ? () => R.sign() : () => 1;
    let b = R.i(2, 9), d;
    if (L === 1) d = b; else if (L === 2) d = b * R.i(2, 3); else d = R.i(2, 12);
    const a = sgn() * R.i(1, 9), c = R.i(1, 9); const sub = R.f() < 0.5;
    const f1 = new Fr(a, b), f2 = new Fr(c, d);
    if (L === 5) {
      const g = R.i(2, 6), e = R.i(1, 5); const f3 = new Fr(e, g);
      const r = f1.add(f2).sub(f3); const m = lcm(lcm(b, d), g);
      return { html: `${a < 0 ? '−' : ''}${frac(Math.abs(a), b)} + ${frac(c, d)} − ${frac(e, g)} = ?`, ans: { ...A.frac(r), simp: true }, hint: `MMC(${b}, ${d}, ${g}) = ${m}.`,
        steps: [`MMC(${b}, ${d}, ${g}) = ${m}`, `Converta: ${frac(a * m / b, m)} + ${frac(c * m / d, m)} − ${frac(e * m / g, m)}`, `Numeradores: ${a * m / b} + ${c * m / d} − ${e * m / g} = ${a * m / b + c * m / d - e * m / g}`, `${frac(a * m / b + c * m / d - e * m / g, m)} simplificado = <b>${r.html()}</b>`] };
    }
    const r = sub ? f1.sub(f2) : f1.add(f2); const m = lcm(b, d); const op = sub ? '−' : '+';
    const n1 = a * m / b, n2 = c * m / d; const nn = sub ? n1 - n2 : n1 + n2;
    return { html: `${a < 0 ? '−' : ''}${frac(Math.abs(a), b)} ${op} ${frac(c, d)} = ?`, ans: { ...A.frac(r), simp: true },
      hint: b === d ? 'Denominadores iguais: opere só os numeradores.' : `Calcule o MMC de ${b} e ${d}.`,
      steps: [b === d ? `Mesmo denominador (${b})` : `MMC(${b}, ${d}) = ${m}`,
        `${frac(a, b)} = ${frac(n1, m)}   e   ${frac(c, d)} = ${frac(n2, m)}`, `${n1} ${op} ${n2} = ${nn} → ${frac(nn, m)}`, `Simplificando: <b>${r.html()}</b>`] };
  } });

topic({ id: 'frac-mult', mod: 'm1', title: 'Frações: multiplicar e dividir',
  lesson: `<p class="rule"><b>Multiplicar</b>: de cima × de cima, de baixo × de baixo. ${frac(2, 3)} × ${frac(4, 5)} = ${frac(8, 15)}.</p>
  <p class="rule"><b>Dividir</b>: conserve a primeira e multiplique pelo <b>inverso</b> da segunda. ${frac(2, 3)} ÷ ${frac(4, 5)} = ${frac(2, 3)} × ${frac(5, 4)} = ${frac(10, 12)} = ${frac(5, 6)}.</p>
  <p>Truque: simplifique "em cruz" antes de multiplicar para trabalhar com números menores.</p>
  <p>Número inteiro é fração com denominador 1: 3 = ${frac(3, 1)}.</p>`,
  gen(L, R) {
    const a = R.i(1, 9) * (L >= 4 ? R.sign() : 1), b = R.i(2, 9), c = R.i(1, 9), d = R.i(2, 9);
    const f1 = new Fr(a, b), f2 = new Fr(c, d);
    const div = L === 2 || (L >= 3 && R.f() < 0.5);
    if (L === 5) {
      const k = R.i(2, 6); const r = f1.mul(k).div(f2);
      return { html: `${k} ${X} ${a < 0 ? '−' : ''}${frac(Math.abs(a), b)} ÷ ${frac(c, d)} = ?`, ans: { ...A.frac(r), simp: true }, hint: 'Escreva o inteiro como fração (k/1) e troque a divisão pelo inverso.',
        steps: [`${k} = ${frac(k, 1)}`, `${frac(k, 1)} ${X} ${frac(a, b)} = ${frac(k * a, b)}`, `÷ ${frac(c, d)} → ${X} ${frac(d, c)}: ${frac(k * a * d, b * c)}`, `Simplificando: <b>${r.html()}</b>`] };
    }
    const r = div ? f1.div(f2) : f1.mul(f2);
    return { html: `${a < 0 ? '−' : ''}${frac(Math.abs(a), b)} ${div ? '÷' : X} ${frac(c, d)} = ?`, ans: { ...A.frac(r), simp: true },
      hint: div ? 'Conserva a primeira, inverte a segunda e multiplica.' : 'Numerador × numerador, denominador × denominador.',
      steps: div ? [`Inverte a segunda: ${frac(c, d)} → ${frac(d, c)}`, `${frac(a, b)} ${X} ${frac(d, c)} = ${frac(a * d, b * c)}`, `Simplificando: <b>${r.html()}</b>`]
        : [`${a} ${X} ${c} = ${a * c}  e  ${b} ${X} ${d} = ${b * d}`, `${frac(a * c, b * d)} simplificado = <b>${r.html()}</b>`] };
  } });

topic({ id: 'potencias', mod: 'm1', title: 'Potências e suas propriedades',
  lesson: `<p>${sup('a', 'n')} = a multiplicado por ele mesmo n vezes. ${sup(2, 3)} = 2·2·2 = 8.</p>
  <ul><li>${sup('a', 0)} = 1 (a ≠ 0)</li><li>${sup('a', '−n')} = ${frac(1, sup('a', 'n'))} — expoente negativo "vira" a fração</li>
  <li>${sup('a', 'm')}·${sup('a', 'n')} = ${sup('a', 'm+n')} — mesma base: <b>some</b> expoentes</li><li>${sup('a', 'm')} ÷ ${sup('a', 'n')} = ${sup('a', 'm−n')} — <b>subtraia</b></li><li>(${sup('a', 'm')})${sup('', 'n')} = ${sup('a', 'm·n')} — <b>multiplique</b></li></ul>
  <p class="rule">Cuidado com o sinal: (−2)² = 4, mas −2² = −4 (o expoente só pega o 2).</p>`,
  gen(L, R) {
    if (L === 1) { const a = R.i(2, 9), n = R.i(2, a <= 3 ? 5 : 3); return { html: `${sup(a, n)} = ?`, ans: A.num(a ** n), hint: `Multiplique ${a} por ele mesmo ${n} vezes.`, steps: [`${Array(n).fill(a).join(' · ')} = <b>${a ** n}</b>`] }; }
    if (L === 2) { const a = R.i(2, 6), n = R.i(2, 4); const paren = R.f() < 0.5; const v = paren ? (-a) ** n : -(a ** n); return { html: `${paren ? `(−${a})` : `−${a}`}<sup>${n}</sup> = ?`, ans: A.num(v), hint: 'O parêntese decide se o sinal entra na potência.', steps: [paren ? `(−${a})<sup>${n}</sup> = ${Array(n).fill(`(−${a})`).join('·')}; ${n} negativos → ${n % 2 ? 'ímpar → −' : 'par → +'}` : `Sem parêntese, o expoente pega só o ${a}: −(${sup(a, n)})`, `= <b>${fmtN(v)}</b>`] }; }
    if (L === 3) { const a = R.i(2, 6), n = R.i(1, 3); return { html: `${sup(a, '−' + n)} = ?`, ans: { ...A.frac(new Fr(1, a ** n)), simp: true }, hint: 'Expoente negativo: inverta a base e troque o sinal do expoente.', steps: [`${sup(a, '−' + n)} = ${frac(1, sup(a, n))}`, `= <b>${frac(1, a ** n)}</b>`] }; }
    if (L === 4) { const m = R.i(2, 9), n = R.i(-5, 9), k = R.i(1, 4); const kind = R.i(0, 2);
      const base = R.pick(['2', '3', 'x', 'a']);
      if (kind === 0) return { html: `${sup(base, m)} · ${sup(base, fmtN(n))} = ${sup(base, '?')} &nbsp; Qual o expoente?`, ans: A.num(m + n), hint: 'Mesma base multiplicando: some os expoentes.', steps: [`${m} + ${par(n)} = <b>${fmtN(m + n)}</b>`] };
      if (kind === 1) return { html: `${sup(base, m)} ÷ ${sup(base, fmtN(n))} = ${sup(base, '?')} &nbsp; Qual o expoente?`, ans: A.num(m - n), hint: 'Mesma base dividindo: subtraia os expoentes.', steps: [`${m} − ${par(n)} = <b>${fmtN(m - n)}</b>`] };
      return { html: `(${sup(base, m)})<sup>${k + 1}</sup> = ${sup(base, '?')} &nbsp; Qual o expoente?`, ans: A.num(m * (k + 1)), hint: 'Potência de potência: multiplique os expoentes.', steps: [`${m} × ${k + 1} = <b>${m * (k + 1)}</b>`] }; }
    let p, q; do { p = R.i(1, 5); q = R.i(2, 5); } while (gcd(p, q) !== 1); const n = R.i(1, 3);
    return { html: `(${frac(p, q)})<sup>−${n}</sup> = ?`, ans: { ...A.frac(new Fr(q ** n, p ** n)), simp: true }, hint: 'Expoente negativo numa fração: inverta a fração e eleve ao expoente positivo.',
      steps: [`(${frac(p, q)})<sup>−${n}</sup> = (${frac(q, p)})<sup>${n}</sup>`, `= ${frac(sup(q, n), sup(p, n))} = <b>${frac(q ** n, p ** n)}</b>`] };
  } });

topic({ id: 'raizes', mod: 'm1', title: 'Raízes: calcular e simplificar',
  lesson: `<p>${sqrtH('a')} é o número que, ao quadrado, dá a. ${sqrtH(49)} = 7 porque 7² = 49. A raiz cúbica ∛a: ∛8 = 2 pois 2³ = 8.</p>
  <p class="rule">Simplificar: procure um <b>quadrado perfeito</b> dentro: ${sqrtH(72)} = ${sqrtH('36·2')} = 6${sqrtH(2)}.</p>
  <p>Propriedades: ${sqrtH('a')}·${sqrtH('b')} = ${sqrtH('a·b')} e ${sqrtH('a')}² = a.</p>
  <p><b>Racionalizar</b> (tirar raiz do denominador): ${frac(1, sqrtH(3))} = ${frac(sqrtH(3), 3)} (multiplique em cima e embaixo por ${sqrtH(3)}).</p>
  <p>No app você pode digitar raiz como <code>sqrt(3)</code> ou <code>√3</code>.</p>`,
  gen(L, R) {
    if (L === 1) { const a = R.i(2, 15); return { html: `${sqrtH(a * a)} = ?`, ans: A.num(a), hint: `Que número vezes ele mesmo dá ${a * a}?`, steps: [`${a} × ${a} = ${a * a}`, `Logo ${sqrtH(a * a)} = <b>${a}</b>`] }; }
    if (L === 2) { const a = R.i(2, 6) * (R.f() < 0.3 ? -1 : 1); return { html: `∛(${fmtN(a ** 3)}) = ?`, ans: A.num(a), hint: 'Que número ao cubo dá isso? (raiz cúbica de negativo existe!)', steps: [`${par(a)}³ = ${fmtN(a ** 3)}`, `Resposta: <b>${fmtN(a)}</b>`] }; }
    if (L === 3) { const k = R.i(2, 7), m = R.pick([2, 3, 5, 6, 7]); const n = k * k * m;
      return { html: `Simplifique ${sqrtH(n)} na forma k${sqrtH('m')}`, ans: A.fields([{ lab: 'k =', v: k }, { lab: 'm =', v: m }]), hint: `Procure o maior quadrado perfeito que divide ${n} (4, 9, 16, 25, 36, 49...).`,
        steps: [`${n} = ${k * k} · ${m}`, `${sqrtH(n)} = ${sqrtH(k * k)}·${sqrtH(m)} = <b>${k}${sqrtH(m)}</b>`] }; }
    if (L === 4) { const m = R.pick([2, 3, 5]); const p = R.i(1, 4), q = R.i(1, 4); const a = m * p * p, b = m * q * q;
      return { html: `${sqrtH(a)} · ${sqrtH(b)} = ?`, ans: A.num(m * p * q), hint: 'Junte tudo numa raiz só: √a·√b = √(a·b).', steps: [`${sqrtH(a + '·' + b)} = ${sqrtH(a * b)}`, `${a * b} = ${m * p * q}² → <b>${m * p * q}</b>`] }; }
    const a = R.pick([2, 3, 5, 6, 7]), k = R.i(1, 6);
    return { html: `Racionalize ${frac(k, sqrtH(a))} &nbsp;(digite, ex.: <code>2*sqrt(3)/3</code>)`, ans: A.num(k / Math.sqrt(a), 'Resposta ='), hint: `Multiplique em cima e embaixo por ${sqrtH(a)}.`,
      steps: [`${frac(k, sqrtH(a))} · ${frac(sqrtH(a), sqrtH(a))} = ${frac(k + sqrtH(a), a)}`, `Resposta: <b>${new Fr(k, a).d === 1 ? (new Fr(k, a).n === 1 ? '' : new Fr(k, a).n) + sqrtH(a) : frac((new Fr(k, a).n === 1 ? '' : new Fr(k, a).n) + sqrtH(a), new Fr(k, a).d)}</b>`] };
  } });

topic({ id: 'porcent', mod: 'm1', title: 'Porcentagem e regra de três',
  lesson: `<p>"Por cento" = dividido por 100. 25% = ${frac(25, 100)} = 0,25.</p>
  <p class="rule">p% de N = ${frac('p', 100)} × N. Aumento de p%: multiplique por (1 + p/100). Desconto de p%: por (1 − p/100).</p>
  <p><b>Regra de três direta</b>: grandezas que crescem juntas. Monte a proporção e multiplique cruzado: ${frac('a', 'b')} = ${frac('c', 'x')} → a·x = b·c.</p>
  <p><b>Inversa</b>: uma cresce e a outra diminui (mais operários → menos dias). Aí multiplica <i>reto</i>: a·b = c·x.</p>`,
  gen(L, R) {
    if (L === 1) { const p = R.pick([10, 20, 25, 50, 5, 15, 30, 40, 75]), N = R.i(1, 20) * 20; return { html: `Quanto é ${p}% de ${N}?`, ans: A.num(p * N / 100), hint: `${p}% = ${p}/100.`, steps: [`${frac(p, 100)} × ${N} = ${frac(p * N, 100)}`, `= <b>${fmtN(p * N / 100)}</b>`] }; }
    if (L === 2) { const p = R.pick([10, 20, 25, 5, 15, 30]), N = R.i(2, 30) * 20; const up = R.f() < 0.5; const v = N * (1 + (up ? p : -p) / 100);
      return { html: `Um produto de R$ ${N} teve ${up ? 'aumento' : 'desconto'} de ${p}%. Novo preço (R$)?`, ans: A.num(v), hint: up ? `Multiplique por 1 + ${p}/100.` : `Multiplique por 1 − ${p}/100.`, steps: [`Fator: ${fmtN(1 + (up ? p : -p) / 100)}`, `${N} × ${fmtN(1 + (up ? p : -p) / 100)} = <b>${fmtN(v)}</b>`] }; }
    if (L === 3) { const part = R.i(1, 9) * 5, tot = part * R.pick([2, 4, 5, 10, 20]); return { html: `${part} é quantos por cento de ${tot}?`, ans: A.num(part / tot * 100, '% ='), hint: 'Divida a parte pelo todo e multiplique por 100.', steps: [`${frac(part, tot)} = ${fmtN(part / tot)}`, `× 100 = <b>${fmtN(part / tot * 100)}%</b>`] }; }
    if (L === 4) { const a = R.i(2, 8), b = R.i(2, 9) * a, c = R.i(2, 12); const x = b * c / a;
      return { html: `${a} metros de fio custam R$ ${b}. Quanto custam ${c} metros (R$)?`, ans: A.num(x), hint: 'Regra de três direta: mais metros, mais caro.', steps: [`${frac(a, b)} = ${frac(c, 'x')}`, `${a}·x = ${b}·${c} = ${b * c}`, `x = ${frac(b * c, a)} = <b>${fmtN(x)}</b>`] }; }
    const w1 = R.i(2, 6), d1 = R.i(2, 6) * 6; let w2; do { w2 = R.i(2, 12); } while ((w1 * d1) % w2 || w2 === w1);
    return { html: `${w1} máquinas fazem um serviço em ${d1} horas. Quantas horas ${w2} máquinas iguais levariam?`, ans: A.num(w1 * d1 / w2), hint: 'Inversa: mais máquinas → menos horas. Multiplique "reto".', steps: [`${w1} · ${d1} = ${w2} · x`, `x = ${frac(w1 * d1, w2)} = <b>${w1 * d1 / w2}</b> h`] };
  } });

// =================== MÓDULO 2 ===================
topic({ id: 'val-num', mod: 'm2', title: 'Valor numérico de expressões',
  lesson: `<p>Uma letra (variável) guarda um número. Calcular o <b>valor numérico</b> é trocar a letra pelo número e resolver.</p>
  <p class="rule">Sempre coloque o número entre <b>parênteses</b> ao substituir — principalmente se for negativo.</p>
  <p class="ex">Para x = −2: 3x² − x + 1 = 3(−2)² − (−2) + 1 = 3·4 + 2 + 1 = <b>15</b>.</p>`,
  gen(L, R) {
    const x = L === 1 ? R.i(1, 6) : R.nz(-5, 5);
    const a = R.nz(-5, 5), b = R.i(-9, 9), c = R.i(-9, 9);
    const co = L <= 2 ? { 1: a, 0: b } : L <= 4 ? { 2: a, 1: b, 0: c } : { 3: R.nz(-2, 2), 2: a, 1: b, 0: c };
    const v = Object.entries(co).reduce((s, [d, k]) => s + k * x ** d, 0);
    const subst = Object.entries(co).sort((p, q) => q[0] - p[0]).map(([d, k]) => `${fmtN(k)}·${par(x)}${d > 1 ? `<sup>${d}</sup>` : ''}`).filter((_, i) => true).join(' + ');
    return { html: `Calcule para x = ${fmtN(x)}: &nbsp; ${polyH(co)}`, ans: A.num(v), hint: 'Troque x por (' + fmtN(x) + ') e resolva potências primeiro.',
      steps: [`Substituindo: ${subst.replace(/·\(?.*?\)?$/, m => m)}`, ...Object.entries(co).sort((p, q) => q[0] - p[0]).map(([d, k]) => `${fmtN(k)}·${par(x)}${d > 1 ? `<sup>${d}</sup>` : ''} = ${fmtN(k * x ** d)}`), `Somando: <b>${fmtN(v)}</b>`] };
  } });

topic({ id: 'prod-not', mod: 'm2', title: 'Produtos notáveis e distributiva',
  lesson: `<p><b>Distributiva</b> ("chuveirinho"): cada termo do primeiro multiplica cada termo do segundo. (a + b)(c + d) = ac + ad + bc + bd.</p>
  <ul><li>(x + a)² = x² + <b>2a</b>x + a² &nbsp;(quadrado do 1º + 2·1º·2º + quadrado do 2º)</li><li>(x − a)² = x² − 2ax + a²</li><li>(x + a)(x − a) = x² − a² &nbsp;(diferença de quadrados)</li><li>(x + a)³ = x³ + 3ax² + 3a²x + a³</li></ul>
  <p>No app: digite a resposta como <code>x^2+6x+9</code> (o ^ é "elevado").</p>`,
  gen(L, R) {
    const a = R.i(1, 9);
    let html, co, steps;
    if (L === 1) { co = { 2: 1, 1: 2 * a, 0: a * a }; html = `(x + ${a})²`; steps = [`Quadrado do 1º: x²`, `2·1º·2º: 2·x·${a} = ${2 * a}x`, `Quadrado do 2º: ${a * a}`]; }
    else if (L === 2) { const neg = R.f() < 0.5; if (neg) { co = { 2: 1, 1: -2 * a, 0: a * a }; html = `(x − ${a})²`; steps = ['x²', `−2·x·${a} = −${2 * a}x`, `(−${a})² = ${a * a}`]; } else { co = { 2: 1, 0: -a * a }; html = `(x + ${a})(x − ${a})`; steps = [`Diferença de quadrados: x² − ${a}²`]; } }
    else if (L <= 4) { const p = R.nz(-4, 4), q = R.nz(-9, 9), r = R.nz(-4, 4), s = R.nz(-9, 9); co = { 2: p * r, 1: p * s + q * r, 0: q * s };
      html = `(${linH(p, q)})(${linH(r, s)})`; steps = [`${fmtN(p)}x·${fmtN(r)}x = ${fmtN(p * r)}x²`, `${fmtN(p)}x·${par(s)} + ${par(q)}·${fmtN(r)}x = ${fmtN(p * s + q * r)}x`, `${par(q)}·${par(s)} = ${fmtN(q * s)}`]; }
    else { const b = R.i(1, 4); co = { 3: 1, 2: 3 * b, 1: 3 * b * b, 0: b ** 3 }; html = `(x + ${b})³`; steps = [`x³ + 3·${b}·x² + 3·${b}²·x + ${b}³`]; }
    steps.push(`Resposta: <b>${polyH(co)}</b>`);
    return { html: `Desenvolva: ${html}`, ans: A.expr(polyT(co), '='), hint: 'Use o produto notável ou faça a distributiva termo a termo.', steps };
  } });

topic({ id: 'eq1', mod: 'm2', title: 'Equação do 1º grau',
  lesson: `<p>Resolver uma equação é descobrir o valor de x que deixa os dois lados iguais. Pense numa <b>balança</b>: o que fizer de um lado, faça do outro.</p>
  <p class="rule">Passos: 1) tire parênteses; 2) letras para um lado, números para o outro (quem muda de lado <b>troca a operação</b>); 3) divida pelo número que multiplica x.</p>
  <p class="ex">3x + 5 = 17 → 3x = 17 − 5 → 3x = 12 → x = ${frac(12, 3)} = <b>4</b>.</p>
  <p>Confira: coloque o x de volta na equação original.</p>`,
  gen(L, R) {
    let x = R.nz(-9, 9);
    if (L === 1) { const a = R.i(2, 9), b = R.i(-20, 20); const c = a * x + b; return { html: `${linH(a, b)} = ${fmtN(c)}`, ans: A.num(x, 'x ='), hint: 'Passe o número para o outro lado (trocando o sinal), depois divida.', steps: [`${a}x = ${fmtN(c)} − ${par(b)} = ${fmtN(c - b)}`, `x = ${frac(fmtN(c - b), a)} = <b>${fmtN(x)}</b>`] }; }
    if (L === 2) { let a, c; do { a = R.nz(-9, 9); c = R.nz(-9, 9); } while (a === c); const b = R.i(-15, 15); const d = (a - c) * x + b;
      return { html: `${linH(a, b)} = ${linH(c, d)}`, ans: A.num(x, 'x ='), hint: 'x para a esquerda, números para a direita.', steps: [`${fmtN(a)}x − ${par(c)}x = ${fmtN(d)} − ${par(b)}`, `${fmtN(a - c)}x = ${fmtN(d - b)}`, `x = <b>${fmtN(x)}</b>`] }; }
    if (L === 3) { const a = R.nz(-5, 5), b = R.i(-6, 6), c = R.nz(-5, 5); let k; do { k = R.i(-20, 20); } while (false); const rhs = a * (x + b) + c;
      return { html: `${fmtN(a)}(x ${b < 0 ? '−' : '+'} ${Math.abs(b)}) + ${par(c)} = ${fmtN(rhs)}`, ans: A.num(x, 'x ='), hint: 'Primeiro a distributiva para tirar o parêntese.', steps: [`${fmtN(a)}x + ${fmtN(a * b)} + ${par(c)} = ${fmtN(rhs)}`, `${fmtN(a)}x = ${fmtN(rhs - a * b - c)}`, `x = <b>${fmtN(x)}</b>`] }; }
    if (L === 4) { const a = R.i(2, 6); x = a * R.nz(-6, 6); const b = R.i(-9, 9); const c = x / a + b;
      return { html: `${frac('x', a)} + ${par(b)} = ${fmtN(c)}`, ans: A.num(x, 'x ='), hint: `Isole x/${a} e depois multiplique por ${a}.`, steps: [`${frac('x', a)} = ${fmtN(c)} − ${par(b)} = ${fmtN(c - b)}`, `x = ${fmtN(c - b)} · ${a} = <b>${fmtN(x)}</b>`] }; }
    const a = R.i(2, 9), b = R.i(-9, 9), c = R.i(-20, 20); const sol = new Fr(c - b, a);
    return { html: `${linH(a, b)} = ${fmtN(c)} &nbsp;(resposta em fração)`, ans: { ...A.frac(sol, 'x ='), simp: true }, hint: 'Pode dar fração — deixe na forma simplificada.', steps: [`${a}x = ${fmtN(c - b)}`, `x = ${frac(fmtN(c - b), a)} = <b>${sol.html()}</b>`] };
  } });

topic({ id: 'sist', mod: 'm2', title: 'Sistemas de equações 2×2',
  lesson: `<p>Duas equações, duas incógnitas (x e y). Queremos o par que satisfaz as duas ao mesmo tempo (no gráfico: onde as duas retas se cruzam).</p>
  <p><b>Método da adição</b>: multiplique as equações por números que façam um dos termos sumir ao somá-las.</p>
  <p><b>Substituição</b>: isole uma letra numa equação e coloque na outra.</p>
  <p class="ex">x + y = 5 e x − y = 1 → somando: 2x = 6 → x = 3 → 3 + y = 5 → y = 2.</p>`,
  gen(L, R) {
    const x = R.nz(-6, 6), y = R.nz(-6, 6);
    let a, b, c, d;
    if (L === 1) { a = 1; b = 1; c = 1; d = -1; }
    else if (L === 2) { a = R.i(1, 4); b = 1; c = R.i(1, 4); d = -1; }
    else { do { a = R.nz(-6, 6); b = R.nz(-6, 6); c = R.nz(-6, 6); d = R.nz(-6, 6); } while (a * d - b * c === 0 || (L <= 3 && Math.abs(a * d - b * c) > 30)); }
    const e = a * x + b * y, f = c * x + d * y;
    const eq = (p, q, r) => `${polyH({ 1: p }, 'x')} ${q < 0 ? '−' : '+'} ${polyH({ 1: Math.abs(q) }, 'y')} = ${fmtN(r)}`;
    // eliminação de y: multiplicar eq1 por d e eq2 por b
    const steps = [`Elimine y: multiplique a 1ª por ${par(d)} e a 2ª por ${par(b)}`, `${fmtN(a * d)}x + ${fmtN(b * d)}y = ${fmtN(e * d)}  e  ${fmtN(c * b)}x + ${fmtN(d * b)}y = ${fmtN(f * b)}`,
      `Subtraindo: ${fmtN(a * d - c * b)}x = ${fmtN(e * d - f * b)} → x = <b>${fmtN(x)}</b>`, `Volte na 1ª: ${fmtN(a)}·${par(x)} + ${fmtN(b)}y = ${fmtN(e)} → y = <b>${fmtN(y)}</b>`];
    return { html: `Resolva o sistema:<div class="sys">{ ${eq(a, b, e)}<br>{ ${eq(c, d, f)}</div>`, ans: A.fields([{ lab: 'x =', v: x }, { lab: 'y =', v: y }]), hint: 'Some ou subtraia as equações para sumir com uma letra.', steps };
  } });

topic({ id: 'ineq', mod: 'm2', title: 'Inequações do 1º grau',
  lesson: `<p>Igual à equação, mas com &gt;, &lt;, ≥ ou ≤. A resposta é um <b>intervalo</b> de valores.</p>
  <p class="rule">Pegadinha: ao <b>multiplicar ou dividir por número negativo</b>, o sinal da desigualdade <b>inverte</b>.</p>
  <p class="ex">−2x + 3 &gt; 9 → −2x &gt; 6 → x <b>&lt;</b> −3 (inverteu porque dividiu por −2).</p>`,
  gen(L, R) {
    const k = R.nz(-8, 8); const a = L === 1 ? R.i(2, 6) : L === 2 ? -R.i(2, 6) : R.nz(-6, 6); const b = R.i(-10, 10);
    const ops = ['&gt;', '&lt;', '≥', '≤']; const op = L <= 3 ? R.i(0, 1) : R.i(0, 3);
    const c = a * k + b; const flip = a < 0;
    const resOp = flip ? [1, 0, 3, 2][op] : op;
    const opts = [0, 1, 2, 3].map(o => `x ${ops[o]} ${fmtN(k)}`);
    const wrongs = [`x ${ops[resOp]} ${fmtN(-k)}`];
    const choicesArr = [opts[resOp], opts[[1, 0, 3, 2][resOp]], wrongs[0], `x ${ops[[1, 0, 3, 2][resOp]]} ${fmtN(-k)}`];
    return { html: `Resolva: ${linH(a, b)} ${ops[op]} ${fmtN(c)}`, ans: A.choice(R, choicesArr, 0), hint: a < 0 ? 'Atenção: você vai dividir por um número negativo!' : 'Isole x como numa equação.',
      steps: [`${fmtN(a)}x ${ops[op]} ${fmtN(c)} − ${par(b)} = ${fmtN(c - b)}`, `Dividindo por ${par(a)}${flip ? ' (negativo → inverte o sinal!)' : ''}`, `<b>x ${ops[resOp]} ${fmtN(k)}</b>`] };
  } });

// =================== MÓDULO 3 ===================
topic({ id: 'afim', mod: 'm3', title: 'Função do 1º grau (afim): a e b',
  lesson: `<p>f(x) = <b>a</b>x + <b>b</b>. O gráfico é sempre uma <b>reta</b>.</p>
  <ul><li><b>a</b> (coeficiente angular / inclinação): quanto y sobe quando x anda 1. a &gt; 0 → crescente; a &lt; 0 → decrescente.</li><li><b>b</b> (coeficiente linear): onde a reta corta o eixo y (quando x = 0).</li></ul>
  <p class="rule">Do gráfico: b = valor em x = 0; a = ${frac('Δy', 'Δx')} = ${frac('variação de y', 'variação de x')} entre dois pontos.</p>
  <p class="ex">f(x) = 2x − 1: corta y em −1 e sobe 2 a cada passo de 1 em x. f(3) = 2·3 − 1 = 5.</p>`,
  gen(L, R) {
    const a = R.nz(-4, 4), b = R.i(-5, 5);
    if (L === 1) return { html: `Em f(x) = ${linH(a, b)}, quais são a e b?`, ans: A.fields([{ lab: 'a =', v: a }, { lab: 'b =', v: b }]), hint: 'a é o número que multiplica x; b é o número sozinho.', steps: [`a = <b>${fmtN(a)}</b> (multiplica o x)`, `b = <b>${fmtN(b)}</b> (termo independente)`] };
    if (L === 2) { const k = R.i(-6, 6); return { html: `f(x) = ${linH(a, b)}. Calcule f(${fmtN(k)}).`, ans: A.num(a * k + b, `f(${fmtN(k)}) =`), hint: 'Troque x pelo número.', steps: [`f(${fmtN(k)}) = ${fmtN(a)}·${par(k)} + ${par(b)}`, `= ${fmtN(a * k)} + ${par(b)} = <b>${fmtN(a * k + b)}</b>`] }; }
    if (L === 3) { const aa = R.nz(-2, 2), bb = R.i(-3, 3); return { html: `Observe a reta no gráfico. Quais são a e b?`, graph: { view: V6, fns: [{ f: x => aa * x + bb }] }, ans: A.fields([{ lab: 'a =', v: aa }, { lab: 'b =', v: bb }]), hint: 'b: onde a reta cruza o eixo y. a: ande 1 quadrado para a direita e conte quanto subiu (ou desceu).', steps: [`Cruza o eixo y em <b>b = ${fmtN(bb)}</b>`, `De x = 0 para x = 1, y vai de ${fmtN(bb)} para ${fmtN(aa + bb)} → <b>a = ${fmtN(aa)}</b>`] }; }
    if (L === 4) return { html: `f(x) = ${linH(a, b)} é crescente ou decrescente?`, ans: A.choice(R, ['Crescente', 'Decrescente', 'Constante'], a > 0 ? 0 : 1), hint: 'Olhe o sinal de a.', steps: [`a = ${fmtN(a)} ${a > 0 ? '&gt; 0 → <b>crescente</b>' : '&lt; 0 → <b>decrescente</b>'}`] };
    const x = R.i(-6, 6); const k = a * x + b;
    return { html: `f(x) = ${linH(a, b)}. Para qual x temos f(x) = ${fmtN(k)}?`, ans: A.num(x, 'x ='), hint: 'Monte a equação ax + b = valor.', steps: [`${linH(a, b)} = ${fmtN(k)}`, `${fmtN(a)}x = ${fmtN(k - b)} → x = <b>${fmtN(x)}</b>`] };
  } });

topic({ id: 'afim2', mod: 'm3', title: 'Raiz da função afim e reta por dois pontos',
  lesson: `<p>A <b>raiz</b> (ou zero) é o x onde f(x) = 0 — onde a reta corta o eixo x. Para f(x) = ax + b: x = ${frac('−b', 'a')}.</p>
  <p><b>Reta por dois pontos</b> (x₁, y₁) e (x₂, y₂):</p>
  <ol><li>a = ${frac('y₂ − y₁', 'x₂ − x₁')}</li><li>b: substitua um ponto em y = ax + b e isole b.</li></ol>
  <p class="ex">Pontos (1, 3) e (3, 7): a = ${frac('7−3', '3−1')} = 2; 3 = 2·1 + b → b = 1. Reta: y = 2x + 1.</p>`,
  gen(L, R) {
    if (L <= 2) { const a = L === 1 ? R.nz(-5, 5) : R.nz(-7, 7), x = L === 1 ? R.nz(-6, 6) : 0; let b, root;
      if (L === 1) { b = -a * x; root = new Fr(x); } else { b = R.nz(-9, 9); root = new Fr(-b, a); }
      return { html: `Qual a raiz de f(x) = ${linH(a, b)}?`, ans: { ...A.frac(root, 'x ='), simp: true }, hint: 'Faça f(x) = 0 e resolva.', steps: [`${linH(a, b)} = 0`, `${fmtN(a)}x = ${fmtN(-b)}`, `x = ${frac(fmtN(-b), fmtN(a))} = <b>${root.html()}</b>`] }; }
    const x1 = R.i(-5, 3); const x2 = x1 + R.i(1, L === 5 ? 3 : 2) * (L === 3 ? 1 : 1);
    let a = L === 5 ? new Fr(R.nz(-5, 5), x2 - x1) : new Fr(R.nz(-3, 3)); const b = new Fr(R.i(-5, 5));
    const y1 = a.mul(x1).add(b), y2 = a.mul(x2).add(b);
    if (!y1.isInt() || !y2.isInt()) { a = new Fr(R.nz(-3, 3)); }
    const Y1 = a.mul(x1).add(b), Y2 = a.mul(x2).add(b);
    return { html: `Encontre a reta y = ax + b que passa por (${fmtN(x1)}, ${Y1.html()}) e (${fmtN(x2)}, ${Y2.html()}).`, ans: { t: 'fields', f: [{ lab: 'a =', v: a.v }, { lab: 'b =', v: b.v }] }, hint: 'a = (y₂ − y₁)/(x₂ − x₁); depois substitua um ponto.',
      steps: [`a = ${frac(`${Y2.html()} − ${Y1.v < 0 ? '(' + Y1.html() + ')' : Y1.html()}`, `${fmtN(x2)} − ${par(x1)}`)} = <b>${a.html()}</b>`, `${Y1.html()} = ${a.html()}·${par(x1)} + b → b = <b>${b.html()}</b>`] };
  } });

topic({ id: 'draw-reta', mod: 'm3', title: 'Desenhar retas no plano',
  lesson: `<p>Para desenhar uma reta basta <b>dois pontos</b>.</p>
  <ol><li>Escolha x = 0 → y = b (ponto no eixo y).</li><li>Escolha outro x (ex.: 1, 2 ou o denominador de a) e calcule y.</li><li>Ligue os pontos e prolongue.</li></ol>
  <p>No app: use a ferramenta <b>Reta</b> (toque em 2 pontos do quadriculado) ou a <b>Caneta</b> para traço livre.</p>
  <p class="ex">y = −x + 2: (0, 2) e (2, 0). Ligue e estenda.</p>`,
  gen(L, R) {
    let a, b = R.i(-4, 4);
    if (L <= 2) a = R.nz(-3, 3); else if (L === 3) a = 0 + R.pick([-1, 1, 2, -2, 3]); else { const q = R.pick([2, 3]); let n; do { n = R.nz(-4, 4); } while (gcd(n, q) !== 1); a = new Fr(n, q); }
    if (L === 1) b = 0;
    const av = a instanceof Fr ? a.v : a;
    const eq = polyH({ 1: a, 0: b });
    const q = a instanceof Fr ? a.d : 1;
    return { html: `Desenhe a reta y = ${eq}`, ans: A.draw(x => av * x + b, V6, 'line'), hint: `Ponto 1: (0, ${fmtN(b)}). Ponto 2: x = ${q} → y = ${fmtN(av * q + b)}.`,
      steps: [`x = 0 → y = ${fmtN(b)} → ponto (0, ${fmtN(b)})`, `x = ${q} → y = ${fmtN(av * q + b)} → ponto (${q}, ${fmtN(av * q + b)})`, `Ligue os dois pontos e prolongue a reta.`] };
  } });

topic({ id: 'bhaskara', mod: 'm3', title: 'Equação do 2º grau (Bhaskara)',
  lesson: `<p>Forma: a·x² + b·x + c = 0 (a ≠ 0). Pode ter 2, 1 ou 0 raízes reais.</p>
  <p class="rule">1) Δ = b² − 4ac &nbsp; 2) x = ${frac('−b ± √Δ', '2a')}</p>
  <ul><li>Δ &gt; 0 → duas raízes diferentes</li><li>Δ = 0 → uma raiz (dupla)</li><li>Δ &lt; 0 → nenhuma raiz real</li></ul>
  <p>Atalho para incompletas: x² − 9 = 0 → x² = 9 → x = ±3. &nbsp; x² − 5x = 0 → x(x − 5) = 0 → x = 0 ou 5.</p>
  <p class="ex">x² − 5x + 6 = 0: Δ = 25 − 24 = 1 → x = ${frac('5 ± 1', 2)} → 3 e 2.</p>`,
  gen(L, R) {
    if (L === 5) { const a = R.nz(-3, 3), b = R.i(-8, 8), c = R.i(-9, 9); const D = b * b - 4 * a * c;
      return { html: `Para ${polyH({ 2: a, 1: b, 0: c })} = 0: calcule Δ e diga quantas raízes reais existem.`, ans: A.fields([{ lab: 'Δ =', v: D }, { lab: 'nº de raízes =', v: D > 0 ? 2 : D === 0 ? 1 : 0 }]), hint: 'Δ = b² − 4ac. Positivo: 2; zero: 1; negativo: 0.', steps: [`a = ${fmtN(a)}, b = ${fmtN(b)}, c = ${fmtN(c)}`, `Δ = ${par(b)}² − 4·${par(a)}·${par(c)} = ${fmtN(b * b)} − ${par(4 * a * c)} = <b>${fmtN(D)}</b>`, `${D > 0 ? 'Δ &gt; 0 → <b>2 raízes</b>' : D === 0 ? 'Δ = 0 → <b>1 raiz</b>' : 'Δ &lt; 0 → <b>0 raízes reais</b>'}`] }; }
    let r1, r2, a = 1;
    if (L === 1) { r1 = R.i(1, 9); r2 = R.f() < 0.5 ? -r1 : 0; if (r2 === 0) r1 = R.nz(-9, 9); }
    else if (L === 2) { r1 = R.nz(-9, 9); r2 = R.i(-9, 9); }
    else if (L === 3) { a = R.nz(-3, 3); r1 = R.nz(-6, 6); r2 = R.i(-6, 6); }
    // nível 4: uma raiz fracionária: a(x − r1)(x − p/q) com a=q
    let co, F1, F2;
    if (L === 4) { const q = R.pick([2, 3]), p = R.nz(-7, 7); r1 = R.nz(-5, 5); F1 = new Fr(r1); F2 = new Fr(p, q); co = { 2: q, 1: -(q * r1 + p), 0: r1 * p }; }
    else { F1 = new Fr(r1); F2 = new Fr(r2); co = { 2: a, 1: -a * (r1 + r2), 0: a * r1 * r2 }; }
    const A2 = co[2], B = co[1], C = co[0]; const D = B * B - 4 * A2 * C; const sD = Math.round(Math.sqrt(D));
    return { html: `Resolva: ${polyH(co)} = 0`, ans: { t: 'fields', f: [{ lab: 'x₁ =', v: F1.v }, { lab: 'x₂ =', v: F2.v }], unordered: true },
      hint: 'Identifique a, b, c; calcule Δ = b² − 4ac; depois (−b ± √Δ)/2a. Se for raiz dupla, repita o valor.',
      steps: [`a = ${fmtN(A2)}, b = ${fmtN(B)}, c = ${fmtN(C)}`, `Δ = ${par(B)}² − 4·${par(A2)}·${par(C)} = <b>${fmtN(D)}</b> → √Δ = ${sD}`, `x = ${frac(`${fmtN(-B)} ± ${sD}`, fmtN(2 * A2))}`, `x₁ = ${frac(fmtN(-B + sD), fmtN(2 * A2))} = <b>${new Fr(-B + sD, 2 * A2).html()}</b>, x₂ = ${frac(fmtN(-B - sD), fmtN(2 * A2))} = <b>${new Fr(-B - sD, 2 * A2).html()}</b>`] };
  } });

topic({ id: 'vertice', mod: 'm3', title: 'Parábola: vértice e concavidade',
  lesson: `<p>O gráfico de f(x) = ax² + bx + c é uma <b>parábola</b>.</p>
  <ul><li>a &gt; 0 → "sorriso" (∪), tem <b>mínimo</b>; a &lt; 0 → "triste" (∩), tem <b>máximo</b>.</li><li>c → onde corta o eixo y.</li></ul>
  <p class="rule">Vértice: x<sub>v</sub> = ${frac('−b', '2a')} &nbsp;e&nbsp; y<sub>v</sub> = f(x<sub>v</sub>) (ou ${frac('−Δ', '4a')}).</p>
  <p class="ex">f(x) = x² − 4x + 3: x<sub>v</sub> = 4/2 = 2; y<sub>v</sub> = 4 − 8 + 3 = −1. Vértice (2, −1).</p>`,
  gen(L, R) {
    const a = L <= 2 ? 1 : R.nz(-3, 3), h = R.i(-5, 5), k = R.i(-6, 6);
    const co = { 2: a, 1: -2 * a * h, 0: a * h * h + k };
    if (L === 5) return { html: `f(x) = ${polyH(co)} tem ponto de máximo ou de mínimo? Qual o valor (y do vértice)?`, ans: A.fields([{ lab: 'y<sub>v</sub> =', v: k }]), hint: 'O sinal de a diz se é máximo ou mínimo; o valor é y do vértice.', steps: [`a = ${fmtN(a)} → ${a > 0 ? 'mínimo' : 'máximo'}`, `x<sub>v</sub> = ${frac(fmtN(-co[1]), fmtN(2 * a))} = ${fmtN(h)}`, `y<sub>v</sub> = f(${fmtN(h)}) = <b>${fmtN(k)}</b>`] };
    return { html: `Encontre o vértice de f(x) = ${polyH(co)}`, ans: A.fields([{ lab: 'x<sub>v</sub> =', v: h }, { lab: 'y<sub>v</sub> =', v: k }]), hint: 'x_v = −b/(2a); depois substitua em f.',
      steps: [`a = ${fmtN(a)}, b = ${fmtN(co[1])}`, `x<sub>v</sub> = ${frac(fmtN(-co[1]), fmtN(2 * a))} = <b>${fmtN(h)}</b>`, `y<sub>v</sub> = f(${fmtN(h)}) = ${fmtN(a)}·${par(h)}² + ${par(co[1])}·${par(h)} + ${par(co[0])} = <b>${fmtN(k)}</b>`] };
  } });

topic({ id: 'draw-parab', mod: 'm3', title: 'Desenhar parábolas',
  lesson: `<p>Para esboçar a parábola y = a(x − h)² + k:</p>
  <ol><li>Marque o <b>vértice</b> (h, k).</li><li>Abertura: a &gt; 0 para cima, a &lt; 0 para baixo.</li><li>Ande 1 para cada lado do vértice: y muda <b>a</b>. Ande 2: muda <b>4a</b>. Ande 3: muda 9a.</li><li>Ligue os pontos com curva suave (simétrica em relação ao vértice).</li></ol>
  <p class="ex">y = (x − 1)² − 3: vértice (1, −3); x = 0 ou 2 → y = −2; x = −1 ou 3 → y = 1.</p>`,
  gen(L, R) {
    let a = 1, h = 0, k = 0;
    if (L === 1) k = R.i(-4, 3); else if (L === 2) h = R.nz(-3, 3); else if (L === 3) { a = R.sign(); h = R.i(-3, 3); k = R.i(-3, 3); } else if (L === 4) { a = R.pick([2, -2, 0.5, -0.5]); h = R.i(-2, 2); k = R.i(-3, 3); }
    let html, f;
    if (L === 5) { const r1 = R.i(-4, 0), r2 = R.i(1, 4); f = x => (x - r1) * (x - r2); html = `y = (x ${r1 < 0 ? '+' : '−'} ${Math.abs(r1)})(x − ${r2})`; h = (r1 + r2) / 2; k = f(h); a = 1;
      return { html: `Desenhe ${html}`, ans: A.draw(f, { x0: -6, x1: 6, y0: -8, y1: 6 }), hint: `Raízes em x = ${r1} e x = ${r2}; vértice no meio (x = ${fmtN(h)}).`, steps: [`Raízes: ${r1} e ${r2}`, `Vértice: x = ${fmtN(h)}, y = ${fmtN(k)}`, `Abertura para cima (a = 1)`] }; }
    f = x => a * (x - h) ** 2 + k;
    const aS = a === 1 ? '' : a === -1 ? '−' : a === 0.5 ? '½' : a === -0.5 ? '−½' : fmtN(a);
    const inner = h === 0 ? 'x²' : `(x ${h < 0 ? '+' : '−'} ${Math.abs(h)})²`;
    html = `y = ${aS}${inner}${k ? (k < 0 ? ' − ' : ' + ') + Math.abs(k) : ''}`;
    return { html: `Desenhe ${html}`, ans: A.draw(f, V6), hint: `Vértice em (${fmtN(h)}, ${fmtN(k)}); abre para ${a > 0 ? 'cima' : 'baixo'}.`,
      steps: [`Vértice (${fmtN(h)}, ${fmtN(k)})`, `x = ${fmtN(h + 1)} e ${fmtN(h - 1)} → y = ${fmtN(f(h + 1))}`, `x = ${fmtN(h + 2)} e ${fmtN(h - 2)} → y = ${fmtN(f(h + 2))}`, 'Ligue com curva suave.'] };
  } });

topic({ id: 'compos', mod: 'm3', title: 'Composição e função inversa',
  lesson: `<p><b>f(g(x))</b>: primeiro calcule g, depois jogue o resultado em f ("de dentro para fora").</p>
  <p class="ex">f(x) = 2x + 1, g(x) = x²: f(g(3)) = f(9) = 19. &nbsp; f(g(x)) = 2x² + 1.</p>
  <p><b>Inversa</b> f⁻¹ desfaz f. Para achar: troque f(x) por y, isole x. Para f(x) = 2x + 1: y = 2x + 1 → x = ${frac('y − 1', 2)}, então f⁻¹(x) = ${frac('x − 1', 2)}.</p>`,
  gen(L, R) {
    const a = R.nz(-4, 4), b = R.i(-5, 5), c = R.nz(-3, 3), d = R.i(-4, 4);
    const fH = linH(a, b), f = x => a * x + b;
    if (L <= 2) { const k = R.i(-3, 3); const useSq = L === 2; const g = useSq ? x => x * x + d : x => c * x + d; const gH = useSq ? polyH({ 2: 1, 0: d }) : linH(c, d);
      return { html: `f(x) = ${fH} e g(x) = ${gH}. Calcule f(g(${fmtN(k)})).`, ans: A.num(f(g(k))), hint: 'Primeiro g(k); depois f desse resultado.', steps: [`g(${fmtN(k)}) = ${fmtN(g(k))}`, `f(${fmtN(g(k))}) = ${fmtN(a)}·${par(g(k))} + ${par(b)} = <b>${fmtN(f(g(k)))}</b>`] }; }
    if (L === 3) { const k = R.i(-3, 3); return { html: `f(x) = ${fH} e g(x) = ${linH(c, d)}. Calcule g(f(${fmtN(k)})).`, ans: A.num(c * f(k) + d), hint: 'Agora f é a de dentro.', steps: [`f(${fmtN(k)}) = ${fmtN(f(k))}`, `g(${fmtN(f(k))}) = <b>${fmtN(c * f(k) + d)}</b>`] }; }
    if (L === 4) return { html: `f(x) = ${fH} e g(x) = ${polyH({ 2: 1, 0: d })}. Escreva f(g(x)).`, ans: A.expr(`${a}*(x^2+(${d}))+(${b})`, 'f(g(x)) ='), hint: 'Onde tem x em f, coloque (x² + ...).', steps: [`f(g(x)) = ${fmtN(a)}(${polyH({ 2: 1, 0: d })}) + ${par(b)}`, `= <b>${polyH({ 2: a, 0: a * d + b })}</b>`] };
    const y = R.i(-8, 8); const x = new Fr(y - b, a);
    return { html: `f(x) = ${fH}. Calcule f⁻¹(${fmtN(y)}).`, ans: { ...A.frac(x, 'f⁻¹ ='), simp: true }, hint: 'f⁻¹(y) é o x tal que f(x) = y.', steps: [`${fH} = ${fmtN(y)}`, `x = ${frac(fmtN(y - b), fmtN(a))} = <b>${x.html()}</b>`] };
  } });

topic({ id: 'expo', mod: 'm3', title: 'Função e equação exponencial',
  lesson: `<p>Função exponencial: f(x) = ${sup('a', 'x')} (a &gt; 0, a ≠ 1). Cresce muito rápido se a &gt; 1 e decai se 0 &lt; a &lt; 1.</p>
  <p class="rule">Equação exponencial: deixe os dois lados na <b>mesma base</b> e iguale os expoentes.</p>
  <p class="ex">${sup(2, 'x')} = 32 → ${sup(2, 'x')} = ${sup(2, 5)} → x = 5. &nbsp; ${sup(4, 'x')} = 8 → ${sup(2, '2x')} = ${sup(2, 3)} → 2x = 3 → x = ${frac(3, 2)}.</p>
  <p>Aplicações: juros compostos, crescimento de bactérias, descarga de capacitor (${sup('e', '−t/RC')}).</p>`,
  gen(L, R) {
    const b = R.pick([2, 3, 5]); const n = R.i(1, b === 2 ? 7 : 4);
    if (L === 1) return { html: `${sup(b, 'x')} = ${b ** n}`, ans: A.num(n, 'x ='), hint: `Escreva ${b ** n} como potência de ${b}.`, steps: [`${b ** n} = ${sup(b, n)}`, `x = <b>${n}</b>`] };
    if (L === 2) { const k = R.i(-3, 3); return { html: `${sup(b, `x ${k < 0 ? '−' : '+'} ${Math.abs(k)}`)} = ${b ** n}`, ans: A.num(n - k, 'x ='), hint: 'Iguale os expoentes.', steps: [`${b ** n} = ${sup(b, n)}`, `x ${k < 0 ? '−' : '+'} ${Math.abs(k)} = ${n} → x = <b>${n - k}</b>`] }; }
    if (L === 3) return { html: `(${frac(1, b)})<sup>x</sup> = ${b ** n}`, ans: A.num(-n, 'x ='), hint: `1/${b} = ${b}<sup>−1</sup>.`, steps: [`(${frac(1, b)})<sup>x</sup> = ${sup(b, '−x')}`, `−x = ${n} → x = <b>${-n}</b>`] };
    if (L === 4) { const p = R.i(1, 3), q = R.i(1, 4); const B1 = 2 ** p, B2 = 2 ** q; let n2 = R.i(1, 3); return { html: `${sup(B1, 'x')} = ${B2 ** n2}`, ans: { ...A.frac(new Fr(q * n2, p), 'x ='), simp: true }, hint: 'Escreva tudo como potência de 2.', steps: [`${B1} = ${sup(2, p)}, ${B2 ** n2} = ${sup(2, q * n2)}`, `${p}x = ${q * n2} → x = <b>${new Fr(q * n2, p).html()}</b>`] }; }
    const P0 = R.i(1, 9) * 100, T = R.i(2, 5), k = R.i(1, 4);
    return { html: `Uma cultura tem ${P0} bactérias e dobra a cada ${T} h: P(t) = ${P0}·${sup(2, `t/${T}`)}. Quantas haverá após ${k * T} h?`, ans: A.num(P0 * 2 ** k), hint: `t/${T} = ?`, steps: [`t/${T} = ${k * T}/${T} = ${k}`, `${P0}·${sup(2, k)} = <b>${P0 * 2 ** k}</b>`] };
  } });

topic({ id: 'log-def', mod: 'm3', title: 'Logaritmo: definição',
  lesson: `<p>O logaritmo responde: "<b>a que expoente</b> devo elevar a base para obter o número?"</p>
  <p class="rule">log<sub>b</sub>(a) = x &nbsp;⇔&nbsp; ${sup('b', 'x')} = a</p>
  <p class="ex">log<sub>2</sub>(8) = 3 porque ${sup(2, 3)} = 8. &nbsp; log<sub>3</sub>(${frac(1, 9)}) = −2 porque ${sup(3, '−2')} = ${frac(1, 9)}.</p>
  <p>log sem base = base 10 (log 1000 = 3). <b>ln</b> = base e ≈ 2,718 (ln ${sup('e', 5)} = 5).</p>`,
  gen(L, R) {
    const b = R.pick([2, 3, 4, 5, 10]); const n = R.i(1, b === 2 ? 6 : 3);
    if (L === 1) return { html: `log<sub>${b}</sub>(${b ** n}) = ?`, ans: A.num(n), hint: `${b} elevado a quanto dá ${b ** n}?`, steps: [`${sup(b, n)} = ${b ** n}`, `logo log = <b>${n}</b>`] };
    if (L === 2) return { html: `log<sub>${b}</sub>(${frac(1, b ** n)}) = ?`, ans: A.num(-n), hint: 'Fração 1/algo → expoente negativo.', steps: [`${frac(1, b ** n)} = ${sup(b, '−' + n)}`, `log = <b>${-n}</b>`] };
    if (L === 3) { const pairs = [[4, 8, new Fr(3, 2)], [8, 4, new Fr(2, 3)], [9, 27, new Fr(3, 2)], [27, 9, new Fr(2, 3)], [8, 16, new Fr(4, 3)], [16, 8, new Fr(3, 4)], [4, 32, new Fr(5, 2)]]; const [B, N, v] = R.pick(pairs);
      return { html: `log<sub>${B}</sub>(${N}) = ?`, ans: { ...A.frac(v), simp: true }, hint: 'Escreva base e número como potências de um mesmo primo.', steps: [`${B}<sup>x</sup> = ${N}`, `Mesma base prima: expoentes ${v.d}·x... → x = <b>${v.html()}</b>`] }; }
    if (L === 4) { const k = R.i(-4, 6); const ln = R.f() < 0.5; return { html: ln ? `ln(${sup('e', fmtN(k))}) = ?` : `log(${fmtN(10 ** k)}) = ?`, ans: A.num(k), hint: ln ? 'ln é log na base e.' : 'log sem base = base 10.', steps: [`${ln ? 'ln(e<sup>k</sup>) = k' : `10<sup>${k}</sup> = ${fmtN(10 ** k)}`} → <b>${k}</b>`] }; }
    return { html: `Resolva: log<sub>${b}</sub>(x) = ${n}`, ans: A.num(b ** n, 'x ='), hint: 'Volte para a forma exponencial.', steps: [`x = ${sup(b, n)} = <b>${b ** n}</b>`] };
  } });

topic({ id: 'log-prop', mod: 'm3', title: 'Logaritmo: propriedades',
  lesson: `<ul><li><b>Produto</b>: log(a·c) = log a + log c</li><li><b>Quociente</b>: log(a/c) = log a − log c</li><li><b>Potência</b>: log(${sup('a', 'k')}) = k·log a</li><li><b>Mudança de base</b>: log<sub>b</sub>a = ${frac('log a', 'log b')}</li></ul>
  <p class="ex">log<sub>2</sub>4 + log<sub>2</sub>8 = log<sub>2</sub>32 = 5. &nbsp; log<sub>8</sub>32 = ${frac('log₂32', 'log₂8')} = ${frac(5, 3)}.</p>
  <p class="rule">Em equações com log, sempre confira se o x deixa os logaritmandos <b>positivos</b>.</p>`,
  gen(L, R) {
    const b = R.pick([2, 3]); const p = R.i(1, 4), q = R.i(1, 3);
    if (L === 1) return { html: `log<sub>${b}</sub>(${b ** p}) + log<sub>${b}</sub>(${b ** q}) = ?`, ans: A.num(p + q), hint: 'Some os logs ou calcule cada um.', steps: [`= log<sub>${b}</sub>(${b ** p}·${b ** q}) = log<sub>${b}</sub>(${b ** (p + q)}) = <b>${p + q}</b>`] };
    if (L === 2) { const m = R.i(1, 3); const big = b ** (p + q) * m, small = b ** q * m; return { html: `log<sub>${b}</sub>(${big}) − log<sub>${b}</sub>(${small}) = ?`, ans: A.num(p), hint: 'Diferença de logs = log da divisão.', steps: [`= log<sub>${b}</sub>(${big}/${small}) = log<sub>${b}</sub>(${b ** p}) = <b>${p}</b>`] }; }
    if (L === 3) { const k = R.i(2, 5); return { html: `${k}·log<sub>${b}</sub>(${b ** p}) = log<sub>${b}</sub>(${b ** p})<sup>?</sup>&nbsp; e quanto vale?`, ans: A.fields([{ lab: 'expoente =', v: k }, { lab: 'valor =', v: k * p }]), hint: 'k·log a = log(a^k).', steps: [`k·log a = log(${sup('a', 'k')}) → expoente <b>${k}</b>`, `${k}·${p} = <b>${k * p}</b>`] }; }
    if (L === 4) { const m = R.i(2, 5), n = R.i(1, 6); return { html: `log<sub>${2 ** m}</sub>(${2 ** n}) = ? &nbsp;(use mudança de base)`, ans: { ...A.frac(new Fr(n, m)), simp: true }, hint: 'Mude para a base 2.', steps: [`= ${frac(`log₂${2 ** n}`, `log₂${2 ** m}`)} = ${frac(n, m)} = <b>${new Fr(n, m).html()}</b>`] }; }
    let n, m, x, k; do { n = R.i(3, 7); m = R.i(Math.ceil(n / 2) + 1, n); x = 2 ** m; k = x - 2 ** (n - m); } while (k <= 0);
    return { html: `Resolva: log<sub>2</sub>(x) + log<sub>2</sub>(x − ${k}) = ${n}`, ans: A.num(x, 'x ='), hint: 'Junte num log só: log₂[x(x − k)] = n → x(x − k) = 2ⁿ.', steps: [`x(x − ${k}) = ${sup(2, n)} = ${2 ** n}`, `x² − ${k}x − ${2 ** n} = 0`, `Raízes: ${x} e ${-(2 ** (n - m))}; a negativa não serve (log de negativo)`, `x = <b>${x}</b>`] };
  } });

topic({ id: 'trig', mod: 'm3', title: 'Trigonometria: ângulos notáveis e radianos',
  lesson: `<p>No triângulo retângulo: sen = ${frac('oposto', 'hipotenusa')}, cos = ${frac('adjacente', 'hipotenusa')}, tg = ${frac('sen', 'cos')}.</p>
  <table class="tb"><tr><th></th><th>30°</th><th>45°</th><th>60°</th></tr><tr><td>sen</td><td>${frac(1, 2)}</td><td>${frac(sqrtH(2), 2)}</td><td>${frac(sqrtH(3), 2)}</td></tr><tr><td>cos</td><td>${frac(sqrtH(3), 2)}</td><td>${frac(sqrtH(2), 2)}</td><td>${frac(1, 2)}</td></tr><tr><td>tg</td><td>${frac(sqrtH(3), 3)}</td><td>1</td><td>${sqrtH(3)}</td></tr></table>
  <p class="rule">Radianos: 180° = π rad. Graus → rad: multiplique por ${frac('π', 180)}.</p>
  <p>Outros quadrantes: reduza ao 1º e ajuste o sinal (2º: só sen +; 3º: só tg +; 4º: só cos +).</p>
  <p>Digite como <code>sqrt(3)/2</code>.</p>`,
  gen(L, R) {
    const fn = R.pick(['sen', 'cos', 'tg']); const F = { sen: Math.sin, cos: Math.cos, tg: Math.tan }[fn];
    if (L <= 2) { const ang = L === 1 ? R.pick([30, 45, 60]) : R.pick([0, 30, 45, 60, 90].filter(a => !(fn === 'tg' && a === 90))); const v = F(ang * Math.PI / 180);
      return { html: `${fn}(${ang}°) = ?`, ans: A.num(Math.abs(v) < 1e-12 ? 0 : v), hint: 'Use a tabela dos ângulos notáveis (botão Lição).', steps: [`Pela tabela: ${fn}(${ang}°) = <b>${trigH(fn, ang)}</b>`] }; }
    if (L === 3) { const d = R.pick([30, 45, 60, 90, 120, 135, 150, 180, 210, 270, 300, 360]); const k = new Fr(d, 180);
      return { html: `Converta ${d}° para radianos: ${d}° = k·π. Qual é k?`, ans: { ...A.frac(k, 'k ='), simp: true }, hint: 'Divida por 180 e simplifique.', steps: [`${d}° · ${frac('π', 180)} = ${frac(d, 180)}π = <b>${k.html()}π</b>`] }; }
    if (L === 4) { const [p, q] = R.pick([[1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [1, 1], [3, 2], [5, 4]]); return { html: `Converta ${frac(p === 1 ? 'π' : p + 'π', q)} rad para graus.`, ans: A.num(180 * p / q, 'graus ='), hint: 'Troque π por 180°.', steps: [`${frac(p + '·180°', q)} = <b>${180 * p / q}°</b>`] }; }
    const ang = R.pick([120, 135, 150, 210, 225, 240, 300, 315, 330]); const v = F(ang * Math.PI / 180);
    const ref = ang < 180 ? 180 - ang : ang < 270 ? ang - 180 : 360 - ang;
    return { html: `${fn}(${ang}°) = ?`, ans: A.num(v), hint: `Ângulo de referência: ${ref}°. Em que quadrante está ${ang}°?`, steps: [`${ang}° está no ${ang < 180 ? '2º' : ang < 270 ? '3º' : '4º'} quadrante, referência ${ref}°`, `${fn}(${ref}°) = ${trigH(fn, ref)}; sinal ${v < 0 ? 'negativo' : 'positivo'} nesse quadrante`, `Resposta: <b>${v < 0 ? '−' : ''}${trigH(fn, ref)}</b>`] };
  } });
function trigH(fn, a) {
  const T = { sen: { 0: '0', 30: frac(1, 2), 45: frac(sqrtH(2), 2), 60: frac(sqrtH(3), 2), 90: '1' }, cos: { 0: '1', 30: frac(sqrtH(3), 2), 45: frac(sqrtH(2), 2), 60: frac(1, 2), 90: '0' }, tg: { 0: '0', 30: frac(sqrtH(3), 3), 45: '1', 60: sqrtH(3) } };
  return T[fn][a];
}

topic({ id: 'senoide', mod: 'm3', title: 'Gráficos de seno e cosseno',
  lesson: `<p>y = A·sen(Bx) + C:</p>
  <ul><li><b>|A|</b> = amplitude (altura da onda a partir do meio)</li><li><b>período</b> = ${frac('2π', 'B')} (largura de uma onda completa)</li><li><b>C</b> = deslocamento vertical (linha do meio)</li></ul>
  <p>sen(x) começa em 0 subindo; cos(x) começa no máximo. Marcos do seno: 0, π/2 ≈ 1,57 (máx), π ≈ 3,14 (zero), 3π/2 ≈ 4,71 (mín), 2π ≈ 6,28.</p>
  <p class="ex">y = 2sen(x): vai de −2 a 2, período 2π.</p>`,
  gen(L, R) {
    const Aa = R.pick([1, 2, 3, -2]), B = R.pick([1, 2, 3, 4]);
    if (L === 1) return { html: `Qual a amplitude de y = ${fmtN(Aa)}·sen(${B}x)?`, ans: A.num(Math.abs(Aa)), hint: 'Amplitude é |A|.', steps: [`|${fmtN(Aa)}| = <b>${Math.abs(Aa)}</b>`] };
    if (L === 2) return { html: `Qual o período de y = cos(${B}x)? (pode digitar <code>pi</code>)`, ans: A.num(2 * Math.PI / B, 'T ='), hint: 'T = 2π/B.', steps: [`T = ${frac('2π', B)} = <b>${B === 1 ? '2π' : B === 2 ? 'π' : frac(B === 4 ? 'π' : '2π', B === 4 ? 2 : B)}</b>`] };
    const view = { x0: -6.5, x1: 6.5, y0: -4, y1: 4 };
    if (L === 3) { const a = R.pick([1, 2, 3]); return { html: `Desenhe y = ${a === 1 ? '' : a}sen(x)`, ans: A.draw(x => a * Math.sin(x), view), hint: `Zeros em 0, ±3,14; máximo ${a} em x ≈ 1,57; mínimo −${a} em x ≈ −1,57.`, steps: ['Marque os zeros: x = 0, ±π (≈ ±3,14), ±2π (≈ ±6,28)', `Máximo ${a} em π/2 ≈ 1,57 e mínimo −${a} em −π/2`, 'Ligue em ondas suaves.'] }; }
    if (L === 4) { const c = R.pick([-2, -1, 1, 2]); return { html: `Desenhe y = cos(x) ${c < 0 ? '−' : '+'} ${Math.abs(c)}`, ans: A.draw(x => Math.cos(x) + c, view), hint: `É o cosseno subido/descido ${Math.abs(c)}: oscila entre ${c - 1} e ${c + 1}.`, steps: [`Linha do meio y = ${c}`, `Em x = 0: y = ${c + 1} (máximo)`, `Em x = ±π: y = ${c - 1} (mínimo)`] }; }
    const b2 = R.pick([2, 0.5]); return { html: `Desenhe y = 2sen(${b2 === 2 ? '2x' : 'x/2'})`, ans: A.draw(x => 2 * Math.sin(b2 * x), view), hint: `Período = 2π/${fmtN(b2)} = ${b2 === 2 ? 'π ≈ 3,14' : '4π ≈ 12,6'}.`, steps: [`Amplitude 2, período ${b2 === 2 ? 'π' : '4π'}`, b2 === 2 ? 'Máximo em x ≈ 0,79, zero em 1,57, mínimo em 2,36...' : 'Máximo em x = π ≈ 3,14, zero em 2π ≈ 6,28', 'Desenhe a onda.'] };
  } });

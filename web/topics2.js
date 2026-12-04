// ===== Conteúdo — Módulos 4 a 7 =====
'use strict';
const matH = m => `<span class="mat">${m.map(r => `<span class="mr">${r.map(v => `<span>${v instanceof Fr ? v.html() : fmtN(v)}</span>`).join('')}</span>`).join('')}</span>`;
const detH = m => `<span class="det">${m.map(r => `<span class="mr">${r.map(v => `<span>${fmtN(v)}</span>`).join('')}</span>`).join('')}</span>`;
const randMat = (R, r, c, m) => Array.from({ length: r }, () => Array.from({ length: c }, () => R.i(-m, m)));
const cpx = (a, b) => `${fmtN(a)} ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : fmtN(Math.abs(b))}j`;

// =================== MÓDULO 4 ===================
topic({ id: 'matriz', mod: 'm4', title: 'Matrizes: soma, escalar e produto',
  lesson: `<p>Matriz é uma tabela de números (linhas × colunas). A<sub>2×3</sub> tem 2 linhas e 3 colunas.</p>
  <p><b>Soma</b>: some posição a posição (precisa ter o mesmo tamanho). <b>Escalar</b>: k·A multiplica todos os elementos.</p>
  <p class="rule"><b>Produto</b> A·B: elemento (i, j) = linha i de A "vezes" coluna j de B (multiplica par a par e soma). Só existe se colunas de A = linhas de B.</p>
  <p class="ex">${matH([[1, 2], [3, 4]])}·${matH([[5], [6]])} = ${matH([['1·5+2·6'], ['3·5+4·6']])} = ${matH([[17], [39]])}</p>`,
  gen(L, R) {
    if (L === 1) { const P = randMat(R, 2, 2, 9), Q = randMat(R, 2, 2, 9); const S = P.map((r, i) => r.map((v, j) => v + Q[i][j])); return { html: `${matH(P)} + ${matH(Q)} = ?`, ans: A.mat(S), hint: 'Some cada posição com a mesma posição.', steps: [`Cada elemento: a<sub>ij</sub> + b<sub>ij</sub>`, `= ${matH(S)}`] }; }
    if (L === 2) { const k = R.nz(-4, 5), P = randMat(R, 2, 3, 6); const S = P.map(r => r.map(v => k * v)); return { html: `${fmtN(k)} · ${matH(P)} = ?`, ans: A.mat(S), hint: `Multiplique todos os elementos por ${fmtN(k)}.`, steps: [`= ${matH(S)}`] }; }
    let P, Q;
    if (L === 3) { P = randMat(R, 2, 2, 5); Q = randMat(R, 2, 2, 5); }
    else if (L === 4) { P = randMat(R, 2, 3, 4); Q = randMat(R, 3, 2, 4); }
    else { let a, b, c, d; do { a = R.i(-4, 4); b = R.i(-4, 4); c = R.i(-4, 4); d = R.i(-4, 4); } while (a * d - b * c !== 1 && a * d - b * c !== -1); const det = a * d - b * c; const inv = [[d * det, -b * det], [-c * det, a * det]];
      return { html: `Calcule a inversa de ${matH([[a, b], [c, d]])}`, ans: A.mat(inv), hint: 'Para 2×2: troque a e d de lugar, troque o sinal de b e c, divida pelo determinante.', steps: [`det = ${fmtN(a)}·${par(d)} − ${par(b)}·${par(c)} = ${fmtN(det)}`, `A⁻¹ = ${frac(1, fmtN(det))}·${matH([[d, -b], [-c, a]])} = ${matH(inv)}`] }; }
    const S = P.map(r => Q[0].map((_, j) => r.reduce((s, v, k) => s + v * Q[k][j], 0)));
    return { html: `${matH(P)} · ${matH(Q)} = ?`, ans: A.mat(S), hint: 'Linha da 1ª × coluna da 2ª, somando os produtos.', steps: [`c<sub>11</sub> = ${P[0].map((v, k) => `${par(v)}·${par(Q[k][0])}`).join(' + ')} = ${fmtN(S[0][0])}`, `Repita para cada posição: ${matH(S)}`] };
  } });

topic({ id: 'determ', mod: 'm4', title: 'Determinantes 2×2 e 3×3',
  lesson: `<p class="rule">2×2: ${detH([['a', 'b'], ['c', 'd']])} = a·d − b·c (diagonal principal menos secundária).</p>
  <p><b>3×3 (Sarrus)</b>: repita as duas primeiras colunas à direita; some os produtos das 3 diagonais "descendo" e subtraia os das 3 "subindo".</p>
  <p>Determinante 0 → matriz sem inversa; o sistema associado não tem solução única.</p>
  <p class="ex">${detH([[2, 3], [1, 4]])} = 2·4 − 3·1 = 5</p>`,
  gen(L, R) {
    if (L <= 2) { const M = randMat(R, 2, 2, L === 1 ? 6 : 12); const d = M[0][0] * M[1][1] - M[0][1] * M[1][0]; return { html: `${detH(M)} = ?`, ans: A.num(d), hint: 'Principal (↘) menos secundária (↗).', steps: [`${par(M[0][0])}·${par(M[1][1])} − ${par(M[0][1])}·${par(M[1][0])}`, `= ${fmtN(M[0][0] * M[1][1])} − ${par(M[0][1] * M[1][0])} = <b>${fmtN(d)}</b>`] }; }
    if (L <= 4) { const M = randMat(R, 3, 3, L === 3 ? 3 : 5); const [[a, b, c], [d, e, f], [g, h, i]] = M; const p = a * e * i + b * f * g + c * d * h, s = c * e * g + a * f * h + b * d * i;
      return { html: `${detH(M)} = ?`, ans: A.num(p - s), hint: 'Sarrus: repita as 2 primeiras colunas.', steps: [`Descendo: ${par(a)}·${par(e)}·${par(i)} + ${par(b)}·${par(f)}·${par(g)} + ${par(c)}·${par(d)}·${par(h)} = ${fmtN(p)}`, `Subindo: ${par(c)}·${par(e)}·${par(g)} + ${par(a)}·${par(f)}·${par(h)} + ${par(b)}·${par(d)}·${par(i)} = ${fmtN(s)}`, `det = ${fmtN(p)} − ${par(s)} = <b>${fmtN(p - s)}</b>`] }; }
    const a = R.nz(-5, 5), b = R.nz(-6, 6), d = R.nz(-6, 6); const k = new Fr(b * R.nz(-3, 3), 1); const c = k.v; // det = a·k' ... montamos: |a b; c k| = 0 → k = b·c/a
    const kk = new Fr(b * c, a);
    return { html: `Para qual valor de k o determinante ${detH([[a, b], [c, 'k']])} vale 0?`, ans: { ...A.frac(kk, 'k ='), simp: true }, hint: 'Escreva a·k − b·c = 0 e isole k.', steps: [`${fmtN(a)}·k − ${par(b)}·${par(c)} = 0`, `k = ${frac(fmtN(b * c), fmtN(a))} = <b>${kk.html()}</b>`] };
  } });

topic({ id: 'vetor', mod: 'm4', title: 'Vetores: soma, módulo e produto escalar',
  lesson: `<p>Vetor = seta com <b>direção, sentido e tamanho</b>. Em coordenadas: u = (x, y) ou (x, y, z).</p>
  <ul><li>Soma: (a, b) + (c, d) = (a + c, b + d)</li><li>Módulo (tamanho): |u| = ${sqrtH('x² + y²')} (Pitágoras)</li><li><b>Produto escalar</b>: u·v = x₁x₂ + y₁y₂ (+ z₁z₂). É um número!</li></ul>
  <p class="rule">u·v = |u||v|cos θ. Se u·v = 0, os vetores são <b>perpendiculares</b>.</p>
  <p class="ex">u = (3, 4): |u| = √(9 + 16) = 5.</p>`,
  gen(L, R) {
    if (L === 1) { const u = [R.i(-9, 9), R.i(-9, 9)], v = [R.i(-9, 9), R.i(-9, 9)], k = R.nz(-3, 3); return { html: `u = (${u.map(fmtN)}) e v = (${v.map(fmtN)}). Calcule u + ${fmtN(k)}v.`, ans: A.fields([{ lab: 'x =', v: u[0] + k * v[0] }, { lab: 'y =', v: u[1] + k * v[1] }]), hint: 'Multiplique v pelo número e some coordenada a coordenada.', steps: [`${fmtN(k)}v = (${fmtN(k * v[0])}, ${fmtN(k * v[1])})`, `u + ${fmtN(k)}v = (<b>${fmtN(u[0] + k * v[0])}</b>, <b>${fmtN(u[1] + k * v[1])}</b>)`] }; }
    if (L === 2) { const [p, q, r] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]); const sx = R.sign(), sy = R.sign(); return { html: `Calcule o módulo de u = (${fmtN(sx * p)}, ${fmtN(sy * q)})`, ans: A.num(r, '|u| ='), hint: '|u| = √(x² + y²).', steps: [`√(${p * p} + ${q * q}) = √${r * r} = <b>${r}</b>`] }; }
    if (L === 3) { const u = [R.i(-6, 6), R.i(-6, 6)], v = [R.i(-6, 6), R.i(-6, 6)]; const d = u[0] * v[0] + u[1] * v[1]; return { html: `u = (${u.map(fmtN)}), v = (${v.map(fmtN)}). Calcule u·v.`, ans: A.num(d, 'u·v ='), hint: 'Multiplique x com x, y com y, e some.', steps: [`${par(u[0])}·${par(v[0])} + ${par(u[1])}·${par(v[1])} = <b>${fmtN(d)}</b>`] }; }
    if (L === 4) { const u = [R.i(-4, 4), R.i(-4, 4), R.i(-4, 4)]; const n2 = u.reduce((s, x) => s + x * x, 0); return { html: `Calcule |u| para u = (${u.map(fmtN)}) &nbsp;(pode digitar <code>sqrt(...)</code>)`, ans: A.num(Math.sqrt(n2), '|u| ='), hint: 'Em 3D: √(x² + y² + z²).', steps: [`√(${u.map(x => x * x).join(' + ')}) = <b>√${n2}</b> ≈ ${fmtN(Math.round(Math.sqrt(n2) * 1000) / 1000)}`] }; }
    const a = R.nz(-5, 5), b = R.nz(-5, 5), c = R.nz(-5, 5); const k = new Fr(-a * c, b);
    return { html: `Para qual k os vetores u = (${fmtN(a)}, ${fmtN(b)}) e v = (${fmtN(c)}, k) são perpendiculares?`, ans: { ...A.frac(k, 'k ='), simp: true }, hint: 'Perpendiculares ⇔ u·v = 0.', steps: [`${fmtN(a)}·${par(c)} + ${fmtN(b)}·k = 0`, `k = ${frac(fmtN(-a * c), fmtN(b))} = <b>${k.html()}</b>`] };
  } });

topic({ id: 'geoan', mod: 'm4', title: 'Geometria analítica: distância, ponto médio, circunferência',
  lesson: `<ul><li>Distância: d = ${sqrtH('(x₂ − x₁)² + (y₂ − y₁)²')}</li><li>Ponto médio: M = (${frac('x₁ + x₂', 2)}, ${frac('y₁ + y₂', 2)})</li><li>Inclinação: m = ${frac('Δy', 'Δx')}</li>
  <li>Distância ponto–reta ax + by + c = 0: d = ${frac('|a·x₀ + b·y₀ + c|', sqrtH('a² + b²'))}</li><li>Circunferência: (x − x<sub>c</sub>)² + (y − y<sub>c</sub>)² = r²</li></ul>
  <p class="ex">x² + y² − 4x + 6y − 12 = 0 → complete quadrados: (x − 2)² + (y + 3)² = 25 → centro (2, −3), r = 5.</p>`,
  gen(L, R) {
    const x1 = R.i(-6, 6), y1 = R.i(-6, 6);
    if (L === 1) { const [p, q, r] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [4, 3, 5]]); const x2 = x1 + R.sign() * p, y2 = y1 + R.sign() * q; return { html: `Distância entre A(${fmtN(x1)}, ${fmtN(y1)}) e B(${fmtN(x2)}, ${fmtN(y2)})`, ans: A.num(r, 'd ='), hint: 'Δx² + Δy², depois raiz.', steps: [`Δx = ${fmtN(x2 - x1)}, Δy = ${fmtN(y2 - y1)}`, `d = √(${p * p} + ${q * q}) = <b>${r}</b>`] }; }
    if (L === 2) { const x2 = R.i(-6, 6), y2 = R.i(-6, 6); return { html: `Ponto médio de A(${fmtN(x1)}, ${fmtN(y1)}) e B(${fmtN(x2)}, ${fmtN(y2)})`, ans: A.fields([{ lab: 'x<sub>M</sub> =', v: (x1 + x2) / 2 }, { lab: 'y<sub>M</sub> =', v: (y1 + y2) / 2 }]), hint: 'Média das coordenadas.', steps: [`x = ${frac(`${fmtN(x1)} + ${par(x2)}`, 2)} = <b>${fmtN((x1 + x2) / 2)}</b>`, `y = ${frac(`${fmtN(y1)} + ${par(y2)}`, 2)} = <b>${fmtN((y1 + y2) / 2)}</b>`] }; }
    if (L === 3) { let x2; do { x2 = R.i(-6, 6); } while (x2 === x1); const y2 = R.i(-6, 6); const m = new Fr(y2 - y1, x2 - x1); return { html: `Inclinação da reta por A(${fmtN(x1)}, ${fmtN(y1)}) e B(${fmtN(x2)}, ${fmtN(y2)})`, ans: { ...A.frac(m, 'm ='), simp: true }, hint: 'm = Δy/Δx.', steps: [`m = ${frac(fmtN(y2 - y1), fmtN(x2 - x1))} = <b>${m.html()}</b>`] }; }
    if (L === 4) { const [a, b] = R.pick([[3, 4], [4, 3], [6, 8], [5, 12], [0, 1], [1, 0]]); const sa = R.sign(); const c = R.i(-10, 10); const num = Math.abs(sa * a * x1 + b * y1 + c); const den = Math.hypot(a, b);
      return { html: `Distância do ponto P(${fmtN(x1)}, ${fmtN(y1)}) à reta ${polyH({ 1: sa * a }, 'x')}${b ? ' + ' + polyH({ 1: b }, 'y') : ''} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = 0`, ans: A.num(num / den, 'd ='), hint: 'd = |a·x₀ + b·y₀ + c| / √(a² + b²).', steps: [`|${fmtN(sa * a)}·${par(x1)} + ${b}·${par(y1)} + ${par(c)}| = ${num}`, `√(${a * a} + ${b * b}) = ${den}`, `d = ${frac(num, den)} = <b>${fmtN(num / den)}</b>`] }; }
    const xc = R.i(-5, 5), yc = R.i(-5, 5), r = R.i(1, 7); const D = -2 * xc, E = -2 * yc, F = xc * xc + yc * yc - r * r;
    return { html: `Centro e raio de x² + y² ${D < 0 ? '−' : '+'} ${Math.abs(D)}x ${E < 0 ? '−' : '+'} ${Math.abs(E)}y ${F < 0 ? '−' : '+'} ${Math.abs(F)} = 0`, ans: A.fields([{ lab: 'x<sub>c</sub> =', v: xc }, { lab: 'y<sub>c</sub> =', v: yc }, { lab: 'r =', v: r }]), hint: 'x_c = −D/2, y_c = −E/2, r² = x_c² + y_c² − F.',
      steps: [`x<sub>c</sub> = −(${fmtN(D)})/2 = <b>${fmtN(xc)}</b>, y<sub>c</sub> = −(${fmtN(E)})/2 = <b>${fmtN(yc)}</b>`, `r² = ${xc * xc} + ${yc * yc} − ${par(F)} = ${r * r} → r = <b>${r}</b>`] };
  } });

// =================== MÓDULO 5 ===================
topic({ id: 'lim1', mod: 'm5', title: 'Limites: ideia e substituição direta',
  lesson: `<p>lim<sub>x→a</sub> f(x) = L significa: quando x fica <b>cada vez mais perto</b> de a, f(x) fica cada vez mais perto de L.</p>
  <p class="rule">Se f é "bem comportada" em a (polinômio, ou fração com denominador ≠ 0), basta <b>substituir</b> x = a.</p>
  <p class="ex">lim<sub>x→2</sub> (x² + 3x) = 4 + 6 = 10.</p>
  <p>Se substituir der ${frac(0, 0)}, é uma <b>indeterminação</b> — próximo tópico!</p>`,
  gen(L, R) {
    const a = R.i(-4, 4);
    if (L <= 2) { const co = L === 1 ? { 1: R.nz(-6, 6), 0: R.i(-9, 9) } : { 2: R.nz(-3, 3), 1: R.i(-6, 6), 0: R.i(-9, 9) }; const v = Object.entries(co).reduce((s, [d, k]) => s + k * a ** d, 0);
      return { html: `lim<sub>x→${fmtN(a)}</sub> (${polyH(co)}) = ?`, ans: A.num(v), hint: 'Polinômio: substitua direto.', steps: [`Substituindo x = ${fmtN(a)}: <b>${fmtN(v)}</b>`] }; }
    const p = R.nz(-4, 4), q = R.i(-6, 6); let r, s; do { r = R.nz(-3, 3); s = R.i(-6, 6); } while (r * a + s === 0);
    const v = new Fr(p * a + q, r * a + s);
    if (L === 5) { const k = R.i(1, 3); return { html: `lim<sub>x→0</sub> ${frac(`${sup('e', k === 1 ? 'x' : k + 'x')} + cos(x)`, 'x + 1')} = ?`, ans: A.num(2), hint: 'e⁰ = 1, cos 0 = 1.', steps: ['Substituindo: (1 + 1)/(0 + 1) = <b>2</b>'] }; }
    return { html: `lim<sub>x→${fmtN(a)}</sub> ${frac(linH(p, q), linH(r, s))} = ?`, ans: { ...A.frac(v), simp: true }, hint: 'O denominador não zera: substitua.', steps: [`${frac(fmtN(p * a + q), fmtN(r * a + s))} = <b>${v.html()}</b>`] };
  } });

topic({ id: 'lim00', mod: 'm5', title: 'Limites 0/0: fatorar e simplificar',
  lesson: `<p>Quando a substituição dá ${frac(0, 0)}, existe um fator (x − a) "escondido" em cima e embaixo. <b>Fatore e cancele</b>, depois substitua.</p>
  <p class="ex">lim<sub>x→3</sub> ${frac('x² − 9', 'x − 3')} = lim ${frac('(x − 3)(x + 3)', 'x − 3')} = lim (x + 3) = 6.</p>
  <p>Com raízes: multiplique pelo <b>conjugado</b>. Limite fundamental: lim<sub>x→0</sub> ${frac('sen x', 'x')} = 1, e daí lim ${frac('sen(kx)', 'mx')} = ${frac('k', 'm')}.</p>
  <p>Também vale a regra de L'Hôpital: derive em cima e embaixo separadamente.</p>`,
  gen(L, R) {
    const a = R.nz(-5, 5);
    if (L === 1) return { html: `lim<sub>x→${fmtN(a)}</sub> ${frac(polyH({ 2: 1, 0: -a * a }), linH(1, -a))} = ?`, ans: A.num(2 * a), hint: 'x² − a² = (x − a)(x + a).', steps: [`= lim (x ${a < 0 ? '−' : '+'} ${Math.abs(a)}) = ${fmtN(a)} + ${par(a)} = <b>${fmtN(2 * a)}</b>`] };
    if (L === 2) { const b = R.i(-6, 6); return { html: `lim<sub>x→${fmtN(a)}</sub> ${frac(polyH({ 2: 1, 1: -(a + b), 0: a * b }), linH(1, -a))} = ?`, ans: A.num(a - b), hint: `Um dos fatores do numerador é (x − ${fmtN(a)}).`, steps: [`Numerador = (x − ${par(a)})(x − ${par(b)})`, `Cancela: lim (x − ${par(b)}) = ${fmtN(a)} − ${par(b)} = <b>${fmtN(a - b)}</b>`] }; }
    if (L === 3) { let b, c; do { b = R.i(-5, 5); c = R.i(-5, 5); } while (b === a || c === a || c === b); const v = new Fr(a - b, a - c);
      return { html: `lim<sub>x→${fmtN(a)}</sub> ${frac(polyH({ 2: 1, 1: -(a + b), 0: a * b }), polyH({ 2: 1, 1: -(a + c), 0: a * c }))} = ?`, ans: { ...A.frac(v), simp: true }, hint: 'Fatore os dois: os dois têm (x − a).', steps: [`= lim ${frac(`(x − ${par(a)})(x − ${par(b)})`, `(x − ${par(a)})(x − ${par(c)})`)} = ${frac(`${fmtN(a)} − ${par(b)}`, `${fmtN(a)} − ${par(c)}`)}`, `= <b>${v.html()}</b>`] }; }
    if (L === 4) { const r = R.i(1, 6); const sq = r * r; return { html: `lim<sub>x→${sq}</sub> ${frac(`√x − ${r}`, `x − ${sq}`)} = ?`, ans: { ...A.frac(new Fr(1, 2 * r)), simp: true }, hint: 'Multiplique em cima e embaixo pelo conjugado (√x + r).', steps: [`${frac(`(√x − ${r})(√x + ${r})`, `(x − ${sq})(√x + ${r})`)} = ${frac(1, `√x + ${r}`)}`, `= ${frac(1, `${r} + ${r}`)} = <b>${frac(1, 2 * r)}</b>`] }; }
    const k = R.i(1, 9), m = R.i(1, 9); const v = new Fr(k, m);
    return { html: `lim<sub>x→0</sub> ${frac(`sen(${k}x)`, `${m}x`)} = ?`, ans: { ...A.frac(v), simp: true }, hint: 'Use lim sen(u)/u = 1 com u = kx.', steps: [`${frac(`sen(${k}x)`, `${m}x`)} = ${frac(k, m)}·${frac(`sen(${k}x)`, `${k}x`)}`, `→ ${frac(k, m)}·1 = <b>${v.html()}</b>`] };
  } });

topic({ id: 'liminf', mod: 'm5', title: 'Limites no infinito',
  lesson: `<p>Quando x → ∞, numa fração de polinômios só importam os termos de <b>maior grau</b>.</p>
  <ul><li>grau de cima = grau de baixo → limite = razão dos coeficientes líderes</li><li>grau de cima &lt; de baixo → 0</li><li>grau de cima &gt; de baixo → ±∞</li></ul>
  <p class="ex">lim ${frac('3x² + 1', '5x² − x')} = ${frac(3, 5)}.</p>
  <p>Limite famoso: lim<sub>x→∞</sub> (1 + ${frac('k', 'x')})<sup>x</sup> = ${sup('e', 'k')}.</p>`,
  gen(L, R) {
    const p = R.nz(-9, 9), q = R.nz(-9, 9);
    if (L === 1) { const n = R.i(1, 4); const v = new Fr(p, q); return { html: `lim<sub>x→∞</sub> ${frac(polyH({ [n]: p, 0: R.i(-9, 9) }), polyH({ [n]: q, 1: R.i(-5, 5) }))} = ?`, ans: { ...A.frac(v), simp: true }, hint: 'Mesmo grau: divida os coeficientes líderes.', steps: [`Graus iguais → ${frac(fmtN(p), fmtN(q))} = <b>${v.html()}</b>`] }; }
    if (L === 2) return { html: `lim<sub>x→∞</sub> ${frac(polyH({ 1: p, 0: R.i(-9, 9) }), polyH({ 2: Math.abs(q), 0: R.i(1, 9) }))} = ?`, ans: A.num(0), hint: 'Compare os graus.', steps: ['Grau de cima (1) &lt; grau de baixo (2) → <b>0</b>'] };
    if (L === 3) { const s = Math.sign(p) * Math.sign(q); return { html: `lim<sub>x→∞</sub> ${frac(polyH({ 3: p, 1: 1 }), polyH({ 2: q, 0: 4 }))} = ?`, ans: A.choice(R, ['+∞', '−∞', '0', new Fr(p, q).html()], s > 0 ? 0 : 1), hint: 'Grau maior em cima → infinito; o sinal vem dos coeficientes líderes.', steps: [`≈ ${frac(fmtN(p) + 'x³', fmtN(q) + 'x²')} = ${frac(fmtN(p), fmtN(q))}·x → <b>${s > 0 ? '+∞' : '−∞'}</b>`] }; }
    if (L === 4) { const k = R.i(1, 5); return { html: `lim<sub>x→∞</sub> (1 + ${frac(k, 'x')})<sup>x</sup> = ? &nbsp;(digite como <code>e^${k}</code>)`, ans: A.num(Math.exp(k)), hint: 'Limite fundamental exponencial.', steps: [`= <b>${sup('e', k)}</b>`] }; }
    const a = R.nz(-8, 8); return { html: `lim<sub>x→∞</sub> (√(x² ${a < 0 ? '−' : '+'} ${Math.abs(a)}x) − x) = ?`, ans: { ...A.frac(new Fr(a, 2)), simp: true }, hint: 'Multiplique pelo conjugado (√(x² + ax) + x).', steps: [`= ${frac(`${fmtN(a)}x`, `√(x² + ${fmtN(a)}x) + x`)}`, `Divida tudo por x: ${frac(fmtN(a), '√(1 + a/x) + 1')} → ${frac(fmtN(a), 2)} = <b>${new Fr(a, 2).html()}</b>`] };
  } });

// ---- auxiliares de derivada/integral ----
const xp = d => d === 0 ? '1' : d === 1 ? 'x' : sup('x', d);
// soma de termos [coef, texto]: [[3, eˣ], [-2, 'sen x']] → 3·eˣ − 2·sen x
const sumH = ts => ts.filter(([c]) => c !== 0).map(([c, s], k) => { const a = Math.abs(c); const body = s === '' ? fmtN(a) : (a === 1 ? '' : fmtN(a) + (/^[x<(√]/.test(s) ? '' : '·')) + s; return k === 0 ? (c < 0 ? '−' : '') + body : (c < 0 ? ' − ' : ' + ') + body; }).join('') || '0';
const EX = sup('e', 'x');
const byId = id => TOPICS.find(t => t.id === id);

topic({ id: 'der-ideia', mod: 'm5', title: 'Derivada: a ideia (inclinação e taxa de variação)',
  lesson: `<div class="kid-box"><b>👶 Explicação do zero (como para 7 anos):</b><br>
  <b>Derivada</b> é só um nome chique para: <b>"o quanto alguma coisa está mudando agora?"</b>.<br>
  • Se uma rampa é bem empinada, ela tem derivada <b>grande</b>.<br>
  • Se o chão é reto e plano (constante), não sobe nem desce: a derivada é <b>0</b>!<br>
  • Num carro, o velocímetro mostra a <b>derivada</b> da distância (quantos km mudam por hora).</div>
  <p>Antes das regras, entenda <b>o que</b> a derivada calcula: <b>quanto y muda quando x anda 1</b> — a inclinação.</p>
  <p class="rule">Inclinação entre dois pontos: m = ${frac('Δy', 'Δx')} = ${frac('y₂ − y₁', 'x₂ − x₁')}</p>
  <p>Numa reta a inclinação é sempre a mesma. Numa curva ela muda de ponto para ponto. A <b>derivada f'(a)</b> é a inclinação da curva <b>exatamente no ponto a</b>: pegamos um segundo ponto a + h e aproximamos até ele "colar" no primeiro (h → 0).</p>
  <p class="rule">f'(a) = lim<sub>h→0</sub> ${frac('f(a + h) − f(a)', 'h')}</p>
  <p class="ex">f(x) = x² em a = 3: ${frac('(3 + h)² − 9', 'h')} = ${frac('6h + h²', 'h')} = 6 + h → com h → 0, f'(3) = <b>6</b>.</p>
  <p>Na engenharia, derivada = <b>taxa de variação</b>: velocidade é a derivada da posição; corrente i é a derivada da carga q.</p>`,
  gen(L, R) {
    if (L === 1) { const x1 = R.i(-5, 4), dx = R.i(1, 5), m = R.nz(-4, 4), y1 = R.i(-6, 6); const x2 = x1 + dx, y2 = y1 + m * dx;
      return { html: `Qual a inclinação da reta que passa por (${fmtN(x1)}, ${fmtN(y1)}) e (${fmtN(x2)}, ${fmtN(y2)})?`, ans: A.num(m, 'm ='), hint: 'm = (y₂ − y₁) ÷ (x₂ − x₁): quanto subiu dividido por quanto andou.', steps: [`Δy = ${fmtN(y2)} − ${par(y1)} = ${fmtN(y2 - y1)}`, `Δx = ${fmtN(x2)} − ${par(x1)} = ${fmtN(dx)}`, `m = ${frac(fmtN(y2 - y1), fmtN(dx))} = <b>${fmtN(m)}</b>`] }; }
    if (L === 2) { const k = R.nz(-3, 3), a = R.i(-3, 2), b = a + R.i(1, 3); const fa = k * a * a, fb = k * b * b, v = k * (a + b);
      return { html: `f(x) = ${polyH({ 2: k })}. Qual a <b>taxa média de variação</b> de f entre x = ${fmtN(a)} e x = ${fmtN(b)}?`, ans: A.num(v, 'taxa ='), hint: 'Taxa média = [f(b) − f(a)] ÷ (b − a). Calcule f nos dois pontos primeiro.', steps: [`f(${fmtN(b)}) = ${fmtN(fb)} e f(${fmtN(a)}) = ${fmtN(fa)}`, `Taxa = ${frac(`${fmtN(fb)} − ${par(fa)}`, `${fmtN(b)} − ${par(a)}`)} = ${frac(fmtN(fb - fa), fmtN(b - a))} = <b>${fmtN(v)}</b>`] }; }
    if (L === 3) { if (R.f() < 0.35) { const c = R.nz(-20, 20); return { html: `f(x) = ${fmtN(c)} (uma constante). Quanto vale f'(x)?`, ans: A.num(0, "f'(x) ="), hint: 'O gráfico de uma constante é uma reta horizontal. Qual a inclinação de uma reta deitada?', steps: ['f não muda quando x muda: Δy = 0', `Inclinação = 0 → f'(x) = <b>0</b>`] }; }
      const m = R.nz(-9, 9), q = R.i(-9, 9); return { html: `f(x) = ${linH(m, q)} (uma reta). Quanto vale f'(x)?`, ans: A.num(m, "f'(x) ="), hint: 'Numa reta y = mx + q, a inclinação é o número que multiplica o x.', steps: [`Reta y = mx + q com m = ${fmtN(m)} e q = ${fmtN(q)}`, 'A inclinação de uma reta é igual em todo ponto', `f'(x) = m = <b>${fmtN(m)}</b> (o q some: ele só sobe ou desce a reta)`] }; }
    if (L === 4) { const k = R.nz(-3, 3), b = R.i(-4, 4), a = R.i(-3, 3); const v = 2 * k * a + b;
      return { html: `Use a definição f'(a) = lim<sub>h→0</sub> ${frac('f(a + h) − f(a)', 'h')} para f(x) = ${polyH({ 2: k, 1: b })} em a = ${fmtN(a)}.`, ans: A.num(v, `f'(${fmtN(a)}) =`), hint: `Escreva f(${fmtN(a)} + h), desenvolva o quadrado, subtraia f(${fmtN(a)}) e divida tudo por h. O que sobrar com h some no limite.`, steps: [`f(${fmtN(a)} + h) − f(${fmtN(a)}) = ${polyH({ 2: k, 1: v }, 'h')}`, `Dividindo por h: ${polyH({ 1: k, 0: v }, 'h')}`, `Com h → 0, o termo com h vira 0: f'(${fmtN(a)}) = <b>${fmtN(v)}</b>`] }; }
    const a = R.i(1, 5), b = R.i(-5, 5), c = R.i(0, 20), t0 = R.i(1, 4); const v = 2 * a * t0 + b;
    return { html: `Um carrinho tem posição s(t) = ${polyH({ 2: a, 1: b, 0: c }, 't')} (metros, t em segundos). Qual a <b>velocidade</b> em t = ${t0} s?`, ans: A.num(v, 'v ='), hint: `Velocidade = derivada da posição. Pelo nível 4: (at² + bt + c)' = 2at + b.`, steps: [`v(t) = s'(t) = ${polyH({ 1: 2 * a, 0: b }, 't')}`, `v(${t0}) = ${fmtN(2 * a)}·${t0} + ${par(b)} = <b>${fmtN(v)} m/s</b>`] };
  } });

topic({ id: 'der-basicas', mod: 'm5', title: 'Derivadas básicas: constante, x e xⁿ (para decorar)',
  lesson: `<div class="kid-box"><b>👶 Explicação do zero (como para 7 anos):</b><br>
  Para derivar <b>xⁿ</b> (tipo x³), pense numa escadinha:<br>
  1) O número lá de cima (3) <b>desce</b> para a frente multiplicando.<br>
  2) Lá em cima, você <b>tira 1</b> dele (3 − 1 = 2).<br>
  Pronto! x³ vira <b>3x²</b>. E número sozinho (como 5) não muda nada, então vira <b>0</b>!</div>
  <p>Fazer o limite toda vez dá trabalho. Por isso existem <b>regras prontas</b>, que saem da definição e você <b>decora</b>:</p>
  <table class="tb"><tr><th>função</th><th>derivada</th><th>por quê</th></tr>
  <tr><td>c (constante)</td><td>0</td><td>não varia: reta deitada</td></tr>
  <tr><td>x</td><td>1</td><td>reta y = x sobe 1 a cada 1</td></tr>
  <tr><td>k·x</td><td>k</td><td>inclinação da reta</td></tr>
  <tr><td>${sup('x', 'n')}</td><td>n·${sup('x', 'n−1')}</td><td>regra da potência</td></tr>
  <tr><td>c·${sup('x', 'n')}</td><td>c·n·${sup('x', 'n−1')}</td><td>o número da frente fica</td></tr></table>
  <p class="rule">Frase para decorar: <b>"desce o expoente multiplicando e tira 1 do expoente"</b>.</p>
  <p class="ex">(${sup('x', 5)})' = 5${sup('x', 4)} &nbsp; (3${sup('x', 4)})' = 3·4${sup('x', 3)} = 12${sup('x', 3)}</p>
  <p>Raiz e fração viram potência <b>antes</b> de derivar: ${frac(1, sup('x', 2))} = ${sup('x', '−2')}, &nbsp; √x = ${sup('x', '1/2')}.</p>
  <p>Digite como <code>12x^3</code>, <code>-2x^(-3)</code> ou <code>1/(2sqrt(x))</code>.</p>`,
  gen(L, R) {
    if (L === 1) { const k = R.nz(-9, 9), c = R.i(-9, 9);
      if (R.f() < 0.3) return { html: `f(x) = ${fmtN(k * 3)}. Calcule f'(x).`, ans: A.expr('0', "f'(x) ="), hint: 'Constante não varia: derivada 0.', steps: ['Constante → derivada <b>0</b>'] };
      return { html: `f(x) = ${linH(k, c)}. Calcule f'(x).`, ans: A.expr(String(k), "f'(x) ="), hint: 'Derive cada parte: (k·x)\' = k e (constante)\' = 0.', steps: [`(${polyH({ 1: k })})' = ${fmtN(k)}`, c ? `(${fmtN(c)})' = 0` : 'Não há constante', `f'(x) = <b>${fmtN(k)}</b>`] }; }
    if (L === 2) { const n = R.i(2, 7); return { html: `f(x) = ${sup('x', n)}. Calcule f'(x).`, ans: A.expr(`${n}*x^${n - 1}`, "f'(x) ="), hint: 'Desce o expoente multiplicando e tira 1 do expoente.', steps: [`Desce o ${n}: ${n}·x<sup>${n} − 1</sup>`, `f'(x) = <b>${n}${xp(n - 1)}</b>`] }; }
    if (L === 3) { const n = R.i(2, 6), c = R.pick([-7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]); return { html: `f(x) = ${polyH({ [n]: c })}. Calcule f'(x).`, ans: A.expr(`${c * n}*x^${n - 1}`, "f'(x) ="), hint: 'O número da frente fica esperando; derive só o xⁿ e multiplique.', steps: [`(${sup('x', n)})' = ${n}${xp(n - 1)}`, `${fmtN(c)}·${n}${xp(n - 1)} = <b>${polyH({ [n - 1]: c * n })}</b>`] }; }
    if (L === 4) { const n = R.i(1, 4), c = R.nz(-5, 5); return { html: `f(x) = ${frac(fmtN(c), xp(n))}. Calcule f'(x).`, ans: A.expr(`${-c * n}*x^(${-n - 1})`, "f'(x) ="), hint: `Primeiro reescreva como potência: ${fmtN(c)}x<sup>−${n}</sup>. Depois a regra de sempre.`, steps: [`f = ${fmtN(c)}${sup('x', '−' + n)} (x embaixo = expoente negativo)`, `Desce o −${n} e tira 1: ${fmtN(c)}·(−${n})${sup('x', `−${n} − 1`)}`, `f' = <b>${fmtN(-c * n)}${sup('x', '−' + (n + 1))}</b> = ${frac(fmtN(-c * n), xp(n + 1))}`] }; }
    const c = R.nz(-6, 6), k = R.pick([2, 3]); return { html: `f(x) = ${fmtN(c)}·${k === 2 ? '√x' : '∛x'}. Calcule f'(x).`, ans: A.expr(`${c}/${k}*x^(1/${k}-1)`, "f'(x) ="), hint: `Reescreva a raiz como potência: ${k === 2 ? '√x' : '∛x'} = x<sup>1/${k}</sup>.`, steps: [`f = ${fmtN(c)}${sup('x', `1/${k}`)}`, `Desce o ${frac(1, k)} e tira 1: ${frac(1, k)} − 1 = −${frac(k - 1, k)}`, `f' = <b>${new Fr(c, k).html()}${sup('x', `−${k - 1}/${k}`)}</b>`] };
  } });

topic({ id: 'der-pot', mod: 'm5', title: 'Derivadas de polinômios (termo a termo)',
  lesson: `<p>Uma soma se deriva <b>termo a termo</b>: derive cada pedaço separado com as regras básicas e junte.</p>
  <p class="rule">(f + g)' = f' + g' &nbsp;&nbsp; (c·f)' = c·f' &nbsp;&nbsp; (${sup('x', 'n')})' = n·${sup('x', 'n−1')} &nbsp;&nbsp; (c)' = 0</p>
  <p class="ex">(4x³ − 2x + 7)' = 12x² − 2 + 0 = 12x² − 2.</p>
  <ol><li>Separe os termos pelos sinais + e −.</li><li>Termos com raiz ou x embaixo: reescreva como potência.</li><li>Derive um por um (constante some).</li><li>Junte, mantendo os sinais.</li></ol>
  <p>Digite como <code>12x^2-2</code> ou <code>-2x^(-3)</code>.</p>`,
  gen(L, R) {
    if (L <= 3) { const n = L === 1 ? 2 : L === 2 ? 3 : R.i(4, 5); const co = {}; for (let d = n; d >= 0; d--) co[d] = d === n ? R.nz(-6, 6) : R.i(-9, 9); const dc = {}; for (const d in co) if (d > 0) dc[d - 1] = co[d] * d;
      return { html: `f(x) = ${polyH(co)}. Calcule f'(x).`, ans: A.expr(polyT(dc), "f'(x) ="), hint: 'Derive cada termo separado: desça o expoente multiplicando e tire 1. Constante vira 0.', steps: [...Object.keys(co).filter(d => d > 0 && co[d]).sort((a, b) => b - a).map(d => `(${polyH({ [d]: co[d] })})' = ${fmtN(co[d])}·${d}${d - 1 > 0 ? '·' + xp(d - 1) : ''} = ${polyH({ [d - 1]: co[d] * d })}`), 'Constante → 0', `f'(x) = <b>${polyH(dc)}</b>`] }; }
    if (L === 4) { const a = R.nz(-4, 4), b = R.i(1, 6), c = R.i(1, 5) * 2;
      return { html: `f(x) = ${polyH({ 3: a })} + ${frac(b, 'x')} + ${c}√x. Calcule f'(x).`, ans: A.expr(`${3 * a}*x^2-${b}/x^2+${c / 2}/sqrt(x)`, "f'(x) ="), hint: `Reescreva antes: ${frac(b, 'x')} = ${b}${sup('x', '−1')} e √x = ${sup('x', '1/2')}.`, steps: [`f = ${polyH({ 3: a })} + ${b}${sup('x', '−1')} + ${c}${sup('x', '1/2')}`, `(${polyH({ 3: a })})' = ${polyH({ 2: 3 * a })}`, `(${b}${sup('x', '−1')})' = −${b}${sup('x', '−2')}`, `(${c}${sup('x', '1/2')})' = ${c / 2}${sup('x', '−1/2')}`, `f'(x) = <b>${polyH({ 2: 3 * a })} − ${frac(b, 'x²')} + ${frac(c / 2, '√x')}</b>`] }; }
    const co = { 3: R.nz(-3, 3), 2: R.i(-5, 5), 1: R.i(-6, 6), 0: R.i(-9, 9) }; const x0 = R.i(-3, 3); const v = 3 * co[3] * x0 * x0 + 2 * co[2] * x0 + co[1];
    return { html: `f(x) = ${polyH(co)}. Calcule f'(${fmtN(x0)}).`, ans: A.num(v, `f'(${fmtN(x0)}) =`), hint: 'Primeiro derive (fica uma fórmula com x), só depois troque x pelo número.', steps: [`f'(x) = ${polyH({ 2: 3 * co[3], 1: 2 * co[2], 0: co[1] })}`, `f'(${fmtN(x0)}) = <b>${fmtN(v)}</b>`] };
  } });

topic({ id: 'der-tab', mod: 'm5', title: 'Derivadas da tabela: eˣ, ln x, sen x, cos x',
  lesson: `<p>Além da potência, quatro funções aparecem em toda a engenharia. Suas derivadas são para <b>decorar</b>:</p>
  <table class="tb"><tr><th>f</th><th>f'</th><th>como lembrar</th></tr>
  <tr><td>${EX}</td><td>${EX}</td><td>a única que é derivada dela mesma</td></tr>
  <tr><td>ln x</td><td>${frac(1, 'x')}</td><td>"ln vira 1 sobre"</td></tr>
  <tr><td>sen x</td><td>cos x</td><td>sen → cos</td></tr>
  <tr><td>cos x</td><td>−sen x</td><td>cos → <b>menos</b> sen (o sinal troca)</td></tr></table>
  <p class="rule">Ciclo: sen → cos → −sen → −cos → sen (cada seta é uma derivada).</p>
  <p>Continua valendo: número da frente fica e soma é termo a termo. (5${EX} − 2cos x)' = 5${EX} + 2sen x.</p>
  <p>Digite: <code>5e^x</code>, <code>cos(x)</code>, <code>-sin(x)</code>, <code>3/x</code>.</p>`,
  gen(L, R) {
    if (L === 1) { const c = R.nz(-9, 9), d = R.i(-9, 9); return { html: `f(x) = ${sumH([[c, EX], [d, '']])}. Calcule f'(x).`, ans: A.expr(`${c}*exp(x)`, "f'(x) ="), hint: `(${EX})' = ${EX}. O número da frente fica; constante some.`, steps: [`(${EX})' = ${EX}`, `f'(x) = <b>${sumH([[c, EX]])}</b>`] }; }
    if (L === 2) { const a = R.nz(-9, 9); return R.f() < 0.5 ? { html: `f(x) = ${sumH([[a, 'sen x']])}. Calcule f'(x).`, ans: A.expr(`${a}*cos(x)`, "f'(x) ="), hint: 'sen → cos.', steps: ['(sen x)\' = cos x', `f'(x) = <b>${sumH([[a, 'cos x']])}</b>`] }
      : { html: `f(x) = ${sumH([[a, 'cos x']])}. Calcule f'(x).`, ans: A.expr(`${-a}*sin(x)`, "f'(x) ="), hint: 'cos → −sen (atenção ao sinal!).', steps: ['(cos x)\' = −sen x', `${fmtN(a)}·(−sen x) = <b>${sumH([[-a, 'sen x']])}</b>`] }; }
    if (L === 3) { const c = R.nz(-9, 9); return { html: `f(x) = ${sumH([[c, 'ln x']])}. Calcule f'(x).`, ans: A.expr(`${c}/x`, "f'(x) ="), hint: `(ln x)' = ${frac(1, 'x')}.`, steps: [`(ln x)' = ${frac(1, 'x')}`, `f'(x) = ${fmtN(c)}·${frac(1, 'x')} = <b>${frac(fmtN(c), 'x')}</b>`] }; }
    if (L === 4) { const a = R.nz(-6, 6), b = R.nz(-6, 6), c = R.nz(-6, 6); return { html: `f(x) = ${sumH([[a, EX], [b, 'sen x'], [c, 'cos x']])}. Calcule f'(x).`, ans: A.expr(`${a}*exp(x)+${b}*cos(x)-${c}*sin(x)`, "f'(x) ="), hint: 'Termo a termo, cada um pela tabela.', steps: [`(${sumH([[a, EX]])})' = ${sumH([[a, EX]])}`, `(${sumH([[b, 'sen x']])})' = ${sumH([[b, 'cos x']])}`, `(${sumH([[c, 'cos x']])})' = ${sumH([[-c, 'sen x']])}`, `f'(x) = <b>${sumH([[a, EX], [b, 'cos x'], [-c, 'sen x']])}</b>`] }; }
    const n = R.i(2, 4), a = R.nz(-4, 4), b = R.nz(-6, 6), c = R.nz(-6, 6);
    return { html: `f(x) = ${sumH([[a, xp(n)], [b, 'ln x'], [c, 'sen x']])}. Calcule f'(x).`, ans: A.expr(`${a * n}*x^${n - 1}+${b}/x+${c}*cos(x)`, "f'(x) ="), hint: 'Potência + tabela, termo a termo.', steps: [`(${sumH([[a, xp(n)]])})' = ${polyH({ [n - 1]: a * n })}`, `(${sumH([[b, 'ln x']])})' = ${frac(fmtN(b), 'x')}`, `(${sumH([[c, 'sen x']])})' = ${sumH([[c, 'cos x']])}`, `f'(x) = <b>${polyH({ [n - 1]: a * n })} ${b < 0 ? '−' : '+'} ${frac(Math.abs(b), 'x')} ${c < 0 ? '−' : '+'} ${sumH([[Math.abs(c), 'cos x']])}</b>`] };
  } });

topic({ id: 'der-prod', mod: 'm5', title: 'Derivadas: produto e quociente',
  lesson: `<p class="rule">Produto: (u·v)' = u'·v + u·v' &nbsp;&nbsp; Quociente: (${frac('u', 'v')})' = ${frac("u'·v − u·v'", 'v²')}</p>
  <p>Monte sempre o quadrinho: u = ..., u' = ..., v = ..., v' = ... e depois aplique a fórmula.</p>
  <p class="ex">(x²·(3x + 1))' = 2x(3x + 1) + x²·3 = 9x² + 2x.</p>
  <p>Você pode digitar a resposta sem simplificar — o app confere o valor da expressão.</p>`,
  gen(L, R) {
    const a = R.nz(-4, 4), b = R.i(-6, 6), c = R.nz(-4, 4), d = R.i(-6, 6);
    if (L <= 3) { const uH = L === 1 ? 'x' : L === 2 ? sup('x', 2) : `(${polyH({ 2: 1, 0: b })})`, uT = L === 1 ? 'x' : L === 2 ? 'x^2' : `(x^2+(${b}))`, duH = L === 1 ? '1' : '2x', duT = L === 1 ? '1' : '2*x';
      const vH = `(${linH(c, d)})`, vT = `(${c}*x+(${d}))`;
      return { html: `Derive: f(x) = ${uH}·${vH}`, ans: A.expr(`${duT}*${vT}+${uT}*${c}`, "f'(x) ="), hint: "u' v + u v'.", steps: [`u = ${uH}, u' = ${duH}; v = ${vH}, v' = ${fmtN(c)}`, `f' = ${duH}·${vH} + ${uH}·${fmtN(c)}`, 'Distribua e junte os termos semelhantes (opcional).'] }; }
    const uT = `(${a}*x+(${b}))`, vT = `(${c}*x+(${d}))`;
    if (L === 4) return { html: `Derive: f(x) = ${frac(linH(a, b), linH(c, d))}`, ans: A.expr(`(${a}*${vT}-${uT}*${c})/${vT}^2`, "f'(x) ="), hint: "(u'v − uv')/v².", steps: [`u' = ${fmtN(a)}, v' = ${fmtN(c)}`, `f' = ${frac(`${fmtN(a)}(${linH(c, d)}) − (${linH(a, b)})·${par(c)}`, `(${linH(c, d)})²`)}`, `= <b>${frac(fmtN(a * d - b * c), `(${linH(c, d)})²`)}</b>`] };
    return { html: `Derive: f(x) = ${frac(sup('x', 2), linH(c, d))}`, ans: A.expr(`(2*x*${vT}-x^2*${c})/${vT}^2`, "f'(x) ="), hint: "u = x², v = cx + d.", steps: [`f' = ${frac(`2x(${linH(c, d)}) − x²·${par(c)}`, `(${linH(c, d)})²`)} = ${frac(polyH({ 2: c, 1: 2 * d }), `(${linH(c, d)})²`)}`] };
  } });

topic({ id: 'der-cadeia', mod: 'm5', title: 'Derivadas: regra da cadeia',
  lesson: `<p>Para função "dentro de função" f(g(x)): <b>derive a de fora</b> (mantendo a de dentro) e <b>multiplique pela derivada da de dentro</b>.</p>
  <p class="rule">[f(g(x))]' = f'(g(x))·g'(x)</p>
  <p class="ex">((3x + 1)⁵)' = 5(3x + 1)⁴·3 = 15(3x + 1)⁴. &nbsp; (sen(x²))' = cos(x²)·2x.</p>
  <p>(√u)' = ${frac("u'", '2√u')}, &nbsp; (${sup('e', 'u')})' = ${sup('e', 'u')}·u'.</p>`,
  gen(L, R) {
    const a = R.nz(-4, 4), b = R.i(-6, 6), n = R.i(2, 6), k = R.nz(-3, 3);
    if (L === 1) return { html: `Derive: f(x) = (${linH(a, b)})<sup>${n}</sup>`, ans: A.expr(`${n}*(${a}*x+(${b}))^${n - 1}*${a}`, "f'(x) ="), hint: `De fora: u<sup>${n}</sup>; de dentro: ${linH(a, b)}.`, steps: [`${n}(${linH(a, b)})<sup>${n - 1}</sup> · ${fmtN(a)}`, `= <b>${fmtN(n * a)}(${linH(a, b)})<sup>${n - 1}</sup></b>`] };
    if (L === 2) return { html: `Derive: f(x) = (${polyH({ 2: 1, 0: b })})<sup>${n}</sup>`, ans: A.expr(`${n}*(x^2+(${b}))^${n - 1}*2*x`, "f'(x) ="), hint: 'Derivada de dentro: 2x.', steps: [`${n}(${polyH({ 2: 1, 0: b })})<sup>${n - 1}</sup>·2x = <b>${2 * n}x(${polyH({ 2: 1, 0: b })})<sup>${n - 1}</sup></b>`] };
    if (L === 3) { const aa = Math.abs(a), bb = Math.abs(b) + 1; return { html: `Derive: f(x) = √(${linH(aa, bb)})`, ans: A.expr(`${aa}/(2*sqrt(${aa}*x+${bb}))`, "f'(x) ="), hint: "(√u)' = u'/(2√u).", steps: [`u = ${linH(aa, bb)}, u' = ${aa}`, `f' = <b>${frac(aa, `2√(${linH(aa, bb)})`)}</b>`] }; }
    if (L === 4) return { html: `Derive: f(x) = sen(${polyH({ 2: k })})`, ans: A.expr(`cos(${k}*x^2)*${2 * k}*x`, "f'(x) ="), hint: "(sen u)' = cos(u)·u'.", steps: [`u = ${polyH({ 2: k })}, u' = ${polyH({ 1: 2 * k })}`, `f' = <b>${polyH({ 1: 2 * k })}·cos(${polyH({ 2: k })})</b>`] };
    return { html: `Derive: f(x) = ${sup('e', polyH({ 2: k, 0: b }))}`, ans: A.expr(`exp(${k}*x^2+(${b}))*${2 * k}*x`, "f'(x) ="), hint: "(e^u)' = e^u·u'.", steps: [`u' = ${polyH({ 1: 2 * k })}`, `f' = <b>${polyH({ 1: 2 * k })}·${sup('e', polyH({ 2: k, 0: b }))}</b>`] };
  } });

topic({ id: 'der-trans', mod: 'm5', title: 'Derivadas: tabela com cadeia e produto juntos',
  lesson: `<table class="tb"><tr><th>f</th><th>f'</th></tr><tr><td>${sup('e', 'x')}</td><td>${sup('e', 'x')}</td></tr><tr><td>${sup('a', 'x')}</td><td>${sup('a', 'x')}·ln a</td></tr><tr><td>ln x</td><td>${frac(1, 'x')}</td></tr><tr><td>sen x</td><td>cos x</td></tr><tr><td>cos x</td><td>−sen x</td></tr><tr><td>tg x</td><td>sec²x</td></tr></table>
  <p>Combine com a cadeia: (${sup('e', 'kx')})' = k${sup('e', 'kx')}; (ln(kx))' = ${frac(1, 'x')}; (cos(kx))' = −k·sen(kx).</p>
  <p>Digite: <code>3e^(3x)</code>, <code>-2sin(2x)</code>, <code>1/x</code>, <code>ln(x)</code>.</p>`,
  gen(L, R) {
    const k = R.nz(-5, 5), c = R.nz(-4, 4);
    const opts = [
      () => ({ html: `f(x) = ${fmtN(c)}${sup('e', polyH({ 1: k }))}`, v: `${c * k}*exp(${k}*x)`, s: `${fmtN(c)}·${fmtN(k)}·${sup('e', polyH({ 1: k }))} = <b>${fmtN(c * k)}${sup('e', polyH({ 1: k }))}</b>` }),
      () => ({ html: `f(x) = ${fmtN(c)}·sen(${polyH({ 1: k })})`, v: `${c * k}*cos(${k}*x)`, s: `<b>${fmtN(c * k)}cos(${polyH({ 1: k })})</b>` }),
      () => ({ html: `f(x) = ${fmtN(c)}·cos(${polyH({ 1: k })})`, v: `${-c * k}*sin(${k}*x)`, s: `<b>${fmtN(-c * k)}sen(${polyH({ 1: k })})</b>` }),
      () => ({ html: `f(x) = ${fmtN(c)}·ln(${Math.abs(k)}x)`, v: `${c}/x`, s: `${fmtN(c)}·${frac(Math.abs(k), Math.abs(k) + 'x')} = <b>${frac(fmtN(c), 'x')}</b>` }),
      () => ({ html: `f(x) = x·${sup('e', 'x')}`, v: 'exp(x)+x*exp(x)', s: `Produto: 1·${sup('e', 'x')} + x·${sup('e', 'x')} = <b>${sup('e', 'x')}(1 + x)</b>` }),
      () => ({ html: `f(x) = ln(${polyH({ 2: 1, 0: Math.abs(c) })})`, v: `2*x/(x^2+${Math.abs(c)})`, s: `Cadeia: ${frac(1, 'u')}·u' = <b>${frac('2x', polyH({ 2: 1, 0: Math.abs(c) }))}</b>` }),
      () => ({ html: `f(x) = x²·sen(x)`, v: '2*x*sin(x)+x^2*cos(x)', s: '<b>2x·sen x + x²·cos x</b>' }),
      () => ({ html: `f(x) = tg(${polyH({ 1: k })})`, v: `${k}/cos(${k}*x)^2`, s: `<b>${fmtN(k)}sec²(${polyH({ 1: k })})</b>` }),
    ];
    const pool = L === 1 ? [0] : L === 2 ? [1, 2] : L === 3 ? [3, 5] : L === 4 ? [4, 6] : [0, 1, 2, 3, 4, 5, 6, 7];
    const q = opts[R.pick(pool)]();
    return { html: `Derive: ${q.html}`, ans: A.expr(q.v, "f'(x) ="), hint: 'Use a tabela da lição e a regra da cadeia/produto.', steps: [q.s] };
  } });

// treino misturado: escolher a regra antes de calcular
function mixTopic(o) {
  topic({ id: o.id, mod: 'm5', title: o.title, lesson: o.lesson,
    gen(L, R) {
      if (L === 1) { const [ex, k, why] = R.pick(o.examples); return { html: `${o.ask}<div class="prompt" style="margin-top:6px">${ex}</div>`, ans: A.choice(R, o.rules, k), hint: o.hint1, steps: [why, `Resposta: <b>${o.rules[k]}</b>`] }; }
      const [id, lv, name] = R.pick(o.pools[L]); const q = byId(id).gen(lv, R);
      return { ...q, html: `${q.html}<div class="small muted" style="margin-top:6px">Treino misturado: antes de calcular, decida qual ${o.word} usar.</div>`, hint: `${o.word[0].toUpperCase() + o.word.slice(1)}: <b>${name}</b>. ${q.hint}`, steps: [`Identificar: <b>${name}</b>.`, ...q.steps] };
    } });
}
mixTopic({ id: 'der-mix', title: 'Derivadas: qual regra usar? (treino misturado)', word: 'regra',
  lesson: `<p>Na prova ninguém avisa qual regra usar. Antes de derivar, <b>olhe o formato</b> da função:</p>
  <ol><li>É uma <b>soma</b> de termos simples (xⁿ, eˣ, ln x, sen x, cos x)? → <b>regras básicas, termo a termo</b>.</li>
  <li>Duas funções de x <b>multiplicando</b> (x²·sen x)? → <b>produto</b>: u'v + uv'.</li>
  <li>Uma função de x <b>dividida</b> por outra? → <b>quociente</b>: (u'v − uv')/v².</li>
  <li>Uma função <b>dentro</b> de outra (algo diferente de x dentro do parêntese, da raiz, do expoente, do sen)? → <b>cadeia</b>: derivada de fora × derivada de dentro.</li></ol>
  <p class="rule">Pergunta-chave: "se eu fosse calcular f(2) na calculadora, qual seria a <b>última</b> operação?" Soma → termo a termo; vezes → produto; divisão → quociente; aplicar sen/e/potência num resultado → cadeia.</p>
  <p class="ex">(3x + 1)⁴: primeiro faço 3·2 + 1 e por último elevo a 4 → cadeia.</p>`,
  ask: 'Qual regra você usa <b>primeiro</b> para derivar esta função?', hint1: 'Pense: se fosse calcular f(2) na calculadora, qual seria a última operação?',
  rules: ['Regras básicas, termo a termo', 'Regra do produto', 'Regra do quociente', 'Regra da cadeia'],
  examples: [[`f(x) = ${sup('x', 5)} − 3x² + 7`, 0, 'É soma de potências simples → termo a termo.'], [`f(x) = 4${EX} − cos x`, 0, 'Soma de funções da tabela, cada uma com x puro → termo a termo.'], [`f(x) = 2ln x + ${sup('x', 3)}`, 0, 'Soma de termos simples → termo a termo.'],
    [`f(x) = x²·sen x`, 1, 'Duas funções de x multiplicando → produto.'], [`f(x) = x·ln x`, 1, 'x vezes ln x → produto.'], [`f(x) = ${EX}·cos x`, 1, 'eˣ vezes cos x → produto.'],
    [`f(x) = ${frac('sen x', 'x')}`, 2, 'Uma função dividida por outra → quociente.'], [`f(x) = ${frac('x + 1', 'x − 2')}`, 2, 'Fração com x em cima e embaixo → quociente.'], [`f(x) = ${frac(EX, 'x²')}`, 2, 'Divisão de funções de x → quociente.'],
    [`f(x) = (3x + 1)<sup>4</sup>`, 3, 'Dentro do parêntese há 3x + 1 (não só x) e a última operação é elevar a 4 → cadeia.'], [`f(x) = ${sup('e', 'x²')}`, 3, 'No expoente há x², não só x → cadeia.'], ['f(x) = ln(x² + 1)', 3, 'Dentro do ln há x² + 1 → cadeia.'], ['f(x) = sen(5x)', 3, 'Dentro do sen há 5x → cadeia.'], ['f(x) = √(2x + 7)', 3, 'Dentro da raiz há 2x + 7 → cadeia.']],
  pools: { 2: [['der-basicas', 3, 'regra da potência'], ['der-pot', 2, 'termo a termo (potência)'], ['der-tab', 4, 'tabela, termo a termo']],
    3: [['der-prod', 2, 'regra do produto'], ['der-cadeia', 1, 'regra da cadeia'], ['der-tab', 5, 'potência + tabela, termo a termo']],
    4: [['der-prod', 4, 'regra do quociente'], ['der-cadeia', 3, 'regra da cadeia (raiz)'], ['der-cadeia', 4, 'regra da cadeia (sen de algo)'], ['der-trans', 3, 'cadeia com ln']],
    5: [['der-trans', 5, 'tabela + cadeia ou produto'], ['der-cadeia', 5, 'regra da cadeia (e de algo)'], ['der-prod', 5, 'regra do quociente'], ['der-trans', 4, 'regra do produto']] } });

topic({ id: 'tangente', mod: 'm5', title: 'Reta tangente',
  lesson: `<p>A reta tangente ao gráfico de f no ponto x₀ "encosta" na curva ali. Sua inclinação é a derivada!</p>
  <p class="rule">m = f'(x₀) &nbsp;&nbsp; y − f(x₀) = m(x − x₀)</p>
  <p class="ex">f(x) = x², x₀ = 1: f(1) = 1, f'(x) = 2x → m = 2. Reta: y − 1 = 2(x − 1) → y = 2x − 1.</p>`,
  gen(L, R) {
    const a = R.pick([1, -1, 0.5, -0.5]), b = R.i(-2, 2), c = R.i(-2, 2), x0 = R.i(-2, 2);
    const f = x => a * x * x + b * x + c; const m = 2 * a * x0 + b; const y0 = f(x0); const q = y0 - m * x0;
    const fH = polyH({ 2: a === 0.5 ? new Fr(1, 2) : a === -0.5 ? new Fr(-1, 2) : a, 1: b, 0: c });
    if (L === 1) return { html: `Inclinação da reta tangente a f(x) = ${fH} em x₀ = ${fmtN(x0)}`, ans: A.num(m, 'm ='), hint: "m = f'(x₀).", steps: [`f'(x) = ${polyH({ 1: 2 * a, 0: b })}`, `m = f'(${fmtN(x0)}) = <b>${fmtN(m)}</b>`] };
    if (L <= 3) return { html: `Reta tangente a f(x) = ${fH} em x₀ = ${fmtN(x0)}: y = mx + q`, ans: A.fields([{ lab: 'm =', v: m }, { lab: 'q =', v: q }]), hint: "m = f'(x₀); depois y − f(x₀) = m(x − x₀).", steps: [`f(${fmtN(x0)}) = ${fmtN(y0)}; m = ${fmtN(m)}`, `y − ${par(y0)} = ${fmtN(m)}(x − ${par(x0)})`, `y = ${linH(m, q)} → <b>m = ${fmtN(m)}, q = ${fmtN(q)}</b>`] };
    return { html: `O gráfico mostra f(x) = ${fH}. Desenhe a reta tangente em x₀ = ${fmtN(x0)}.`, graph: { view: V6, fns: [{ f }] }, ans: A.draw(x => m * x + q, V6, 'line'), hint: `Passa por (${fmtN(x0)}, ${fmtN(y0)}) com inclinação ${fmtN(m)}.`, steps: [`Ponto: (${fmtN(x0)}, ${fmtN(y0)})`, `m = f'(${fmtN(x0)}) = ${fmtN(m)}`, `Reta: y = ${linH(m, q)}`] };
  } });

topic({ id: 'maxmin', mod: 'm5', title: 'Máximos, mínimos e otimização',
  lesson: `<p>Nos pontos de máximo ou mínimo (com curva suave), a tangente é horizontal: <b>f'(x) = 0</b> (ponto crítico).</p>
  <p class="rule">Teste da 2ª derivada: f''(x₀) &gt; 0 → mínimo (∪); f''(x₀) &lt; 0 → máximo (∩).</p>
  <p><b>Otimização</b>: escreva a grandeza a maximizar como função de uma variável, derive, iguale a zero.</p>
  <p class="ex">Retângulo de perímetro 20: área A = x(10 − x) → A' = 10 − 2x = 0 → x = 5 → área máxima 25.</p>`,
  gen(L, R) {
    if (L <= 2) { const a = R.nz(-3, 3), h = R.i(-5, 5), k = R.i(-9, 9); const co = { 2: a, 1: -2 * a * h, 0: a * h * h + k };
      return L === 1 ? { html: `Ponto crítico de f(x) = ${polyH(co)}`, ans: A.num(h, 'x ='), hint: "Resolva f'(x) = 0.", steps: [`f'(x) = ${polyH({ 1: 2 * a, 0: co[1] })} = 0`, `x = <b>${fmtN(h)}</b>`] }
        : { html: `Valor ${a > 0 ? 'mínimo' : 'máximo'} de f(x) = ${polyH(co)}`, ans: A.num(k), hint: "Ache x com f'(x) = 0 e calcule f nesse x.", steps: [`f'(x) = 0 → x = ${fmtN(h)}`, `f(${fmtN(h)}) = <b>${fmtN(k)}</b>`] }; }
    const s = R.i(1, 4); const co = { 3: 1, 1: -3 * s * s, 0: R.i(-5, 5) };
    if (L === 3) return { html: `Pontos críticos de f(x) = ${polyH(co)}`, ans: { t: 'fields', f: [{ lab: 'x₁ =', v: s }, { lab: 'x₂ =', v: -s }], unordered: true }, hint: "f'(x) = 3x² − ... = 0.", steps: [`f'(x) = 3x² − ${3 * s * s} = 0`, `x² = ${s * s} → x = <b>±${s}</b>`] };
    if (L === 4) return { html: `Em f(x) = ${polyH(co)}, o ponto x = ${s} é máximo ou mínimo local?`, ans: A.choice(R, ['Mínimo local', 'Máximo local', 'Nenhum dos dois'], 0), hint: "Use f''(x) = 6x.", steps: [`f''(${s}) = ${6 * s} &gt; 0 → <b>mínimo local</b>`] };
    const P = R.i(2, 15) * 4; return { html: `Um retângulo tem perímetro ${P} m. Qual a <b>maior área</b> possível (m²)?`, ans: A.num(P * P / 16, 'A ='), hint: `Lados x e ${P / 2} − x. Maximize A(x) = x(${P / 2} − x).`, steps: [`A(x) = ${P / 2}x − x²`, `A'(x) = ${P / 2} − 2x = 0 → x = ${P / 4}`, `A = ${P / 4}·${P / 4} = <b>${P * P / 16}</b> (é um quadrado!)`] };
  } });

topic({ id: 'int-ideia', mod: 'm5', title: 'Integral: a ideia (desfazer a derivada)',
  lesson: `<div class="kid-box"><b>👶 Explicação do zero (como para 7 anos):</b><br>
  Se a derivada é <b>descer</b> a escada (tirar 1 do expoente), a <b>integral</b> é <b>subir</b> de volta!<br>
  Em vez de tirar 1, você <b>soma 1</b> no expoente e <b>divide</b> por esse número novo.<br>
  Ex.: x² → soma 1 no 2 (vira 3) e divide por 3 → <b>x³/3</b>.</div>
  <p>Integrar é fazer o <b>caminho de volta</b>: dada a derivada f, achar a função F que, derivada, dá f. F se chama <b>antiderivada</b> (ou primitiva).</p>
  <p class="rule">∫f(x) dx = F(x) + C &nbsp; significa &nbsp; F'(x) = f(x)</p>
  <p>O <b>+ C</b> existe porque constante some ao derivar: x², x² + 5 e x² − 1 têm a mesma derivada 2x.</p>
  <table class="tb"><tr><th>derivada (ida)</th><th>integral (volta)</th></tr>
  <tr><td>(k·x)' = k</td><td>∫k dx = k·x + C</td></tr>
  <tr><td>(${sup('x', 'n')})' = n${sup('x', 'n−1')}: desce e tira 1</td><td>∫${sup('x', 'n')}dx = ${frac(sup('x', 'n+1'), 'n+1')} + C: <b>soma 1 e divide</b></td></tr></table>
  <p class="ex">∫x² dx: soma 1 no expoente (3) e divide por 3 → ${frac('x³', 3)} + C. Confere: (${frac('x³', 3)})' = x² ✓</p>
  <p class="rule">Truque de ouro: <b>toda integral se confere derivando a resposta</b>.</p>
  <p>No app não precisa digitar o + C.</p>`,
  gen(L, R) {
    if (L === 1) { const n = R.i(2, 4), k = (n + 1) * R.nz(-3, 3); const c = new Fr(k, n + 1);
      const opts = [polyH({ [n + 1]: c }), polyH({ [n - 1]: k * n }), polyH({ [n + 1]: k }), polyH({ [n]: c })];
      return { html: `Qual função F(x) tem derivada F'(x) = ${polyH({ [n]: k })}?`, ans: A.choice(R, opts, 0), hint: 'Derive cada opção. A que der exatamente a função do enunciado é a resposta.', steps: [`Volta da potência: soma 1 no expoente (${n + 1}) e divide por ${n + 1}`, `${fmtN(k)}·${frac(sup('x', n + 1), n + 1)} = ${polyH({ [n + 1]: c })}`, `Conferindo: (${polyH({ [n + 1]: c })})' = ${fmtN(c.v)}·${n + 1}${xp(n)} = ${polyH({ [n]: k })} ✓ → <b>${polyH({ [n + 1]: c })}</b>`] }; }
    if (L === 2) { const k = R.nz(-12, 12); return { html: `∫${fmtN(k)} dx = ?`, ans: A.expr(`${k}*x`, 'F(x) =', ['x'], true), hint: 'Qual função tem derivada constante? Uma reta: (k·x)\' = k.', steps: [`(${polyH({ 1: k })})' = ${fmtN(k)}`, `∫${fmtN(k)} dx = <b>${polyH({ 1: k })} + C</b>`] }; }
    if (L === 3) { const n = R.i(1, 5); return { html: `∫${xp(n)} dx = ?`, ans: A.expr(`x^${n + 1}/${n + 1}`, 'F(x) =', ['x'], true), hint: 'Soma 1 no expoente e divide pelo novo expoente.', steps: [`Novo expoente: ${n} + 1 = ${n + 1}`, `∫${xp(n)} dx = <b>${frac(sup('x', n + 1), n + 1)} + C</b>`, `Confere: (${frac(sup('x', n + 1), n + 1)})' = ${xp(n)} ✓`] }; }
    if (L === 4) { const n = R.i(1, 4), c = (n + 1) * R.nz(-4, 4); return { html: `∫${polyH({ [n]: c })} dx = ?`, ans: A.expr(`${c / (n + 1)}*x^${n + 1}`, 'F(x) =', ['x'], true), hint: 'O número da frente fica; integre só o xⁿ (soma 1 e divide).', steps: [`∫${xp(n)} dx = ${frac(sup('x', n + 1), n + 1)}`, `${fmtN(c)}·${frac(sup('x', n + 1), n + 1)} = <b>${polyH({ [n + 1]: c / (n + 1) })} + C</b>`] }; }
    if (R.f() < 0.5) { const n = R.i(2, 4), c = R.nz(-4, 4) * (n - 1); return { html: `∫${frac(fmtN(c), sup('x', n))} dx = ?`, ans: A.expr(`${c}*x^(${1 - n})/(${1 - n})`, 'F(x) =', ['x'], true), hint: `Reescreva como ${fmtN(c)}x<sup>−${n}</sup> e use soma 1 e divide.`, steps: [`${frac(fmtN(c), sup('x', n))} = ${fmtN(c)}${sup('x', '−' + n)}`, `−${n} + 1 = ${1 - n}: ${fmtN(c)}·${frac(sup('x', 1 - n), 1 - n)}`, `= <b>${fmtN(c / (1 - n))}${sup('x', 1 - n)} + C</b>`] }; }
    const c = 3 * R.nz(-3, 3); return { html: `∫${fmtN(c)}√x dx = ?`, ans: A.expr(`${2 * c / 3}*x^(3/2)`, 'F(x) =', ['x'], true), hint: '√x = x<sup>1/2</sup>. Soma 1: 1/2 + 1 = 3/2, e divide por 3/2 (= multiplica por 2/3).', steps: [`√x = ${sup('x', '1/2')}`, `∫${sup('x', '1/2')}dx = ${frac(sup('x', '3/2'), '3/2')} = ${frac(2, 3)}${sup('x', '3/2')}`, `${fmtN(c)}·${frac(2, 3)}${sup('x', '3/2')} = <b>${fmtN(2 * c / 3)}${sup('x', '3/2')} + C</b>`] };
  } });

topic({ id: 'int-pot', mod: 'm5', title: 'Integral de polinômios e potências (termo a termo)',
  lesson: `<p>Como na derivada, a integral de uma soma é feita <b>termo a termo</b>.</p>
  <p class="rule">∫(f + g)dx = ∫f dx + ∫g dx &nbsp;&nbsp; ∫c·f dx = c∫f dx &nbsp;&nbsp; ∫${sup('x', 'n')}dx = ${frac(sup('x', 'n+1'), 'n+1')} (n ≠ −1)</p>
  <ol><li>Se tiver produto de parênteses, <b>distribua</b> antes.</li><li>Raiz e x embaixo: reescreva como potência.</li><li>Em cada termo: soma 1 no expoente e divide.</li><li>Junte e coloque + C. Confira derivando!</li></ol>
  <p class="ex">∫(6x² − 4x + 1)dx = 2x³ − 2x² + x + C.</p>`,
  gen(L, R) {
    if (L === 1) { const a = 2 * R.nz(-4, 4), b = R.nz(-9, 9); return { html: `∫(${linH(a, b)}) dx = ?`, ans: A.expr(`${a / 2}*x^2+${b}*x`, 'F(x) =', ['x'], true), hint: 'Dois termos: ∫ax dx = a·x²/2 e ∫b dx = b·x.', steps: [`∫${polyH({ 1: a })} dx = ${polyH({ 2: a / 2 })}`, `∫${fmtN(b)} dx = ${polyH({ 1: b })}`, `F(x) = <b>${polyH({ 2: a / 2, 1: b })} + C</b>`] }; }
    if (L === 2) { const co = {}; for (let d = 3; d >= 0; d--) co[d] = R.nz(-4, 4) * (d + 1); const ic = {}; for (const d in co) ic[+d + 1] = new Fr(co[d], +d + 1);
      return { html: `∫(${polyH(co)}) dx = ?`, ans: A.expr(polyT(ic), 'F(x) =', ['x'], true), hint: 'Cada termo: some 1 no expoente e divida pelo novo expoente.', steps: [...Object.keys(co).sort((a, b) => b - a).map(d => `∫${polyH({ [d]: co[d] })}dx = ${polyH({ [+d + 1]: ic[+d + 1] })}`), `F(x) = <b>${polyH(ic)} + C</b>`] }; }
    if (L === 3) { const a = R.nz(-3, 3), c = R.nz(-6, 6); return { html: `∫(${polyH({ 2: 3 * a })} ${c < 0 ? '−' : '+'} ${frac(Math.abs(c), 'x²')}) dx = ?`, ans: A.expr(`${a}*x^3-(${c})/x`, 'F(x) =', ['x'], true), hint: `Reescreva ${frac(1, 'x²')} = ${sup('x', '−2')}. Ao integrar: −2 + 1 = −1.`, steps: [`∫${polyH({ 2: 3 * a })}dx = ${polyH({ 3: a })}`, `∫${fmtN(c)}${sup('x', '−2')}dx = ${fmtN(c)}·${frac(sup('x', '−1'), '−1')} = ${fmtN(-c)}${sup('x', '−1')}`, `F(x) = <b>${polyH({ 3: a })} ${-c < 0 ? '−' : '+'} ${frac(Math.abs(c), 'x')} + C</b>`] }; }
    if (L === 4) { const a = 3 * R.nz(-3, 3), b = 2 * R.nz(-3, 3); return { html: `∫(${fmtN(a)}√x ${b < 0 ? '−' : '+'} ${polyH({ 1: Math.abs(b) })}) dx = ?`, ans: A.expr(`${2 * a / 3}*x^(3/2)+${b / 2}*x^2`, 'F(x) =', ['x'], true), hint: '√x = x^(1/2) → soma 1: x^(3/2), divide por 3/2 (multiplica por 2/3).', steps: [`∫${fmtN(a)}${sup('x', '1/2')}dx = ${fmtN(a)}·${frac(2, 3)}${sup('x', '3/2')} = ${fmtN(2 * a / 3)}${sup('x', '3/2')}`, `∫${polyH({ 1: b })}dx = ${polyH({ 2: b / 2 })}`, `F(x) = <b>${fmtN(2 * a / 3)}${sup('x', '3/2')} ${b < 0 ? '−' : '+'} ${polyH({ 2: Math.abs(b) / 2 })} + C</b>`] }; }
    const p = R.nz(-5, 5), q = R.nz(-5, 5); const ic = { 3: new Fr(1, 3), 2: new Fr(p + q, 2), 1: p * q };
    return { html: `∫(${linH(1, p)})(${linH(1, q)}) dx = ?`, ans: A.expr(polyT(ic), 'F(x) =', ['x'], true), hint: 'Não existe "integral do produto" simples: distribua primeiro (chuveirinho), depois integre termo a termo.', steps: [`Distribuindo: ${polyH({ 2: 1, 1: p + q, 0: p * q })}`, `∫ termo a termo: ${polyH(ic)}`, `F(x) = <b>${polyH(ic)} + C</b>`] };
  } });

topic({ id: 'int-tab', mod: 'm5', title: 'Integrais da tabela: eˣ, 1/x, sen x, cos x',
  lesson: `<p>Leia a tabela de derivadas <b>ao contrário</b>:</p>
  <table class="tb"><tr><th>integral</th><th>resultado</th><th>porque</th></tr>
  <tr><td>∫${EX}dx</td><td>${EX} + C</td><td>(${EX})' = ${EX}</td></tr>
  <tr><td>∫${frac(1, 'x')}dx</td><td>ln|x| + C</td><td>(ln x)' = ${frac(1, 'x')} (é o caso n = −1)</td></tr>
  <tr><td>∫cos x dx</td><td>sen x + C</td><td>(sen x)' = cos x</td></tr>
  <tr><td>∫sen x dx</td><td>−cos x + C</td><td>(−cos x)' = sen x</td></tr></table>
  <p class="rule">Com kx dentro: <b>divide por k</b>. ∫${sup('e', 'kx')}dx = ${frac(sup('e', 'kx'), 'k')}, &nbsp; ∫cos(kx)dx = ${frac('sen(kx)', 'k')}, &nbsp; ∫sen(kx)dx = −${frac('cos(kx)', 'k')}</p>
  <p>Cuidado com o sinal do seno: <b>derivada</b> de cos tem menos; <b>integral</b> de sen tem menos.</p>`,
  gen(L, R) {
    if (L === 1) { const c = R.nz(-9, 9); return { html: `∫${sumH([[c, EX]])} dx = ?`, ans: A.expr(`${c}*exp(x)`, 'F(x) =', ['x'], true), hint: `∫${EX}dx = ${EX}. O número da frente fica.`, steps: [`∫${EX}dx = ${EX}`, `F(x) = <b>${sumH([[c, EX]])} + C</b>`] }; }
    if (L === 2) { const a = R.nz(-9, 9); return R.f() < 0.5 ? { html: `∫${sumH([[a, 'cos x']])} dx = ?`, ans: A.expr(`${a}*sin(x)`, 'F(x) =', ['x'], true), hint: 'Que função tem derivada cos x? sen x.', steps: ['∫cos x dx = sen x', `F(x) = <b>${sumH([[a, 'sen x']])} + C</b>`] }
      : { html: `∫${sumH([[a, 'sen x']])} dx = ?`, ans: A.expr(`${-a}*cos(x)`, 'F(x) =', ['x'], true), hint: 'Que função tem derivada sen x? −cos x (atenção ao sinal).', steps: ['∫sen x dx = −cos x', `F(x) = <b>${sumH([[-a, 'cos x']])} + C</b>`] }; }
    if (L === 3) { const c = R.nz(-9, 9); return { html: `∫${frac(fmtN(c), 'x')} dx = ?`, ans: A.expr(`${c}*ln(x)`, 'F(x) =', ['x'], true), hint: `∫${frac(1, 'x')}dx = ln|x| (a regra da potência não serve para n = −1).`, steps: [`∫${frac(1, 'x')}dx = ln|x|`, `F(x) = <b>${fmtN(c)}ln|x| + C</b>`] }; }
    if (L === 4) { const k = R.pick([-4, -3, -2, 2, 3, 4, 5]); const t = R.i(0, 2);
      if (t === 0) return { html: `∫${sup('e', polyH({ 1: k }))} dx = ?`, ans: A.expr(`exp(${k}*x)/${k}`, 'F(x) =', ['x'], true), hint: `Divide por ${fmtN(k)}: derivando ${sup('e', polyH({ 1: k }))} aparece um ${fmtN(k)} que precisamos cancelar.`, steps: [`∫${sup('e', 'kx')}dx = ${frac(sup('e', 'kx'), 'k')} com k = ${fmtN(k)}`, `F(x) = <b>${new Fr(1, k).html()}${sup('e', polyH({ 1: k }))} + C</b>`] };
      if (t === 1) return { html: `∫cos(${polyH({ 1: k })}) dx = ?`, ans: A.expr(`sin(${k}*x)/${k}`, 'F(x) =', ['x'], true), hint: `∫cos(kx)dx = sen(kx)/k, com k = ${fmtN(k)}.`, steps: [`k = ${fmtN(k)}`, `F(x) = <b>${new Fr(1, k).html()}sen(${polyH({ 1: k })}) + C</b>`] };
      return { html: `∫sen(${polyH({ 1: k })}) dx = ?`, ans: A.expr(`-cos(${k}*x)/${k}`, 'F(x) =', ['x'], true), hint: `∫sen(kx)dx = −cos(kx)/k, com k = ${fmtN(k)}.`, steps: [`k = ${fmtN(k)}`, `F(x) = <b>${new Fr(-1, k).html()}cos(${polyH({ 1: k })}) + C</b>`] }; }
    if (R.f() < 0.5) { const c = R.nz(-6, 6), k = R.nz(-4, 4); return { html: `∫(${frac(fmtN(c), 'x')} + ${sup('e', polyH({ 1: k }))}) dx = ?`, ans: A.expr(`${c}*ln(x)+exp(${k}*x)/${k}`, 'F(x) =', ['x'], true), hint: 'Integre cada parte: 1/x → ln x; e^(kx) → e^(kx)/k.', steps: [`∫${frac(fmtN(c), 'x')}dx = ${fmtN(c)}ln|x|`, `∫${sup('e', polyH({ 1: k }))}dx = ${frac(1, fmtN(k))}${sup('e', polyH({ 1: k }))}`, `<b>${fmtN(c)}ln|x| + ${new Fr(1, k).html()}${sup('e', polyH({ 1: k }))} + C</b>`] }; }
    const a = R.nz(-5, 5), b = R.nz(-5, 5); return { html: `∫(${fmtN(a)}cos x + ${fmtN(b)}√x) dx = ?`, ans: A.expr(`${a}*sin(x)+${b}*2/3*x^(3/2)`, 'F(x) =', ['x'], true), hint: '√x = x^(1/2).', steps: [`∫${fmtN(a)}cos x dx = ${fmtN(a)}sen x`, `∫${fmtN(b)}${sup('x', '1/2')}dx = ${fmtN(b)}·${frac(2, 3)}${sup('x', '3/2')}`, `<b>${fmtN(a)}sen x + ${new Fr(2 * b, 3).html()}${sup('x', '3/2')} + C</b>`] };
  } });

topic({ id: 'int-def', mod: 'm5', title: 'Integral definida (Teorema Fundamental)',
  lesson: `<p>∫<sub>a</sub><sup>b</sup> f(x)dx = área "com sinal" sob a curva, entre x = a e x = b.</p>
  <p class="rule">∫<sub>a</sub><sup>b</sup> f(x)dx = F(b) − F(a), com F uma antiderivada de f.</p>
  <p class="ex">∫<sub>0</sub><sup>2</sup> 3x² dx = [x³]<sub>0</sub><sup>2</sup> = 8 − 0 = 8.</p>
  <p>Área abaixo do eixo x conta negativo.</p>`,
  gen(L, R) {
    if (L === 1) { const k = R.nz(-6, 6), a = R.i(-3, 2), b = a + R.i(1, 4); return { html: `∫<sub>${fmtN(a)}</sub><sup>${fmtN(b)}</sup> ${fmtN(k)} dx = ?`, graph: { view: { x0: a - 2, x1: b + 2, y0: Math.min(0, k) - 2, y1: Math.max(0, k) + 2 }, fns: [{ f: () => k }] }, ans: A.num(k * (b - a)), hint: 'É a área de um retângulo: altura × base. Ou: F(x) = kx e faça F(b) − F(a).', steps: [`Altura = ${fmtN(k)}, base = ${fmtN(b)} − ${par(a)} = ${b - a}`, `F(x) = ${polyH({ 1: k })} → F(${fmtN(b)}) − F(${fmtN(a)}) = ${fmtN(k * b)} − ${par(k * a)}`, `= <b>${fmtN(k * (b - a))}</b>${k < 0 ? ' (negativo: a área está abaixo do eixo x)' : ''}`] }; }
    const useSin = L === 4 && R.f() < 0.5;
    if (L <= 4 && !useSin) { const a = R.i(-2, 1), b = a + R.i(1, 3); const co = L === 2 ? { 1: R.nz(-4, 4), 0: R.i(-3, 3) } : L === 3 ? { 2: R.nz(-3, 3) * 3, 0: R.i(-3, 3) } : { 3: R.nz(-2, 2) * 4, 2: R.i(-3, 3) * 3, 1: R.i(-4, 4) * 2 };
      const ic = {}; for (const d in co) ic[+d + 1] = new Fr(co[d], +d + 1); const F = x => Object.entries(ic).reduce((s, [d, c]) => s.add(c.mul(new Fr(x ** d))), new Fr(0));
      const v = F(b).sub(F(a));
      return { html: `∫<sub>${fmtN(a)}</sub><sup>${fmtN(b)}</sup> (${polyH(co)}) dx = ?`, ans: { ...A.frac(v), simp: true }, hint: 'Ache F (antiderivada) e calcule F(b) − F(a).', steps: [`F(x) = ${polyH(ic)}`, `F(${fmtN(b)}) = ${F(b).html()}, F(${fmtN(a)}) = ${F(a).html()}`, `F(b) − F(a) = <b>${v.html()}</b>`] }; }
    if (useSin) { const k = R.i(1, 3); return { html: `∫<sub>0</sub><sup>π</sup> ${k === 1 ? '' : k}sen(x) dx = ?`, ans: A.num(2 * k), hint: '∫sen x dx = −cos x.', steps: [`[−${k === 1 ? '' : k}cos x]<sub>0</sub><sup>π</sup> = −${k}cos π + ${k}cos 0 = ${k} + ${k} = <b>${2 * k}</b>`] }; }
    const k = R.i(1, 3); return { html: `∫<sub>0</sub><sup>${k}</sup> ${sup('e', 'x')} dx = ? &nbsp;(digite como <code>e^${k}-1</code>)`, ans: A.num(Math.exp(k) - 1), hint: 'A antiderivada de eˣ é eˣ.', steps: [`[${sup('e', 'x')}]<sub>0</sub><sup>${k}</sup> = <b>${sup('e', k)} − 1</b>`] };
  } });

topic({ id: 'int-subst', mod: 'm5', title: 'Integração por substituição',
  lesson: `<p>Quando aparece uma função <b>e a derivada dela</b> multiplicando, chame a função de dentro de <b>u</b>.</p>
  <ol><li>Escolha u (normalmente o "de dentro").</li><li>Calcule du = u'dx.</li><li>Troque tudo para u, integre, volte para x.</li></ol>
  <p class="ex">∫2x(x² + 1)³dx: u = x² + 1, du = 2x dx → ∫u³du = ${frac('u⁴', 4)} = ${frac('(x² + 1)⁴', 4)} + C.</p>`,
  gen(L, R) {
    const c = R.i(1, 6), n = R.i(2, 5), k = R.nz(-4, 4);
    if (L === 1) return { html: `∫2x(${polyH({ 2: 1, 0: c })})<sup>${n}</sup> dx = ?`, ans: A.expr(`(x^2+${c})^${n + 1}/${n + 1}`, 'F(x) =', ['x'], true), hint: `u = x² + ${c}, du = 2x dx.`, steps: [`u = x² + ${c}, du = 2x dx`, `∫u<sup>${n}</sup>du = ${frac(sup('u', n + 1), n + 1)}`, `= <b>${frac(`(x² + ${c})<sup>${n + 1}</sup>`, n + 1)} + C</b>`] };
    if (L === 2) return { html: `∫cos(${polyH({ 1: k })}) dx = ?`, ans: A.expr(`sin(${k}*x)/${k}`, 'F(x) =', ['x'], true), hint: `u = ${polyH({ 1: k })}, du = ${fmtN(k)}dx → dx = du/${fmtN(k)}.`, steps: [`u = ${polyH({ 1: k })}, dx = du/${fmtN(k)}`, `${frac(1, fmtN(k))}∫cos u du = <b>${new Fr(1, k).html()}sen(${polyH({ 1: k })}) + C</b>`] };
    if (L === 3) return { html: `∫x·${sup('e', polyH({ 2: k }))} dx = ?`, ans: A.expr(`exp(${k}*x^2)/(${2 * k})`, 'F(x) =', ['x'], true, [0.2, 1.1]), hint: `u = ${polyH({ 2: k })}, du = ${fmtN(2 * k)}x dx.`, steps: [`x dx = du/${fmtN(2 * k)}`, `${frac(1, fmtN(2 * k))}∫${sup('e', 'u')}du = <b>${new Fr(1, 2 * k).html()}${sup('e', polyH({ 2: k }))} + C</b>`] };
    if (L === 4) { const b = R.i(1, 6); return { html: `∫${frac(`2x + ${b}`, polyH({ 2: 1, 1: b, 0: c }))} dx = ?`, ans: A.expr(`ln(x^2+${b}*x+${c})`, 'F(x) =', ['x'], true), hint: 'O numerador é a derivada do denominador!', steps: [`u = ${polyH({ 2: 1, 1: b, 0: c })}, du = (2x + ${b})dx`, `∫${frac('du', 'u')} = <b>ln|${polyH({ 2: 1, 1: b, 0: c })}| + C</b>`] }; }
    return { html: `∫sen<sup>${n}</sup>(x)·cos(x) dx = ?`, ans: A.expr(`sin(x)^${n + 1}/${n + 1}`, 'F(x) =', ['x'], true), hint: 'u = sen x, du = cos x dx.', steps: [`∫u<sup>${n}</sup>du = <b>${frac(`sen<sup>${n + 1}</sup>x`, n + 1)} + C</b>`] };
  } });

topic({ id: 'int-partes', mod: 'm5', title: 'Integração por partes',
  lesson: `<p class="rule">∫u dv = u·v − ∫v du</p>
  <p>Escolha <b>u</b> pela ordem <b>LIATE</b> (o primeiro que aparecer): <b>L</b>ogaritmo, <b>I</b>nversa trig., <b>A</b>lgébrica (x, x²), <b>T</b>rigonométrica, <b>E</b>xponencial. O resto é dv.</p>
  <ol><li>Quadro: u = ..., du = ...; dv = ..., v = ∫dv</li><li>Aplique: uv − ∫v du</li><li>Resolva a integral que sobrou (deve ser mais fácil).</li></ol>
  <p class="ex">∫x eˣdx: u = x, dv = eˣdx → du = dx, v = eˣ → x eˣ − ∫eˣdx = eˣ(x − 1) + C.</p>`,
  gen(L, R) {
    const k = R.nz(-3, 3);
    if (L === 1) return { html: `∫x·${sup('e', polyH({ 1: k }))} dx = ?`, ans: A.expr(`x*exp(${k}*x)/${k}-exp(${k}*x)/${k * k}`, 'F(x) =', ['x'], true), hint: 'u = x (A), dv = e^(kx)dx (E).', steps: [`u = x, du = dx; v = ${frac(sup('e', polyH({ 1: k })), fmtN(k))}`, `uv − ∫v du = ${frac('x' + sup('e', polyH({ 1: k })), fmtN(k))} − ${frac(sup('e', polyH({ 1: k })), k * k)} + C`] };
    if (L === 2) { const kk = Math.abs(k); return R.f() < 0.5 ? { html: `∫x·cos(${polyH({ 1: kk })}) dx = ?`, ans: A.expr(`x*sin(${kk}*x)/${kk}+cos(${kk}*x)/${kk * kk}`, 'F(x) =', ['x'], true), hint: 'u = x, dv = cos(kx)dx.', steps: [`v = ${frac(`sen(${polyH({ 1: kk })})`, kk)}`, `x·v − ∫v dx = ${frac(`x·sen(${polyH({ 1: kk })})`, kk)} + ${frac(`cos(${polyH({ 1: kk })})`, kk * kk)} + C`] }
      : { html: `∫x·sen(${polyH({ 1: kk })}) dx = ?`, ans: A.expr(`-x*cos(${kk}*x)/${kk}+sin(${kk}*x)/${kk * kk}`, 'F(x) =', ['x'], true), hint: 'u = x, dv = sen(kx)dx.', steps: [`v = −${frac(`cos(${polyH({ 1: kk })})`, kk)}`, `= −${frac(`x·cos(${polyH({ 1: kk })})`, kk)} + ${frac(`sen(${polyH({ 1: kk })})`, kk * kk)} + C`] }; }
    if (L === 3) return { html: '∫ln(x) dx = ?', ans: A.expr('x*ln(x)-x', 'F(x) =', ['x'], true), hint: 'u = ln x, dv = dx (v = x).', steps: ['u = ln x, du = dx/x; v = x', 'x ln x − ∫x·(1/x)dx = <b>x ln x − x + C</b>'] };
    if (L === 4) { const n = R.i(1, 3); return { html: `∫${n === 1 ? 'x' : sup('x', n)}·ln(x) dx = ?`, ans: A.expr(`x^${n + 1}*ln(x)/${n + 1}-x^${n + 1}/${(n + 1) ** 2}`, 'F(x) =', ['x'], true), hint: 'L vem antes de A: u = ln x.', steps: [`u = ln x, dv = ${sup('x', n)}dx → v = ${frac(sup('x', n + 1), n + 1)}`, `= ${frac(sup('x', n + 1) + 'ln x', n + 1)} − ${frac(sup('x', n + 1), (n + 1) ** 2)} + C`] }; }
    return { html: `∫x²·${sup('e', 'x')} dx = ?`, ans: A.expr('exp(x)*(x^2-2*x+2)', 'F(x) =', ['x'], true), hint: 'Partes duas vezes (u = x², depois u = x).', steps: ['1ª: x²eˣ − ∫2x eˣdx', '2ª: ∫2x eˣdx = 2eˣ(x − 1)', '<b>eˣ(x² − 2x + 2) + C</b>'] };
  } });

mixTopic({ id: 'int-mix', title: 'Integrais: qual técnica usar? (treino misturado)', word: 'técnica',
  lesson: `<p>Antes de integrar, <b>olhe o formato</b> e siga esta ordem de perguntas:</p>
  <ol><li>Dá para <b>simplificar</b> antes? (distribuir parênteses, dividir cada termo pelo denominador simples) → faça isso primeiro.</li>
  <li>Cada termo já está na <b>tabela</b> (xⁿ, eˣ, 1/x, sen, cos, com x puro ou kx)? → <b>tabela, termo a termo</b>.</li>
  <li>Aparece uma função <b>e a derivada dela</b> multiplicando (2x junto de x² + 1; cos x junto de sen x; numerador = derivada do denominador)? → <b>substituição</b>, u = a de dentro.</li>
  <li>Produto de dois tipos diferentes (x·eˣ, x·cos x, ln x sozinho)? → <b>por partes</b>, u pela ordem LIATE.</li></ol>
  <p class="rule">Na dúvida entre substituição e partes: calcule a derivada da "parte de dentro". Se ela aparece (a menos de um número) no resto da integral → substituição. Se não → partes.</p>`,
  ask: 'Qual técnica você usa para resolver esta integral?', hint1: 'Primeiro veja se dá para simplificar; depois se está na tabela; depois procure "função + derivada dela" (substituição); por último, partes.',
  rules: ['Tabela, termo a termo', 'Substituição (u = parte de dentro)', 'Por partes (LIATE)', 'Distribuir ou simplificar antes'],
  examples: [['∫(3x² − 4x + 1) dx', 0, 'Soma de potências simples → tabela termo a termo.'], [`∫(5${EX} + ${frac(2, 'x')}) dx`, 0, 'Cada termo está na tabela → termo a termo.'], ['∫cos x dx', 0, 'Direto da tabela.'],
    ['∫2x·(x² + 1)<sup>5</sup> dx', 1, '2x é a derivada de x² + 1 → substituição com u = x² + 1.'], ['∫sen<sup>3</sup>x·cos x dx', 1, 'cos x é a derivada de sen x → u = sen x.'], [`∫${frac('2x + 3', 'x² + 3x + 1')} dx`, 1, 'O numerador é a derivada do denominador → u = denominador.'], [`∫x·${sup('e', 'x²')} dx`, 1, 'A derivada de x² é 2x, e o x está ali → u = x².'],
    [`∫x·${EX} dx`, 2, 'Produto de algébrica (x) com exponencial, sem "derivada de dentro" → partes, u = x.'], ['∫x·cos x dx', 2, 'Algébrica vezes trigonométrica → partes, u = x.'], ['∫ln x dx', 2, 'ln x sozinho não está na tabela de integrais → partes com u = ln x, dv = dx.'],
    ['∫(x + 1)(x − 2) dx', 3, 'Produto de parênteses de polinômio → distribua e integre termo a termo.'], [`∫${frac('x³ + x', 'x')} dx`, 3, 'Divida cada termo por x: x² + 1, aí é tabela.']],
  pools: { 2: [['int-pot', 2, 'tabela termo a termo'], ['int-tab', 4, 'tabela (com kx: divide por k)'], ['int-subst', 1, 'substituição, u = x² + c']],
    3: [['int-subst', 3, 'substituição, u = expoente'], ['int-partes', 1, 'por partes, u = x'], ['int-tab', 5, 'tabela termo a termo'], ['int-pot', 5, 'distribuir antes, depois tabela']],
    4: [['int-subst', 4, 'substituição (numerador = derivada do denominador)'], ['int-partes', 2, 'por partes, u = x'], ['int-partes', 3, 'por partes, u = ln x e dv = dx']],
    5: [['int-partes', 4, 'por partes, u = ln x'], ['int-partes', 5, 'por partes duas vezes'], ['int-subst', 5, 'substituição, u = sen x']] } });

topic({ id: 'area', mod: 'm5', title: 'Área entre curvas',
  lesson: `<p class="rule">Área entre f (em cima) e g (embaixo), de a até b: A = ∫<sub>a</sub><sup>b</sup> [f(x) − g(x)] dx</p>
  <ol><li>Ache onde as curvas se cruzam (iguale f = g) → limites a e b.</li><li>Veja qual está em cima (teste um x do meio).</li><li>Integre "de cima menos de baixo".</li></ol>
  <p class="ex">y = x e y = x²: cruzam em 0 e 1; no meio, x &gt; x². A = ∫₀¹(x − x²)dx = ${frac(1, 2)} − ${frac(1, 3)} = ${frac(1, 6)}.</p>`,
  gen(L, R) {
    if (L <= 2) { const k = R.i(1, 4); const v = new Fr(k ** 3, 6); return { html: `Área entre y = ${k === 1 ? '' : k}x e y = x²`, graph: { view: { x0: -1, x1: k + 1, y0: -1, y1: k * k + 1 }, fns: [{ f: x => k * x }, { f: x => x * x }] }, ans: { ...A.frac(v, 'A ='), simp: true }, hint: `Cruzam em x = 0 e x = ${k}.`, steps: [`x² = ${k}x → x = 0 ou ${k}`, `A = ∫<sub>0</sub><sup>${k}</sup>(${k}x − x²)dx = [${frac(k + 'x²', 2)} − ${frac('x³', 3)}]`, `= ${frac(k ** 3, 2)} − ${frac(k ** 3, 3)} = <b>${v.html()}</b>`] }; }
    if (L <= 4) { const r = R.i(1, 3); const c = r * r; const v = new Fr(4 * r ** 3, 3); return { html: `Área entre y = ${c} − x² e o eixo x`, graph: { view: { x0: -r - 1, x1: r + 1, y0: -1, y1: c + 1 }, fns: [{ f: x => c - x * x }] }, ans: { ...A.frac(v, 'A ='), simp: true }, hint: `Raízes: x = ±${r}.`, steps: [`∫<sub>−${r}</sub><sup>${r}</sup>(${c} − x²)dx = [${c}x − ${frac('x³', 3)}]`, `= 2(${c * r} − ${frac(r ** 3, 3)}) = <b>${v.html()}</b>`] }; }
    const a = R.i(1, 3), b = R.i(1, 3); const v = new Fr((a + b) ** 3, 6);
    return { html: `Área entre y = x² e y = ${linH(b - a, a * b)}`, ans: { ...A.frac(v, 'A ='), simp: true }, hint: 'Iguale as duas e ache os cruzamentos.', steps: [`x² − ${linH(b - a, a * b)} = 0 → (x + ${a})(x − ${b}) = 0 → x = −${a}, ${b}`, `A = ∫<sub>−${a}</sub><sup>${b}</sup>(reta − parábola)dx = ${frac(`(${b} + ${a})³`, 6)} = <b>${v.html()}</b>`] };
  } });

// =================== MÓDULO 6 ===================
topic({ id: 'serie-geo', mod: 'm6', title: 'Séries geométricas',
  lesson: `<p>Série geométrica: a + ar + ar² + ar³ + ... (cada termo é o anterior vezes r).</p>
  <p class="rule">Se |r| &lt; 1 ela converge: S = ${frac('a', '1 − r')}. Se |r| ≥ 1, diverge.</p>
  <p>Soma dos n primeiros termos: S<sub>n</sub> = a·${frac('1 − rⁿ', '1 − r')}.</p>
  <p class="ex">1 + ½ + ¼ + ... = ${frac(1, '1 − ½')} = 2. &nbsp; 0,333... = ${frac(3, 10)} + ${frac(3, 100)} + ... = ${frac(1, 3)}.</p>`,
  gen(L, R) {
    const a = R.i(1, 9); const q = R.pick([2, 3, 4, 5]); const sg = L >= 2 && R.f() < 0.4 ? -1 : 1; const r = new Fr(sg, q);
    if (L <= 2) { const S = new Fr(a).div(new Fr(1).sub(r)); return { html: `Some: Σ<sub>n=0</sub><sup>∞</sup> ${a}·(${r.html()})<sup>n</sup>`, ans: { ...A.frac(S, 'S ='), simp: true }, hint: 'S = a/(1 − r).', steps: [`a = ${a}, r = ${r.html()}`, `S = ${frac(a, `1 − (${r.html()})`)} = <b>${S.html()}</b>`] }; }
    if (L === 3) { const n = R.i(3, 8); const S = a * (2 ** n - 1); return { html: `Soma dos ${n} primeiros termos: ${a} + ${2 * a} + ${4 * a} + ...`, ans: A.num(S), hint: 'r = 2. S_n = a(rⁿ − 1)/(r − 1).', steps: [`S = ${a}·(${sup(2, n)} − 1)/(2 − 1) = <b>${S}</b>`] }; }
    if (L === 4) { const d = R.i(1, 8); return { html: `Escreva 0,${String(d).repeat(4)}... como fração`, ans: { ...A.frac(new Fr(d, 9)), simp: true }, hint: `= ${d}/10 + ${d}/100 + ... (a = ${d}/10, r = 1/10).`, steps: [`S = ${frac(`${d}/10`, '1 − 1/10')} = ${frac(d, 9)} = <b>${new Fr(d, 9).html()}</b>`] }; }
    const opts = [`Σ (${frac(1, q)})ⁿ`, `Σ (${frac(q + 1, q)})ⁿ`, `Σ ${q}ⁿ`, `Σ (−${frac(q, 2)})ⁿ`];
    return { html: 'Qual destas séries geométricas <b>converge</b>?', ans: A.choice(R, opts, 0), hint: 'Converge se |r| < 1.', steps: [`Só ${frac(1, q)} tem |r| &lt; 1`] };
  } });

topic({ id: 'taylor', mod: 'm6', title: 'Séries de Taylor e Maclaurin',
  lesson: `<p>Aproximar uma função por um polinômio em torno de x = 0:</p>
  <p class="rule">f(x) ≈ f(0) + f'(0)x + ${frac("f''(0)", '2!')}x² + ${frac("f'''(0)", '3!')}x³ + ...</p>
  <ul><li>${sup('e', 'x')} = 1 + x + ${frac('x²', '2!')} + ${frac('x³', '3!')} + ... (coeficiente de xⁿ: 1/n!)</li><li>sen x = x − ${frac('x³', '3!')} + ${frac('x⁵', '5!')} − ...</li><li>cos x = 1 − ${frac('x²', '2!')} + ${frac('x⁴', '4!')} − ...</li><li>${frac(1, '1 − x')} = 1 + x + x² + ...</li></ul>`,
  gen(L, R) {
    const n = R.i(2, 5);
    if (L === 1) return { html: `Coeficiente de ${sup('x', n)} na série de Maclaurin de ${sup('e', 'x')}`, ans: { ...A.frac(new Fr(1, fact(n))), simp: true }, hint: '1/n!', steps: [`1/${n}! = <b>${frac(1, fact(n))}</b>`] };
    if (L === 2) { const k = R.i(2, 3); return { html: `Coeficiente de ${sup('x', n)} na série de ${sup('e', k + 'x')}`, ans: { ...A.frac(new Fr(k ** n, fact(n))), simp: true }, hint: `Troque x por ${k}x: (${k}x)ⁿ/n!.`, steps: [`${frac(`${k}<sup>${n}</sup>`, `${n}!`)} = <b>${new Fr(k ** n, fact(n)).html()}</b>`] }; }
    if (L === 3) { const m = R.pick([1, 3, 5]); const sgn = m === 3 ? -1 : 1; const isSin = R.f() < 0.5; const deg = isSin ? m : m - 1 + (m === 1 ? 1 : 1); const dd = isSin ? m : [0, 2, 4][[1, 3, 5].indexOf(m)]; const s2 = isSin ? sgn : [1, -1, 1][[1, 3, 5].indexOf(m)];
      return { html: `Coeficiente de ${sup('x', dd)} na série de ${isSin ? 'sen x' : 'cos x'}`, ans: { ...A.frac(new Fr(s2, fact(dd))), simp: true }, hint: 'Sinais alternados, fatoriais nos denominadores.', steps: [`<b>${new Fr(s2, fact(dd)).html()}</b>`] }; }
    if (L === 4) { const fs = [['x³', x => x ** 3, 6], ['x²', x => x * x, 2]]; const c = R.i(1, 4); return { html: `Para f(x) = ${sup('e', 'x')}, calcule f''(0) + ${c}`, ans: A.num(1 + c), hint: 'Todas as derivadas de eˣ valem 1 em 0.', steps: [`f''(0) = e⁰ = 1 → <b>${1 + c}</b>`] }; }
    const h = R.pick([0.1, 0.2, 0.05]); const v = 1 + h + h * h / 2;
    return { html: `Aproxime ${sup('e', fmtN(h))} usando 1 + x + x²/2`, ans: A.num(v), hint: 'Substitua x.', steps: [`1 + ${fmtN(h)} + ${fmtN(h * h)}/2 = <b>${fmtN(v)}</b>`] };
  } });

topic({ id: 'parcial', mod: 'm6', title: 'Derivadas parciais',
  lesson: `<p>Para f(x, y): a derivada parcial ${frac('∂f', '∂x')} deriva em x tratando <b>y como constante</b> (e vice-versa).</p>
  <p class="ex">f = 3x²y + 5y³: ${frac('∂f', '∂x')} = 6xy; ${frac('∂f', '∂y')} = 3x² + 15y².</p>
  <p>Derivada mista ${frac('∂²f', '∂x∂y')}: derive em y e depois em x (a ordem não muda o resultado para funções suaves).</p>
  <p>Digite usando x e y, ex.: <code>6x*y</code>.</p>`,
  gen(L, R) {
    const a = R.nz(-5, 5), b = R.nz(-5, 5), m = R.i(1, 3), n = R.i(1, 3), c = R.nz(-4, 4);
    const mono = (k, p, q) => `${k === 1 ? '' : k === -1 ? '−' : fmtN(k)}${p ? (p === 1 ? 'x' : sup('x', p)) : ''}${q ? (q === 1 ? 'y' : sup('y', q)) : ''}` || '1';
    const sg = k => (k < 0 ? ' − ' : ' + ');
    const fH = `${mono(a, m, n)}${sg(b)}${mono(Math.abs(b), 0, 2)}${sg(c)}${mono(Math.abs(c), 1, 0)}`;
    const fT = `${a}*x^${m}*y^${n}+${b}*y^2+${c}*x`;
    const V = ['x', 'y'];
    if (L === 1) return { html: `f(x, y) = ${fH}. Calcule ∂f/∂x.`, ans: A.expr(`${a * m}*x^${m - 1}*y^${n}+${c}`, '∂f/∂x =', V), hint: 'y é constante.', steps: [`<b>${mono(a * m, m - 1, n)}${sg(c)}${Math.abs(c)}</b>`] };
    if (L === 2) return { html: `f(x, y) = ${fH}. Calcule ∂f/∂y.`, ans: A.expr(`${a * n}*x^${m}*y^${n - 1}+${2 * b}*y`, '∂f/∂y =', V), hint: 'x é constante.', steps: [`<b>${mono(a * n, m, n - 1)}${sg(b)}${mono(Math.abs(2 * b), 0, 1)}</b>`] };
    if (L === 3) { const x0 = R.i(-2, 2), y0 = R.i(-2, 2); const v = a * m * x0 ** (m - 1) * y0 ** n + c; return { html: `f(x, y) = ${fH}. Calcule ∂f/∂x no ponto (${fmtN(x0)}, ${fmtN(y0)}).`, ans: A.num(v), hint: 'Derive em x e substitua.', steps: [`∂f/∂x = ${mono(a * m, m - 1, n)}${sg(c)}${Math.abs(c)}`, `No ponto: <b>${fmtN(v)}</b>`] }; }
    if (L === 4) { const k = R.nz(-3, 3); return R.f() < 0.5 ? { html: `f(x, y) = ${sup('e', `${k === 1 ? '' : fmtN(k)}xy`)}. Calcule ∂f/∂x.`, ans: A.expr(`${k}*y*exp(${k}*x*y)`, '∂f/∂x =', V, false, [0.1, 0.9]), hint: 'Cadeia: derivada de kxy em x é ky.', steps: [`<b>${fmtN(k)}y·${sup('e', `${fmtN(k)}xy`)}</b>`] } : { html: `f(x, y) = sen(${fmtN(k)}xy). Calcule ∂f/∂y.`, ans: A.expr(`${k}*x*cos(${k}*x*y)`, '∂f/∂y =', V), hint: 'Cadeia em y.', steps: [`<b>${fmtN(k)}x·cos(${fmtN(k)}xy)</b>`] }; }
    return { html: `f(x, y) = ${fH}. Calcule ∂²f/∂x∂y.`, ans: A.expr(`${a * m * n}*x^${m - 1}*y^${n - 1}`, '∂²f/∂x∂y =', V), hint: 'Derive em x, depois o resultado em y.', steps: [`∂f/∂x = ${mono(a * m, m - 1, n)}${sg(c)}${Math.abs(c)}`, `∂/∂y: <b>${mono(a * m * n, m - 1, n - 1)}</b>`] };
  } });

topic({ id: 'int-dupla', mod: 'm6', title: 'Integrais duplas',
  lesson: `<p>∬<sub>R</sub> f(x, y) dA = volume sob a superfície. Em retângulo [a, b] × [c, d]:</p>
  <p class="rule">∫<sub>a</sub><sup>b</sup> ( ∫<sub>c</sub><sup>d</sup> f(x, y) dy ) dx — integre de dentro para fora, tratando a outra variável como constante.</p>
  <p class="ex">∫₀²∫₀³ xy dy dx = ∫₀² x·${frac(9, 2)} dx = ${frac(9, 2)}·2 = 9.</p>
  <p>Regiões não retangulares: o limite de dentro pode depender da variável de fora (ex.: 0 ≤ y ≤ x).</p>`,
  gen(L, R) {
    const a = R.i(1, 4), b = R.i(1, 4), k = R.i(1, 5);
    if (L === 1) return { html: `∫<sub>0</sub><sup>${a}</sup>∫<sub>0</sub><sup>${b}</sup> ${k} dy dx = ?`, ans: A.num(k * a * b), hint: 'Constante: k × área do retângulo.', steps: [`${k}·${a}·${b} = <b>${k * a * b}</b>`] };
    if (L === 2) { const v = new Fr(a * a * b * b, 4); return { html: `∫<sub>0</sub><sup>${a}</sup>∫<sub>0</sub><sup>${b}</sup> xy dy dx = ?`, ans: { ...A.frac(v), simp: true }, hint: 'Dentro: ∫y dy = y²/2.', steps: [`∫<sub>0</sub><sup>${b}</sup> xy dy = x·${frac(b * b, 2)}`, `∫<sub>0</sub><sup>${a}</sup> ${frac(b * b, 2)}x dx = ${frac(b * b, 2)}·${frac(a * a, 2)} = <b>${v.html()}</b>`] }; }
    if (L === 3) { const p = R.i(1, 4), q = R.i(1, 4); const v = new Fr(p * a * a * b, 2).add(new Fr(q * a * b * b, 2)); return { html: `∫<sub>0</sub><sup>${a}</sup>∫<sub>0</sub><sup>${b}</sup> (${p === 1 ? '' : p}x + ${q === 1 ? '' : q}y) dy dx = ?`, ans: { ...A.frac(v), simp: true }, hint: 'Separe em duas integrais.', steps: [`∬${p}x = ${p}·${frac(a * a, 2)}·${b} = ${new Fr(p * a * a * b, 2).html()}`, `∬${q}y = ${q}·${a}·${frac(b * b, 2)} = ${new Fr(q * a * b * b, 2).html()}`, `Soma: <b>${v.html()}</b>`] }; }
    if (L === 4) { const v = new Fr(k * a * a, 2); return { html: `∫<sub>0</sub><sup>${a}</sup>∫<sub>0</sub><sup>x</sup> ${k} dy dx = ?`, ans: { ...A.frac(v), simp: true }, hint: 'Dentro: ∫₀ˣ k dy = kx.', steps: [`∫<sub>0</sub><sup>x</sup>${k} dy = ${k}x`, `∫<sub>0</sub><sup>${a}</sup>${k}x dx = <b>${v.html()}</b>`] }; }
    const v = new Fr(a ** 4, 8); return { html: `∫<sub>0</sub><sup>${a}</sup>∫<sub>0</sub><sup>x</sup> xy dy dx = ?`, ans: { ...A.frac(v), simp: true }, hint: 'Dentro: x·y²/2 de 0 a x = x³/2.', steps: [`∫<sub>0</sub><sup>x</sup>xy dy = ${frac('x³', 2)}`, `∫<sub>0</sub><sup>${a}</sup>${frac('x³', 2)}dx = ${frac(sup(a, 4), 8)} = <b>${v.html()}</b>`] };
  } });

topic({ id: 'int-tripla', mod: 'm6', title: 'Integrais triplas',
  lesson: `<p>∭<sub>E</sub> f dV: integra em 3 variáveis. Com f = 1, dá o <b>volume</b> da região.</p>
  <p>Numa caixa [0,a]×[0,b]×[0,c], se f = g(x)·h(y)·k(z), a integral é o produto das três integrais simples.</p>
  <p class="ex">∭ xyz dV na caixa [0,2]³ = (∫₀²x dx)³ = 2³ = 8.</p>
  <p>Tetraedro x, y, z ≥ 0, x + y + z ≤ a: volume = ${frac('a³', 6)}.</p>`,
  gen(L, R) {
    const a = R.i(1, 4), b = R.i(1, 4), c = R.i(1, 4), k = R.i(1, 5);
    if (L === 1) return { html: `∭ ${k} dV na caixa [0,${a}]×[0,${b}]×[0,${c}]`, ans: A.num(k * a * b * c), hint: 'k × volume da caixa.', steps: [`${k}·${a}·${b}·${c} = <b>${k * a * b * c}</b>`] };
    if (L <= 3) { const v = new Fr(a * a * b * b * c * c, 8); return { html: `∭ xyz dV na caixa [0,${a}]×[0,${b}]×[0,${c}]`, ans: { ...A.frac(v), simp: true }, hint: 'Produto de ∫x dx, ∫y dy, ∫z dz.', steps: [`${frac(a * a, 2)}·${frac(b * b, 2)}·${frac(c * c, 2)} = <b>${v.html()}</b>`] }; }
    if (L === 4) { const v = new Fr(a * b * c * (a + b + c), 2); return { html: `∭ (x + y + z) dV na caixa [0,${a}]×[0,${b}]×[0,${c}]`, ans: { ...A.frac(v), simp: true }, hint: '∭x dV = (a²/2)·b·c, etc.', steps: [`${frac(a * a, 2)}·${b * c} + ${frac(b * b, 2)}·${a * c} + ${frac(c * c, 2)}·${a * b}`, `= <b>${v.html()}</b>`] }; }
    const v = new Fr(a ** 3, 6); return { html: `Volume do tetraedro x, y, z ≥ 0 e x + y + z ≤ ${a}`, ans: { ...A.frac(v, 'V ='), simp: true }, hint: '∫₀ᵃ∫₀^(a−x)∫₀^(a−x−y) dz dy dx.', steps: [`V = ${frac(sup(a, 3), 6)} = <b>${v.html()}</b>`] };
  } });

topic({ id: 'edo', mod: 'm6', title: 'Equações diferenciais de 1ª ordem',
  lesson: `<p>Uma EDO relaciona uma função com suas derivadas. A mais importante em engenharia:</p>
  <p class="rule">y' = k·y &nbsp;⇒&nbsp; y(t) = y(0)·${sup('e', 'kt')}</p>
  <p><b>Separáveis</b>: ${frac('dy', 'dx')} = g(x)h(y) → separe ${frac('dy', 'h(y)')} = g(x)dx e integre os dois lados.</p>
  <p class="ex">Circuito RC carregando: v(t) = V(1 − ${sup('e', '−t/RC')}). Descarregando: v(t) = V₀${sup('e', '−t/RC')}. τ = RC é a constante de tempo.</p>`,
  gen(L, R) {
    const y0 = R.i(1, 9), k = R.nz(-3, 3);
    if (L === 1) return { html: `Resolva y' = ${fmtN(k)}y com y(0) = ${y0}. Escreva y(t).`, ans: A.expr(`${y0}*exp(${k}*t)`, 'y(t) =', ['t'], false, [0.1, 1]), hint: 'y = y(0)·e^(kt).', steps: [`y(t) = <b>${y0}${sup('e', polyH({ 1: k }, 't'))}</b>`] };
    if (L === 2) return { html: `y' = ${fmtN(k)}y, y(0) = ${y0}. Calcule y(1). (digite com <code>e</code>)`, ans: A.num(y0 * Math.exp(k)), hint: 'Monte y(t) e substitua t = 1.', steps: [`y(1) = <b>${y0}${sup('e', fmtN(k))}</b>`] };
    if (L === 3) { const c = R.nz(-4, 4); return { html: `Resolva dy/dx = ${fmtN(2 * c)}x com y(0) = ${y0}.`, ans: A.expr(`${c}*x^2+${y0}`, 'y(x) =', ['x']), hint: 'Integre os dois lados e use a condição inicial para achar C.', steps: [`y = ${polyH({ 2: c })} + C`, `y(0) = C = ${y0}`, `y = <b>${polyH({ 2: c, 0: y0 })}</b>`] }; }
    if (L === 4) { const T = R.i(2, 10); return { html: `Uma grandeza decai como y = y₀${sup('e', '−kt')} e cai pela metade em ${T} s. Qual é k? (use <code>ln(2)</code>)`, ans: A.num(Math.log(2) / T, 'k ='), hint: 'y₀/2 = y₀e^(−kT) → k = ln2/T.', steps: [`${frac(1, 2)} = ${sup('e', `−k·${T}`)} → −${T}k = ln(1/2) = −ln 2`, `k = <b>${frac('ln 2', T)}</b>`] }; }
    const V = R.pick([5, 10, 12, 20]), Rr = R.pick([1, 2, 5, 10]), C = R.pick([100, 200, 500]), n = R.i(1, 3); const tau = Rr * 1000 * C * 1e-6;
    return { html: `Capacitor carregando: v(t) = ${V}(1 − ${sup('e', '−t/RC')}), R = ${Rr} kΩ, C = ${C} µF. Calcule v após t = ${n}τ (τ = RC). (pode usar <code>e</code>)`, ans: A.num(V * (1 - Math.exp(-n)), 'v ='), hint: 't/RC = n quando t = nτ.', steps: [`τ = RC = ${fmtN(tau)} s; t/τ = ${n}`, `v = ${V}(1 − ${sup('e', -n)}) ≈ <b>${fmtN(Math.round(V * (1 - Math.exp(-n)) * 100) / 100)} V</b>`] };
  } });

// =================== MÓDULO 7 ===================
topic({ id: 'cpx1', mod: 'm7', title: 'Números complexos: operações',
  lesson: `<p>Em engenharia elétrica usamos <b>j</b> (j² = −1) para não confundir com corrente i. z = a + bj: a = parte real, b = parte imaginária.</p>
  <ul><li>Soma: (a + bj) + (c + dj) = (a + c) + (b + d)j</li><li>Produto: distributiva, lembrando j² = −1</li><li>Conjugado: z̄ = a − bj; z·z̄ = a² + b²</li><li>Divisão: multiplique em cima e embaixo pelo conjugado do denominador</li></ul>
  <p class="ex">(2 + 3j)(1 − j) = 2 − 2j + 3j − 3j² = 2 + j + 3 = 5 + j.</p>`,
  gen(L, R) {
    const a = R.i(-6, 6), b = R.nz(-6, 6), c = R.i(-6, 6), d = R.nz(-6, 6);
    if (L === 1) return { html: `(${cpx(a, b)}) + (${cpx(c, d)}) = ?`, ans: A.fields([{ lab: 'Re =', v: a + c }, { lab: 'Im =', v: b + d }]), hint: 'Real com real, imaginário com imaginário.', steps: [`<b>${cpx(a + c, b + d)}</b>`] };
    if (L === 2) { const k = R.nz(-4, 4); return { html: `${fmtN(k)}·(${cpx(a, b)}) − (${cpx(c, d)}) = ?`, ans: A.fields([{ lab: 'Re =', v: k * a - c }, { lab: 'Im =', v: k * b - d }]), hint: 'Distribua e junte.', steps: [`<b>${cpx(k * a - c, k * b - d)}</b>`] }; }
    if (L === 3) return { html: `(${cpx(a, b)})·(${cpx(c, d)}) = ?`, ans: A.fields([{ lab: 'Re =', v: a * c - b * d }, { lab: 'Im =', v: a * d + b * c }]), hint: 'Distributiva e j² = −1.', steps: [`${fmtN(a * c)} + ${par(a * d)}j + ${par(b * c)}j + ${par(b * d)}j²`, `j² = −1 → <b>${cpx(a * c - b * d, a * d + b * c)}</b>`] };
    if (L === 4) { const den = c * c + d * d; const re = new Fr(a * c + b * d, den), im = new Fr(b * c - a * d, den); return { html: `${frac(cpx(a, b), cpx(c, d))} = ?`, ans: { t: 'fields', f: [{ lab: 'Re =', v: re.v }, { lab: 'Im =', v: im.v }] }, hint: 'Multiplique pelo conjugado do denominador.', steps: [`× ${frac(cpx(c, -d), cpx(c, -d))}`, `Denominador: ${c * c} + ${d * d} = ${den}`, `Numerador: ${cpx(a * c + b * d, b * c - a * d)}`, `Re = <b>${re.html()}</b>, Im = <b>${im.html()}</b>`] }; }
    const n = R.i(2, 15); const vals = [[1, 0], [0, 1], [-1, 0], [0, -1]]; const [re, im] = vals[n % 4];
    return { html: `j<sup>${n}</sup> = ?`, ans: A.fields([{ lab: 'Re =', v: re }, { lab: 'Im =', v: im }]), hint: 'As potências de j se repetem de 4 em 4: j, −1, −j, 1.', steps: [`${n} ÷ 4 deixa resto ${n % 4}`, `j<sup>${n % 4}</sup> = <b>${['1', 'j', '−1', '−j'][n % 4]}</b>`] };
  } });

topic({ id: 'cpx2', mod: 'm7', title: 'Complexos: módulo, ângulo e forma polar (fasores)',
  lesson: `<p>z = a + bj como seta no plano: <b>módulo</b> |z| = ${sqrtH('a² + b²')} e <b>ângulo</b> θ = arctg(b/a) (cuidado com o quadrante).</p>
  <p class="rule">Forma polar: z = r∠θ = r(cos θ + j·sen θ) = r·${sup('e', 'jθ')}</p>
  <p>Multiplicar: módulos multiplicam, ângulos <b>somam</b>. Dividir: módulos dividem, ângulos subtraem. É assim que se calculam impedâncias e fasores em CA.</p>
  <p class="ex">1 + j = √2∠45°. &nbsp; 2∠30° · 3∠60° = 6∠90° = 6j.</p>`,
  gen(L, R) {
    if (L === 1) { const [p, q, r] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10]]); const a = R.sign() * p, b = R.sign() * q; return { html: `|${cpx(a, b)}| = ?`, ans: A.num(r), hint: '√(a² + b²).', steps: [`√(${p * p} + ${q * q}) = <b>${r}</b>`] }; }
    if (L === 2) { const [a, b, th] = R.pick([[1, 1, 45], [1, -1, -45], [0, 2, 90], [-3, 0, 180], [-1, 1, 135], [2, 0, 0]]); return { html: `Ângulo (em graus, entre −180° e 180°) de z = ${a === 0 ? '' : fmtN(a) + ' '}${b === 0 ? '' : (b < 0 ? '− ' : a === 0 ? '' : '+ ') + (Math.abs(b) === 1 ? '' : Math.abs(b)) + 'j'}`, ans: A.num(th, 'θ ='), hint: 'Desenhe o ponto (a, b) no plano.', steps: [`Ponto (${a}, ${b}) → θ = <b>${th}°</b>`] }; }
    if (L === 3) { const r = R.i(1, 9), th = R.pick([0, 30, 45, 60, 90, 120, 180, 270]); const re = r * Math.cos(th * Math.PI / 180), im = r * Math.sin(th * Math.PI / 180); return { html: `Converta ${r}∠${th}° para a forma retangular a + bj (pode usar <code>sqrt</code>).`, ans: { t: 'fields', f: [{ lab: 'a =', v: Math.abs(re) < 1e-12 ? 0 : re }, { lab: 'b =', v: Math.abs(im) < 1e-12 ? 0 : im }] }, hint: 'a = r cos θ, b = r sen θ.', steps: [`a = ${r}·cos ${th}°, b = ${r}·sen ${th}°`, `a ≈ ${fmtN(Math.round(re * 1000) / 1000)}, b ≈ ${fmtN(Math.round(im * 1000) / 1000)}`] }; }
    if (L === 4) { const r1 = R.i(1, 6), r2 = R.i(1, 6), t1 = R.pick([10, 20, 30, 45, 60]), t2 = R.pick([15, 30, 45, -20, -60]); return { html: `(${r1}∠${t1}°)·(${r2}∠${t2}°) = r∠θ`, ans: A.fields([{ lab: 'r =', v: r1 * r2 }, { lab: 'θ (graus) =', v: t1 + t2 }]), hint: 'Multiplica módulos, soma ângulos.', steps: [`r = ${r1}·${r2} = <b>${r1 * r2}</b>, θ = ${t1}° + ${par(t2)}° = <b>${t1 + t2}°</b>`] }; }
    const a = R.i(-7, 7), b = R.nz(-7, 7); return { html: `z = ${cpx(a, b)}. Calcule z·z̄.`, ans: A.num(a * a + b * b), hint: 'z·z̄ = a² + b² (sempre real).', steps: [`${a * a} + ${b * b} = <b>${a * a + b * b}</b>`] };
  } });

topic({ id: 'sinal-sen', mod: 'm7', title: 'Sinais senoidais: amplitude, frequência, fase',
  lesson: `<p>x(t) = A·cos(ωt + φ) = A·cos(2πf·t + φ)</p>
  <ul><li><b>A</b>: amplitude (valor de pico)</li><li><b>f</b>: frequência em Hz (ciclos por segundo); <b>ω = 2πf</b> em rad/s</li><li><b>T = 1/f</b>: período</li><li><b>φ</b>: fase (deslocamento), em rad ou graus</li></ul>
  <p class="ex">A tomada no Brasil: 127 V eficaz, 60 Hz → ω = 120π ≈ 377 rad/s, T ≈ 16,7 ms, pico ≈ 179,6 V.</p>`,
  gen(L, R) {
    const Am = R.i(1, 20), f = R.pick([50, 60, 100, 200, 250, 500, 1000]);
    if (L === 1) return { html: `x(t) = ${Am}·cos(${2 * f}πt). Qual a amplitude?`, ans: A.num(Am, 'A ='), hint: 'O número na frente do cos.', steps: [`<b>${Am}</b>`] };
    if (L === 2) return { html: `x(t) = ${Am}·cos(${2 * f}πt). Qual a frequência f (Hz)?`, ans: A.num(f, 'f ='), hint: 'ω = 2πf.', steps: [`ω = ${2 * f}π = 2πf → f = <b>${f} Hz</b>`] };
    if (L === 3) return { html: `Um sinal tem f = ${f} Hz. Qual o período T em milissegundos?`, ans: A.num(1000 / f, 'T (ms) ='), hint: 'T = 1/f; ×1000 para ms.', steps: [`T = 1/${f} s = <b>${fmtN(1000 / f)} ms</b>`] };
    if (L === 4) return { html: `Um sinal tem f = ${f} Hz. Qual a frequência angular ω (rad/s)? (pode digitar <code>pi</code>)`, ans: A.num(2 * Math.PI * f, 'ω ='), hint: 'ω = 2πf.', steps: [`ω = 2π·${f} = <b>${2 * f}π</b> ≈ ${fmtN(Math.round(2 * Math.PI * f))} rad/s`] };
    const [p, q] = R.pick([[1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4]]); return { html: `x(t) = cos(ωt + ${frac(p === 1 ? 'π' : p + 'π', q)}). Qual a fase em graus?`, ans: A.num(180 * p / q, 'φ ='), hint: 'π rad = 180°.', steps: [`<b>${180 * p / q}°</b>`] };
  } });

topic({ id: 'sinal-op', mod: 'm7', title: 'Operações com sinais: degrau, rampa e deslocamento',
  lesson: `<p><b>Degrau unitário</b> u(t): vale 0 para t &lt; 0 e 1 para t ≥ 0. <b>Rampa</b> r(t) = t·u(t).</p>
  <ul><li>x(t − t₀): desloca para a <b>direita</b> t₀ (atraso)</li><li>x(t + t₀): desloca para a esquerda (adianta)</li><li>A·x(t): escala vertical</li><li>x(−t): espelha no eixo vertical</li></ul>
  <p class="ex">u(t − 1) − u(t − 3) = pulso de altura 1 entre t = 1 e t = 3.</p>
  <p>Desenhe no quadriculado (eixo horizontal = t). Saltos podem ser feitos com traço vertical.</p>`,
  gen(L, R) {
    const u = t => (t >= 0 ? 1 : 0); const view = { x0: -5, x1: 6, y0: -4, y1: 5 };
    const t0 = R.i(-3, 3), Am = R.pick([1, 2, 3, -2]);
    if (L === 1) return { html: `Desenhe x(t) = u(t ${t0 < 0 ? '+' : '−'} ${Math.abs(t0)})`, ans: A.draw(t => u(t - t0), view), hint: `Degrau que "liga" em t = ${t0}.`, steps: [`0 para t &lt; ${t0}`, `1 para t ≥ ${t0}`] };
    if (L === 2) return { html: `Desenhe x(t) = ${fmtN(Am)}·u(t ${t0 < 0 ? '+' : '−'} ${Math.abs(t0)})`, ans: A.draw(t => Am * u(t - t0), view), hint: `Liga em t = ${t0} com altura ${fmtN(Am)}.`, steps: [`0 antes de ${t0}; ${fmtN(Am)} depois`] };
    if (L === 3) { const a = R.i(-3, 1), b = a + R.i(1, 4); return { html: `Desenhe o pulso x(t) = u(t ${a < 0 ? '+' : '−'} ${Math.abs(a)}) − u(t − ${b})`, ans: A.draw(t => u(t - a) - u(t - b), view), hint: `Liga em ${a}, desliga em ${b}.`, steps: [`1 entre t = ${a} e t = ${b}; 0 fora`] }; }
    if (L === 4) { const s = R.i(-2, 2); return { html: `Desenhe a rampa deslocada x(t) = r(t ${s < 0 ? '+' : '−'} ${Math.abs(s)}) = (t ${s < 0 ? '+' : '−'} ${Math.abs(s)})·u(t ${s < 0 ? '+' : '−'} ${Math.abs(s)})`, ans: A.draw(t => (t - s) * u(t - s), view), hint: `0 até t = ${s}, depois sobe com inclinação 1.`, steps: [`Zero para t &lt; ${s}`, `Reta de inclinação 1 a partir de (${s}, 0)`] }; }
    const s = R.i(-1, 2); return { html: `Desenhe x(t) = u(−t + ${s})  (espelhamento + deslocamento)`, ans: A.draw(t => u(-t + s), view), hint: `u(−t + ${s}) = 1 quando −t + ${s} ≥ 0, ou seja, t ≤ ${s}.`, steps: [`Vale 1 para t ≤ ${s}`, `Vale 0 para t &gt; ${s}`] };
  } });

topic({ id: 'energia', mod: 'm7', title: 'Energia e potência de sinais',
  lesson: `<p class="rule">Energia: E = ∫<sub>−∞</sub><sup>∞</sup> |x(t)|² dt &nbsp;&nbsp; Potência média: P = ${frac(1, 'T')}∫<sub>T</sub> |x(t)|² dt</p>
  <ul><li>Pulsos que acabam → sinais de <b>energia</b> (E finita, P = 0)</li><li>Periódicos → sinais de <b>potência</b> (P finita, E infinita)</li></ul>
  <p>Senoide A·cos(ωt): P = ${frac('A²', 2)}; valor eficaz (RMS) = ${frac('A', '√2')}. Constante C: P = C².</p>
  <p class="ex">Pulso de altura 3 e duração 2 s: E = 3²·2 = 18.</p>`,
  gen(L, R) {
    const Am = R.i(1, 6), T = R.i(1, 5), a = R.i(1, 5);
    if (L === 1) return { html: `Energia de um pulso retangular de amplitude ${Am} e duração ${T} s`, ans: A.num(Am * Am * T, 'E ='), hint: 'E = A²·T.', steps: [`${Am}²·${T} = <b>${Am * Am * T}</b>`] };
    if (L === 2) return { html: `Energia de x(t) = ${Am}${sup('e', `−${a}t`)}u(t)`, ans: { ...A.frac(new Fr(Am * Am, 2 * a), 'E ='), simp: true }, hint: '∫₀^∞ A²e^(−2at)dt = A²/(2a).', steps: [`∫<sub>0</sub><sup>∞</sup> ${Am * Am}${sup('e', `−${2 * a}t`)} dt = ${frac(Am * Am, 2 * a)} = <b>${new Fr(Am * Am, 2 * a).html()}</b>`] };
    if (L === 3) return { html: `Potência média de x(t) = ${Am}cos(${a * 100}t)`, ans: { ...A.frac(new Fr(Am * Am, 2), 'P ='), simp: true }, hint: 'P = A²/2.', steps: [`${frac(`${Am}²`, 2)} = <b>${new Fr(Am * Am, 2).html()}</b>`] };
    if (L === 4) { const C = R.i(1, 5); return { html: `Potência média de x(t) = ${C} + ${Am}cos(${a * 100}t)`, ans: { ...A.frac(new Fr(2 * C * C + Am * Am, 2), 'P ='), simp: true }, hint: 'Componentes de frequências diferentes: potências somam. P = C² + A²/2.', steps: [`${C}² + ${frac(`${Am}²`, 2)} = <b>${new Fr(2 * C * C + Am * Am, 2).html()}</b>`] }; }
    const Vp = R.pick([10, 100, 127 * Math.SQRT2, 220 * Math.SQRT2, 311, 170]); return { html: `Valor eficaz (RMS) de uma senoide de pico ${fmtN(Math.round(Vp * 100) / 100)} V`, ans: A.num(Vp / Math.SQRT2, 'V<sub>rms</sub> ='), hint: 'RMS = pico/√2.', steps: [`${fmtN(Math.round(Vp * 100) / 100)}/√2 ≈ <b>${fmtN(Math.round(Vp / Math.SQRT2 * 100) / 100)} V</b>`] };
  } });

topic({ id: 'fourier-s', mod: 'm7', title: 'Série de Fourier',
  lesson: `<p>Todo sinal periódico (razoável) é uma soma de senos e cossenos de frequências múltiplas da fundamental ω₀ = 2π/T:</p>
  <p class="rule">f(t) = ${frac('a₀', 2)} + Σ [aₙcos(nω₀t) + bₙsen(nω₀t)]</p>
  <p>a₀/2 = <b>valor médio</b>. Função <b>par</b> (simétrica): só cossenos (bₙ = 0). Função <b>ímpar</b>: só senos (aₙ = 0).</p>
  <p class="ex">Onda quadrada ímpar ±A, período 2π: bₙ = ${frac('4A', 'nπ')} para n ímpar e 0 para n par. Dente de serra f(t) = t em (−π, π): bₙ = ${frac('2(−1)ⁿ⁺¹', 'n')}.</p>
  <p>O n-ésimo harmônico tem frequência n·f₀.</p>`,
  gen(L, R) {
    const Am = R.i(1, 6);
    if (L === 1) { const C = R.i(-4, 4); return { html: `Qual o valor médio (a₀/2) de x(t) = ${C} + ${Am}sen(t) + ${R.i(1, 4)}cos(3t)?`, ans: A.num(C, 'a₀/2 ='), hint: 'Senos e cossenos têm média zero.', steps: [`<b>${C}</b>`] }; }
    if (L === 2) return { html: `Onda quadrada ímpar de amplitude ${Am} e período 2π. Calcule b₁. (pode usar <code>pi</code>)`, ans: A.num(4 * Am / Math.PI, 'b₁ ='), hint: 'bₙ = 4A/(nπ) para n ímpar.', steps: [`b₁ = ${frac(`4·${Am}`, 'π')} = <b>${frac(4 * Am, 'π')}</b>`] };
    if (L === 3) { const n = R.i(2, 7); return { html: `Mesma onda quadrada (amplitude ${Am}). Calcule b<sub>${n}</sub>.`, ans: A.num(n % 2 ? 4 * Am / (n * Math.PI) : 0, `b<sub>${n}</sub> =`), hint: 'Lembre que harmônicos pares somem.', steps: [n % 2 ? `${frac(`4·${Am}`, `${n}π`)} = <b>${frac(4 * Am, n + 'π')}</b>` : `n = ${n} é par → <b>0</b>`] }; }
    if (L === 4) { const n = R.i(1, 6); const v = new Fr(2 * (n % 2 ? 1 : -1), n); return { html: `f(t) = t em (−π, π), periódica. Calcule b<sub>${n}</sub>.`, ans: { ...A.frac(v, `b<sub>${n}</sub> =`), simp: true }, hint: 'bₙ = 2(−1)ⁿ⁺¹/n.', steps: [`${frac(`2·(−1)<sup>${n + 1}</sup>`, n)} = <b>${v.html()}</b>`] }; }
    const f0 = R.pick([50, 60, 100, 1000]), n = R.i(2, 9); return { html: `Um sinal periódico tem f₀ = ${f0} Hz. Qual a frequência do ${n}º harmônico (Hz)?`, ans: A.num(n * f0), hint: 'n·f₀.', steps: [`${n}·${f0} = <b>${n * f0} Hz</b>`] };
  } });

topic({ id: 'laplace', mod: 'm7', title: 'Transformada de Laplace',
  lesson: `<p class="rule">F(s) = ℒ{f(t)} = ∫<sub>0</sub><sup>∞</sup> f(t)${sup('e', '−st')} dt</p>
  <table class="tb"><tr><th>f(t)</th><th>F(s)</th></tr><tr><td>1 (ou u(t))</td><td>${frac(1, 's')}</td></tr><tr><td>tⁿ</td><td>${frac('n!', 'sⁿ⁺¹')}</td></tr><tr><td>${sup('e', 'at')}</td><td>${frac(1, 's − a')}</td></tr><tr><td>sen(ωt)</td><td>${frac('ω', 's² + ω²')}</td></tr><tr><td>cos(ωt)</td><td>${frac('s', 's² + ω²')}</td></tr><tr><td>${sup('e', 'at')}f(t)</td><td>F(s − a)</td></tr></table>
  <p>Linear: ℒ{a·f + b·g} = aF + bG. Derivada: ℒ{f'} = sF(s) − f(0). Digite em função de <b>s</b>, ex.: <code>3/(s+2)</code>.</p>`,
  gen(L, R) {
    const a = R.nz(-4, 4), w = R.i(1, 5), k = R.nz(-5, 5), n = R.i(1, 4); const V = ['s'], D = [6, 9];
    if (L === 1) return { html: `ℒ{${fmtN(k)}${sup('e', polyH({ 1: a }, 't'))}} = ?`, ans: A.expr(`${k}/(s-(${a}))`, 'F(s) =', V, false, D), hint: 'ℒ{e^(at)} = 1/(s − a).', steps: [`<b>${frac(fmtN(k), `s ${a < 0 ? '+' : '−'} ${Math.abs(a)}`)}</b>`] };
    if (L === 2) return { html: `ℒ{${fmtN(k)}${n === 1 ? 't' : sup('t', n)}} = ?`, ans: A.expr(`${k * fact(n)}/s^${n + 1}`, 'F(s) =', V, false, D), hint: 'ℒ{tⁿ} = n!/sⁿ⁺¹.', steps: [`${fmtN(k)}·${frac(n + '!', sup('s', n + 1))} = <b>${frac(fmtN(k * fact(n)), sup('s', n + 1))}</b>`] };
    if (L === 3) { const isS = R.f() < 0.5; return { html: `ℒ{${isS ? 'sen' : 'cos'}(${w}t)} = ?`, ans: A.expr(isS ? `${w}/(s^2+${w * w})` : `s/(s^2+${w * w})`, 'F(s) =', V, false, D), hint: 'Veja a tabela.', steps: [`<b>${frac(isS ? w : 's', `s² + ${w * w}`)}</b>`] }; }
    if (L === 4) { const c = R.i(1, 6); return { html: `ℒ{${c} + ${fmtN(k)}t + ${sup('e', polyH({ 1: a }, 't'))}} = ?`, ans: A.expr(`${c}/s+${k}/s^2+1/(s-(${a}))`, 'F(s) =', V, false, D), hint: 'Linearidade: transforme cada termo.', steps: [`<b>${frac(c, 's')} + ${frac(fmtN(k), 's²')} + ${frac(1, `s ${a < 0 ? '+' : '−'} ${Math.abs(a)}`)}</b>`] }; }
    return { html: `ℒ{${sup('e', polyH({ 1: a }, 't'))}sen(${w}t)} = ?`, ans: A.expr(`${w}/((s-(${a}))^2+${w * w})`, 'F(s) =', V, false, D), hint: 'Deslocamento em s: troque s por (s − a).', steps: [`<b>${frac(w, `(s ${a < 0 ? '+' : '−'} ${Math.abs(a)})² + ${w * w}`)}</b>`] };
  } });

topic({ id: 'laplace-inv', mod: 'm7', title: 'Laplace inversa e frações parciais',
  lesson: `<p>Para voltar de F(s) para f(t): reescreva F(s) como soma de termos da tabela.</p>
  <p class="rule">Frações parciais: ${frac('K', '(s + a)(s + b)')} = ${frac('A', 's + a')} + ${frac('B', 's + b')}. Ache A tampando (s + a) e substituindo s = −a (método do "tampa").</p>
  <p class="ex">${frac(1, 's(s + 2)')} = ${frac('1/2', 's')} − ${frac('1/2', 's + 2')} → f(t) = ${frac(1, 2)}(1 − ${sup('e', '−2t')}).</p>
  <p>Digite em função de <b>t</b>, ex.: <code>3e^(-2t)</code>.</p>`,
  gen(L, R) {
    const a = R.i(1, 5), k = R.nz(-6, 6), w = R.i(1, 4); const V = ['t'], D = [0.1, 2];
    if (L === 1) return { html: `ℒ⁻¹{${frac(fmtN(k), `s + ${a}`)}} = ?`, ans: A.expr(`${k}*exp(-${a}*t)`, 'f(t) =', V, false, D), hint: '1/(s − a) ↔ e^(at).', steps: [`<b>${fmtN(k)}${sup('e', `−${a}t`)}</b>`] };
    if (L === 2) return { html: `ℒ⁻¹{${frac(`${k === 1 ? '' : fmtN(k)}s`, `s² + ${w * w}`)}} = ?`, ans: A.expr(`${k}*cos(${w}*t)`, 'f(t) =', V, false, D), hint: 's/(s² + ω²) ↔ cos ωt.', steps: [`<b>${fmtN(k)}cos(${w}t)</b>`] };
    if (L === 3) { const n = R.i(1, 3); return { html: `ℒ⁻¹{${frac(fact(n) * Math.abs(k), sup('s', n + 1))}} = ?`, ans: A.expr(`${Math.abs(k)}*t^${n}`, 'f(t) =', V, false, D), hint: 'n!/sⁿ⁺¹ ↔ tⁿ.', steps: [`<b>${Math.abs(k)}${sup('t', n)}</b>`] }; }
    if (L === 4) { let b; do { b = R.i(1, 6); } while (b === a); const K = (b - a) * R.nz(-3, 3); const c = K / (b - a);
      return { html: `ℒ⁻¹{${frac(fmtN(K), `(s + ${a})(s + ${b})`)}} = ?`, ans: A.expr(`${c}*(exp(-${a}*t)-exp(-${b}*t))`, 'f(t) =', V, false, D), hint: `Frações parciais: A = K/(${b} − ${a}) e B = −A.`, steps: [`A = ${frac(fmtN(K), `−${a} + ${b}`)} = ${fmtN(c)}; B = ${fmtN(-c)}`, `${frac(fmtN(c), `s + ${a}`)} − ${frac(fmtN(c), `s + ${b}`)}`, `f(t) = <b>${fmtN(c)}(${sup('e', `−${a}t`)} − ${sup('e', `−${b}t`)})</b>`] }; }
    return { html: `ℒ⁻¹{${frac(fmtN(k), `s(s + ${a})`)}} = ? &nbsp;(resposta ao degrau de um sistema de 1ª ordem)`, ans: A.expr(`${k}/${a}*(1-exp(-${a}*t))`, 'f(t) =', V, false, D), hint: `Tampa: em s = 0 → ${fmtN(k)}/${a}; em s = −${a} → −${fmtN(k)}/${a}.`, steps: [`${frac(fmtN(k), `s(s + ${a})`)} = ${frac(new Fr(k, a).html(), 's')} − ${frac(new Fr(k, a).html(), `s + ${a}`)}`, `f(t) = <b>${new Fr(k, a).html()}(1 − ${sup('e', `−${a}t`)})</b>`] };
  } });

topic({ id: 'convol', mod: 'm7', title: 'Convolução',
  lesson: `<p class="rule">(x * h)(t) = ∫ x(τ)·h(t − τ) dτ</p>
  <p>Interpretação: a saída de um sistema linear é a convolução da entrada com a resposta ao impulso h(t). Passo a passo: espelhe h, desloque por t, multiplique e calcule a área.</p>
  <ul><li>δ(t − t₀) * x(t) = x(t − t₀)</li><li>u(t) * u(t) = t·u(t)</li><li>Em Laplace: convolução vira <b>produto</b>: X(s)·H(s)</li></ul>
  <p class="ex">u(t) * ${sup('e', '−at')}u(t) = ${frac(1, 'a')}(1 − ${sup('e', '−at')})u(t).</p>`,
  gen(L, R) {
    const t0 = R.i(1, 6), a = R.i(1, 4);
    if (L === 1) return { html: `Calcule (u * u)(t) em t = ${t0}`, ans: A.num(t0), hint: 'u * u = t·u(t).', steps: [`∫<sub>0</sub><sup>t</sup> 1 dτ = t → <b>${t0}</b>`] };
    if (L === 2) { const s = R.i(1, 4); return { html: `y(t) = δ(t − ${s}) * x(t), com x(t) = t². Quanto vale y(${s + t0})?`, ans: A.num(t0 * t0), hint: 'δ(t − t₀) * x(t) = x(t − t₀).', steps: [`y(t) = (t − ${s})²`, `y(${s + t0}) = ${t0}² = <b>${t0 * t0}</b>`] }; }
    if (L === 3) return { html: `Calcule [u * ${sup('e', `−${a}t`)}u](t) em t = 1. (pode usar <code>e</code>)`, ans: A.num((1 - Math.exp(-a)) / a), hint: '(1/a)(1 − e^(−at)).', steps: [`∫<sub>0</sub><sup>1</sup> ${sup('e', `−${a}τ`)}dτ = ${frac(1, a)}(1 − ${sup('e', -a)})`] };
    if (L === 4) { const T = R.i(1, 4); return { html: `Dois pulsos retangulares iguais, altura 1 e largura ${T}, de 0 a ${T}. Qual o valor máximo da convolução?`, ans: A.num(T), hint: 'O resultado é um triângulo; o pico ocorre quando os pulsos se sobrepõem totalmente.', steps: [`Sobreposição total: área = 1·1·${T} = <b>${T}</b> (em t = ${T})`] }; }
    let b; do { b = R.i(1, 4); } while (b === a); return { html: `Use Laplace: [${sup('e', `−${a}t`)}u * ${sup('e', `−${b}t`)}u](t) = ? (expressão em t)`, ans: A.expr(`(exp(-${a}*t)-exp(-${b}*t))/(${b - a})`, 'y(t) =', ['t'], false, [0.1, 2]), hint: `Produto: 1/((s + ${a})(s + ${b})) e frações parciais.`, steps: [`Y(s) = ${frac(1, `(s + ${a})(s + ${b})`)}`, `= ${frac(1, b - a)}(${frac(1, `s + ${a}`)} − ${frac(1, `s + ${b}`)})`, `y(t) = <b>${frac(`${sup('e', `−${a}t`)} − ${sup('e', `−${b}t`)}`, b - a)}</b>`] };
  } });

topic({ id: 'fourier-t', mod: 'm7', title: 'Transformada de Fourier',
  lesson: `<p class="rule">X(ω) = ∫<sub>−∞</sub><sup>∞</sup> x(t)${sup('e', '−jωt')} dt</p>
  <p>Mostra "quanto de cada frequência" existe num sinal (espectro). |X(ω)| é o espectro de amplitude.</p>
  <ul><li>${sup('e', '−at')}u(t) ↔ ${frac(1, 'a + jω')} → |X| = ${frac(1, sqrtH('a² + ω²'))}</li><li>δ(t) ↔ 1 (todas as frequências igualmente)</li><li>Pulso retangular A, largura T (centrado) ↔ AT·sinc: X(0) = AT; primeiro zero em ω = ${frac('2π', 'T')}</li><li>x(t − t₀) ↔ ${sup('e', '−jωt₀')}X(ω): o atraso <b>não muda</b> |X(ω)|</li></ul>`,
  gen(L, R) {
    const a = R.pick([3, 4, 6, 8, 5]), Am = R.i(1, 5), T = R.i(1, 6);
    if (L === 1) return { html: `Qual a transformada de Fourier de δ(t) (valor de X(ω))?`, ans: A.num(1, 'X(ω) ='), hint: 'O impulso contém todas as frequências com peso 1.', steps: ['<b>1</b>'] };
    if (L === 2) return { html: `Pulso retangular de amplitude ${Am} e largura ${T}. Quanto vale X(0)?`, ans: A.num(Am * T, 'X(0) ='), hint: 'X(0) = área do sinal.', steps: [`${Am}·${T} = <b>${Am * T}</b>`] };
    if (L === 3) { const [p, q] = R.pick([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12]]); return { html: `x(t) = ${sup('e', `−${p}t`)}u(t). Calcule |X(ω)| em ω = ${q} rad/s.`, ans: { ...A.frac(new Fr(1, Math.hypot(p, q)), '|X| ='), simp: true }, hint: '|X| = 1/√(a² + ω²).', steps: [`${frac(1, sqrtH(`${p * p} + ${q * q}`))} = <b>${frac(1, Math.hypot(p, q))}</b>`] }; }
    if (L === 4) return { html: `Pulso retangular de largura ${T} s. Em que ω (rad/s) ocorre o primeiro zero do espectro? (pode usar <code>pi</code>)`, ans: A.num(2 * Math.PI / T, 'ω ='), hint: 'ω = 2π/T.', steps: [`<b>${frac('2π', T)}</b>`] };
    const s = R.i(1, 5); return { html: `Se |X(ω)| em ω = 2 vale ${Am}, quanto vale o espectro de amplitude de x(t − ${s}) em ω = 2?`, ans: A.num(Am), hint: 'Atraso só muda a fase.', steps: [`|${sup('e', `−jω${s}`)}| = 1 → <b>${Am}</b>`] };
  } });

if (typeof module !== 'undefined') module.exports = { TOPICS, MODULES };

// ===== Caderno do Engenheiro — motor matemático =====
// RNG determinístico, frações, formatação HTML, parser de expressões e corretor.
'use strict';

// ---------- RNG ----------
function makeRng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const R = {
    f: next,
    i: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),          // inteiro [lo,hi]
    nz: (lo, hi) => { let v; do { v = lo + Math.floor(next() * (hi - lo + 1)); } while (v === 0); return v; },
    pick: arr => arr[Math.floor(next() * arr.length)],
    sign: () => (next() < 0.5 ? -1 : 1),
    shuffle: arr => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; },
  };
  return R;
}
function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

// ---------- inteiros / frações ----------
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }
function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }
class Fr {
  constructor(n, d = 1) {
    if (d === 0) throw new Error('den 0');
    if (d < 0) { n = -n; d = -d; }
    const g = gcd(n, d); this.n = n / g; this.d = d / g;
  }
  add(o) { o = toFr(o); return new Fr(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { o = toFr(o); return new Fr(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { o = toFr(o); return new Fr(this.n * o.n, this.d * o.d); }
  div(o) { o = toFr(o); return new Fr(this.n * o.d, this.d * o.n); }
  neg() { return new Fr(-this.n, this.d); }
  get v() { return this.n / this.d; }
  isInt() { return this.d === 1; }
  html() { return this.d === 1 ? fmtN(this.n) : (this.n < 0 ? '−' : '') + frac(Math.abs(this.n), this.d); }
  txt() { return this.d === 1 ? String(this.n) : `${this.n}/${this.d}`; }
}
function toFr(x) { return x instanceof Fr ? x : new Fr(x, 1); }

// ---------- formatação ----------
const MINUS = '−';
function fmtN(x) {               // número bonito: −3, 2,5
  if (typeof x !== 'number') return String(x);
  let r = Math.round(x * 1e6) / 1e6;
  if (Object.is(r, -0)) r = 0;
  return (r < 0 ? MINUS : '') + String(Math.abs(r)).replace('.', ',');
}
function par(x) { return x < 0 ? `(${fmtN(x)})` : fmtN(x); }           // coloca parêntese em negativo
function frac(a, b) { return `<span class="fr"><span class="fn">${a}</span><span class="fd">${b}</span></span>`; }
function sup(b, e) { return `${b}<sup>${e}</sup>`; }
function sqrtH(x) { return `√<span class="ov">${x}</span>`; }
function FH(x) { return x instanceof Fr ? x.html() : fmtN(x); }        // HTML de número ou fração

// Polinômio a partir de coeficientes {grau: coef}, em HTML e texto (para o corretor)
function polyH(coefs, v = 'x') {
  const degs = Object.keys(coefs).map(Number).sort((a, b) => b - a);
  let out = '';
  for (const d of degs) {
    let c = coefs[d]; const cv = c instanceof Fr ? c.v : c;
    if (cv === 0) continue;
    const neg = cv < 0; const ac = c instanceof Fr ? new Fr(Math.abs(c.n), c.d) : Math.abs(c);
    const acv = ac instanceof Fr ? ac.v : ac;
    let coefStr = (acv === 1 && d !== 0) ? '' : (ac instanceof Fr ? ac.html() : fmtN(ac));
    const varStr = d === 0 ? '' : d === 1 ? v : sup(v, d);
    const term = coefStr + varStr;
    if (!out) out = (neg ? MINUS : '') + term; else out += (neg ? ' − ' : ' + ') + term;
  }
  return out || '0';
}
function polyT(coefs, v = 'x') {
  const degs = Object.keys(coefs).map(Number).sort((a, b) => b - a);
  const parts = [];
  for (const d of degs) {
    const c = coefs[d]; const cs = c instanceof Fr ? `(${c.txt()})` : `(${c})`;
    if ((c instanceof Fr ? c.v : c) === 0) continue;
    parts.push(d === 0 ? cs : `${cs}*${v}^${d}`);
  }
  return parts.join('+') || '0';
}
// a·x + b  (linear) bonito
function linH(a, b, v = 'x') { return polyH({ 1: a, 0: b }, v); }
// texto puro (para notas): tira tags
function stripTags(h) { return String(h).replace(/<sup>/g, '^').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }

// ---------- parser de expressões ----------
const FUNCS = {
  sqrt: Math.sqrt, raiz: Math.sqrt, sen: Math.sin, sin: Math.sin, cos: Math.cos, tg: Math.tan, tan: Math.tan,
  ln: Math.log, log: Math.log10, exp: Math.exp, abs: Math.abs, arctg: Math.atan, arctan: Math.atan,
  arcsen: Math.asin, arcsin: Math.asin, arccos: Math.acos, sec: x => 1 / Math.cos(x), cossec: x => 1 / Math.sin(x),
  cotg: x => 1 / Math.tan(x), senh: Math.sinh, cosh: Math.cosh,
};
const FUNC_NAMES = Object.keys(FUNCS).sort((a, b) => b.length - a.length);
const CONSTS = { pi: Math.PI, e: Math.E };

function tokenize(src) {
  let s = String(src).toLowerCase()
    .replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/÷/g, '/').replace(/π/g, 'pi').replace(/√/g, 'sqrt')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, '').replace(/,/g, '.')
    .replace(/\[/g, '(').replace(/\]/g, ')').replace(/\{/g, '(').replace(/\}/g, ')');
  const toks = []; let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (/[0-9.]/.test(ch)) {
      let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const num = s.slice(i, j); if ((num.match(/\./g) || []).length > 1) throw new Error('número inválido');
      toks.push({ k: 'num', v: parseFloat(num) }); i = j; continue;
    }
    if (/[a-z]/.test(ch)) {
      let j = i; while (j < s.length && /[a-z]/.test(s[j])) j++;
      let word = s.slice(i, j);
      while (word.length) {
        const f = FUNC_NAMES.find(n => word.startsWith(n));
        if (f) { toks.push({ k: 'fn', v: f }); word = word.slice(f.length); continue; }
        if (word.startsWith('pi')) { toks.push({ k: 'num', v: Math.PI }); word = word.slice(2); continue; }
        const c = word[0];
        if (c === 'e') toks.push({ k: 'num', v: Math.E });
        else toks.push({ k: 'var', v: c });
        word = word.slice(1);
      }
      i = j; continue;
    }
    if ('+-*/^()|!'.includes(ch)) { toks.push({ k: 'op', v: ch }); i++; continue; }
    throw new Error(`símbolo não reconhecido: ${ch}`);
  }
  return toks;
}

// compila em função (env) => número
function compile(src) {
  const t = tokenize(src); let p = 0;
  const peek = () => t[p]; const eat = (v) => { if (t[p] && t[p].v === v) { p++; return true; } return false; };
  const startsPrimary = tk => tk && (tk.k === 'num' || tk.k === 'var' || tk.k === 'fn' || (tk.k === 'op' && (tk.v === '(')));
  function expr() {
    let l = term();
    while (peek() && peek().k === 'op' && (peek().v === '+' || peek().v === '-')) {
      const op = t[p++].v; const r = term(); const L = l;
      l = op === '+' ? (e => L(e) + r(e)) : (e => L(e) - r(e));
    }
    return l;
  }
  function term() {
    let l = unary();
    for (;;) {
      const tk = peek();
      if (tk && tk.k === 'op' && (tk.v === '*' || tk.v === '/')) {
        p++; const r = unary(); const L = l; l = tk.v === '*' ? (e => L(e) * r(e)) : (e => L(e) / r(e));
      } else if (startsPrimary(tk)) { const r = power(); const L = l; l = e => L(e) * r(e); }
      else break;
    }
    return l;
  }
  function unary() {
    if (eat('-')) { const u = unary(); return e => -u(e); }
    if (eat('+')) return unary();
    return power();
  }
  function power() {
    const b = postfix();
    if (eat('^')) { const ex = unary(); return e => Math.pow(b(e), ex(e)); }
    return b;
  }
  function postfix() {
    let v = primary();
    while (eat('!')) { const V = v; v = e => fact(V(e)); }
    return v;
  }
  function primary() {
    const tk = t[p];
    if (!tk) throw new Error('expressão incompleta');
    if (tk.k === 'num') { p++; const c = tk.v; return () => c; }
    if (tk.k === 'var') { p++; const n = tk.v; return e => { if (!(n in e)) throw new Error(`variável ${n} não esperada`); return e[n]; }; }
    if (tk.k === 'fn') {
      p++; const f = FUNCS[tk.v];
      // permite sen^2(x)
      if (peek() && peek().v === '^') { p++; const ex = unary(); const arg = power(); return e => Math.pow(f(arg(e)), ex(e)); }
      const arg = power(); return e => f(arg(e));
    }
    if (eat('(')) { const v = expr(); if (!eat(')')) throw new Error('falta fechar parêntese'); return v; }
    if (eat('|')) { const v = expr(); if (!eat('|')) throw new Error('falta fechar |'); return e => Math.abs(v(e)); }
    throw new Error(`não entendi "${tk.v}"`);
  }
  const f = expr();
  if (p < t.length) throw new Error(`sobrou "${t[p].v}" no fim`);
  return f;
}
function fact(n) { if (n < 0 || n !== Math.floor(n)) return NaN; let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
function evalNum(src) { return compile(src)({}); }

// ---------- corretor ----------
function close(u, v, src) {
  if (!isFinite(u) || !isFinite(v)) return false;
  const typedDecimal = /[.,]\d/.test(src || '');
  const tol = typedDecimal ? Math.max(0.006 * Math.abs(v), 0.006) : Math.max(1e-7 * Math.abs(v), 1e-7);
  return Math.abs(u - v) <= tol;
}
function checkNum(src, v) {
  if (!String(src).trim()) return { ok: false, msg: 'Preencha a resposta.' };
  let u; try { u = evalNum(src); } catch (err) { return { ok: false, msg: 'Não entendi: ' + err.message }; }
  return { ok: close(u, v, src) };
}
// compara expressões em vários pontos. anti=true: aceita diferença por constante (+C)
function checkExpr(src, correct, vars = ['x'], anti = false, domain = [0.35, 2.6]) {
  if (!String(src).trim()) return { ok: false, msg: 'Escreva a expressão.' };
  let fu, fc;
  try { fu = compile(src); } catch (err) { return { ok: false, msg: 'Não entendi: ' + err.message }; }
  fc = compile(correct);
  const R = makeRng(12345); let good = 0, tried = 0;
  const base = {}; vars.forEach(v => base[v] = 0.7);
  let du0, dc0;
  if (anti) { try { du0 = fu(base); dc0 = fc(base); } catch (err) { return { ok: false, msg: err.message }; } }
  for (let k = 0; k < 14 && tried < 7; k++) {
    const env = {}; vars.forEach(v => env[v] = domain[0] + R.f() * (domain[1] - domain[0]));
    let a, b;
    try { a = fu(env); b = fc(env); } catch (err) { return { ok: false, msg: err.message }; }
    if (anti) { a -= du0; b -= dc0; }
    if (!isFinite(b)) continue;
    tried++;
    if (!(isFinite(a) && Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b)))) return { ok: false };
    good++;
  }
  return { ok: good >= 3 };
}

// Corretor do desenho: strokes = [[{x,y},...],...] em coordenadas matemáticas
function checkDrawing(strokes, f, view, dom) {
  if (strokes.flat().length < 2) return { ok: false, msg: 'Desenhe no quadriculado.' };
  // densifica: interpola entre pontos consecutivos (traço rápido gera poucos pontos)
  const pts = [];
  for (const s of strokes) for (let k = 0; k < s.length; k++) {
    pts.push(s[k]);
    if (k + 1 < s.length) { const a = s[k], b = s[k + 1]; const d = Math.hypot(b.x - a.x, b.y - a.y); const m = Math.floor(d / 0.05);
      for (let j = 1; j < m; j++) pts.push({ x: a.x + (b.x - a.x) * j / m, y: a.y + (b.y - a.y) * j / m }); }
  }
  const x0 = dom ? Math.max(dom[0], view.x0) : view.x0, x1 = dom ? Math.min(dom[1], view.x1) : view.x1;
  const N = 40; let need = 0, cover = 0, errSum = 0, maxErr = 0;
  const band = (x1 - x0) / N * 0.9;
  for (let i = 0; i <= N; i++) {
    const x = x0 + (x1 - x0) * i / N; const y = f(x);
    if (!isFinite(y) || y < view.y0 + 0.2 || y > view.y1 - 0.2) continue;
    need++;
    const near = pts.filter(p => Math.abs(p.x - x) <= band);
    if (!near.length) continue;
    cover++;
    const e = Math.min(...near.map(p => Math.abs(p.y - y)));
    errSum += e; maxErr = Math.max(maxErr, e);
  }
  if (need === 0) return { ok: false };
  const scale = (view.y1 - view.y0) / 12;   // tolerância proporcional ao zoom
  const cov = cover / need, mean = errSum / Math.max(cover, 1);
  if (cov < 0.6) return { ok: false, msg: 'Seu traço cobre pouco do gráfico — desenhe a curva de ponta a ponta na área visível.' };
  if (mean > 0.4 * scale || maxErr > 1.3 * scale) return { ok: false };
  return { ok: true };
}

if (typeof module !== 'undefined') module.exports = { makeRng, hashStr, gcd, lcm, Fr, toFr, fmtN, par, frac, sup, sqrtH, FH, polyH, polyT, linH, stripTags, compile, evalNum, checkNum, checkExpr, checkDrawing, close, MINUS };

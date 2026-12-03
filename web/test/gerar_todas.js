// Teste: gera N questões por (tópico, nível), confere que nada quebra e que a resposta certa é aceita.
// Uso: node web/test/gerar_todas.js [N]
const fs = require('fs'); const path = require('path'); const vm = require('vm');
const ctx = { console, Math, module: undefined };
vm.createContext(ctx);
for (const f of ['math.js', 'topics1.js', 'topics2.js', 'guia1.js', 'guia2.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx, { filename: f });
vm.runInContext('this.__T = TOPICS; this.__M = MODULES; this.__G = GUIA;', ctx);
const { __T: TOPICS } = ctx;
const N = +(process.argv[2] || 150);
let total = 0, fails = 0;
// guia: todo tópico precisa de formulário, "como usar" e roteiro dos 5 níveis
const ids = new Set(TOPICS.map(t => t.id));
for (const t of TOPICS) { const g = ctx.__G[t.id]; const bad = !g ? 'sem guia' : !(g.f && g.f.length >= 2 && g.f.every(r => r.length === 3 && r[0] && r[1])) ? 'formulario' : !g.how ? 'sem how' : !(g.lv && g.lv.length === 5 && g.lv.every(([a, b]) => a && b && b.length > 5)) ? 'niveis' : '';
  if (bad) { fails++; console.log('GUIA', t.id, bad); } }
for (const id in ctx.__G) if (!ids.has(id)) { fails++; console.log('GUIA sem tópico', id); } const distinct = new Set();
const fieldTxt = v => String(v);
for (const t of TOPICS) for (let L = 1; L <= 5; L++) for (let i = 0; i < N; i++) {
  total++;
  const seed = ctx.hashStr(`${t.id}|${L}|${i}`);
  let q;
  try { q = t.gen(L, ctx.makeRng(seed)); } catch (e) { fails++; if (fails < 40) console.log('GEN ERRO', t.id, L, i, e.message); continue; }
  distinct.add(t.id + '|' + q.html);
  const a = q.ans; let ok = true, why = '';
  try {
    if (!q.html || !q.steps || !q.hint) { ok = false; why = 'faltando html/steps/hint'; }
    if (a.t === 'num') { ok = isFinite(a.v) && ctx.checkNum(fieldTxt(a.v), a.v).ok; }
    else if (a.t === 'frac') { ok = Number.isInteger(a.n) && Number.isInteger(a.d) && a.d > 0; }
    else if (a.t === 'fields') { ok = a.f.every(f => isFinite(f.v) && ctx.checkNum(fieldTxt(f.v), f.v).ok); }
    else if (a.t === 'expr') { ctx.compile(a.v); const r = ctx.checkExpr(a.v, a.v, a.vars, a.anti, a.domain); ok = r.ok; why = r.msg || 'expr não confere consigo mesma (domínio?)'; }
    else if (a.t === 'choice') { ok = a.o.length >= 2 && a.c >= 0 && a.c < a.o.length && new Set(a.o).size === a.o.length; why = 'opções repetidas ou índice'; }
    else if (a.t === 'draw') { const v = a.view; const pts = []; for (let k = 0; k <= 400; k++) { const x = v.x0 + (v.x1 - v.x0) * k / 400; const y = a.f(x); if (isFinite(y)) pts.push({ x, y }); } const r = ctx.checkDrawing([pts], a.f, v, a.dom); ok = r.ok; why = r.msg || 'desenho correto rejeitado';
      // e um desenho errado deve ser rejeitado
      const bad = pts.map(p => ({ x: p.x, y: p.y + 2.5 })); if (ctx.checkDrawing([bad], a.f, v, a.dom).ok) { ok = false; why = 'desenho errado aceito'; } }
    else if (a.t === 'mat') { ok = a.v.flat().every(isFinite); }
    else { ok = false; why = 'tipo desconhecido ' + a.t; }
    if (/NaN|undefined|Infinity|\[object/.test(q.html + q.steps.join('') + (a.o || []).join(''))) { ok = false; why = 'NaN/undefined no texto'; }
  } catch (e) { ok = false; why = e.message; }
  if (!ok) { fails++; if (fails < 40) console.log('FALHA', t.id, 'L' + L, i, a.t, why, '|', ctx.stripTags(q.html).slice(0, 90)); }
}
console.log(`tópicos=${TOPICS.length} questões testadas=${total} falhas=${fails} enunciados distintos=${distinct.size}`);
process.exit(fails ? 1 : 0);

// ===== Caderno do Engenheiro — interface =====
'use strict';
const KEY = 'cadernoEng.v1';
const APP_VER = 'v2.1';
const NEED = 8;            // exercícios por nível no livro
const LEVELS = 5;
const LV_NAMES = ['Fácil', 'Básico', 'Médio', 'Intermediário', 'Avançado'];
const UNLOCK_AT = 2;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- estado ----------
let S = load();
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.name) return Object.assign(blank(), s); } catch (e) { /* vazio */ }
  return blank();
}
function blank() { return { name: '', theme: 'light', prog: {}, unlocked: {}, stats: { ok: 0, err: 0, help: 0 }, notes: { geral: '', q: [] }, memo: {}, fdrill: {}, qstat: {}, last: null, created: Date.now() }; }
function save() { localStorage.setItem(KEY, JSON.stringify(S)); }
const P = id => (S.prog[id] = S.prog[id] || { lv: 0, pts: 0, cur: 1, n: 0 });
const tIndex = id => TOPICS.findIndex(t => t.id === id);
function isUnlocked() { return true; } // livro aberto: todos os temas e níveis disponíveis
function totalDone() { return TOPICS.reduce((s, t) => s + P(t.id).lv, 0); }
function qStat(qid) { S.qstat = S.qstat || {}; return S.qstat[qid] || null; }
function setQStat(qid, patch) { S.qstat = S.qstat || {}; S.qstat[qid] = Object.assign(S.qstat[qid] || {}, patch, { ts: Date.now() }); save(); }
function dotHtml(mark) { return `<span class="dot ${mark === 'g' ? 'g' : mark === 'y' ? 'y' : mark === 'r' ? 'r' : 'none'}"></span>`; }
function countMarks(prefix) {
  let g = 0, y = 0, r = 0;
  for (const [k, v] of Object.entries(S.qstat || {})) {
    if (prefix && !k.startsWith(prefix)) continue;
    if (v.mark === 'g') g++; else if (v.mark === 'y') y++; else if (v.mark === 'r') r++;
  }
  return { g, y, r };
}

// ---------- navegação ----------
const stack = [];
function go(fn, ...args) { stack.push([fn, args]); fn(...args); window.scrollTo(0, 0); }
function back() {
  if (!$('#modal').classList.contains('hidden')) { closeModal(); return true; }
  if ($('#notes').classList.contains('open')) { toggleNotes(false); return true; }
  if (stack.length > 1) { stack.pop(); const [fn, args] = stack[stack.length - 1]; fn(...args); return true; }
  return false;
}
window.appBack = () => back();
function home() { stack.length = 0; go(viewHome); }

// ---------- tela: boas-vindas ----------
function viewWelcome() {
  $('#app').innerHTML = `<div class="sheet margin welcome">
    <h1>Bem-vindo ao seu caderno</h1>
    <p class="muted">Matemática do zero até Cálculo 3 e Análise de Sinais — no seu ritmo.</p>
    <label for="nm"><b>Qual é o seu nome?</b></label><br>
    <input id="nm" maxlength="40" autocomplete="given-name" placeholder="Seu nome">
    <br><button class="btn primary" id="go">Começar</button></div>`;
  const nm = $('#nm'); nm.focus();
  const start = () => { const v = nm.value.trim(); if (!v) { nm.focus(); return; } S.name = v; save(); updateTop(); home(); };
  $('#go').onclick = start; nm.onkeydown = e => { if (e.key === 'Enter') start(); };
}

// ---------- tela: sumário ----------
function viewHome() {
  const done = totalDone(), max = TOPICS.length * LEVELS; const pct = Math.round(done / max * 100);
  const mk = countMarks('');
  const lastIdx = S.last ? tIndex(S.last.id) : -1;
  const lastTopic = lastIdx >= 0 ? TOPICS[lastIdx] : null;
  let html = `<div class="sheet margin"><h1 class="page-h">Olá, ${esc(S.name)}!</h1>
    <div class="row small muted" style="margin-bottom:6px">Caderno aberto por temas · ${done} de ${max} níveis praticados (${pct}%)</div>
    <div class="progressbar"><i style="width:${pct}%"></i></div>
    <div style="margin-top:8px">
      <span class="stat">${dotHtml('g')} Aprendi <b>${mk.g}</b></span>
      <span class="stat">${dotHtml('y')} Estudar mais <b>${mk.y}</b></span>
      <span class="stat">${dotHtml('r')} Não entendi <b>${mk.r}</b></span>
      <span class="stat">acertos <b>${S.stats.ok}</b></span>
    </div>
    <div class="actions">${lastTopic ? `<button class="btn primary" id="cont">▶ Continuar: ${esc(lastTopic.title)} · ${LV_NAMES[(S.last.lv || 1) - 1]}</button>` : `<button class="btn primary" id="cont">▶ Começar pela primeira lição</button>`}
    <button class="btn" id="aiHomeBtn">🤖 Professor IA</button>
    <button class="btn ghost" id="how">Como funciona</button></div></div>`;
  for (const m of MODULES) {
    html += `<div class="mod-h">${m.title}</div>`;
    TOPICS.forEach((t, i) => {
      if (t.mod !== m.id) return; const p = P(t.id);
      const tm = countMarks(t.id + '-');
      const badges = (tm.g || tm.y || tm.r) ? `<span class="topic-marks">${tm.g ? `${dotHtml('g')}${tm.g}` : ''}${tm.y ? `${dotHtml('y')}${tm.y}` : ''}${tm.r ? `${dotHtml('r')}${tm.r}` : ''}</span>` : '';
      const dots = Array.from({ length: LEVELS }, (_, k) => `<i class="${k < p.lv ? 'on' : (k === p.lv && p.pts > 0 ? 'half' : '')}"></i>`).join('');
      html += `<button class="topic" data-i="${i}"><span class="num">${i + 1}</span><span class="tt">${esc(t.title)}</span>${badges}<span class="dots">${dots}</span></button>`;
    });
    if (m.id === 'm5') {
      const totF = CALC_FORM.length * DRILL_TOTAL;
      const doneF = CALC_FORM.reduce((s, r) => s + Math.min(DRILL_TOTAL, (S.fdrill && S.fdrill[`form:${r.id}`]) || 0), 0);
      html += `<button class="topic" id="formHubBtn"><span class="num">20×</span><span class="tt"><b>Prática do Formulário de Cálculo</b> (Derivadas 1–18 e Integrais · 20 cálculos por regra)</span><span class="small muted">${doneF}/${totF}</span></button>`;
      html += `<button class="topic" id="visLabBtn"><span class="num">📈</span><span class="tt"><b>Laboratório Visual</b> (Reta Tangente e Área da Integral ao vivo)</span></button>`;
    }
  }
  $('#app').innerHTML = html;
  document.querySelectorAll('.topic[data-i]').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (isUnlocked(i)) go(viewTopic, i); else lockedModal(i); });
  $('#cont').onclick = () => { if (lastTopic) { go(viewTopic, lastIdx); go(viewPractice, lastIdx, S.last.lv); } else go(viewTopic, 0); };
  if ($('#formHubBtn')) $('#formHubBtn').onclick = () => go(viewFormHub);
  if ($('#visLabBtn')) $('#visLabBtn').onclick = () => go(viewVisualLab, 'der');
  $('#aiHomeBtn').onclick = () => openTutor();
  $('#how').onclick = () => openModal(`<h2>Como funciona</h2><ol class="small">
    <li>Cada tópico tem <b>5 níveis</b>. Acerte <b>${NEED}</b> questões para concluir um nível.</li>
    <li>Concluindo o <b>nível ${UNLOCK_AT}</b> de um tópico, o próximo tópico é liberado.</li>
    <li>As questões são geradas na hora — são <b>milhares</b>, nunca acabam.</li>
    <li>Não sabe por onde começar? Toque em <b>Por onde começar?</b>: mostra o objetivo do nível e o roteiro de passos (não tira ponto).</li>
    <li><b>Formulário</b>: as fórmulas do tópico, quando usar cada uma e como usar o formulário. Dá para consultar durante a questão sem perder ponto.</li>
    <li><b>Decorar</b>: cartões com as fórmulas do tópico — veja a fórmula, tente lembrar o resultado e confira.</li>
    <li>Travou? Toque em <b>Ajuda</b>: primeiro vem uma dica, depois o passo a passo. Se ver o passo a passo, a questão não conta ponto (mas você aprende!).</li>
    <li>Respostas vão nos <b>quadradinhos</b>: fração tem numerador em cima e denominador embaixo.</li>
    <li>Gráficos já vêm prontos: você desenha retas (2 toques) e curvas (caneta).</li>
    <li>Em cada questão há um espaço para anotar <b>como você chegou</b> na resposta e um rascunho para escrever à mão. Tudo fica em ✎ Anotações.</li>
    <li>Já sabe um assunto? Toque num tópico bloqueado e faça a <b>prova de nivelamento</b>.</li></ol>
    <button class="btn primary" onclick="closeModal()">Entendi</button>`);
}

function lockedModal(i) {
  const t = TOPICS[i], prev = TOPICS[i - 1];
  openModal(`<h2>🔒 ${esc(t.title)}</h2><p>Para liberar, conclua o nível ${UNLOCK_AT} de <b>${esc(prev.title)}</b>.</p>
    <p class="small muted">Já domina este assunto? Faça a prova de nivelamento: 5 questões do nível 3, sem ajuda. Acertando 4, o tópico é liberado direto no nível 3.</p>
    <div class="actions"><button class="btn primary" id="mTest">Fazer a prova</button><button class="btn" id="mLesson">Só ler a lição</button><button class="btn ghost" onclick="closeModal()">Voltar</button></div>`);
  $('#mTest').onclick = () => { closeModal(); go(viewPractice, i, 3, 'prova'); };
  $('#mLesson').onclick = () => { closeModal(); go(viewTopic, i, true); };
}

// ---------- tela: tópico (lição + níveis) ----------
function viewTopic(i, readOnly) {
  const t = TOPICS[i], p = P(t.id); const un = isUnlocked(i);
  let lv = '';
  for (let L = 1; L <= LEVELS; L++) {
    const done = L <= p.lv;
    lv += `<button class="btn ${L === Math.min(p.lv + 1, LEVELS) ? 'primary' : ''}" data-l="${L}">${done ? '✓ ' : ''}${L} · ${LV_NAMES[L - 1]}</button>`;
  }
  $('#app').innerHTML = `<div class="sheet margin"><div class="small muted">Capítulo ${i + 1} · ${MODULES.find(m => m.id === t.mod).title}</div><h1 class="page-h">${esc(t.title)}</h1>
    <div class="lesson">${t.lesson}</div></div>
    ${guideSheet(t)}
    <div class="sheet"><h2>Lista de exercícios (do Fácil ao Avançado)</h2><p class="small muted">Todos os níveis estão abertos para você estudar como um livro. Suas respostas e marcações ficam salvas.</p>
    <div class="levels" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr))">${lv}</div>
    <div class="actions"><button class="btn ghost" id="exemplo">Ver um exemplo resolvido</button>${t.mod === 'm5' ? '<button class="btn ghost" id="visTopic">📈 Laboratório visual</button>' : ''}<button class="btn ghost" id="voltar">← Sumário</button></div></div>`;
  document.querySelectorAll('.levels .btn').forEach(b => b.onclick = () => go(viewPractice, i, +b.dataset.l));
  $('#voltar').onclick = home;
  if ($('#visTopic')) $('#visTopic').onclick = () => go(viewVisualLab, t.id.startsWith('int-') || t.id === 'area' ? 'int' : 'der');
  if ($('#gForm')) { $('#gForm').onclick = () => openForm(t); $('#gMemo').onclick = () => openMemo(t); }
  document.querySelectorAll('.g-fdrill').forEach(b => b.onclick = () => go(viewFormulaDrill, { kind: 'topic', t, rowIdx: +b.dataset.fidx }));
  $('#exemplo').onclick = () => {
    const q = t.gen(Math.max(1, Math.min(p.lv + 1, LEVELS)), makeRng(Date.now() >>> 0));
    openModal(`<h2>Exemplo resolvido</h2><div class="prompt">${q.html}</div>${q.graph || q.ans.t === 'draw' ? '<canvas class="plot" id="exPlot" width="400" height="400"></canvas>' : ''}
      <div class="help"><b>Resolução:</b><ol>${q.steps.map(s => `<li>${s}</li>`).join('')}</ol></div><div class="actions"><button class="btn primary" onclick="closeModal()">Fechar</button></div>`);
    if (q.graph || q.ans.t === 'draw') { const pl = new Plot($('#exPlot'), (q.graph || q.ans).view, false); (q.graph ? q.graph.fns : []).forEach(f => pl.fns.push(f)); if (q.ans.t === 'draw') pl.answer = q.ans.f; pl.draw(); }
  };
}

// Instrução explícita do que fazer para tópicos cujo enunciado é só a expressão matemática
const TASK_ASK = {
  'int-soma': 'Calcule o resultado da soma ou subtração abaixo:',
  'int-mult': 'Calcule o resultado da multiplicação ou divisão abaixo:',
  'ordem': 'Calcule o valor da expressão respeitando a ordem das operações:',
  'frac-soma': 'Calcule a operação com frações e simplifique o resultado:',
  'frac-mult': 'Calcule a operação com frações e simplifique o resultado:',
  'potencias': 'Calcule o valor da potência abaixo:',
  'raizes': 'Calcule ou simplifique a raiz abaixo:',
  'eq1': 'Resolva a equação para encontrar o valor de x:',
  'expo': 'Encontre o valor de x na equação exponencial:',
  'log-def': 'Calcule o logaritmo (a que expoente a base deve ser elevada?):',
  'log-prop': 'Aplique as propriedades de logaritmos para calcular:',
  'trig': 'Calcule o valor trigonométrico pedido:',
  'matriz': 'Calcule a operação entre matrizes e preencha cada posição:',
  'determ': 'Calcule o determinante da matriz abaixo:',
  'lim1': 'Calcule o limite abaixo:',
  'lim00': 'Simplifique a indeterminação 0/0 e calcule o limite:',
  'liminf': 'Calcule o limite no infinito abaixo:',
  'int-ideia': 'Encontre a antiderivada (integral indefinida):',
  'int-pot': 'Calcule a integral indefinida (não precisa escrever + C):',
  'int-tab': 'Calcule a integral usando a tabela (sem + C):',
  'int-def': 'Calcule o valor numérico da integral definida:',
  'int-subst': 'Resolva a integral por substituição (sem + C):',
  'int-partes': 'Resolva a integral por partes (sem + C):',
  'int-dupla': 'Calcule a integral dupla (integre primeiro de dentro para fora):',
  'cpx1': 'Calcule a operação com números complexos:',
  'cpx2': 'Calcule o módulo, fase ou conversão do número complexo:',
  'laplace': 'Calcule a Transformada de Laplace F(s):',
  'laplace-inv': 'Calcule a Transformada Inversa de Laplace f(t):'
};
function taskAskHtml(t, q) {
  const txt = stripTags(q.html);
  // Se o enunciado já começa com verbo/pergunta clara, não repete
  if (/^(Calcule|Resolva|Derive|Integre|Simplifique|Desenvolva|Encontre|Qual|Quais|Quanto|Observe|Desenhe|Converta|Some|Substituição|Sendo|Um sinal|Área|Distância|Inclinação|Reta|Ponto|Pontos|Energia|Potência|Coeficiente|Mesma)/i.test(txt)) return '';
  const ask = TASK_ASK[t.id];
  return ask ? `<div class="q-ask">${esc(ask)}</div>` : '';
}
function teachBoxHtml(t, L, openByDefault) {
  const g = GUIA[t.id]; if (!g) return '';
  const [goal, steps] = g.lv[L - 1];
  const fPreview = g.f.slice(0, 4).map(([l, r, u]) => `<div class="tf-row"><span><b>${l}</b> → ${r}</span>${u ? ` <span class="small muted">(${u})</span>` : ''}</div>`).join('');
  return `<details class="teach-box" ${openByDefault ? 'open' : ''}>
    <summary>📖 Como fazer esta questão <span class="small muted">(toque para abrir/fechar · não tira ponto)</span></summary>
    <div class="teach-body">
      <div class="small"><b>O que você precisa fazer:</b> ${goal}</div>
      <ol class="teach-steps">${steps.split('|').map(s => `<li>${s}</li>`).join('')}</ol>
      ${fPreview ? `<div class="teach-form"><div class="small muted"><b>Fórmulas deste tópico:</b></div>${fPreview}</div>` : ''}
      <div class="actions" style="margin-top:8px"><button class="btn small" id="exLike">📘 Ver exemplo resolvido parecido</button></div>
    </div>
  </details>`;
}

function markBarHtml(qid) {
  const st = qStat(qid);
  const m = st && st.mark;
  return `<div class="mark-bar" id="markBar"><span class="small muted">Marcar exercício:</span>
    <button type="button" class="mark-btn g ${m === 'g' ? 'on' : ''}" data-mk="g">${dotHtml('g')} Aprendi</button>
    <button type="button" class="mark-btn y ${m === 'y' ? 'on' : ''}" data-mk="y">${dotHtml('y')} Estudar mais</button>
    <button type="button" class="mark-btn r ${m === 'r' ? 'on' : ''}" data-mk="r">${dotHtml('r')} Não entendi</button>
  </div>`;
}
function bindMarkBar(qid) {
  document.querySelectorAll('#markBar .mark-btn').forEach(b => b.onclick = () => {
    const mk = b.dataset.mk;
    setQStat(qid, { mark: mk });
    document.querySelectorAll('#markBar .mark-btn').forEach(x => x.classList.toggle('on', x.dataset.mk === mk));
  });
}
function saveQAns(qid) {
  const vals = readCells();
  if (vals.some(x => x)) setQStat(qid, { val: vals });
}
function restoreQAns(qid) {
  const st = qStat(qid);
  if (!st || !st.val || !st.val.length) return;
  const cells = [...$('#ans').querySelectorAll('input.cell')];
  cells.forEach((el, k) => {
    if (st.val[k] != null) { el.value = st.val[k]; el.dispatchEvent(new Event('input')); }
  });
}
function openTopicListModal(i, L, curN) {
  const t = TOPICS[i];
  const g = GUIA[t.id];
  const lvTabs = Array.from({ length: LEVELS }, (_, k) =>
    `<button class="btn small ${k + 1 === L ? 'primary' : ''}" data-jl="${k + 1}">${k + 1} · ${LV_NAMES[k]}</button>`
  ).join('');
  const maxShown = Math.max(NEED, curN + 1);
  let pills = '';
  for (let k = 0; k < maxShown; k++) {
    const seed = hashStr(`${t.id}|${L}|${k}|${S.name}|${S.created}`);
    const qid = `${t.id}-${L}-${seed.toString(36)}`;
    const st = qStat(qid);
    pills += `<button class="ex-pill ${k === curN ? 'cur' : ''}" data-jn="${k}">${dotHtml(st && st.mark)} ${k + 1}</button>`;
  }
  const fBtns = g ? g.f.map(([l], idx) => `<button class="btn small ghost" data-jf="${idx}">20× ${stripTags(l).slice(0, 28)}</button>`).join('') : '';
  openModal(`<h3>☰ Lista · ${esc(t.title)}</h3>
    <div class="small muted">Nível ${L} (${LV_NAMES[L - 1]}) — toque em qualquer questão para abrir ou revisar:</div>
    <div class="actions" style="margin:8px 0">${lvTabs}</div>
    <div class="ex-grid">${pills}</div>
    <div class="small muted">${dotHtml('g')} Aprendi · ${dotHtml('y')} Estudar mais · ${dotHtml('r')} Não entendi · ${dotHtml('')} Não marcado</div>
    ${fBtns ? `<div class="lbl" style="margin-top:12px">Prática 20× por fórmula deste tema</div><div class="actions" style="margin-top:4px">${fBtns}</div>` : ''}
    <div class="actions"><button class="btn primary" onclick="closeModal()">Fechar</button></div>`);
  document.querySelectorAll('[data-jl]').forEach(b => b.onclick = () => { closeModal(); openTopicListModal(i, +b.dataset.jl, 0); });
  document.querySelectorAll('[data-jn]').forEach(b => b.onclick = () => { closeModal(); P(t.id).cur = L; P(t.id).n = +b.dataset.jn; save(); viewPractice(i, L); });
  document.querySelectorAll('[data-jf]').forEach(b => b.onclick = () => { closeModal(); go(viewFormulaDrill, { kind: 'topic', t, rowIdx: +b.dataset.jf }); });
}
function openDrillListModal(opts, curIdx) {
  const dk = drillKey(opts);
  const title = opts.kind === 'form' ? `${calcFormById(opts.ruleId).cat} · Regra ${calcFormById(opts.ruleId).num}` : `${opts.t.title} · Fórmula ${opts.rowIdx + 1}`;
  let pills = '';
  for (let k = 0; k < DRILL_TOTAL; k++) {
    const qid = `drill-${dk}-${k}`;
    const st = qStat(qid);
    pills += `<button class="ex-pill ${k === curIdx ? 'cur' : ''}" data-dq="${k}">${dotHtml(st && st.mark)} ${k + 1}</button>`;
  }
  openModal(`<h3>☰ Lista (20×) · ${esc(title)}</h3>
    <div class="small muted">Do fácil (1) ao avançado (20). Toque em qualquer exercício para abrir ou revisar:</div>
    <div class="ex-grid">${pills}</div>
    <div class="small muted">${dotHtml('g')} Aprendi · ${dotHtml('y')} Estudar mais · ${dotHtml('r')} Não entendi · ${dotHtml('')} Não marcado</div>
    <div class="actions"><button class="btn primary" onclick="closeModal()">Fechar</button></div>`);
  document.querySelectorAll('[data-dq]').forEach(b => b.onclick = () => { closeModal(); stack.pop(); go(viewFormulaDrill, { ...opts, qIdx: +b.dataset.dq }); });
}

// ---------- tela: prática ----------
let cur = null;   // questão atual
function viewPractice(i, L, mode) {
  const t = TOPICS[i]; const p = P(t.id); const prova = mode === 'prova';
  if (!prova) { S.last = { id: t.id, lv: L }; save(); }
  const sess = prova ? (cur && cur.prova && cur.i === i ? cur.sess : { n: 0, ok: 0, total: 5, need: 4 }) : null;
  const n = prova ? sess.n : (p.cur === L ? p.n : 0);
  if (!prova && p.cur !== L) { p.cur = L; p.n = 0; save(); }
  const seed = hashStr(`${t.id}|${L}|${n}|${S.name}|${prova ? 'prova' + S.created : S.created}`);
  const q = t.gen(L, makeRng(seed));
  const qid = `${t.id}-${L}-${seed.toString(36)}`;
  cur = { i, L, n, t, q, qid, tries: 0, helpLv: 0, prova, sess, done: false };

  const ptsHtml = prova ? `Prova ${sess.n + 1}/${sess.total} · acertos ${sess.ok}` : `<span class="small muted">${LV_NAMES[L - 1]} · Q${n + 1}</span>`;
  const existing = S.notes.q.find(x => x.id === qid);
  const stCur = qStat(qid);
  $('#app').innerHTML = `<div class="sheet margin">
    <div class="qhead"><button class="btn small ghost" id="bk" aria-label="Voltar">←</button><h1 class="qtitle t">${i + 1}. ${esc(t.title)} · nível ${L}</h1>${ptsHtml}</div>
    ${!prova ? `<div class="qnav">
      <button class="btn small" id="prevQ" ${n <= 0 ? 'disabled' : ''}>◀ Anterior</button>
      <button class="btn small ghost qnav-mid" id="listQ">☰ Lista · ${dotHtml(stCur && stCur.mark)} Q${n + 1}/${Math.max(NEED, n + 1)}</button>
      <button class="btn small" id="nextQ">Próxima ▶</button>
    </div>` : ''}
    ${!prova ? teachBoxHtml(t, L, n < 2) : ''}
    ${taskAskHtml(t, q)}
    <div class="prompt">${q.html}</div>
    ${q.graph && q.ans.t !== 'draw' ? '<div class="plotwrap"><canvas class="plot" id="gPlot" width="520" height="520"></canvas></div>' : ''}
    <div class="answer"><div class="alab">Sua resposta</div><div id="ans"></div></div>
    <div class="actions"><button class="btn primary" id="check">Conferir</button>${prova ? '' : '<button class="btn" id="help">Ajuda / Passo a passo</button><button class="btn ghost" id="lesson">Lição</button>'}</div>
    ${prova ? '' : `<div class="actions guide-act">${GUIA[t.id] ? '<button class="btn small" id="start">🧭 Por onde começar?</button><button class="btn small" id="form">📋 Formulário</button><button class="btn small ghost" id="memo">🧠 Decorar</button>' : ''}<button class="btn small" id="askAi">🤖 Professor IA</button></div>`}
    ${!prova ? markBarHtml(qid) : ''}
    <div id="fb" role="status" aria-live="polite"></div><div id="helpbox"></div></div>
    <div class="sheet"><label class="lbl" for="qnote">Como cheguei nesta resposta (anotação da questão)</label>
    <textarea id="qnote" class="ruled" rows="4" placeholder="Escreva seu raciocínio, a fórmula usada, onde errou…">${esc(existing ? existing.note : '')}</textarea>
    <div class="actions"><button class="btn small ghost" id="scrBtn">✍ Rascunho à mão</button>${!prova && ['num', 'frac', 'expr', 'guided'].includes(q.ans.t) ? '<button class="btn small ghost" id="stepBtn">≡ Conferir passo</button>' : ''}</div><div id="stepBox"></div><div id="scr"></div></div>`;
  $('#bk').onclick = () => back();
  if (!prova) {
    $('#prevQ').onclick = () => { if (n > 0) { saveQAns(qid); p.n = n - 1; save(); viewPractice(i, L); window.scrollTo(0, 0); } };
    $('#nextQ').onclick = () => { saveQAns(qid); p.n = n + 1; save(); viewPractice(i, L); window.scrollTo(0, 0); };
    $('#listQ').onclick = () => { saveQAns(qid); openTopicListModal(i, L, n); };
    bindMarkBar(qid);
  }
  if (q.graph && q.ans.t !== 'draw') { const pl = new Plot($('#gPlot'), q.graph.view, false); q.graph.fns.forEach(f => pl.fns.push(f)); pl.draw(); }
  renderAnswer(q.ans, q);
  if (!prova) restoreQAns(qid);
  $('#check').onclick = check;
  if (!prova && GUIA[t.id]) { $('#start').onclick = () => openStart(t, L); $('#form').onclick = () => openForm(t); $('#memo').onclick = () => openMemo(t); }
  if (!prova && $('#exLike')) $('#exLike').onclick = () => {
    const ex = t.gen(L, makeRng(((Date.now() ^ 0x9e3779b9) >>> 0)));
    openModal(`<h2>📘 Exemplo resolvido parecido</h2><div class="small muted">Veja como resolver este tipo de questão (com outros números) e depois faça a sua:</div>
      ${taskAskHtml(t, ex)}<div class="prompt">${ex.html}</div>
      ${ex.graph || ex.ans.t === 'draw' ? '<canvas class="plot" id="exPlot" width="400" height="400"></canvas>' : ''}
      <div class="help"><b>Resolução passo a passo:</b><ol>${ex.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>
      <div class="actions"><button class="btn primary" onclick="closeModal()">Voltar e fazer a minha</button></div>`);
    if (ex.graph || ex.ans.t === 'draw') { const pl = new Plot($('#exPlot'), (ex.graph || ex.ans).view, false); (ex.graph ? ex.graph.fns : []).forEach(f => pl.fns.push(f)); if (ex.ans.t === 'draw') pl.answer = ex.ans.f; pl.draw(); }
  };
  if (!prova && $('#askAi')) $('#askAi').onclick = () => openTutor();
  if (!prova) { $('#help').onclick = help; $('#lesson').onclick = () => openModal(`<h2>${esc(t.title)}</h2><div class="lesson">${t.lesson}</div><div class="actions"><button class="btn primary" onclick="closeModal()">Voltar à questão</button></div>`); }
  const qn = $('#qnote'); let tmr; qn.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => saveQNote(qn.value), 400); };
  $('#scrBtn').onclick = toggleScratch;
  if ($('#stepBtn')) $('#stepBtn').onclick = toggleStepCheck;
}

function saveQNote(text) {
  const c = cur; if (!c) return; let e = S.notes.q.find(x => x.id === c.qid);
  if (!text.trim()) { if (e) S.notes.q = S.notes.q.filter(x => x !== e); save(); return; }
  if (!e) { e = { id: c.qid, topic: c.t.title, lv: c.L, q: stripTags(c.q.html).slice(0, 240), note: '', date: Date.now(), ok: null }; S.notes.q.unshift(e); }
  e.note = text; e.date = Date.now(); save();
}

// ---------- campos de resposta ----------
let lastInput = null;
function cellInput(cls = '', ph = '', label = 'Resposta') { return `<input class="cell ${cls}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="none" placeholder="${esc(ph)}" aria-label="${esc(label)}">`; }
function buildKeysHtml(a, cellCount) {
  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
  let syms = [];
  if (a.t === 'expr' || a.t === 'guided') {
    const vars = (a.vars && a.vars.length ? a.vars : ['x']);
    syms = [...vars, '+', '−', '·', '/', 'a/b', '^', '²', '(', ')', '√(', 'π', 'e^(', 'sen(', 'cos(', 'ln('];
    const allSrc = a.t === 'guided' ? a.s.map(x => x.v).join(' ') : (a.v || '');
    for (const [pat, key] of [
      [/\btg\(/i, 'tg('], [/\bsec\(/i, 'sec('], [/\bcossec\(/i, 'cossec('], [/\bcotg\(/i, 'cotg('],
      [/\barctg\(/i, 'arctg('], [/\barcsen\(/i, 'arcsen('], [/\barccos\(/i, 'arccos('], [/\babs\(/i, 'abs(']
    ]) {
      if (pat.test(allSrc) && !syms.includes(key)) syms.push(key);
    }
  } else {
    syms = ['−', '+', '/', ',', '√(', 'π', 'e', '(', ')', '^'];
  }
  const btn = k => `<button type="button" data-k="${esc(k)}">${k === '√(' ? '√' : k === 'e^(' ? 'eˣ' : k === 'a/b' ? 'ᵃ⁄ᵦ' : k}</button>`;
  const nextBtn = cellCount > 1 ? '<button type="button" class="k-wide" data-k="⇥" title="Próximo campo" aria-label="Próximo campo">⇥ Próx</button>' : '';
  return `<div class="keys keys-num">${digits.map(btn).join('')}<button type="button" class="k-del" data-k="⌫" title="Apagar" aria-label="Apagar">⌫</button>${nextBtn}</div>`
    + `<div class="keys keys-sym">${syms.map(btn).join('')}</div>`;
}
function renderAnswer(a, q) {
  const box = $('#ans'); let h = '';
  let cellCount = 1;
  if (a.t === 'num') h = `<span class="field">${a.lab || 'R ='} ${cellInput('', '', stripTags(a.lab || 'Resposta numérica'))}</span>`;
  else if (a.t === 'frac') { cellCount = 2; h = `<span class="field">${a.lab || ''} <span class="fracbox">${cellInput('', 'num', 'Numerador')}<span class="bar"></span>${cellInput('', 'den', 'Denominador')}</span></span><div class="small muted">Inteiro? Deixe o de baixo vazio (ou 1). Negativo: sinal em cima.</div>`; }
  else if (a.t === 'fields') { cellCount = a.f.length; h = a.f.map(f => `<span class="field">${f.lab} ${cellInput('', '', stripTags(f.lab || 'Valor'))}</span>`).join('') + (a.unordered ? '<div class="small muted">A ordem não importa.</div>' : ''); }
  else if (a.t === 'expr') { const vs = a.vars.join(', '); h = `<span class="field" style="display:flex">${a.lab || ''}</span>${cellInput('wide', `use ${vs}`, stripTags(a.lab || `Expressão em ${vs}`))}<div class="math-live" id="pv"><span class="small muted">Prévia visual da equação</span></div>${a.anti ? '<div class="small muted">Não precisa escrever o "+ C".</div>' : ''}`; }
  else if (a.t === 'guided') {
    cellCount = a.s.length;
    h = `<div class="guided-list">${a.s.map(st => `<div class="guided-row"><span class="glab">${st.lab}</span>${cellInput('', 'expressão ou número', stripTags(st.lab || 'Passo da fórmula'))}</div>`).join('')}</div><div class="math-live" id="pv"><span class="small muted">Prévia visual do campo atual</span></div>`;
  }
  else if (a.t === 'mat') { cellCount = a.r * a.c; h = `<div class="matbox" style="grid-template-columns:repeat(${a.c},auto)">${Array.from({ length: a.r * a.c }, (_, k) => cellInput('', '', `Elemento linha ${Math.floor(k / a.c) + 1}, coluna ${(k % a.c) + 1}`)).join('')}</div>`; }
  else if (a.t === 'choice') h = `<div class="choices">${a.o.map((o, k) => `<button class="choice" data-k="${k}">${o}</button>`).join('')}</div>`;
  else if (a.t === 'draw') h = `<div class="tv-hud" id="tvHud"><span>Mira: toque ou arraste no gráfico</span><span id="tvCoords">x = 0 · y = 0</span></div>
    <canvas class="plot" id="dPlot" width="520" height="520" style="border-radius:0 0 4px 4px"></canvas>
    <div class="tv-bar">
      <button class="btn small" data-tool="parab">⌒ Parábola (3 pts)</button>
      <button class="btn small" data-tool="line">／ Reta (2 pts)</button>
      <button class="btn small" data-tool="pen">✎ Livre</button>
      <button class="btn small" data-tool="pan">✋ Mover</button>
      <button class="btn small" id="zIn" title="Aproximar" aria-label="Aproximar gráfico">+</button>
      <button class="btn small" id="zOut" title="Afastar" aria-label="Afastar gráfico">−</button>
      <button class="btn small" id="zReset" title="Centralizar" aria-label="Centralizar gráfico">⌖</button>
      <button class="btn small" id="undo">↶ Desfazer</button>
      <button class="btn small" id="clr">Limpar</button>
    </div>
    <div class="small muted">Navegue com a mira (estilo corretora): marque <b>3 pontos</b> para traçar uma parábola exata, <b>2 pontos</b> para reta, ou use <b>✋ Mover</b> e <b>+/−</b> para ajustar o gráfico.</div>`;
  if (['num', 'frac', 'fields', 'expr', 'guided', 'mat'].includes(a.t)) h += buildKeysHtml(a, cellCount);
  box.innerHTML = h;
  const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  const setActiveCell = el => {
    lastInput = el;
    box.querySelectorAll('input.cell').forEach(x => x.classList.toggle('active', x === el));
    if (a.t === 'guided' && $('#pv')) $('#pv').innerHTML = prettyExpr(el.value) || '<span class="small muted">Prévia visual do campo atual</span>';
  };
  box.querySelectorAll('input.cell').forEach((el, k) => {
    if (isTouch) el.readOnly = true; // impede teclado nativo do celular (iOS/Android) nas respostas
    el.onfocus = () => setActiveCell(el);
    el.onclick = () => setActiveCell(el);
    el.onkeydown = e => { if (e.key === 'Enter') { const all = [...box.querySelectorAll('input.cell')]; if (k < all.length - 1) all[k + 1].focus(); else check(); } };
    if (a.t === 'expr' || a.t === 'guided') el.oninput = () => { $('#pv').innerHTML = prettyExpr(el.value) || '<span class="small muted">Prévia visual da equação</span>'; };
  });
  const first = box.querySelector('input.cell');
  if (first) setActiveCell(first);
  box.querySelectorAll('.keys button').forEach(b => b.onclick = e => { e.preventDefault(); insertKey(b.dataset.k); });
  box.querySelectorAll('.keys button').forEach(b => b.onmousedown = e => e.preventDefault());
  if (a.t === 'choice') box.querySelectorAll('.choice').forEach(b => b.onclick = () => { box.querySelectorAll('.choice').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); cur.choice = +b.dataset.k; });
  if (a.t === 'draw') {
    const pl = new Plot($('#dPlot'), a.view, true); (q.graph ? q.graph.fns : []).forEach(f => pl.fns.push(f));
    pl.onCoord = (x, y, info) => { const c = $('#tvCoords'); if (c) c.textContent = `x = ${fmtN(x)} · y = ${fmtN(y)}`; const h2 = $('#tvHud')?.firstElementChild; if (h2 && info) h2.textContent = info; };
    pl.tool = a.kind === 'line' ? 'line' : 'parab';
    pl.draw(); cur.plot = pl;
    box.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => { box.querySelectorAll('[data-tool]').forEach(x => x.classList.remove('on')); b.classList.add('on'); pl.tool = b.dataset.tool; pl.anchors = []; pl.draw(); });
    box.querySelectorAll('[data-tool]').forEach(x => x.classList.toggle('on', x.dataset.tool === pl.tool));
    $('#zIn').onclick = () => pl.zoom(0.8);
    $('#zOut').onclick = () => pl.zoom(1.25);
    $('#zReset').onclick = () => pl.resetView();
    $('#undo').onclick = () => { if (pl.anchors.length) pl.anchors.pop(); else pl.strokes.pop(); pl.draw(); };
    $('#clr').onclick = () => { pl.strokes = []; pl.anchors = []; pl.draw(); };
  }
  if (first && window.matchMedia('(pointer:fine)').matches) first.focus();
}
function insertKey(k) {
  const el = lastInput; if (!el) return;
  const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (k === '⇥') {
    const all = [...$('#ans').querySelectorAll('input.cell')];
    const idx = all.indexOf(el);
    const next = all[(idx + 1) % all.length];
    if (next) {
      lastInput = next;
      all.forEach(x => x.classList.toggle('active', x === next));
      if (!isTouch) next.focus();
      if ($('#pv') && cur && cur.q.ans.t === 'guided') $('#pv').innerHTML = prettyExpr(next.value) || '<span class="small muted">Prévia visual do campo atual</span>';
    }
    return;
  }
  const len = el.value.length;
  const s = isTouch ? len : (el.selectionStart ?? len);
  const e2 = isTouch ? len : (el.selectionEnd ?? len);
  if (k === 'a/b') {
    el.value = el.value.slice(0, s) + '()/()' + el.value.slice(e2);
    if (!isTouch) el.setSelectionRange(s + 1, s + 1);
  } else if (k === '⌫') {
    if (s === e2 && s > 0) { el.value = el.value.slice(0, s - 1) + el.value.slice(e2); if (!isTouch) el.setSelectionRange(s - 1, s - 1); }
    else { el.value = el.value.slice(0, s) + el.value.slice(e2); if (!isTouch) el.setSelectionRange(s, s); }
  } else {
    const ins = k === '−' ? '-' : k === '·' ? '*' : k;
    el.value = el.value.slice(0, s) + ins + el.value.slice(e2);
    if (!isTouch) el.setSelectionRange(s + ins.length, s + ins.length);
  }
  el.dispatchEvent(new Event('input'));
  if (!isTouch) el.focus();
}
function prettyExpr(s) {
  if (!s.trim()) return '';
  let h = esc(s).replace(/\*/g, '·').replace(/sqrt|raiz/g, '√').replace(/pi/g, 'π').replace(/-/g, '−').replace(/sin/g, 'sen');
  h = h.replace(/\^\(([^()]*)\)/g, '<sup>$1</sup>').replace(/\^(−?[0-9a-zπ.,/]+)/g, '<sup>$1</sup>');
  h = h.replace(/√\(([^()]+)\)/g, '√<span class="ov">$1</span>');
  h = h.replace(/\(([^()]+)\)\/\(([^()]+)\)/g, '<span class="fr"><span class="fn">$1</span><span class="fd">$2</span></span>');
  h = h.replace(/([0-9a-zA-Zπ√]+)<sup>([^<]+)<\/sup>\/([0-9a-zA-Zπ]+)/g, '<span class="fr"><span class="fn">$1<sup>$2</sup></span><span class="fd">$3</span></span>');
  h = h.replace(/(?<![<>])([0-9a-zA-Zπ]+)\/([0-9a-zA-Zπ]+)/g, '<span class="fr"><span class="fn">$1</span><span class="fd">$2</span></span>');
  let ok = true, errMsg = '';
  try { compile(s); } catch (e) { ok = false; errMsg = e.message || 'incompleta'; }
  return `${h}<span class="math-st">${ok ? '✓ válida' : `(${esc(errMsg)})`}</span>`;
}

// ---------- correção ----------
function readCells() { return [...$('#ans').querySelectorAll('input.cell')].map(e => e.value.trim()); }
function grade() {
  const a = cur.q.ans; const v = readCells();
  if (a.t === 'num') return checkNum(v[0], a.v);
  if (a.t === 'fields') {
    if (v.some(x => !x)) return { ok: false, msg: 'Preencha todos os quadradinhos.' };
    let vals; try { vals = v.map(evalNum); } catch (e) { return { ok: false, msg: 'Não entendi: ' + e.message }; }
    if (!a.unordered) { const bad = a.f.findIndex((f, k) => !close(vals[k], f.v, v[k])); return bad < 0 ? { ok: true } : { ok: false, msg: a.f.length > 1 ? `Confira: ${stripTags(a.f[bad].lab)}` : '' }; }
    const rest = a.f.map(f => f.v); for (let k = 0; k < vals.length; k++) { const j = rest.findIndex(r => close(vals[k], r, v[k])); if (j < 0) return { ok: false }; rest.splice(j, 1); } return { ok: true };
  }
  if (a.t === 'frac') {
    let [ns, ds] = v; if (!ns) return { ok: false, msg: 'Escreva o numerador.' };
    if (!ds && ns.includes('/')) [ns, ds] = ns.split('/');
    let n, d; try { n = evalNum(ns); d = ds ? evalNum(ds) : 1; } catch (e) { return { ok: false, msg: 'Não entendi: ' + e.message }; }
    if (d === 0) return { ok: false, msg: 'Denominador não pode ser zero.' };
    if (!close(n / d, a.n / a.d, '')) return { ok: false };
    if (a.simp && Number.isInteger(n) && Number.isInteger(d) && gcd(n, d) !== 1) return { ok: false, msg: 'O valor está certo, mas dá para simplificar mais!', near: true };
    if (!Number.isInteger(n) || !Number.isInteger(d)) return { ok: false, msg: 'Escreva com números inteiros em cima e embaixo.', near: true };
    return { ok: true };
  }
  if (a.t === 'expr') return checkExpr(v[0], a.v, a.vars, a.anti, a.domain);
  if (a.t === 'guided') {
    if (v.some(x => !x)) return { ok: false, msg: 'Preencha todos os passos da fórmula.' };
    for (let k = 0; k < a.s.length; k++) {
      const st = a.s[k];
      const res = checkExpr(v[k], st.v, st.vars || a.vars || ['x'], false, st.domain || a.domain);
      if (!res.ok) return { ok: false, msg: `Confira: ${stripTags(st.lab)}${res.msg ? ' (' + res.msg + ')' : ''}` };
    }
    return { ok: true };
  }
  if (a.t === 'mat') { if (v.some(x => !x)) return { ok: false, msg: 'Preencha todas as posições.' }; try { const f = a.v.flat(); return { ok: v.every((x, k) => close(evalNum(x), f[k], x)) }; } catch (e) { return { ok: false, msg: 'Não entendi: ' + e.message }; } }
  if (a.t === 'choice') return cur.choice == null ? { ok: false, msg: 'Escolha uma opção.' } : { ok: cur.choice === a.c };
  if (a.t === 'draw') return checkDrawing(cur.plot.strokes, a.f, a.view, a.dom);
  return { ok: false };
}
function check() {
  const c = cur; if (c.done) { next(); return; }
  const r = grade(); const fb = $('#fb');
  if (!r.ok && r.msg && !r.near && /Preencha|Escreva|Escolha|Desenhe|Não entendi|cobre pouco/.test(r.msg)) { fb.innerHTML = `<div class="feedback bad">${esc(r.msg)}</div>`; return; }
  c.tries++;
  if (r.ok) {
    c.done = true; S.stats.ok++;
    saveQAns(c.qid);
    if (!qStat(c.qid)?.mark) setQStat(c.qid, { mark: 'g', ok: true });
    else setQStat(c.qid, { ok: true });
    document.querySelectorAll('#markBar .mark-btn').forEach(x => x.classList.toggle('on', x.dataset.mk === qStat(c.qid).mark));
    let msg = '✓ Certo!';
    if (c.prova) { c.sess.ok++; }
    else { const p = P(c.t.id); if (c.L === p.lv + 1) { p.pts++; } }
    markNote(true); save();
    const real = !c.prova && ((c.formRule && c.formRule.real) || (c.t && GUIA[c.t.id] && GUIA[c.t.id].real));
    fb.innerHTML = `<div class="feedback ok">${msg}</div>${real ? `<div class="real-box"><b>🌍 No mundo real:</b> ${esc(real)}</div>` : ''}`;
    if (c.plot) { c.plot.answer = c.q.ans.f; c.plot.draw(); }
    $('#check').textContent = 'Próxima →';
    if (!c.prova && !$('#helpbox').innerHTML) $('#helpbox').innerHTML = `<button class="btn small ghost" id="seeSol">Ver resolução completa</button>`;
    const ss = $('#seeSol'); if (ss) ss.onclick = () => showSteps(false);
    afterCorrect();
  } else {
    S.stats.err++; saveQAns(c.qid); markNote(false); save();
    if (c.prova) { c.done = true; fb.innerHTML = `<div class="feedback bad">✗ Errado.</div>`; showSteps(false); $('#check').textContent = 'Próxima →'; return; }
    const extra = c.tries >= 2 ? ' Use a Ajuda — ver o passo a passo é a melhor forma de aprender.' : ' Tente de novo.';
    fb.innerHTML = `<div class="feedback bad">✗ Ainda não. ${esc(r.msg || '')}${extra}</div>`;
  }
}
function markNote(ok) { const e = S.notes.q.find(x => x.id === cur.qid); if (e) e.ok = ok; }
function afterCorrect() {
  const c = cur; if (c.prova) return;
  const p = P(c.t.id);
  if (c.L === p.lv + 1 && p.pts >= NEED) {
    p.lv = c.L; p.pts = 0; p.n = 0; save();
    const nextT = TOPICS[c.i + 1]; const unlockedNew = c.L === UNLOCK_AT && nextT && !S.unlocked[nextT.id];
    openModal(`<div class="big">Nível ${c.L} concluído!</div><p style="text-align:center">${c.L < LEVELS ? `O nível ${c.L + 1} foi liberado.` : 'Você completou todos os níveis deste tópico!'}${unlockedNew ? `<br><b>Novo tópico liberado:</b> ${esc(nextT.title)}` : ''}</p>
      <div class="actions" style="justify-content:center">${c.L < LEVELS ? `<button class="btn primary" id="mNext">Ir para o nível ${c.L + 1}</button>` : ''}${unlockedNew ? `<button class="btn ${c.L < LEVELS ? '' : 'primary'}" id="mNewT">Abrir novo tópico</button>` : ''}<button class="btn ghost" id="mStay">Continuar aqui</button></div>`);
    const mn = $('#mNext'); if (mn) mn.onclick = () => { closeModal(); stack.pop(); go(viewPractice, c.i, c.L + 1); };
    const mt = $('#mNewT'); if (mt) mt.onclick = () => { closeModal(); go(viewTopic, c.i + 1); };
    $('#mStay').onclick = closeModal;
  }
}
function next() {
  const c = cur;
  if (c.prova) {
    c.sess.n++;
    if (c.sess.n >= c.sess.total) {
      const pass = c.sess.ok >= c.sess.need; const t = c.t;
      if (pass) { S.unlocked[t.id] = true; const p = P(t.id); if (p.lv < 2) { p.lv = 2; p.pts = 0; } save(); }
      openModal(`<div class="big">${pass ? 'Aprovado!' : 'Quase!'}</div><p style="text-align:center">Você acertou ${c.sess.ok} de ${c.sess.total}.${pass ? ` <b>${esc(t.title)}</b> foi liberado a partir do nível 3.` : ' Precisa de 4. Estude a lição e tente de novo quando quiser.'}</p><div class="actions" style="justify-content:center"><button class="btn primary" id="mOk">OK</button></div>`);
      $('#mOk').onclick = () => { closeModal(); cur = null; home(); if (pass) go(viewTopic, c.i); };
      return;
    }
    viewPractice(c.i, c.L, 'prova'); window.scrollTo(0, 0); return;
  }
  const p = P(c.t.id); p.n = (p.n || 0) + 1; save();
  viewPractice(c.i, c.L); window.scrollTo(0, 0);
}
function help() {
  const c = cur; const hb = $('#helpbox');
  if (c.helpLv === 0) { c.helpLv = 1; S.stats.help++; save(); hb.innerHTML = `<div class="help"><b>Dica:</b> ${c.q.hint}<div class="actions"><button class="btn small" id="more">Mostrar o passo a passo</button></div></div>`; $('#more').onclick = () => showSteps(true); }
  else showSteps(true);
}
function showSteps(counts) {
  const c = cur; if (counts && !c.done) c.helpLv = 2;
  $('#helpbox').innerHTML = `<div class="help">${c.helpLv >= 1 ? `<b>Dica:</b> ${c.q.hint}<br>` : ''}<b>Passo a passo:</b><ol>${c.q.steps.map(s => `<li>${s}</li>`).join('')}</ol>
    ${c.done ? '' : '<div class="small muted">Agora escreva a resposta você mesmo nos quadradinhos — e anote abaixo o que aprendeu.</div>'}</div>`;
  if (c.plot && c.q.ans.t === 'draw') { c.plot.answer = c.q.ans.f; c.plot.draw(); }
}


// ---------- guia de estudo: formulário, por onde começar, decorar ----------
const FORM_COMO = `<ol class="small"><li><b>Descubra o formato</b> da questão: o que aparece? (potência, fração, produto, algo dentro de parêntese, raiz…)</li>
  <li><b>Procure a linha</b> do formulário cuja parte da esquerda tem o mesmo formato. A parte "quando usar" ajuda a decidir.</li>
  <li><b>Troque as letras</b> da fórmula (a, b, c, n, k, u, v…) pelos números ou pedaços da sua questão. Escreva isso no rascunho.</li>
  <li><b>Faça as contas</b> e simplifique.</li>
  <li><b>Confira</b>: substitua de volta, teste um número ou faça a operação inversa (derivada desfaz integral).</li></ol>`;
function guideSheet(t) {
  const g = GUIA[t.id]; if (!g) return '';
  const best = S.memo && S.memo[t.id];
  const rows = g.f.map(([l, r, u], idx) => {
    const done = Math.min(DRILL_TOTAL, (S.fdrill && S.fdrill[`topic:${t.id}:${idx}`]) || 0);
    return `<div class="frow"><div class="f-top"><div class="f-main"><div class="fx"><span class="fl">${l}</span> <span class="farr">→</span> <span class="fr2">${r}</span></div>${u ? `<div class="fu">${u}</div>` : ''}</div><button class="btn small g-fdrill" data-fidx="${idx}" title="Praticar 20 cálculos">${done ? `${done}/20` : '20×'}</button></div></div>`;
  }).join('');
  return `<div class="sheet"><h2>Formulário e prática (20× por passo)</h2>
    <p class="small muted">Toque em <b>20×</b> em qualquer fórmula abaixo para praticar 20 cálculos seguidos daquele passo.</p>
    <div class="ftable">${rows}</div>
    <div class="actions"><button class="btn" id="gForm">📋 Como usar o formulário</button><button class="btn ghost" id="gMemo">🧠 Decorar (${g.f.length} cartões)${best ? ` · melhor ${best}/${g.f.length}` : ''}</button></div>
    <div class="lbl" style="margin-top:12px">O que você aprende em cada nível</div>
    <ol class="lvguide">${g.lv.map(([goal]) => `<li>${goal}</li>`).join('')}</ol>
    ${g.real ? `<div class="real-box"><b>🌍 Onde isso é útil no mundo real:</b> ${esc(g.real)}</div>` : ''}</div>`;
}
function formRows(g, showDrill = true) {
  return `<div class="ftable">${g.f.map(([l, r, u], idx) => `<div class="frow"><div class="f-top"><div class="f-main"><div class="fx"><span class="fl">${l}</span> <span class="farr">→</span> <span class="fr2">${r}</span></div>${u ? `<div class="fu">${u}</div>` : ''}</div>${showDrill ? `<button class="btn small fdrill-btn" data-fidx="${idx}" title="Praticar 20 questões deste passo">20×</button>` : ''}</div></div>`).join('')}</div>`;
}
function openForm(t) {
  const g = GUIA[t.id];
  openModal(`<h2>📋 Formulário · ${esc(t.title)}</h2><p class="small muted">Toque em <b>20×</b> em qualquer linha para treinar 20 questões só daquela regra.</p>${formRows(g, true)}
    <h3>Como usar o formulário</h3>${FORM_COMO}<p class="small"><b>Neste tópico:</b> ${g.how}</p>
    ${g.real ? `<div class="real-box"><b>🌍 No mundo real:</b> ${esc(g.real)}</div>` : ''}
    <div class="actions"><button class="btn" id="fMemo">🧠 Treinar para decorar</button><button class="btn primary" onclick="closeModal()">Fechar</button></div>`);
  $('#fMemo').onclick = () => openMemo(t);
  document.querySelectorAll('.fdrill-btn').forEach(b => b.onclick = () => { closeModal(); go(viewFormulaDrill, { kind: 'topic', t, rowIdx: +b.dataset.fidx }); });
}
function openStart(t, L) {
  const [goal, steps] = GUIA[t.id].lv[L - 1];
  openModal(`<h2>🧭 Por onde começar? · nível ${L}</h2><p><b>Objetivo:</b> ${goal}</p>
    <div class="help"><b>Roteiro:</b><ol>${steps.split('|').map(s => `<li>${s}</li>`).join('')}</ol></div>
    <p class="small muted">Ainda travado? Abra o <b>Formulário</b> para achar a fórmula certa, ou toque em <b>Ajuda</b> para uma dica com os números desta questão.</p>
    <div class="actions"><button class="btn" id="sForm">📋 Formulário</button><button class="btn primary" onclick="closeModal()">Voltar à questão</button></div>`);
  $('#sForm').onclick = () => openForm(t);
}
function openMemo(t) {
  const g = GUIA[t.id]; const order = g.f.map((_, k) => k).sort(() => Math.random() - 0.5); let k = 0, ok = 0;
  const card = () => {
    if (k >= order.length) {
      S.memo = S.memo || {}; if (!S.memo[t.id] || ok > S.memo[t.id]) { S.memo[t.id] = ok; save(); }
      openModal(`<h2>🧠 Decorar · resultado</h2><div class="big">${ok} de ${order.length}</div><p style="text-align:center">${ok === order.length ? 'Você lembrou de todas!' : 'Treine de novo até lembrar de todas. Os erros de hoje são os acertos de amanhã.'}</p>
        <div class="actions" style="justify-content:center"><button class="btn primary" id="mAgain">Treinar de novo</button><button class="btn" id="mForm">Ver formulário</button><button class="btn ghost" onclick="closeModal()">Fechar</button></div>`);
      $('#mAgain').onclick = () => openMemo(t); $('#mForm').onclick = () => openForm(t); return;
    }
    const [l, r, u] = g.f[order[k]];
    openModal(`<h2>🧠 Decorar · ${k + 1}/${order.length}</h2><p class="small muted">Tente lembrar o resultado antes de virar o cartão. Fale em voz alta ou escreva no rascunho.</p>
      <div class="flash"><div class="fl">${l}</div><div class="farr">→ ?</div><div id="fBack" class="hidden"><div class="fr2">${r}</div>${u ? `<div class="fu">${u}</div>` : ''}</div></div>
      <div class="actions" id="fBtns"><button class="btn primary" id="fShow">Virar cartão</button><button class="btn ghost" onclick="closeModal()">Sair</button></div>`);
    $('#fShow').onclick = () => { $('#fBack').classList.remove('hidden'); $('#fBtns').innerHTML = '<button class="btn" id="fNo">Não lembrei</button><button class="btn primary" id="fYes">Lembrei</button>'; $('#fNo').onclick = () => { k++; card(); }; $('#fYes').onclick = () => { ok++; k++; card(); }; };
  };
  card();
}

// ---------- Formulário de Cálculo + Treino de 20 questões por regra ----------
const DRILL_TOTAL = 20;
function drillKey(opts) {
  return opts.kind === 'form' ? `form:${opts.ruleId}` : `topic:${opts.t.id}:${opts.rowIdx}`;
}
function viewFormHub(filterCat = 'Todas') {
  S.fdrill = S.fdrill || {};
  const totalQ = CALC_FORM.length * DRILL_TOTAL;
  const doneQ = CALC_FORM.reduce((s, r) => s + Math.min(DRILL_TOTAL, S.fdrill[`form:${r.id}`] || 0), 0);
  const pct = Math.round((doneQ / totalQ) * 100);
  const cats = filterCat === 'Todas' ? ['Derivadas', 'Integrais'] : [filterCat];
  let html = `<div class="sheet margin">
    <div class="qhead"><button class="btn small ghost" id="inBack" aria-label="Voltar">←</button><h1 class="qtitle" style="flex:1">Formulário de Cálculo</h1></div>
    <p class="small muted">Cada regra tem <b>20 questões</b> para você bater o olho e saber qual fórmula usar na hora.</p>
    <div class="row small muted" style="margin-bottom:4px">Progresso do Formulário: ${doneQ} de ${totalQ} questões (${pct}%)</div>
    <div class="progressbar"><i style="width:${pct}%"></i></div>
    <div class="actions" style="margin-top:10px">
      <button class="btn small ${filterCat === 'Todas' ? 'primary' : ''}" data-cat="Todas">Todas (${CALC_FORM.length})</button>
      <button class="btn small ${filterCat === 'Derivadas' ? 'primary' : ''}" data-cat="Derivadas">Derivadas (18)</button>
      <button class="btn small ${filterCat === 'Integrais' ? 'primary' : ''}" data-cat="Integrais">Integrais (5)</button>
    </div>
  </div>`;
  for (const cat of cats) {
    html += `<div class="mod-h">${cat} · 20 questões por regra</div>`;
    CALC_FORM.filter(r => r.cat === cat).forEach(r => {
      const done = Math.min(DRILL_TOTAL, S.fdrill[`form:${r.id}`] || 0);
      html += `<div class="form-card">
        <div class="row" style="justify-content:space-between"><b>${r.num}) ${esc(r.title)}</b><span class="small muted">${done}/${DRILL_TOTAL}</span></div>
        <div class="fx">${r.f}</div>
        <div class="small"><b>Quando usar:</b> ${esc(r.eye)}</div>
        <div class="small muted" style="margin-top:4px"><b>🌍 Mundo real:</b> ${esc(r.real)}</div>
        <div class="actions" style="margin-top:8px"><button class="btn primary small in-go" data-id="${r.id}">${done > 0 && done < DRILL_TOTAL ? `Continuar (${done}/${DRILL_TOTAL})` : done >= DRILL_TOTAL ? '✓ Revisar 20×' : 'Praticar 20 cálculos'}</button></div>
      </div>`;
    });
  }
  $('#app').innerHTML = html;
  $('#inBack').onclick = home;
  document.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => viewFormHub(b.dataset.cat));
  document.querySelectorAll('.in-go').forEach(b => b.onclick = () => go(viewFormulaDrill, { kind: 'form', ruleId: b.dataset.id }));
}

function viewFormulaDrill(opts) {
  S.fdrill = S.fdrill || {};
  const dk = drillKey(opts);
  const done = S.fdrill[dk] || 0;
  const qIdx = opts.qIdx != null ? opts.qIdx : (done % DRILL_TOTAL);
  const rule = opts.kind === 'form' ? calcFormById(opts.ruleId) : null;
  const title = rule ? `${rule.cat} · Regra ${rule.num}` : `${opts.t.title} · Fórmula ${opts.rowIdx + 1}`;
  const seed = hashStr(`drill|${dk}|${qIdx}|${S.name}|${S.created}`);
  const R = makeRng(seed);
  const q = rule ? rule.gen(qIdx, R) : genTopicFormDrill(opts.t, opts.rowIdx, qIdx, R);
  const [fl, fr, fu] = rule ? [rule.f, '', rule.eye] : GUIA[opts.t.id].f[opts.rowIdx];
  const realText = rule ? rule.real : (GUIA[opts.t.id] && GUIA[opts.t.id].real) || '';

  cur = {
    i: opts.t ? tIndex(opts.t.id) : -1,
    L: 1,
    t: opts.t || { id: dk, title },
    drillId: dk,
    formRule: rule,
    q, qid: `drill-${dk}-${qIdx}`,
    tries: 0, helpLv: 0, prova: false, done: false
  };

  const stCur = qStat(cur.qid);
  const diffLab = LV_NAMES[Math.min(4, Math.floor(qIdx / 4))];
  $('#app').innerHTML = `<div class="sheet margin">
    <div class="qhead"><button class="btn small ghost" id="bk" aria-label="Voltar">←</button><h1 class="qtitle t">${esc(title)} · ${diffLab}</h1><span class="small muted">${qIdx + 1}/${DRILL_TOTAL}</span></div>
    <div class="qnav">
      <button class="btn small" id="dPrev" ${qIdx <= 0 ? 'disabled' : ''}>◀ Anterior</button>
      <button class="btn small ghost qnav-mid" id="dList">☰ Lista · ${dotHtml(stCur && stCur.mark)} ${qIdx + 1}/${DRILL_TOTAL}</button>
      <button class="btn small" id="dNext" ${qIdx >= DRILL_TOTAL - 1 ? 'disabled' : ''}>Próxima ▶</button>
    </div>
    <div class="progressbar" style="margin:4px 0 8px"><i style="width:${Math.round(((qIdx + 1) / DRILL_TOTAL) * 100)}%"></i></div>
    <div class="help" style="margin:8px 0"><b>Fórmula em prática:</b><div class="eq-fit">${fl}${fr ? ` → <b>${fr}</b>` : ''}</div>${fu ? `<div class="small muted">${esc(fu)}</div>` : ''}<div class="actions" style="margin-top:6px"><button class="btn small" id="dExLike">📘 Ver exemplo resolvido parecido</button></div></div>
    <div class="prompt">${q.html}</div>
    <div class="answer"><div class="alab">Sua resposta</div><div id="ans"></div></div>
    <div class="actions"><button class="btn primary" id="check">Conferir</button><button class="btn" id="help">Ajuda / Passo a passo</button><button class="btn small" id="askAi">🤖 Professor IA</button></div>
    ${markBarHtml(cur.qid)}
    <div id="fb" role="status" aria-live="polite"></div><div id="helpbox"></div>
    ${realText ? `<div class="real-box"><b>🌍 Onde isso é útil no mundo real:</b> ${esc(realText)}</div>` : ''}
  </div>`;

  $('#bk').onclick = () => back();
  $('#dPrev').onclick = () => { if (qIdx > 0) { saveQAns(cur.qid); stack.pop(); go(viewFormulaDrill, { ...opts, qIdx: qIdx - 1 }); } };
  $('#dNext').onclick = () => { if (qIdx < DRILL_TOTAL - 1) { saveQAns(cur.qid); stack.pop(); go(viewFormulaDrill, { ...opts, qIdx: qIdx + 1 }); } };
  $('#dList').onclick = () => { saveQAns(cur.qid); openDrillListModal(opts, qIdx); };
  bindMarkBar(cur.qid);
  renderAnswer(q.ans, q);
  restoreQAns(cur.qid);
  $('#help').onclick = help;
  $('#askAi').onclick = () => openTutor();
  $('#dExLike').onclick = () => {
    const exR = makeRng(((Date.now() ^ 0x51f15e) >>> 0));
    const ex = rule ? rule.gen(qIdx, exR) : genTopicFormDrill(opts.t, opts.rowIdx, qIdx, exR);
    openModal(`<h2>📘 Exemplo resolvido parecido</h2><div class="prompt">${ex.html}</div><div class="help"><b>Resolução passo a passo:</b><ol>${ex.steps.map(s => `<li>${s}</li>`).join('')}</ol></div><div class="actions"><button class="btn primary" onclick="closeModal()">Voltar e fazer a minha</button></div>`);
  };
  $('#check').onclick = () => {
    if (cur.done) {
      const nextIdx = qIdx + 1;
      if (nextIdx >= DRILL_TOTAL) {
        S.fdrill[dk] = DRILL_TOTAL; save();
        openModal(`<div class="big">20/20 concluído!</div><p style="text-align:center">Você completou as 20 questões de <b>${esc(title)}</b>!</p>${realText ? `<div class="real-box"><b>🌍 No mundo real:</b> ${esc(realText)}</div>` : ''}<div class="actions" style="justify-content:center"><button class="btn primary" id="dDone">Voltar</button><button class="btn" id="dAgain">Refazer as 20</button></div>`);
        $('#dDone').onclick = () => { closeModal(); back(); };
        $('#dAgain').onclick = () => { closeModal(); S.fdrill[dk] = 0; save(); stack.pop(); go(viewFormulaDrill, { ...opts, qIdx: 0 }); };
        return;
      }
      stack.pop(); go(viewFormulaDrill, { ...opts, qIdx: nextIdx });
      return;
    }
    const r = grade(); const fb = $('#fb');
    if (!r.ok && r.msg && !r.near && /Preencha|Escreva|Escolha|Desenhe|Não entendi/.test(r.msg)) { fb.innerHTML = `<div class="feedback bad">${esc(r.msg)}</div>`; return; }
    cur.tries++;
    if (r.ok) {
      cur.done = true; S.stats.ok++;
      saveQAns(cur.qid);
      if (!qStat(cur.qid)?.mark) setQStat(cur.qid, { mark: 'g', ok: true });
      else setQStat(cur.qid, { ok: true });
      document.querySelectorAll('#markBar .mark-btn').forEach(x => x.classList.toggle('on', x.dataset.mk === qStat(cur.qid).mark));
      if ((S.fdrill[dk] || 0) < qIdx + 1) S.fdrill[dk] = qIdx + 1;
      save();
      fb.innerHTML = `<div class="feedback ok">✓ Certo! (${qIdx + 1}/${DRILL_TOTAL})</div>`;
      $('#check').textContent = qIdx + 1 >= DRILL_TOTAL ? 'Concluir 20/20 →' : 'Próxima →';
      if (!$('#helpbox').innerHTML) $('#helpbox').innerHTML = `<button class="btn small ghost" id="seeSol">Ver resolução completa</button>`;
      const ss = $('#seeSol'); if (ss) ss.onclick = () => showSteps(false);
    } else {
      S.stats.err++; saveQAns(cur.qid); save();
      const extra = cur.tries >= 2 ? ' Use a Ajuda ou o Professor IA!' : ' Tente de novo.';
      fb.innerHTML = `<div class="feedback bad">✗ Ainda não. ${esc(r.msg || '')}${extra}</div>`;
    }
  };
}

// ---------- conferidor linha por linha (passos intermediários) ----------
function toggleStepCheck() {
  const box = $('#stepBox'); if (!box) return;
  if (box.innerHTML) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="step-panel">
    <div class="small"><b>Conferir passo intermediário</b> — digite uma linha do seu desenvolvimento (ex.: <code>3x = 9</code> ou uma expressão intermediária) para conferir antes da resposta final.</div>
    <div class="step-row"><input id="stepIn" class="search" style="margin:0;flex:1" aria-label="Passo intermediário" placeholder="Digite seu passo aqui…"><button class="btn small primary" id="stepGo">Conferir linha</button></div>
    <div id="stepLog"></div>
  </div>`;
  $('#stepGo').onclick = runStepCheck;
  $('#stepIn').onkeydown = e => { if (e.key === 'Enter') runStepCheck(); };
  $('#stepIn').focus();
}
function runStepCheck() {
  const inp = $('#stepIn'), log = $('#stepLog');
  if (!inp || !cur) return;
  const line = inp.value.trim(); if (!line) return;
  const a = cur.q.ans;
  let ok = false, note = '';
  try {
    if (line.includes('=') && (a.t === 'num' || a.t === 'frac')) {
      const eq = line.indexOf('=');
      const L = line.slice(0, eq), R = line.slice(eq + 1);
      if (!L.trim() || !R.trim() || R.includes('=')) throw new Error('Escreva apenas uma igualdade (ex.: 3x = 9).');
      const val = a.t === 'frac' ? a.n / a.d : a.v;
      const lv = compile(L)({ x: val, y: val, t: val, s: val });
      const rv = compile(R)({ x: val, y: val, t: val, s: val });
      ok = isFinite(lv) && isFinite(rv) && Math.abs(lv - rv) <= 1e-4 * (1 + Math.abs(rv));
      note = ok ? '✓ Igualdade válida! Continue isolando a variável.' : '✗ Este passo alterou a igualdade (confira sinais ou a operação dos dois lados).';
    } else if (a.t === 'expr') {
      const r = checkExpr(line, a.v, a.vars, a.anti, a.domain);
      ok = r.ok;
      note = ok ? '✓ Expressão equivalente à resposta final!' : '✗ Ainda não equivale à expressão correta — revise a regra aplicada.';
    } else if (a.t === 'guided') {
      const last = a.s[a.s.length - 1];
      const r = checkExpr(line, last.v, a.vars, false, a.domain);
      ok = r.ok;
      note = ok ? '✓ Equivale à resposta final da fórmula!' : '✗ Ainda não equivale à derivada/expressão final.';
    } else if (a.t === 'num' || a.t === 'frac') {
      const target = a.t === 'frac' ? a.n / a.d : a.v;
      const got = evalNum(line);
      ok = close(got, target, line);
      note = ok ? '✓ Valor equivalente à resposta final!' : '✗ O valor desta linha não bate com o resultado esperado.';
    }
  } catch (e) {
    note = 'Não entendi a expressão: ' + e.message;
  }
  log.innerHTML = `<div class="step-item"><div>${prettyExpr(line) || esc(line)}</div><div class="small ${ok ? '' : 'muted'}">${esc(note)}</div></div>` + log.innerHTML;
  inp.value = '';
  inp.focus();
}

// ---------- rascunho à mão ----------
function toggleScratch() {
  const box = $('#scr'); if (box.innerHTML) { box.innerHTML = ''; return; }
  box.innerHTML = `<canvas class="plot" id="scrC" width="700" height="700" style="max-width:100%"></canvas><div class="tools"><button class="btn small" id="sUndo">↶ Desfazer</button><button class="btn small" id="sClr">Limpar</button></div><div class="small muted">Rascunho livre (não é corrigido nem salvo).</div>`;
  const pl = new Plot($('#scrC'), { x0: 0, x1: 20, y0: 0, y1: 20 }, true, true); pl.tool = 'pen'; pl.draw();
  $('#sUndo').onclick = () => { pl.strokes.pop(); pl.draw(); }; $('#sClr').onclick = () => { pl.strokes = []; pl.draw(); };
}

// ---------- gráfico (estilo corretora / TradingView: mira, pontos, parábola 3 pts, pan/zoom) ----------
class Plot {
  constructor(cv, view, interactive, scratch = false) {
    this.cv = cv; this.v0 = Object.assign({}, view); this.v = Object.assign({}, view);
    this.fns = []; this.strokes = []; this.tool = 'pen'; this.answer = null;
    this.anchors = []; this.cursor = null; this.onCoord = null; this.scratch = scratch;
    const dpr = Math.min(window.devicePixelRatio || 1, 2); const W = cv.width; cv.width = W * dpr; cv.height = W * dpr; this.W = W; this.dpr = dpr;
    this.ctx = cv.getContext('2d'); this.ctx.scale(dpr, dpr);
    if (interactive) this.bind();
  }
  X(x) { return (x - this.v.x0) / (this.v.x1 - this.v.x0) * this.W; }
  Y(y) { return (this.v.y1 - y) / (this.v.y1 - this.v.y0) * this.W; }
  snap(p) { return { x: Math.round(p.x * 2) / 2, y: Math.round(p.y * 2) / 2 }; }
  toMath(ev) { const r = this.rect || this.cv.getBoundingClientRect(); const px = (ev.clientX - r.left) / r.width * this.W, py = (ev.clientY - r.top) / r.height * this.W; return { x: this.v.x0 + px / this.W * (this.v.x1 - this.v.x0), y: this.v.y1 - py / this.W * (this.v.y1 - this.v.y0) }; }
  zoom(factor) {
    const cx = (this.v.x0 + this.v.x1) / 2, cy = (this.v.y0 + this.v.y1) / 2;
    const hx = (this.v.x1 - this.v.x0) * factor / 2, hy = (this.v.y1 - this.v.y0) * factor / 2;
    this.v = { x0: cx - hx, x1: cx + hx, y0: cy - hy, y1: cy + hy };
    this.draw();
  }
  resetView() { this.v = Object.assign({}, this.v0); this.draw(); }
  bind() {
    const cv = this.cv; let drawing = null, panStart = null, panView = null, aiming = false;
    cv.addEventListener('pointerdown', e => {
      e.preventDefault(); cv.setPointerCapture(e.pointerId); this.rect = cv.getBoundingClientRect();
      const p = this.toMath(e);
      if (this.tool === 'pan') { panStart = { x: e.clientX, y: e.clientY }; panView = Object.assign({}, this.v); return; }
      if (this.tool === 'line' || this.tool === 'parab') {
        aiming = true;
        this.cursor = this.snap(p);
        if (this.onCoord) this.onCoord(this.cursor.x, this.cursor.y, this.tool === 'parab' ? `Solte para marcar ponto ${this.anchors.length + 1}/3` : `Solte para marcar ponto ${this.anchors.length + 1}/2`);
        this.draw();
        return;
      }
      drawing = [p]; this.strokes.push(drawing); this.draw();
    });
    cv.addEventListener('pointermove', e => {
      const r = this.rect || cv.getBoundingClientRect();
      if (panStart && panView) {
        e.preventDefault();
        const dx = (e.clientX - panStart.x) / r.width * (panView.x1 - panView.x0);
        const dy = (e.clientY - panStart.y) / r.height * (panView.y1 - panView.y0);
        this.v = { x0: panView.x0 - dx, x1: panView.x1 - dx, y0: panView.y0 + dy, y1: panView.y1 + dy };
        this.draw();
        return;
      }
      if (aiming) {
        e.preventDefault();
        this.cursor = this.snap(this.toMath(e));
        if (this.onCoord) this.onCoord(this.cursor.x, this.cursor.y);
        this.draw();
        return;
      }
      if (!drawing) {
        if (!this.scratch && (this.tool === 'line' || this.tool === 'parab')) {
          const s = this.snap(this.toMath(e));
          this.cursor = s;
          if (this.onCoord) this.onCoord(s.x, s.y);
          this.draw();
        }
        return;
      }
      e.preventDefault();
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ce of (evs.length ? evs : [e])) drawing.push(this.toMath(ce));
      this.onMove(drawing);
    });
    const end = () => {
      if (aiming && this.cursor) {
        const s = this.cursor;
        if (this.tool === 'line') {
          if (!this.anchors.length) { this.anchors.push(s); }
          else {
            const a = this.anchors[0]; this.anchors = [];
            if (Math.hypot(a.x - s.x, a.y - s.y) >= 0.2) this.strokes.push(this.lineStroke(a, s));
          }
        } else if (this.tool === 'parab') {
          if (!this.anchors.some(pt => Math.abs(pt.x - s.x) < 1e-6)) {
            this.anchors.push(s);
            if (this.anchors.length === 3) {
              const st = this.parabStroke(this.anchors[0], this.anchors[1], this.anchors[2]);
              if (st.length) this.strokes.push(st);
              this.anchors = [];
            }
          }
        }
        if (this.onCoord) this.onCoord(s.x, s.y, this.tool === 'parab' ? `Parábola: marque ${3 - this.anchors.length} ponto(s)` : 'Mira: toque ou arraste no gráfico');
        this.draw();
      }
      aiming = false; drawing = null; panStart = null; panView = null; this.rect = null;
    };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  }
  lineStroke(a, b) {
    const pts = []; const v = this.v;
    if (Math.abs(b.x - a.x) < 1e-9) { for (let k = 0; k <= 60; k++) pts.push({ x: a.x, y: v.y0 + (v.y1 - v.y0) * k / 60 }); return pts; }
    const m = (b.y - a.y) / (b.x - a.x);
    for (let k = 0; k <= 200; k++) { const x = v.x0 + (v.x1 - v.x0) * k / 200; const y = a.y + m * (x - a.x); if (y >= v.y0 - 2 && y <= v.y1 + 2) pts.push({ x, y }); }
    return pts;
  }
  parabStroke(p1, p2, p3) {
    // Interpolação quadrática exata de Lagrange passando por 3 pontos
    const x1 = p1.x, y1 = p1.y, x2 = p2.x, y2 = p2.y, x3 = p3.x, y3 = p3.y;
    const d1 = (x1 - x2) * (x1 - x3), d2 = (x2 - x1) * (x2 - x3), d3 = (x3 - x1) * (x3 - x2);
    if (Math.abs(d1) < 1e-9 || Math.abs(d2) < 1e-9 || Math.abs(d3) < 1e-9) return [];
    const evalP = x => y1 * (x - x2) * (x - x3) / d1 + y2 * (x - x1) * (x - x3) / d2 + y3 * (x - x1) * (x - x2) / d3;
    const pts = []; const v = this.v;
    for (let k = 0; k <= 240; k++) {
      const x = v.x0 + (v.x1 - v.x0) * k / 240;
      const y = evalP(x);
      if (isFinite(y) && y >= v.y0 - 3 && y <= v.y1 + 3) pts.push({ x, y });
    }
    return pts;
  }
  css(n) { return getComputedStyle(document.body).getPropertyValue(n).trim(); }
  // desenha só os segmentos novos do traço atual
  onMove(s) {
    const c = this.ctx; const from = Math.max(0, (s._drawn || 1) - 1);
    if (!this.ink) this.ink = this.css('--ink');
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = this.ink; c.lineWidth = this.scratch ? 2.4 : 3.2;
    c.beginPath(); c.moveTo(this.X(s[from].x), this.Y(s[from].y));
    for (let k = from + 1; k < s.length; k++) c.lineTo(this.X(s[k].x), this.Y(s[k].y));
    c.stroke(); s._drawn = s.length;
  }
  draw() {
    const c = this.ctx, W = this.W, v = this.v; const ink = this.css('--ink'), grid = this.css('--grid2'), card = this.css('--card');
    this.ink = ink;
    c.clearRect(0, 0, W, W); c.fillStyle = card; c.fillRect(0, 0, W, W);
    const span = v.x1 - v.x0; const step = span > 16 ? 2 : span < 6 ? 0.5 : 1;
    c.lineWidth = 1; c.strokeStyle = grid; c.beginPath();
    for (let x = Math.ceil(v.x0 / step) * step; x <= v.x1; x += step) { c.moveTo(this.X(x), 0); c.lineTo(this.X(x), W); }
    for (let y = Math.ceil(v.y0 / step) * step; y <= v.y1; y += step) { c.moveTo(0, this.Y(y)); c.lineTo(W, this.Y(y)); }
    c.stroke();
    if (!this.scratch) {
      c.strokeStyle = ink; c.lineWidth = 1.6; c.beginPath();
      if (v.y0 <= 0 && v.y1 >= 0) { c.moveTo(0, this.Y(0)); c.lineTo(W, this.Y(0)); }
      if (v.x0 <= 0 && v.x1 >= 0) { c.moveTo(this.X(0), 0); c.lineTo(this.X(0), W); }
      c.stroke();
      c.fillStyle = this.css('--ink2'); c.font = '600 17px system-ui'; c.textAlign = 'center'; c.textBaseline = 'top';
      const lab = span > 9 ? 2 : 1;
      for (let x = Math.ceil(v.x0 / lab) * lab; x <= v.x1; x += lab) if (Math.abs(x) > 1e-9 && x > v.x0 && x < v.x1) c.fillText(fmtN(x), this.X(x), Math.min(Math.max(this.Y(0) + 4, 2), W - 20));
      c.textAlign = 'right'; c.textBaseline = 'middle';
      for (let y = Math.ceil(v.y0 / lab) * lab; y <= v.y1; y += lab) if (Math.abs(y) > 1e-9 && y > v.y0 && y < v.y1) c.fillText(fmtN(y), Math.min(Math.max(this.X(0) - 5, 22), W - 2), this.Y(y));
    }
    const curve = (f, dash, w) => { c.setLineDash(dash); c.lineWidth = w; c.strokeStyle = ink; c.beginPath(); let pen = false, prev = null;
      for (let k = 0; k <= 600; k++) { const x = v.x0 + (v.x1 - v.x0) * k / 600; const y = f(x); if (!isFinite(y) || (prev !== null && Math.abs(y - prev) > (v.y1 - v.y0))) { pen = false; prev = null; continue; } const px = this.X(x), py = this.Y(Math.max(v.y0 - 2, Math.min(v.y1 + 2, y))); if (!pen) { c.moveTo(px, py); pen = true; } else c.lineTo(px, py); prev = y; }
      c.stroke(); c.setLineDash([]); };
    this.fns.forEach(fn => curve(fn.f, [], 2.4));
    if (this.answer) curve(this.answer, [7, 6], 2);
    c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = ink; c.lineWidth = this.scratch ? 2.4 : 3.2;
    for (const s of this.strokes) { c.beginPath(); s.forEach((p, k) => (k ? c.lineTo(this.X(p.x), this.Y(p.y)) : c.moveTo(this.X(p.x), this.Y(p.y)))); if (s.length === 1) c.lineTo(this.X(s[0].x) + .1, this.Y(s[0].y)); c.stroke(); s._drawn = s.length; }
    // Prévia ao vivo da reta ou parábola enquanto mira o próximo ponto
    if (!this.scratch && this.cursor) {
      const cx = this.X(this.cursor.x), cy = this.Y(this.cursor.y);
      c.save();
      c.strokeStyle = this.css('--ink2'); c.lineWidth = 1.2; c.setLineDash([4, 4]);
      c.beginPath(); c.moveTo(cx, 0); c.lineTo(cx, W); c.moveTo(0, cy); c.lineTo(W, cy); c.stroke();
      if (this.tool === 'line' && this.anchors.length === 1) {
        const pv = this.lineStroke(this.anchors[0], this.cursor);
        c.strokeStyle = ink; c.lineWidth = 2; c.setLineDash([6, 5]);
        c.beginPath(); pv.forEach((p, k) => (k ? c.lineTo(this.X(p.x), this.Y(p.y)) : c.moveTo(this.X(p.x), this.Y(p.y)))); c.stroke();
      } else if (this.tool === 'parab' && this.anchors.length === 2) {
        const pv = this.parabStroke(this.anchors[0], this.anchors[1], this.cursor);
        c.strokeStyle = ink; c.lineWidth = 2; c.setLineDash([6, 5]);
        c.beginPath(); pv.forEach((p, k) => (k ? c.lineTo(this.X(p.x), this.Y(p.y)) : c.moveTo(this.X(p.x), this.Y(p.y)))); c.stroke();
      }
      c.setLineDash([]);
      c.beginPath(); c.arc(cx, cy, 5.5, 0, Math.PI * 2); c.strokeStyle = ink; c.lineWidth = 2; c.stroke();
      c.restore();
    }
    // Pontos ancorados (P1, P2)
    if (this.anchors && this.anchors.length) {
      c.save();
      c.font = '700 14px system-ui'; c.textAlign = 'left'; c.textBaseline = 'bottom';
      this.anchors.forEach((pt, idx) => {
        const px = this.X(pt.x), py = this.Y(pt.y);
        c.beginPath(); c.arc(px, py, 6.5, 0, Math.PI * 2); c.fillStyle = ink; c.fill();
        c.fillText(`P${idx + 1}`, px + 8, py - 4);
      });
      c.restore();
    }
  }
}

// ---------- anotações ----------
let notesReturnEl = null;
function toggleNotes(open) {
  const d = $('#notes'); const o = open ?? !d.classList.contains('open');
  if (o && !d.classList.contains('open')) notesReturnEl = document.activeElement;
  d.classList.toggle('open', o); d.setAttribute('aria-hidden', String(!o)); d.inert = !o;
  $('#topbar').inert = o; $('#app').inert = o;
  if (o) {
    $('#notesGeral').value = S.notes.geral || ''; notesShown = NOTES_PAGE; $('#notesList').innerHTML = '';
    requestAnimationFrame(() => { $('#notesGeral').focus({ preventScroll: true }); setTimeout(renderNotesList, 0); });
  } else if (notesReturnEl && notesReturnEl.isConnected && typeof notesReturnEl.focus === 'function') {
    const ret = notesReturnEl; notesReturnEl = null;
    requestAnimationFrame(() => ret.focus({ preventScroll: true }));
  }
}
// mostra as anotações em páginas de 25 (abrir com centenas de notas era lento)
const NOTES_PAGE = 25; let notesShown = NOTES_PAGE;
const dateFmt = new Intl.DateTimeFormat('pt-BR');
function renderNotesList() {
  const qy = ($('#notesSearch').value || '').toLowerCase();
  const items = qy ? S.notes.q.filter(n => (n.note + n.q + n.topic).toLowerCase().includes(qy)) : S.notes.q;
  const vis = items.slice(0, notesShown);
  $('#notesList').innerHTML = items.length ? vis.map(n => `<div class="nitem"><div class="nh">${esc(n.topic)} · nível ${n.lv} · ${dateFmt.format(n.date)} ${n.ok === true ? '· ✓ acertei' : n.ok === false ? '· ✗ errei' : ''}</div><div class="nq">${esc(n.q)}</div><div class="nn">${esc(n.note)}</div></div>`).join('')
      + (items.length > vis.length ? `<button class="btn small" id="notesMore">Mostrar mais (${items.length - vis.length})</button>` : '')
    : '<p class="small muted">Nenhuma anotação de questão ainda. Escreva no campo "Como cheguei nesta resposta" de qualquer questão.</p>';
  const m = $('#notesMore'); if (m) m.onclick = () => { notesShown += NOTES_PAGE * 2; renderNotesList(); };
}
// grava no armazenamento no máximo a cada 400 ms enquanto a pessoa digita
let saveTimer = null;
function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(save, 400); }
window.addEventListener('pagehide', () => { if (saveTimer) { clearTimeout(saveTimer); save(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && saveTimer) { clearTimeout(saveTimer); save(); } });

// ---------- modal / tema / topo ----------
let modalReturnEl = null;
function openModal(h) {
  const m = $('#modal');
  if (m.classList.contains('hidden')) modalReturnEl = document.activeElement;
  const mc = $('#modalC');
  mc.innerHTML = h;
  const tit = mc.querySelector('h2, h3');
  if (tit) { tit.id = tit.id || 'modalTit'; m.setAttribute('aria-labelledby', tit.id); m.removeAttribute('aria-label'); }
  else { m.removeAttribute('aria-labelledby'); m.setAttribute('aria-label', 'Janela'); }
  m.classList.remove('hidden');
  $('#topbar').inert = true; $('#app').inert = true; $('#notes').inert = true;
  requestAnimationFrame(() => { if (!mc.contains(document.activeElement)) mc.focus({ preventScroll: true }); });
}
function closeModal() {
  const m = $('#modal'); if (m.classList.contains('hidden')) return;
  m.classList.add('hidden'); $('#modalC').innerHTML = '';
  const notesOpen = $('#notes').classList.contains('open');
  $('#topbar').inert = notesOpen; $('#app').inert = notesOpen; $('#notes').inert = !notesOpen;
  if (modalReturnEl && modalReturnEl.isConnected && typeof modalReturnEl.focus === 'function') {
    const ret = modalReturnEl; modalReturnEl = null;
    requestAnimationFrame(() => ret.focus({ preventScroll: true }));
  }
}
window.closeModal = closeModal;
const THEMES = [
  { id: 'light', name: 'Papel Claro', meta: '#fbfbf7', sw: ['#fbfbf7', '#ffffff', '#141414'] },
  { id: 'claude', name: 'Argila Quente', meta: '#f4efe6', sw: ['#f4efe6', '#faf7f2', '#c96442'] },
  { id: 'sage', name: 'Sálvia Fosca', meta: '#eff3ee', sw: ['#eff3ee', '#f7faf6', '#4a7059'] },
  { id: 'slate', name: 'Névoa Azul', meta: '#eef2f6', sw: ['#eef2f6', '#f7f9fc', '#496a8e'] },
  { id: 'dark', name: 'Grafite Fosco', meta: '#161616', sw: ['#161616', '#1f1f1f', '#e8e6e1'] },
  { id: 'dark-warm', name: 'Noite Quente', meta: '#1c1917', sw: ['#1c1917', '#24201d', '#c99a82'] },
  { id: 'dark-slate', name: 'Abismo Calmo', meta: '#141a22', sw: ['#141a22', '#1b232e', '#8ea9c6'] }
];
function applyTheme() {
  document.body.classList.remove('dark', 't-claude', 't-sage', 't-slate', 't-dark', 't-dark-warm', 't-dark-slate');
  const th = THEMES.find(x => x.id === S.theme) || THEMES[0];
  if (th.id === 'dark') document.body.classList.add('dark', 't-dark');
  else if (th.id !== 'light') document.body.classList.add('t-' + th.id);
  document.querySelector('meta[name=theme-color]').content = th.meta;
  if (cur && cur.plot) cur.plot.draw();
}
function openThemeModal() {
  const curId = S.theme || 'light';
  const cards = THEMES.map(th => `<button class="theme-opt ${th.id === curId ? 'on' : ''}" data-th="${th.id}">
    <span class="theme-sw">${th.sw.map(c => `<i style="background:${c}"></i>`).join('')}</span>
    <span class="small"><b>${th.name}</b></span>
  </button>`).join('');
  openModal(`<h2>🎨 Temas (cores calmas foscas)</h2>
    <p class="small muted">Escolha o tom mais confortável para estudar por longos períodos:</p>
    <div class="theme-grid">${cards}</div>
    <div class="actions"><button class="btn primary" onclick="closeModal()">Pronto</button></div>`);
  document.querySelectorAll('[data-th]').forEach(b => b.onclick = () => {
    S.theme = b.dataset.th; save(); applyTheme();
    document.querySelectorAll('[data-th]').forEach(x => x.classList.toggle('on', x.dataset.th === S.theme));
  });
}
function updateTop() { const av = $('#appVer'); if (av) av.textContent = APP_VER; $('#who').textContent = S.name ? `${S.name} · ${totalDone()} níveis concluídos` : 'Matemática para engenharia'; }

// ---------- início ----------
$('#btnHome').onclick = () => { if (S.name) home(); };
$('#btnTutor').onclick = () => openTutor();
$('#btnTheme').onclick = () => openThemeModal();
$('#btnNotes').onclick = () => toggleNotes();
$('#btnNotesClose').onclick = () => toggleNotes(false);
$('#notesGeral').oninput = e => { S.notes.geral = e.target.value; saveSoon(); };
let searchTimer; $('#notesSearch').oninput = () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => { notesShown = NOTES_PAGE; renderNotesList(); }, 200); };
$('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape' && back()) e.preventDefault(); });
const _save = save; save = function () { _save(); updateTop(); };
// Trilha de cálculo reorganizada (versão 2): quem já tinha um tópico liberado continua com ele liberado.
if (S.name && S.ver !== 2) {
  const OLD = 'int-soma int-mult ordem frac-simp frac-soma frac-mult potencias raizes porcent val-num prod-not eq1 sist ineq afim afim2 draw-reta bhaskara vertice draw-parab compos expo log-def log-prop trig senoide matriz determ vetor geoan lim1 lim00 liminf der-pot der-prod der-cadeia der-trans tangente maxmin int-pot int-def int-subst int-partes area serie-geo taylor parcial int-dupla int-tripla edo cpx1 cpx2 sinal-sen sinal-op energia fourier-s laplace laplace-inv convol fourier-t'.split(' ');
  OLD.forEach((id, k) => { if (k === 0 || S.unlocked[id] || P(OLD[k - 1]).lv >= UNLOCK_AT) S.unlocked[id] = true; });
  S.ver = 2; S.memo = S.memo || {}; save();
}
applyTheme(); updateTop();
if (S.name) home(); else viewWelcome();

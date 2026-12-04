// ===== Professor IA — Agente de Apoio ao Aluno (Inatel + Didática 7 anos) =====
'use strict';

const AI_KEY_STORAGE = 'cadernoEng.aiKey';
const WORKER_TUTOR_URL = /\.workers\.dev$/.test(location.hostname)
  ? '/api/tutor'
  : 'https://caderno-do-engenheiro.app-rotina.workers.dev/api/tutor';

let tutorHistory = [];

function getAiKey() {
  try { return localStorage.getItem(AI_KEY_STORAGE) || ''; } catch (e) { return ''; }
}
function setAiKey(k) {
  try {
    if (k && k.trim()) localStorage.setItem(AI_KEY_STORAGE, k.trim());
    else localStorage.removeItem(AI_KEY_STORAGE);
  } catch (e) { /* vazio */ }
}

function getTutorContext() {
  if (typeof cur !== 'undefined' && cur && cur.q) {
    const t = cur.t || { id: cur.drillId || 'inatel', title: cur.title || 'Treino do Formulário' };
    const g = (typeof GUIA !== 'undefined' && GUIA[t.id]) || null;
    const rule = cur.inatelRule || null;
    let typed = '';
    try {
      const cells = [...document.querySelectorAll('#ans input.cell')].map(e => e.value.trim()).filter(Boolean);
      if (cells.length) typed = cells.join(', ');
    } catch (e) { /* vazio */ }
    return {
      topic: t.title,
      level: cur.L || 1,
      question: stripTags(cur.q.html),
      hint: stripTags(cur.q.hint || ''),
      steps: (cur.q.steps || []).map(stripTags),
      typed,
      formula: rule ? `${rule.title}: ${stripTags(rule.f)}` : (g ? g.f.map(x => `${stripTags(x[0])} -> ${stripTags(x[1])}`).slice(0, 6).join(' | ') : ''),
      kid: rule ? rule.kid : '',
      eye: rule ? rule.eye : '',
      real: (g && g.real) || (rule && rule.real) || ''
    };
  }
  return {
    topic: 'Matemática para Engenharia (Geral)',
    level: 1,
    question: '',
    hint: '',
    steps: [],
    typed: '',
    formula: 'Baseado nas apostilas M01, M02 e Formulário M003 do Inatel.',
    kid: '',
    eye: '',
    real: 'A matemática é a linguagem usada por engenheiros para projetar circuitos, pontes, robôs e aplicativos.'
  };
}

function buildSystemPrompt(ctx) {
  return [
    'Você é o "Professor IA", um agente de apoio paciente, acolhedor e extremamente didático do aplicativo Caderno do Engenheiro (baseado nas apostilas M01/M02 e Formulário M003 do Inatel).',
    'O aluno pode ser completamente leigo no assunto. Explique SEMPRE com palavras simples, como se estivesse ensinando uma criança de 7 anos que está aprendendo soma, subtração e multiplicação pela primeira vez.',
    'Regras da sua resposta:',
    '1. Use frases curtas, analogias do dia a dia (figurinhas, balas, dinheiro, escadinha, sanduíche) e zero jargão difícil sem explicar antes.',
    '2. Mostre como "bater o olho" na equação para reconhecer qual regra do Formulário do Inatel usar.',
    '3. Nunca dê bronca; incentive o aluno.',
    '4. Sempre que possível, termine com 1 frase curta mostrando onde aquilo é útil no mundo real.',
    '5. Formate de modo limpo e fácil de ler na tela pequena de celular.',
    ctx.topic ? `Tópico atual: ${ctx.topic} (Nível ${ctx.level})` : '',
    ctx.question ? `Questão na tela: ${ctx.question}` : '',
    ctx.typed ? `O aluno digitou: ${ctx.typed}` : '',
    ctx.formula ? `Fórmulas de apoio: ${ctx.formula}` : '',
    ctx.hint ? `Dica da questão: ${ctx.hint}` : '',
    ctx.steps && ctx.steps.length ? `Passo a passo oficial: ${ctx.steps.join(' -> ')}` : '',
    ctx.real ? `Aplicação real: ${ctx.real}` : ''
  ].filter(Boolean).join('\n');
}

function offlineTutorReply(userMsg, ctx) {
  const q = userMsg.toLowerCase();
  const realLine = ctx.real ? `\n\n🌍 **No mundo real:** ${ctx.real}` : '';
  if (!ctx.question) {
    return `Olá! Estou aqui para te ajudar do zero, sem pressa.\n\nEscolha qualquer tópico ou o **Treino do Formulário Inatel** e, quando estiver numa questão, me chame que eu te explico passo a passo como se fosse a primeira vez.${realLine}`;
  }
  if (q.includes('7 anos') || q.includes('zero') || q.includes('leigo') || q.includes('entendi')) {
    const kidPart = ctx.kid
      ? `👶 **Explicação bem simples:**\n${ctx.kid}`
      : `👶 **Vamos bem devagar, como se fosse a primeira vez:**\nOlhe para a questão: *${ctx.question}*.\nNão tente fazer tudo de cabeça! Quebre em pedacinhos pequenos, um sinal ou número de cada vez.`;
    const step1 = ctx.steps && ctx.steps.length ? `\n\n👣 **1º passo:** ${ctx.steps[0]}` : '';
    return `${kidPart}${step1}${realLine}`;
  }
  if (q.includes('olho') || q.includes('regra') || q.includes('fórmula') || q.includes('formula')) {
    const eyePart = ctx.eye ? `👀 **Como bater o olho:** ${ctx.eye}\n\n` : '';
    const formPart = ctx.formula ? `📋 **Fórmula para usar aqui:**\n${ctx.formula}` : '📋 Abra o botão **Formulário** na questão e procure a linha com o mesmo desenho.';
    return `${eyePart}${formPart}${realLine}`;
  }
  if (q.includes('real') || q.includes('serve') || q.includes('útil') || q.includes('util')) {
    return `🌍 **Para que isso serve no mundo real?**\n${ctx.real || 'Isso é a base usada por engenheiros para calcular circuitos, forças, sinais de rádio e velocidade de sistemas!'}`;
  }
  if (q.includes('errei') || q.includes('errado') || q.includes('por que')) {
    const typedMsg = ctx.typed ? `Você escreveu **${ctx.typed}**. ` : '';
    const stepsText = ctx.steps && ctx.steps.length ? `\n\nConfira o caminho passo a passo:\n${ctx.steps.map((s, k) => `${k + 1}. ${s}`).join('\n')}` : '';
    return `💡 ${typedMsg}Errar faz parte de aprender — é assim que o cérebro fixa!${stepsText}${realLine}`;
  }
  // Dica / 1º passo padrão
  const hintMsg = ctx.hint ? `💡 **Dica:** ${ctx.hint}\n` : '';
  const stepsMsg = ctx.steps && ctx.steps.length ? `\n👣 **Passo a passo:**\n${ctx.steps.map((s, k) => `${k + 1}. ${s}`).join('\n')}` : '';
  return `${hintMsg}${stepsMsg}${realLine}`;
}

async function queryTutorAI(userMsg, ctx) {
  const sys = buildSystemPrompt(ctx);
  const key = getAiKey();

  // 1) Se o usuário configurou uma chave própria do Gemini, chama direto (funciona também no APK offline->online)
  if (key) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: sys }] },
          contents: [{ role: 'user', parts: [{ text: userMsg }] }],
          generationConfig: { temperature: 0.5, maxOutputTokens: 600 }
        })
      });
      if (res.ok) {
        const data = await res.json();
        const txt = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (txt) return { text: txt, mode: 'Gemini (sua chave)' };
      }
    } catch (e) { /* cai para worker ou offline */ }
  }

  // 2) Tenta o endpoint /api/tutor do Cloudflare Worker
  if (navigator.onLine) {
    try {
      const res = await fetch(WORKER_TUTOR_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, context: ctx, system: sys })
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.reply) return { text: data.reply, mode: 'IA Online (Inatel)' };
      }
    } catch (e) { /* cai para offline */ }
  }

  // 3) Fallback inteligente offline (sempre funciona!)
  return { text: offlineTutorReply(userMsg, ctx), mode: 'Apoio Integrado (Offline)' };
}

function fmtTutorHtml(txt) {
  return esc(txt)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.+?)\*/g, '<i>$1</i>')
    .replace(/\n/g, '<br>');
}

function openTutor(initialPrompt) {
  const ctx = getTutorContext();
  if (!tutorHistory.length || tutorHistory[0].topic !== ctx.topic) {
    tutorHistory = [{
      role: 'bot',
      topic: ctx.topic,
      mode: getAiKey() ? 'Gemini configurado' : 'Pronto para ajudar',
      text: `Olá${S && S.name ? ', ' + S.name : ''}! Sou seu **Professor IA de apoio**.\nEstou vendo que você está em **${ctx.topic}**.\nPode perguntar qualquer coisa — mesmo que pareça básica — que eu explico bem devagar!`
    }];
  }
  renderTutorModal();
  if (initialPrompt) sendTutorMsg(initialPrompt);
}

function renderTutorModal() {
  const ctx = getTutorContext();
  const msgs = tutorHistory.map(m =>
    `<div class="ai-msg ${m.role === 'user' ? 'u' : 'b'}">${m.mode ? `<div class="ai-tag">${esc(m.mode)}</div>` : ''}${fmtTutorHtml(m.text)}</div>`
  ).join('');
  openModal(`
    <div class="ai-head">
      <h3>🤖 Professor IA · Apoio</h3>
      <button class="btn small ghost" id="aiCfg" title="Configurar chave Gemini">⚙ IA</button>
    </div>
    <div class="small muted" style="margin-bottom:6px">Tópico: <b>${esc(ctx.topic)}</b></div>
    <div class="ai-chips">
      <button class="btn small" data-q="Me explica como se eu tivesse 7 anos">👶 Explicar do zero (7 anos)</button>
      <button class="btn small" data-q="Como bater o olho e saber qual regra usar?">👀 Qual regra usar?</button>
      <button class="btn small" data-q="Travei! Qual é o 1º passo para resolver?">🧭 Travei (1º passo)</button>
      <button class="btn small" data-q="Por que errei ou como conferir?">🔍 Conferir / Por que errei</button>
      <button class="btn small" data-q="Onde isso é útil no mundo real?">🌍 Uso no mundo real</button>
    </div>
    <div class="ai-log" id="aiLog">${msgs}</div>
    <div class="ai-input-row">
      <input id="aiIn" class="search" style="margin:0;flex:1" placeholder="Pergunte sua dúvida aqui…">
      <button class="btn primary small" id="aiSend">Enviar</button>
    </div>
    <div class="actions" style="margin-top:8px"><button class="btn ghost small" onclick="closeModal()">Voltar ao caderno</button></div>
  `);
  const log = $('#aiLog');
  if (log) log.scrollTop = log.scrollHeight;
  document.querySelectorAll('.ai-chips button').forEach(b => b.onclick = () => sendTutorMsg(b.dataset.q));
  $('#aiSend').onclick = () => { const v = $('#aiIn').value.trim(); if (v) { $('#aiIn').value = ''; sendTutorMsg(v); } };
  $('#aiIn').onkeydown = e => { if (e.key === 'Enter') $('#aiSend').click(); };
  $('#aiCfg').onclick = openTutorConfig;
}

async function sendTutorMsg(text) {
  const ctx = getTutorContext();
  tutorHistory.push({ role: 'user', topic: ctx.topic, text });
  tutorHistory.push({ role: 'bot', topic: ctx.topic, mode: 'Pensando…', text: 'Estou preparando uma explicação bem simples para você…' });
  renderTutorModal();
  const res = await queryTutorAI(text, ctx);
  tutorHistory[tutorHistory.length - 1] = { role: 'bot', topic: ctx.topic, mode: res.mode, text: res.text };
  renderTutorModal();
}

function openTutorConfig() {
  const curKey = getAiKey();
  openModal(`
    <h3>⚙ Configurar Professor IA</h3>
    <p class="small">O aplicativo já funciona offline com apoio integrado. Se quiser respostas livres ainda mais completas usando a API do Google Gemini no celular/PC, cole sua chave abaixo (ela fica salva só no seu aparelho).</p>
    <label class="lbl" for="aiKeyIn">Chave Gemini API (opcional)</label>
    <input id="aiKeyIn" class="search" type="password" placeholder="AIza..." value="${esc(curKey)}">
    <div class="actions">
      <button class="btn primary" id="aiSaveKey">Salvar</button>
      <button class="btn" id="aiClearKey">Limpar chave</button>
      <button class="btn ghost" id="aiBack">Voltar</button>
    </div>
  `);
  $('#aiSaveKey').onclick = () => { setAiKey($('#aiKeyIn').value); openTutor(); };
  $('#aiClearKey').onclick = () => { setAiKey(''); openTutor(); };
  $('#aiBack').onclick = () => openTutor();
}

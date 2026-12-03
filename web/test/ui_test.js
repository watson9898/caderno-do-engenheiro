// Teste de interface com Chrome headless via CDP (sem dependências). Uso: node web/test/ui_test.js <pasta_saida>
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const OUT = process.argv[2] || path.join(os.tmpdir(), 'caderno_ui'); fs.mkdirSync(OUT, { recursive: true });
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/');
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-'));
const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${prof}`, '--window-size=412,915', '--force-device-scale-factor=1', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pend = {}; const errors = [];
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend[i] = { res, rej }; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
const shot = async (name) => { const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true }); fs.writeFileSync(path.join(OUT, name + '.png'), Buffer.from(r.data, 'base64')); };
const click = sel => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)}); if(!e) throw new Error('não achei ${sel}'); e.click(); return true})()`);
// preenche a resposta certa da questão atual
const FILL = `(()=>{const a=cur.q.ans; const cells=[...document.querySelectorAll('#ans input.cell')]; const set=(el,v)=>{el.value=String(v); el.dispatchEvent(new Event('input'))};
 if(a.t==='num') set(cells[0], a.v);
 else if(a.t==='frac'){ set(cells[0], a.n); set(cells[1], a.d===1?'':a.d); }
 else if(a.t==='fields') a.f.forEach((f,k)=>set(cells[k], f.v));
 else if(a.t==='expr') set(cells[0], a.v);
 else if(a.t==='mat') a.v.flat().forEach((v,k)=>set(cells[k], v));
 else if(a.t==='choice') document.querySelectorAll('.choice')[a.c].click();
 else if(a.t==='draw'){ const v=a.view; const pts=[]; for(let k=0;k<=300;k++){const x=v.x0+(v.x1-v.x0)*k/300; const y=a.f(x); if(isFinite(y)) pts.push({x,y});} cur.plot.strokes=[pts]; cur.plot.draw(); }
 return a.t;})()`;

(async () => {
  let wsUrl; for (let k = 0; k < 50 && !wsUrl; k++) { try { const j = await (await fetch('http://127.0.0.1:9333/json/list')).json(); const pg = j.find(t => t.type === 'page'); wsUrl = pg && pg.webSocketDebuggerUrl; } catch (e) { } if (!wsUrl) await sleep(200); }
  ws = new WebSocket(wsUrl);
  await new Promise(r => ws.onopen = r);
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id].res(d.result || {}); delete pend[d.id]; } if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description); if (d.method === 'Runtime.consoleAPICalled' && d.params.type === 'error') errors.push(JSON.stringify(d.params.args.map(a => a.value))); };
  await send('Runtime.enable'); await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 412, height: 915, deviceScaleFactor: 1, mobile: true });
  await send('Page.navigate', { url }); await sleep(800);
  await ev('localStorage.clear(); location.reload()'); await sleep(800);
  await shot('01_boas_vindas');
  await ev(`document.querySelector('#nm').value='Teste'`); await click('#go'); await sleep(300);
  await shot('02_sumario');
  const locked = await ev(`document.querySelectorAll('.topic.locked').length`);
  console.log('tópicos bloqueados no início:', locked);
  await click('.topic[data-i="0"]'); await sleep(200); await shot('03_licao');
  await click('.levels .btn[data-l="1"]'); await sleep(200);
  // erro proposital
  await ev(`(()=>{const c=document.querySelector('#ans input.cell'); c.value='99999'; })()`); await click('#check'); await sleep(100);
  console.log('feedback de erro:', await ev(`document.querySelector('#fb').innerText`));
  await click('#help'); await sleep(100); await click('#more'); await sleep(100); await shot('04_ajuda_passos');
  // nota da questão
  await ev(`(()=>{const t=document.querySelector('#qnote'); t.value='Somei os sinais iguais'; t.dispatchEvent(new Event('input'))})()`); await sleep(500);
  await ev(FILL); await click('#check'); await sleep(100);
  console.log('após ajuda completa:', await ev(`document.querySelector('#fb').innerText`), '| pontos:', await ev(`P('int-soma').pts`));
  for (let k = 0; k < 8; k++) { await click('#check'); await sleep(80); await ev(FILL); await click('#check'); await sleep(80); }
  console.log('nível de int-soma:', await ev(`P('int-soma').lv`), '| modal:', await ev(`document.querySelector('#modalC').innerText.slice(0,60)`));
  await shot('05_nivel_concluido');
  // completa o nível 2 para liberar o tópico 2
  await ev(`closeModal()`); await ev(`go(viewPractice,0,2)`); await sleep(100);
  for (let k = 0; k < 8; k++) { await ev(FILL); await click('#check'); await sleep(60); if (k < 7) { await click('#check'); await sleep(60); } }
  console.log('tópico 2 liberado:', await ev(`isUnlocked(1)`));
  await ev(`closeModal()`);
  // passa por todos os tópicos e níveis: abre questão, responde certo, confere aceitação
  let bad = 0, n = 0;
  for (let i = 0, nT = await ev('TOPICS.length'); i < nT; i++) for (let L = 1; L <= 5; L++) for (let r = 0; r < 3; r++) {
    await ev(`S.unlocked[TOPICS[${i}].id]=true; P(TOPICS[${i}].id).lv=${L - 1}; P(TOPICS[${i}].id).pts=0; P(TOPICS[${i}].id).n=${r}; P(TOPICS[${i}].id).cur=${L}; closeModal(); viewPractice(${i},${L})`);
    const t = await ev(FILL); await click('#check');
    const ok = await ev(`cur.done`); n++;
    if (!ok) { bad++; console.log('REJEITOU resposta certa:', i, L, t, await ev(`stripTags(cur.q.html).slice(0,80)+' | '+document.querySelector('#fb').innerText`)); }
    if (i === 3 && L === 2 && r === 0) await shot('06_fracao');
    if (i === 16 && L === 3 && r === 0) await shot('07_desenho_reta');
    if (i === 35 && L === 2 && r === 0) await shot('08_derivada');
    if (i === 26 && L === 3 && r === 0) await shot('09_matriz');
  }
  console.log(`UI: ${n} questões respondidas certo, rejeitadas: ${bad}`);
  // desenho errado deve ser rejeitado
  await ev(`viewPractice(16,1)`); await ev(`cur.plot.strokes=[[{x:-6,y:5},{x:6,y:5}]]`); await click('#check');
  console.log('desenho errado:', await ev(`document.querySelector('#fb').innerText`));
  await ev(`toggleNotes(true)`); await sleep(300); await shot('10_anotacoes');
  console.log('notas salvas:', await ev(`S.notes.q.length`));
  await ev(`toggleNotes(false); S.theme='dark'; applyTheme(); viewPractice(19,2)`); await sleep(200); await shot('11_escuro_parabola');
  await ev(`home()`); await sleep(200); await shot('12_sumario_final');
  // guia de estudo: tela do tópico, por onde começar, formulário, cartões
  await ev(`S.theme='light'; applyTheme(); viewTopic(tIndex('der-basicas'))`); await sleep(200); await shot('13_topico_guia');
  await click('#gForm'); await sleep(150); await shot('14_formulario');
  await click('#fMemo'); await sleep(100); await click('#fShow'); await sleep(100); await shot('15_cartao');
  for (let k = 0; k < 20 && await ev(`!!document.querySelector('#fYes')`); k++) { await click('#fYes'); await sleep(40); if (await ev(`!!document.querySelector('#fShow')`)) await click('#fShow'); }
  console.log('cartões: melhor =', await ev(`S.memo['der-basicas']`), 'de', await ev(`GUIA['der-basicas'].f.length`));
  await ev(`closeModal(); viewPractice(tIndex('der-ideia'),4)`); await sleep(100); await click('#start'); await sleep(150); await shot('16_por_onde_comecar');
  await ev(`closeModal(); viewPractice(tIndex('der-mix'),1)`); await sleep(100); await shot('17_qual_regra');
  await ev(`closeModal(); viewPractice(tIndex('int-ideia'),1)`); await sleep(100); await shot('18_integral_ideia');
  // migração: progresso antigo (der-pot liberado pela trilha antiga) continua liberado
  await ev(`localStorage.setItem('cadernoEng.v1', JSON.stringify({name:'Teste', prog:{liminf:{lv:2,pts:0,cur:3,n:0}, 'der-pot':{lv:1,pts:3,cur:2,n:0}}, unlocked:{}, stats:{ok:0,err:0,help:0}, notes:{geral:'',q:[]}})); location.reload()`); await sleep(900);
  console.log('migração: der-pot liberado =', await ev(`isUnlocked(tIndex('der-pot'))`), '| der-ideia liberado =', await ev(`isUnlocked(tIndex('der-ideia'))`), '| der-prod liberado =', await ev(`isUnlocked(tIndex('der-prod'))`));
  console.log('erros JS na página:', errors.length ? errors : 'nenhum');
  ws.close(); ch.kill(); process.exit(bad || errors.length ? 1 : 0);
})().catch(e => { console.error('FALHOU:', e.message); try { ch.kill(); } catch (_) { } process.exit(2); });

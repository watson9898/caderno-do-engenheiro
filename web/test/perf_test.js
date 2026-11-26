// Mede desempenho com CPU 6x mais lenta (aprox. celular intermediário). Uso: node web/test/perf_test.js
const { spawn } = require('child_process'); const fs = require('fs'); const path = require('path'); const os = require('os');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const url = 'file:///' + path.resolve(__dirname, '..', 'index.html').replace(/\\/g, '/');
const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'cdp-'));
const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=9334', `--user-data-dir=${prof}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, id = 0; const pend = {};
const send = (method, params = {}) => new Promise(res => { const i = ++id; pend[i] = res; ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description); return r.result.value; };
(async () => {
  let w; for (let k = 0; k < 50 && !w; k++) { try { w = (await (await fetch('http://127.0.0.1:9334/json/list')).json()).find(t => t.type === 'page')?.webSocketDebuggerUrl; } catch (e) { } if (!w) await sleep(200); }
  ws = new WebSocket(w); await new Promise(r => ws.onopen = r); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d.result || {}); delete pend[d.id]; } };
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 393, height: 873, deviceScaleFactor: 2.75, mobile: true });
  await send('Emulation.setCPUThrottlingRate', { rate: 6 });
  await send('Page.navigate', { url }); await sleep(1500);
  await ev(`localStorage.clear(); localStorage.setItem('cadernoEng.v1', JSON.stringify({name:'Perf', prog:{}, unlocked:{}, stats:{ok:0,err:0,help:0}, notes:{geral:'', q:Array.from({length:300},(_, i)=>({id:'q'+i, topic:'T', lv:1, q:'questão '+i, note:'nota longa '.repeat(30), date:Date.now(), ok:true}))}, created:1})); location.reload()`);
  await sleep(2500);
  const r = await ev(`(async()=>{ const out={}; const t=(k,f)=>{const a=performance.now(); f(); out[k]=Math.round((performance.now()-a)*10)/10;};
    const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
    let a=performance.now(); home(); await frame(); out.sumario_ms=Math.round(performance.now()-a);
    a=performance.now(); go(viewTopic,0); await frame(); out.licao_ms=Math.round(performance.now()-a);
    a=performance.now(); go(viewPractice,16,3); out.desenho_js_ms=Math.round(performance.now()-a); await frame(); out.questao_desenho_ms=Math.round(performance.now()-a); a=performance.now(); viewPractice(0,1); out.questao_simples_js=Math.round(performance.now()-a); await frame(); out.questao_simples_ms=Math.round(performance.now()-a); a=performance.now(); for(let k=0;k<5;k++) getComputedStyle(document.body).getPropertyValue("--ink"); out.css5=Math.round(performance.now()-a); viewPractice(16,3);
    const pl=cur.plot; let n=0; a=performance.now(); for(let k=0;k<30;k++){ pl.draw(); n++; } out.redesenho_grafico_ms=Math.round((performance.now()-a)/n*10)/10;
    // simula um traço longo de caneta (300 movimentos), redesenhando a cada movimento como no pointermove
    pl.tool='pen'; const st=[]; pl.strokes=[st]; a=performance.now(); for(let k=0;k<300;k++){ st.push({x:-6+12*k/300,y:Math.sin(k/30)}); pl.onMove ? pl.onMove(st) : pl.draw(); } out.traco_300_movimentos_ms=Math.round(performance.now()-a);
    a=performance.now(); check(); out.corrigir_desenho_ms=Math.round(performance.now()-a);
    a=performance.now(); toggleNotes(true); await frame(); out.abrir_anotacoes_300_ms=Math.round(performance.now()-a); toggleNotes(false);
    a=performance.now(); for(let k=0;k<50;k++){ S.notes.geral+='x'; save(); } out.salvar_x50_ms=Math.round(performance.now()-a);
    a=performance.now(); for(let k=0;k<20;k++){ viewPractice(33,2); } out.questao_derivada_media_ms=Math.round((performance.now()-a)/20);
    return out; })()`);
  console.log(JSON.stringify(r, null, 1));
  ws.close(); ch.kill(); process.exit(0);
})().catch(e => { console.error(e); ch.kill(); process.exit(2); });

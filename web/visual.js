// ===== Laboratório Visual Interativo — Derivada (Tangente) e Integral (Área) =====
'use strict';

const VIS_FNS = {
  der: [
    { name: 'f(x) = x²', f: x => x * x, df: x => 2 * x, view: { x0: -4, x1: 4, y0: -2, y1: 10 }, xDef: 1 },
    { name: 'f(x) = x³ − 3x', f: x => x ** 3 - 3 * x, df: x => 3 * x * x - 3, view: { x0: -3, x1: 3, y0: -5, y1: 5 }, xDef: 1.5 },
    { name: 'f(x) = sen(x)', f: x => Math.sin(x), df: x => Math.cos(x), view: { x0: -6.5, x1: 6.5, y0: -2, y1: 2 }, xDef: 0.5 },
    { name: 'f(x) = eˣ', f: x => Math.exp(x), df: x => Math.exp(x), view: { x0: -3, x1: 3, y0: -1, y1: 10 }, xDef: 0.5 },
    { name: 'f(x) = ln(x)', f: x => (x > 0 ? Math.log(x) : NaN), df: x => (x > 0 ? 1 / x : NaN), view: { x0: -0.5, x1: 6, y0: -3, y1: 3 }, xDef: 1 }
  ],
  int: [
    { name: 'f(x) = x²', f: x => x * x, F: x => x ** 3 / 3, view: { x0: -1, x1: 4, y0: -1, y1: 10 }, aDef: 0, bDef: 2 },
    { name: 'f(x) = 2x + 1', f: x => 2 * x + 1, F: x => x * x + x, view: { x0: -1, x1: 4, y0: -1, y1: 10 }, aDef: 0, bDef: 3 },
    { name: 'f(x) = sen(x) + 1,5', f: x => Math.sin(x) + 1.5, F: x => -Math.cos(x) + 1.5 * x, view: { x0: -0.5, x1: 6.5, y0: -0.5, y1: 3.5 }, aDef: 0, bDef: 3.1 },
    { name: 'f(x) = eˣ', f: x => Math.exp(x), F: x => Math.exp(x), view: { x0: -1, x1: 3, y0: -0.5, y1: 10 }, aDef: 0, bDef: 1.5 }
  ]
};

function viewVisualLab(initialTab = 'der') {
  let tab = initialTab;
  let fnIdx = 0;
  let x0 = VIS_FNS.der[0].xDef;
  let a = VIS_FNS.int[0].aDef, b = VIS_FNS.int[0].bDef, rects = 8;

  function render() {
    const list = VIS_FNS[tab];
    const item = list[fnIdx];
    $('#app').innerHTML = `<div class="sheet margin">
      <div class="qhead"><button class="btn small ghost" id="vBack" aria-label="Voltar">←</button><h1 class="qtitle" style="flex:1">Laboratório Visual de Cálculo</h1></div>
      <p class="small muted">${tab === 'der'
        ? 'Arraste o ponto ou o controle deslizante para ver a reta tangente e a derivada f\'(x₀) mudarem ao vivo.'
        : 'Ajuste os limites a e b e o número de retângulos para ver como a soma das áreas converge para a integral exata.'}</p>
      <div class="actions" style="margin:8px 0">
        <button class="btn small ${tab === 'der' ? 'primary' : ''}" id="tDer">Derivada (Tangente)</button>
        <button class="btn small ${tab === 'int' ? 'primary' : ''}" id="tInt">Integral (Área)</button>
      </div>
      <div class="actions" style="margin:6px 0">
        ${list.map((it, k) => `<button class="btn small ${k === fnIdx ? 'primary' : 'ghost'} v-fn" data-k="${k}">${esc(it.name)}</button>`).join('')}
      </div>
      <div class="plotwrap"><canvas class="plot" id="vCanvas" width="520" height="520"></canvas></div>
      <div id="vReadout" class="help" style="margin-top:8px"></div>
      <div id="vControls" class="vis-ctrl"></div>
    </div>`;

    $('#vBack').onclick = () => back();
    $('#tDer').onclick = () => { tab = 'der'; fnIdx = 0; x0 = VIS_FNS.der[0].xDef; render(); };
    $('#tInt').onclick = () => { tab = 'int'; fnIdx = 0; a = VIS_FNS.int[0].aDef; b = VIS_FNS.int[0].bDef; render(); };
    document.querySelectorAll('.v-fn').forEach(btn => btn.onclick = () => {
      fnIdx = +btn.dataset.k;
      if (tab === 'der') x0 = VIS_FNS.der[fnIdx].xDef;
      else { a = VIS_FNS.int[fnIdx].aDef; b = VIS_FNS.int[fnIdx].bDef; }
      render();
    });

    const ctrl = $('#vControls');
    if (tab === 'der') {
      const lo = item.name.includes('ln') ? 0.2 : item.view.x0 + 0.5;
      const hi = item.view.x1 - 0.5;
      x0 = Math.max(lo, Math.min(hi, x0));
      ctrl.innerHTML = `<label class="lbl" for="vX0">Posição x₀ = <b id="vX0Lab">${fmtN(x0)}</b></label>
        <input type="range" id="vX0" min="${lo}" max="${hi}" step="0.1" value="${x0}">`;
      $('#vX0').oninput = e => { x0 = parseFloat(e.target.value); $('#vX0Lab').textContent = fmtN(x0); draw(); };
    } else {
      const lo = item.view.x0 + 0.2, hi = item.view.x1 - 0.2;
      ctrl.innerHTML = `
        <label class="lbl" for="vA">Limite inferior a = <b id="vALab">${fmtN(a)}</b></label>
        <input type="range" id="vA" min="${lo}" max="${hi}" step="0.1" value="${a}">
        <label class="lbl" for="vB">Limite superior b = <b id="vBLab">${fmtN(b)}</b></label>
        <input type="range" id="vB" min="${lo}" max="${hi}" step="0.1" value="${b}">
        <label class="lbl" for="vN">Retângulos (soma de Riemann) n = <b id="vNLab">${rects}</b></label>
        <input type="range" id="vN" min="2" max="60" step="1" value="${rects}">`;
      $('#vA').oninput = e => { a = parseFloat(e.target.value); $('#vALab').textContent = fmtN(a); draw(); };
      $('#vB').oninput = e => { b = parseFloat(e.target.value); $('#vBLab').textContent = fmtN(b); draw(); };
      $('#vN').oninput = e => { rects = parseInt(e.target.value, 10); $('#vNLab').textContent = rects; draw(); };
    }

    const cv = $('#vCanvas');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 520;
    cv.width = W * dpr; cv.height = W * dpr;
    const ctx = cv.getContext('2d');
    ctx.scale(dpr, dpr);

    // Permite arrastar diretamente no gráfico na aba de Derivada
    if (tab === 'der') {
      let dragging = false;
      const move = ev => {
        const rect = cv.getBoundingClientRect();
        const px = (ev.clientX - rect.left) / rect.width;
        const v = item.view;
        const lo = item.name.includes('ln') ? 0.2 : v.x0 + 0.3;
        const hi = v.x1 - 0.3;
        x0 = Math.round(Math.max(lo, Math.min(hi, v.x0 + px * (v.x1 - v.x0))) * 10) / 10;
        const sl = $('#vX0'); if (sl) sl.value = x0;
        const lb = $('#vX0Lab'); if (lb) lb.textContent = fmtN(x0);
        draw();
      };
      cv.onpointerdown = e => { dragging = true; cv.setPointerCapture(e.pointerId); move(e); };
      cv.onpointermove = e => { if (dragging) move(e); };
      cv.onpointerup = () => { dragging = false; };
    }

    function draw() {
      const v = item.view;
      const X = x => (x - v.x0) / (v.x1 - v.x0) * W;
      const Y = y => (v.y1 - y) / (v.y1 - v.y0) * W;
      const cs = getComputedStyle(document.body);
      const ink = cs.getPropertyValue('--ink').trim();
      const ink2 = cs.getPropertyValue('--ink2').trim();
      const grid = cs.getPropertyValue('--grid2').trim();
      const card = cs.getPropertyValue('--card').trim();

      ctx.clearRect(0, 0, W, W); ctx.fillStyle = card; ctx.fillRect(0, 0, W, W);
      const span = v.x1 - v.x0; const step = span > 10 ? 2 : 1;
      ctx.lineWidth = 1; ctx.strokeStyle = grid; ctx.beginPath();
      for (let x = Math.ceil(v.x0 / step) * step; x <= v.x1; x += step) { ctx.moveTo(X(x), 0); ctx.lineTo(X(x), W); }
      for (let y = Math.ceil(v.y0 / step) * step; y <= v.y1; y += step) { ctx.moveTo(0, Y(y)); ctx.lineTo(W, Y(y)); }
      ctx.stroke();

      // Eixos
      ctx.strokeStyle = ink; ctx.lineWidth = 1.6; ctx.beginPath();
      if (v.y0 <= 0 && v.y1 >= 0) { ctx.moveTo(0, Y(0)); ctx.lineTo(W, Y(0)); }
      if (v.x0 <= 0 && v.x1 >= 0) { ctx.moveTo(X(0), 0); ctx.lineTo(X(0), W); }
      ctx.stroke();

      // Se integral: desenha retângulos de Riemann antes da curva
      if (tab === 'int') {
        const lo = Math.min(a, b), hi = Math.max(a, b);
        const dx = (hi - lo) / rects;
        let riemann = 0;
        ctx.fillStyle = document.body.classList.contains('dark') ? 'rgba(236,236,236,0.18)' : 'rgba(20,20,20,0.14)';
        ctx.strokeStyle = ink2; ctx.lineWidth = 1;
        for (let k = 0; k < rects; k++) {
          const xm = lo + (k + 0.5) * dx;
          const ym = item.f(xm);
          riemann += ym * dx;
          const xL = X(lo + k * dx), xR = X(lo + (k + 1) * dx);
          const y0 = Y(0), y1 = Y(ym);
          ctx.fillRect(xL, Math.min(y0, y1), xR - xL, Math.abs(y1 - y0));
          ctx.strokeRect(xL, Math.min(y0, y1), xR - xL, Math.abs(y1 - y0));
        }
        const sign = b >= a ? 1 : -1;
        const exact = item.F(b) - item.F(a);
        const approx = riemann * sign;
        $('#vReadout').innerHTML = `<b>${esc(item.name)}</b> de <b>a = ${fmtN(a)}</b> até <b>b = ${fmtN(b)}</b><br>`
          + `Soma dos ${rects} retângulos ≈ <b>${fmtN(Math.round(approx * 1000) / 1000)}</b> · Integral exata ∫ = <b>${fmtN(Math.round(exact * 1000) / 1000)}</b>`;
      }

      // Curva principal
      ctx.strokeStyle = ink; ctx.lineWidth = 2.6; ctx.beginPath();
      let pen = false;
      for (let k = 0; k <= 500; k++) {
        const x = v.x0 + (v.x1 - v.x0) * k / 500;
        const y = item.f(x);
        if (!isFinite(y) || y < v.y0 - 4 || y > v.y1 + 4) { pen = false; continue; }
        if (!pen) { ctx.moveTo(X(x), Y(y)); pen = true; } else ctx.lineTo(X(x), Y(y));
      }
      ctx.stroke();

      // Se derivada: desenha reta tangente + ponto (x0, f(x0))
      if (tab === 'der') {
        const y0 = item.f(x0), m = item.df(x0);
        if (isFinite(y0) && isFinite(m)) {
          ctx.save();
          ctx.setLineDash([8, 6]); ctx.strokeStyle = ink; ctx.lineWidth = 2.2;
          ctx.beginPath();
          const xL = v.x0, xR = v.x1;
          ctx.moveTo(X(xL), Y(y0 + m * (xL - x0)));
          ctx.lineTo(X(xR), Y(y0 + m * (xR - x0)));
          ctx.stroke();
          ctx.restore();

          ctx.beginPath(); ctx.arc(X(x0), Y(y0), 6.5, 0, Math.PI * 2);
          ctx.fillStyle = ink; ctx.fill();
          const dir = m > 0.05 ? 'subindo (crescente)' : m < -0.05 ? 'descendo (decrescente)' : 'horizontal (ponto crítico)';
          $('#vReadout').innerHTML = `Em <b>x₀ = ${fmtN(x0)}</b>: f(${fmtN(x0)}) = <b>${fmtN(Math.round(y0 * 100) / 100)}</b><br>`
            + `Inclinação da tangente: <b>f'(${fmtN(x0)}) = ${fmtN(Math.round(m * 100) / 100)}</b> — curva ${dir}`;
        }
      }
    }
    draw();
  }
  render();
}

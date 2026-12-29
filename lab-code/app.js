(function () {
  'use strict';
  const L = globalThis.LabCode, T = globalThis.LabText, EXAMPLES = globalThis.LabExamples, { ui: S, err: E, explain: EXPLAIN, quiz: QUIZ } = T, $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const SHARED = ['table', 'xs', 'xu', 'ys', 'yu', 'ux', 'uy', 'title', 'color', 'lineColor'];
  const FIELDS = [...SHARED, 'x0', 'h', 'step', 'rs', 'ru', 'model', 'method', 'shape'];
  const CHECKS = ['logAxes', 'gauss', 'poisson', 'chi2', 'sqrtBars', 'weighted', 'residuals', 'grid'];
  const DEFAULTS = { table: '', xs: '', xu: '', ys: '', yu: '', title: '', ux: 0, uy: 0, x0: '', h: '', step: '', rs: '', ru: '', color: '#175a99', lineColor: '#ad3d25', model: 'exp', method: 'spline', shape: 'list',
    logAxes: true, gauss: false, poisson: false, chi2: false, sqrtBars: false, weighted: false, residuals: false, grid: true };
  const POISSON = '#246d47';
  const narrowPage = matchMedia('(max-width:1050px)');

  let lang = 'python', current = 'fit', previous = {}, blocks = [], last = null, valid = false, errorTimer = 0, liveTimer = 0;
  let shownRecipe = '', shownExample = 0; // ce se vede acum, înainte de o nouă alegere din liste
  let own = false, dirty = false, edited = { rs: false, ru: false }, undo = null, undoLabel = S.undo, lastTable = null;
  let wantWeighted = false; // alegerea utilizatorului; caseta arată metoda aplicată
  const drafts = {}, answers = {};
  const recipe = () => $('recipe').value, example = () => EXAMPLES[shownRecipe][shownExample];
  const prose = t => (T.comma ? t.replace('.', ',') : t).replace('-', '−'), num = (v, p) => prose(L.fmtG(v, p));
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const power = n => '10' + String(n).replace(/./g, ch => SUP[ch]);
  const withUnit = (t, u) => u && u !== '1' ? `${t} ${u}` : t;

  /* ---------- Citirea formularului ---------- */
  function number(id) {
    const v = L.toNumber($(id).value);
    if (Number.isFinite(v) && !L.inRange(v)) throw L.problem(E.range, id);
    return v;
  }
  function uncertainty(id, name) {
    const v = $(id).value.trim() === '' ? 0 : number(id);
    if (!Number.isFinite(v) || v < 0) throw L.problem(E.uncertainty(name), id);
    return v;
  }
  /* O lățime de interval potrivită: aproximativ domeniul împărțit la √N, rotunjită. */
  function goodWidth(x, step) {
    const r = step || L.resolution(x), raw = Math.max(r, L.span(x) / Math.sqrt(x.length)), p = 10 ** Math.floor(Math.log10(raw) + 1e-9);
    return Number((r * Math.max(1, Math.round([1, 2, 5, 10].find(k => k * p >= raw * .999) * p / r))).toPrecision(6));
  }
  /* S-a schimbat o unitate sau o incertitudine, deși valorile sunt cele din exemplu. */
  const altered = () => { const e = { ...DEFAULTS, ...example() }; return !own && (recipe() === 'hist' ? ['xu'] : ['xu', 'yu', 'ux', 'uy']).some(id => $(id).value.trim() !== String(e[id])); };
  function read() {
    const R = recipe(), text = $('table').value;
    if (!text.trim()) throw Object.assign(L.problem(E.empty, 'table'), { empty: true });
    const c = R !== 'hist' ? L.parseTable(text, R, $('method').value) : $('shape').value === 'freq' ? L.parseFrequencies(text) : L.parseList(text);
    c.recipe = R; c.origin = own || example().source && altered() ? '' : example().origin;
    for (const id of ['xu', 'yu', 'ru', 'title', 'formula', 'color', 'lineColor', 'model', 'method']) c[id] = $(id).value.trim();
    for (const id of CHECKS) c[id] = id === 'weighted' ? wantWeighted : $(id).checked;
    c.xs = $('xs').value.trim() || 'x'; c.ys = $('ys').value.trim() || (R === 'hist' ? T.labels.frequency : 'y'); c.rs = $('rs').value.trim() || T.labels.result;
    if (R === 'hist') {
      c.yu = '';
      if (c.poisson && !L.isCount(c.x)) throw L.problem(E.poissonCounts, 'poisson');
      if (c.poisson && L.span(c.x) > 5000) throw L.problem(E.poissonWide, 'poisson');
      const blank = $('step').value.trim() === '';
      $('step').placeholder = S.estimated(c.poisson ? 1 : L.resolution(c.x));
      c.step = blank ? (c.poisson ? 1 : 0) : number('step');
      if (!blank && !(c.step > 0)) throw L.problem(E.step, 'step');
      c.h = number('h');
      if (!(c.h > 0)) throw L.problem(E.width(goodWidth(c.x, c.step)), 'h');
      return c;
    }
    c.ux = uncertainty('ux', 'x'); c.uy = uncertainty('uy', 'y');
    if (R === 'log') {
      if (c.y.some(v => v <= 0)) throw L.problem(E.logY, 'table');
      if (c.model === 'pow' && c.x.some(v => v <= 0)) throw L.problem(E.powX, 'table');
    }
    if (R === 'interp') {
      c.x0 = number('x0');
      const lo = L.low(c.x), hi = L.high(c.x);
      if (!Number.isFinite(c.x0)) throw L.problem(E.x0missing(lo, hi), 'x0');
      if (c.x0 < lo || c.x0 > hi) throw L.problem(E.x0outside(lo, hi), 'x0');
    }
    return c;
  }

  /* ---------- Axe și gradații ---------- */
  const tickText = v => {
    const a = Math.abs(v);
    if (a === 0 || a >= 1e-3 && a < 1e5) return String(v);
    const [m, e] = Number(v.toPrecision(6)).toExponential().split('e');
    return (m === '1' ? '' : m + '·') + power(Number(e));
  };
  const FONT = '"Hanken Grotesk", system-ui, sans-serif', pen = document.createElement('canvas').getContext('2d');
  const measure = (text, size = 14, weight = 400) => { pen.font = `${weight} ${size}px ${FONT}`; return pen.measureText(text).width; };
  const textWidth = t => Math.max(t.length * 7.8, measure(t));
  function linear(lo, hi, n) {
    const raw = (hi - lo) / n, p = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].find(k => k * p >= raw * .999) * p, first = Math.ceil(lo / step - 1e-9), out = [];
    for (let i = 0; i < 40 && (first + i) * step <= hi + step * 1e-9; i++) out.push(Number(((first + i) * step).toPrecision(13)));
    return [...new Set(out)];
  }
  /* Întoarce gradațiile unei axe de lungime dată, fără etichete suprapuse, și factorul comun 10ⁿ. */
  function axisTicks(lo, hi, log, length, horizontal) {
    if (log) {
      const from = Math.ceil(lo - 1e-9), to = Math.floor(hi + 1e-9), most = Math.max(3, Math.floor(length / (horizontal ? 60 : 40)));
      let list = [];
      if (to - from >= 2) for (let e = from, by = Math.ceil((to - from + 1) / most); e <= to; e += by) list.push(Number('1e' + e));
      else {
        for (const marks of [[1, 2, 5], [1, 2, 3, 4, 5, 6, 7, 8, 9]]) {
          list = [];
          for (let e = Math.floor(lo); e <= hi; e++) for (const k of marks) { const v = Number(k + 'e' + e); if (Math.log10(v) >= lo && Math.log10(v) <= hi) list.push(v); }
          if (list.length > 2) break;
        }
        if (list.length < 3) list = linear(10 ** lo, 10 ** hi, 4).filter(v => v > 0);
      }
      const at = v => (Math.log10(v) - lo) / (hi - lo) * length, kept = [];
      for (const v of list) {
        const text = tickText(v), prev = kept[kept.length - 1];
        if (!prev || at(v) - at(prev.v) >= (horizontal ? (textWidth(text) + textWidth(prev.text)) / 2 + 8 : 18)) kept.push({ v, text });
      }
      return { list: kept, factor: '' };
    }
    const e = Math.floor(Math.log10(Math.max(Math.abs(lo), Math.abs(hi)))), scale = e >= 5 || e <= -4 ? e : 0;
    for (let n = horizontal ? Math.min(7, Math.floor(length / 55)) : 6; ; n--) {
      const list = linear(lo, hi, n).map(v => ({ v, text: String(Number((v / Number('1e' + scale)).toPrecision(12))) }));
      if (!horizontal || n <= 2 || list.reduce((s, k) => s + textWidth(k.text) + 10, 0) < length) return { list, factor: scale ? '×' + power(scale) : '' };
    }
  }
  const samples = (lo, hi, n, log) => Array.from({ length: n + 1 }, (_, i) => log ? lo * (hi / lo) ** (i / n) : lo + (hi - lo) * i / n);
  const seg = (x1, y1, x2, y2, s) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${s}/>`;
  /* Domeniul unei axe (în log₁₀ pentru axele logaritmice), cu o mică rezervă la capete. */
  function range(v, u, log) {
    let lo = L.low(v), hi = L.high(v);
    if (log) { lo = Math.log10(Math.max(lo - u, lo * .5)); hi = Math.log10(hi + u); } else { lo -= u; hi += u; }
    const d = (hi - lo) * .06 || Math.abs(hi) * .1 || 1;
    return [lo - d, hi + d];
  }
  /* Titlul: pe două rânduri dacă pe unul ar fi prea mic. */
  function titleLines(title, room) {
    if (!title) return [];
    const fit = lines => Math.min(19, ...lines.map(t => 19 * room / measure(t, 19, 600)));
    const breaks = [...title.matchAll(/ /g)].map(m => m.index), middle = breaks.reduce((a, i) => Math.abs(i - title.length / 2) < Math.abs(a - title.length / 2) ? i : a, breaks[0]);
    const lines = fit([title]) < 14 && breaks.length ? [title.slice(0, middle), title.slice(middle + 1)] : [title];
    return lines.map(text => ({ text, size: fit(lines) }));
  }
  /* Rama comună: scări, gradații, etichete. */
  function frame({ W, H, x: [xa, xb], y: [ya, yb], xlog, ylog, xlabel, ylabel, title, grid }) {
    const heading = titleLines(title, W - 24), r = 22, b = 66, ty = [26, 48, 70][heading.length], yt = axisTicks(ya, yb, ylog, H - ty - b, false);
    const l = Math.round(48 + Math.max(16, ...yt.list.map(k => textWidth(k.text)))), t = ty, xt = axisTicks(xa, xb, xlog, W - l - r, true);
    const px = (v, a, z, log) => ((log ? v > 0 ? Math.log10(v) : a : v) - a) / (z - a);
    const X = v => +(l + px(v, xa, xb, xlog) * (W - l - r)).toFixed(2), Y = v => +(H - b - Math.max(0, px(v, ya, yb, ylog)) * (H - t - b)).toFixed(2);
    const size = (text, room) => Math.min(17, 17 * room / measure(text, 17)).toFixed(1);
    let back = '', front = `<rect x="${l}" y="${t}" width="${W - l - r}" height="${H - t - b}" fill="none" stroke="#222"/>`;
    for (const { v, text } of xt.list) back += (grid ? seg(X(v), t, X(v), H - b, 'stroke="#dde3e9"') : '') + seg(X(v), H - b, X(v), H - b + 5, 'stroke="#222"') + `<text x="${X(v)}" y="${H - b + 21}" text-anchor="middle">${text}</text>`;
    for (const { v, text } of yt.list) back += (grid ? seg(l, Y(v), W - r, Y(v), 'stroke="#dde3e9"') : '') + seg(l - 5, Y(v), l, Y(v), 'stroke="#222"') + `<text x="${l - 9}" y="${Y(v) + 5}" text-anchor="end">${text}</text>`;
    if (xt.factor) front += `<text x="${W - r}" y="${H - b + 40}" text-anchor="end">${xt.factor}</text>`;
    if (yt.factor) front += `<text x="${l}" y="${t - 7}">${yt.factor}</text>`;
    front += `<text x="${(l + W - r) / 2}" y="${H - 16}" text-anchor="middle" font-size="${size(xlabel, W - l - r)}">${esc(xlabel)}</text><text transform="translate(20 ${(t + H - b) / 2}) rotate(-90)" text-anchor="middle" font-size="${size(ylabel, H - t - b)}">${esc(ylabel)}</text>`;
    heading.forEach((k, i) => { front += `<text x="${W / 2}" y="${26 + 22 * i}" text-anchor="middle" font-size="${k.size.toFixed(1)}" font-weight="600">${esc(k.text)}</text>`; });
    const vertical = (x, lo, hi, k) => seg(x, Y(lo), x, Y(hi), k) + [lo, hi].map(e => seg(x - 5, Y(e), x + 5, Y(e), k)).join('');
    return { X, Y, l, r, t, b, back, front, vertical };
  }
  const svg = (W, H, label, body) => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" font-family="Hanken Grotesk, system-ui, sans-serif" font-size="14" fill="#222">${body}</svg>`;

  /* ---------- Graficul ---------- */
  /* Descrie ce se desenează: puncte sau coloane, curbe și legendă. */
  function layers(c, f) {
    const s = L.signed, g = L.fmtG;
    if (c.recipe === 'hist') {
      const curves = [];
      if (c.gauss) curves.push({ pts: samples(f.edges[0], f.edges[f.edges.length - 1], 200).map(x => [x, f.gauss(x)]), color: c.lineColor, label: `Gauss: ${T.code.text.mean} ${g(f.mean, 4)}, s = ${g(f.s, 3)}` });
      if (c.poisson) curves.push({ pts: f.centres.map((x, i) => [x, f.poisson[i]]), color: POISSON, dots: f.centres.length <= 60, dash: true, label: `Poisson: lambda = ${g(f.mean, 4)}` });
      return { bars: true, curves };
    }
    const lo = L.low(c.x), hi = L.high(c.x), log = c.recipe === 'log', pow = log && c.model === 'pow';
    const label = { linie: () => `y = ${g(f.m, 4)} x ${s(f.b, 3)}`, parabola: () => `y = ${g(f.p[0], 4)} x² ${s(f.p[1], 3)} x ${s(f.p[2], 3)}`,
      log: () => pow ? `y = ${g(f.A, 4)} x^(${g(f.m, 4)})` : `y = ${g(f.A, 4)} exp(${g(f.m, 4)} x)`, interp: () => T.code.text[c.method] }[c.recipe]();
    let xs = samples(lo, hi, 200, pow);
    if (c.recipe === 'interp') { // fiecare segment este desenat separat, ca niciun vârf să nu fie sărit
      const nodes = [...c.x].sort((a, b) => a - b), n = c.method === 'linear' ? 1 : Math.max(6, Math.ceil(300 / nodes.length));
      xs = nodes.slice(1).flatMap((v, i) => samples(nodes[i], v, n).slice(0, -1)).concat(hi);
    }
    return { curves: [{ pts: xs.map(x => [x, f.model(x)]), color: c.lineColor, label }], mark: c.recipe === 'interp' && [c.x0, f.y0], xlog: pow && c.logAxes, ylog: log && c.logAxes };
  }
  function chart(c, f, narrow) {
    const M = layers(c, f), W = narrow ? 400 : 760, H = narrow ? 360 : 500, all = M.curves.flatMap(k => k.pts);
    const ux = M.bars ? 0 : c.ux, uy = M.bars ? 0 : c.uy, err = i => c.sqrtBars ? Math.sqrt(f.counts[i]) : 0;
    const y = M.bars ? [0, range([0, ...f.counts.map((n, i) => n + err(i)), ...all.map(p => p[1])], 0)[1]] : range([...c.y, ...all.map(p => p[1])], uy, M.ylog);
    const { X, Y, l, r, t, b, back, front, vertical } = frame({ W, H, x: M.bars ? range(f.edges, 0) : range(c.x, ux, M.xlog), y, xlog: M.xlog, ylog: M.ylog,
      xlabel: L.axis(c.xs, c.xu), ylabel: L.axis(c.ys, c.yu), title: c.title, grid: c.grid });
    let s = back;
    if (M.bars) f.counts.forEach((n, i) => { s += `<rect x="${X(f.edges[i])}" y="${Y(n)}" width="${(X(f.edges[i + 1]) - X(f.edges[i])).toFixed(2)}" height="${(H - b - Y(n)).toFixed(2)}" fill="${c.color}" fill-opacity=".5" stroke="${c.color}"/>`; });
    for (const k of M.curves) {
      s += `<polyline points="${k.pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="none" stroke="${k.color}" stroke-width="2"${k.dash ? ' stroke-dasharray="6 4"' : ''}/>`;
      if (k.dots) s += k.pts.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="${k.color}"/>`).join('');
    }
    if (M.bars) { if (c.sqrtBars) f.counts.forEach((n, i) => { s += vertical(X(f.centres[i]), n - err(i), n + err(i), 'stroke="#222" stroke-width="1.3"'); }); }
    else c.x.forEach((x, i) => {
      const v = c.y[i], k = `stroke="${c.color}" stroke-width="1.5"`;
      if (ux > 0) s += seg(X(x - ux), Y(v), X(x + ux), Y(v), k) + [x - ux, x + ux].map(e => seg(X(e), Y(v) - 5, X(e), Y(v) + 5, k)).join('');
      if (uy > 0) s += vertical(X(x), v - uy, v + uy, k);
      s += `<circle cx="${X(x)}" cy="${Y(v)}" r="${ux > 0 || uy > 0 ? 3 : 4.5}" fill="${c.color}"/>`;
    });
    if (M.mark) s += `<path d="M${X(M.mark[0])} ${Y(M.mark[1]) - 8}l8 8l-8 8l-8-8z" fill="#222"/>`;
    s += front;

    /* Legenda: în colțul cel mai liber sau, pe ecrane înguste, sub grafic. */
    const items = [{ label: T.code.text.data, color: c.color, data: true }, ...M.curves, ...(M.mark ? [{ label: `${T.code.text.interpolated}: ${L.fmtG(f.y0, 6)}`, mark: true }] : [])];
    const longest = Math.max(...items.map(k => measure(k.label))), room = narrow ? W - 20 : W - l - r - 24, font = Math.min(14, 14 * (room - 56) / longest);
    const w = Math.min(room, longest + 56), h = items.length * 23 + 10;
    let corner = { x: 10, y: H - 2 };
    if (!narrow) {
      const busy = [...all, ...(M.bars ? f.counts.flatMap((n, i) => samples(0, n + err(i), 8).map(v => [f.centres[i], v])) : c.x.map((x, i) => [x, c.y[i]]))].map(p => [X(p[0]), Y(p[1])]);
      corner = [[l + 12, t + 10], [W - r - w - 12, t + 10], [W - r - w - 12, H - b - h - 10], [l + 12, H - b - h - 10]]
        .map(([x, v]) => ({ x, y: v, n: busy.filter(p => p[0] > x - 8 && p[0] < x + w + 8 && p[1] > v - 8 && p[1] < v + h + 8).length })).reduce((a, q) => q.n < a.n ? q : a);
      s += `<rect x="${corner.x}" y="${corner.y}" width="${w}" height="${h}" fill="#fff" fill-opacity=".85" stroke="#bbb" rx="4"/>`;
    }
    items.forEach((k, i) => {
      const v = corner.y + 17 + i * 23, x = corner.x + 22;
      s += (k.mark ? `<path d="M${x} ${v - 7}l7 7l-7 7l-7-7z" fill="#222"/>` : k.data ? M.bars ? `<rect x="${x - 11}" y="${v - 6}" width="22" height="12" fill="${k.color}" fill-opacity=".5" stroke="${k.color}"/>` : `<circle cx="${x}" cy="${v}" r="4.5" fill="${k.color}"/>`
        : seg(x - 11, v, x + 11, v, `stroke="${k.color}" stroke-width="2"${k.dash ? ' stroke-dasharray="6 4"' : ''}`)) + `<text x="${x + 18}" y="${v + 5}" font-size="${font.toFixed(1)}">${esc(k.label)}</text>`;
    });
    const about = [`${M.bars ? S.aboutHist(f.n, f.counts.length) : S.aboutPoints(c.x.length)}.`, S.aboutAxis('x', L.axis(c.xs, c.xu), L.low(c.x), L.high(c.x)),
      M.bars ? S.aboutMost(L.axis(c.ys, c.yu), L.high(f.counts)) : S.aboutAxis('y', L.axis(c.ys, c.yu), L.low(c.y), L.high(c.y)), M.xlog ? S.bothLog : M.ylog ? S.yLog : '', ...M.curves.map(k => k.label + '.'),
      M.mark ? `${T.code.text.interpolated}: ${c.ys}(${withUnit(c.x0, c.xu)}) = ${withUnit(L.fmtG(f.y0, 6), c.yu)}.` : ''].filter(Boolean).join(' ');
    return svg(W, narrow ? H + h + 2 : H, about, s);
  }
  function residualChart(c, f, narrow) {
    const W = narrow ? 400 : 760, H = narrow ? 230 : 260, xlog = c.recipe === 'log' && c.model === 'pow' && c.logAxes, u = i => f.u ? f.u[i] : 0;
    const { X, Y, l, r, back, front, vertical } = frame({ W, H, x: range(c.x, 0, xlog), y: range([0, ...f.res.flatMap((v, i) => [v - u(i), v + u(i)])], 0), xlog, xlabel: L.axis(c.xs, c.xu), ylabel: L.residualLabel(c), title: '', grid: c.grid });
    const s = back + seg(l, Y(0), W - r, Y(0), `stroke="${c.lineColor}" stroke-width="2"`) + c.x.map((x, i) => (f.u ? vertical(X(x), f.res[i] - u(i), f.res[i] + u(i), `stroke="${c.color}" stroke-width="1.5"`) : '') + `<circle cx="${X(x)}" cy="${Y(f.res[i])}" r="4" fill="${c.color}"/>`).join('') + front;
    return svg(W, H, S.aboutResiduals(c.x.length, L.fmtG(L.high(f.res.map(Math.abs)), 2)), s);
  }
  /* Aceleași informații ca pe grafic, în tabel. */
  function valuesTable(c, f) {
    const g = v => L.fmtG(v, 4), table = (head, rows) => `<table><thead><tr>${head.map(t => `<th scope="col">${esc(t)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(t => `<td>${t}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    if (c.recipe === 'hist') return table([S.interval, S.counted, ...(c.poisson ? [`${S.expected}, Poisson`] : []), ...(c.gauss ? [`${S.expected}, Gauss`] : [])],
      f.counts.map((n, i) => [`${L.fmtG(f.edges[i], 10)} ${S.to} ${L.fmtG(f.edges[i + 1], 10)}`, n, ...(c.poisson ? [g(f.poisson[i])] : []), ...(c.gauss ? [g(f.gaussian[i])] : [])]));
    return table([c.xs, c.ys, S.model, S.residual + (c.recipe === 'log' ? ' (ln y)' : '')], c.x.map((x, i) => [x, c.y[i], L.fmtG(f.model(x), 6), L.fmtG(f.res[i], 2)]));
  }
  function draw() {
    if (!last) { $('chart').innerHTML = $('residualChart').innerHTML = $('values').innerHTML = ''; $('valuesBox').hidden = true; return; }
    const { c, f } = last, narrow = $('chart').clientWidth < 520;
    $('chart').innerHTML = chart(c, f, narrow);
    $('residualChart').innerHTML = L.isFit(c) && c.residuals ? residualChart(c, f, narrow) : '';
    $('valuesBox').hidden = c.recipe === 'interp';
    $('values').innerHTML = c.recipe === 'interp' ? '' : valuesTable(c, f);
  }

  /* ---------- Rezultatul rotunjit și observațiile ---------- */
  function forReport(symbol, value, u, unit) {
    const r = L.rounded(value, u);
    if (!r) return null;
    const tail = (r.power ? '·' + power(r.power) : '') + (unit && unit !== '1' ? ' ' + unit : ''), both = `${r.value} ± ${r.u}`;
    return (symbol ? `${symbol} = ` : '') + (tail ? `(${both})${tail}` : both);
  }
  const exact = f => L.high(f.res.map(Math.abs)) <= f.noise;
  /* Cât de bine se potrivește: 0 bine, 1 la limită, 2 slab. Valoarea p este aproximativă, deci pragul nu este unul singur. */
  const level = p => p < .01 ? 2 : p < .1 ? 1 : 0, spreadLevel = f => { const d = Math.abs(f.ratio - 1) / f.ur; return d > 3 ? 2 : d > 2 ? 1 : 0; };
  const poissonHolds = (c, f) => c.poisson && !c.gauss && spreadLevel(f) < 2 && !(f.testPoisson && level(f.testPoisson.p) === 2);
  function result(c, f) {
    if (c.recipe === 'interp') return `${c.ys}(${withUnit(prose(String(c.x0)), c.xu)}) = ${withUnit(num(f.y0, 4), c.yu)} (${T.code.text[c.method].toLowerCase()})`;
    let text = null;
    if (c.recipe === 'hist') text = poissonHolds(c, f) ? forReport('λ', f.mean, f.ul, c.xu) : forReport(S.meanOf(c.xs), f.mean, f.um, c.xu);
    else if (!(exact(f) && !f.u)) { const d = L.derived(c, f); if (!d.status) text = forReport(c.rs, d.value, d.u, c.ru); }
    return text ? `${S.forReport}: ${text}` : '';
  }
  function fitRemark(c, f) {
    const out = [];
    if (exact(f)) out.push(S.exact);
    else if (c.recipe === 'linie') {
      const b = forReport('', f.b, f.ub, c.yu) || withUnit(num(f.b, 4), c.yu);
      if (c.formula === 'minus') { if (f.m < 0) out.push(S.emf(b)); }
      else if (!c.far) out.push(Math.abs(f.b) <= 2 * f.ub ? S.throughZero(b) : S.notZero(b));
    }
    if (f.u) {
      const p = L.gammaQ(f.nu / 2, f.chi2 / 2);
      out.push(`${S.chi(num(f.chi2, 3), f.nu)} ${p < .05 ? S.chiBig : f.nu < 3 ? S.chiFew : p > .99 ? S.chiSmall : S.chiGood}`);
    } else if (f.weightedU > 2 * f.um && !exact(f)) out.push(S.weightedWould(num(f.weightedU, 2), num(f.um, 2)));
    return out;
  }
  function histRemark(c, f) {
    const out = [], chi = k => S.chiTest(num(k.chi2, 3), k.nu, num(k.p, 2));
    if (c.poisson) {
      const wide = spreadLevel(f), k = f.testPoisson;
      out.push(S.spread(num(f.ratio, 3), num(f.ur, 2), wide));
      if (k) {
        const poor = level(k.p);
        out.push(S.shape(chi(k)), !wide && !poor ? S.poissonGood : wide && poor && wide + poor > 2 ? S.poissonBad : wide === 2 ? S.poissonSpread : poor === 2 ? S.poissonShape : S.poissonEdge);
      } else if (c.chi2) out.push(S.impossible('Poisson'));
    }
    if (f.testGauss) out.push(`Gauss: ${chi(f.testGauss)}. ${S.gauss[level(f.testGauss.p)]}${f.n < 100 ? ' ' + S.fewValues(f.n) : ''}`);
    else if (c.gauss && c.chi2) out.push(S.impossible('Gauss'));
    if (f.testGauss?.p > .99 || f.testPoisson?.p > .99) out.push(S.tooGood);
    return out;
  }
  function remark(c, f) {
    if (c.recipe === 'interp') return f.other === null ? '' : S.otherMethod(c.method === 'spline', withUnit(num(f.other, 4), c.yu));
    return (c.recipe === 'hist' ? histRemark(c, f) : fitRemark(c, f)).join('\n');
  }
  function contrastOnWhite(hex) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    return 1.05 / (.2126 * r + .7152 * g + .0722 * b + .05);
  }
  function warnings(c, f) {
    const out = [], R = c.recipe;
    if (L.isFit(c)) {
      const { status } = L.derived(c, f), exp = R === 'log' && c.model === 'exp';
      if (status === 'zero') out.push(S.zeroSlope);
      else if (status === 'wide') out.push(S.wideSlope);
      else if (status === 'sign') out.push(exp ? (f.m > 0 ? S.signs.grows : S.signs.falls) : S.signs[c.formula]);
      if (R === 'linie' && c.formula === 'pendul' && !status) {
        if (!/^s(²|\^2)$/.test(c.yu)) out.push(S.pendulumY(c.yu)); else if (c.xu !== 'm') out.push(S.pendulumX(c.xu));
      }
      if (c.far && R !== 'log') out.push(R === 'linie' ? S.farLine : S.farParabola);
      if (c.far && exp) out.push(S.farExp);
      if (R === 'log' ? L.high(c.y.map(v => c.uy / v)) > .3 || c.model === 'pow' && L.high(c.x.map(v => c.ux / v)) > .3 : false) out.push(S.wideLog);
      else if (c.ux > .1 * L.span(c.x)) out.push(S.wideX);
      const size = L.high(c.x.map(Math.abs));
      if (lang === 'matlab' && !(R === 'log' && c.model === 'pow') && (size > 1e8 || size < 1e-8)) out.push(S.badlyConditioned);
    }
    if (R === 'interp') { const v = layers(c, f).curves[0].pts.map(q => q[1]); if (L.span(v) > 1.6 * L.span(c.y) && L.span(c.y) > 0) out.push(S.wavy); }
    if (R === 'hist') {
      if (c.poisson && c.xu && c.xu !== '1') out.push(S.poissonUnit(c.xu));
      if (c.gauss && c.h > f.s) out.push(S.wideBins);
    }
    if (contrastOnWhite(c.color) < 3 || contrastOnWhite(c.lineColor) < 3) out.push(S.paleColor);
    return out.join('\n');
  }

  /* ---------- Codul ---------- */
  const RULES = {
    python: /(#.*)|(f?"(?:\\.|[^"\\])*")|\b(import|from|as|def|for|in|if|else|return|raise|and|or|True|print|abs|len|int|float|zip)\b|\b(\d+\.?\d*(?:e[+-]?\d+)?)\b/g,
    matlab: /(%.*)|('(?:''|[^'])*')|\b(clear|close|clc|hold|on|grid|box|figure|function|for|if|else|end)\b|\b(\d+\.?\d*(?:e[+-]?\d+)?)\b|[\w)\]]'/g // la urmă: apostroful de transpunere, care nu deschide un șir
  };
  function paint(code) {
    let html = '', at = 0;
    for (const m of code.matchAll(RULES[lang])) {
      const kind = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 'n' : '';
      html += esc(code.slice(at, m.index)) + (kind ? `<span class="${kind}">${esc(m[0])}</span>` : esc(m[0]));
      at = m.index + m[0].length;
    }
    return html + esc(code.slice(at));
  }
  const setHtml = (el, html) => { if (el.dataset.shown !== html) { el.innerHTML = html; el.dataset.shown = html; } };
  /* Pe ecrane înguste, explicația stă imediat sub blocul ales. */
  function placeExplanation() {
    const block = $('code').querySelector('.current');
    if (narrowPage.matches && block) { if (block.nextElementSibling !== $('explain')) block.after($('explain')); }
    else if ($('explain').parentElement !== $('codeLayout')) $('codeLayout').append($('explain'));
  }
  function showCode() {
    if (blocks.length && !blocks.some(b => b.id === current)) current = 'fit';
    if ($('explain').parentElement !== $('codeLayout')) $('codeLayout').append($('explain'));
    $('code').innerHTML = blocks.map(b => {
      const [head, ...rest] = b.code.split('\n'), changed = previous[b.id] !== undefined && previous[b.id].replace(/^.*\n/, '') !== rest.join('\n');
      return `<div class="block${b.id === current ? ' current' : ''}" data-block="${b.id}">${changed ? `<span class="mark">${S.changed}</span>` : ''}<pre><button type="button" aria-pressed="${b.id === current}">${paint(head)}</button>\n${paint(rest.join('\n'))}</pre></div>`;
    }).join('');
    showExplanation();
  }
  /* Explicația cea mai specifică pentru blocul ales și opțiunile curente. */
  function explanationFor(c, id) {
    const R = c.recipe, kind = R === 'hist' ? (c.gauss ? '.g' : '') + (c.poisson ? '.p' : '') : id === 'result' && L.isFit(c) && L.formulas(c)[c.formula].rel ? '.rel'
      : R === 'log' && !c.logAxes && id === 'plot' ? '.lin' : c.weighted ? '.w' : '';
    return [R + '.' + id + kind, id + kind, R + '.' + id, id].map(k => EXPLAIN[k]).find(Boolean);
  }
  function showExplanation() {
    $('explain').hidden = !last;
    if (!last) return;
    const c = last.c, e = explanationFor(c, current), [what, tip] = e.all || e[lang] || e[c.recipe === 'log' ? c.model : c.method];
    setHtml($('explain'), `<h3>${e.t}</h3><p>${what}</p><p><strong>${S.change}</strong> ${tip}</p>`);
    placeExplanation();
  }

  /* ---------- Actualizarea paginii ---------- */
  function clearError() {
    clearTimeout(errorTimer);
    $('error').textContent = '';
    document.querySelectorAll('[aria-invalid]').forEach(el => { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); });
  }
  function showError(e) {
    const field = $(e.field || 'table');
    (field.closest('label') || field).after($('error'));
    $('error').textContent = e.message;
    field.setAttribute('aria-invalid', 'true'); field.setAttribute('aria-describedby', 'error');
  }
  function contextNote() {
    const e = { ...DEFAULTS, ...example() };
    if (!own) {
      $('context').innerHTML = `<strong>${e.source ? S.real : S.simulated}.</strong> ${esc(e.context)}` + (e.source ? ` ${S.source}: <a href="${e.source[1]}" target="_blank" rel="noopener">${esc(e.source[0])}</a>.` : '') + (altered() ? ` ${S.renamed}` : '');
      return;
    }
    const hist = recipe() === 'hist', same = ids => ids.some(id => String(e[id] || '') !== '' && $(id).value === String(e[id]));
    const left = [[['title'], 'title'], [hist ? ['xs'] : ['xs', 'ys'], 'symbols'], [['xu', 'yu'], 'units'], !hist && [['ux', 'uy'], 'uncertainties'], L.isFit({ recipe: recipe() }) && e.formula && $('title').value === e.title && [['formula'], 'formula']]
      .filter(k => k && same(k[0])).map(k => S.left[k[1]]);
    $('context').textContent = [left.length ? S.leftovers(left.join(', ')) : '', hist ? '' : S.shared].filter(Boolean).join(' ');
  }
  function readNote(c) {
    const count = c.freq ? S.readRows(c.values.length, c.x.length) : c.recipe === 'hist' ? S.readValues(c.x.length, c.x[0]) : S.readPairs(c.x.length, `${c.x[0]}; ${c.y[0]}`);
    return [S.read(count), ...c.notes].join('\n');
  }
  /* Caseta de ponderare arată metoda aplicată; dacă ponderarea cerută nu este posibilă, spune de ce. */
  function showWeighting(c, f) {
    if (!valid || !L.isFit(c)) { $('weighted').checked = wantWeighted; $('weightedNote').textContent = ''; return; }
    const possible = L.canWeight(c);
    $('weighted').checked = c.weighted;
    $('weighted').disabled = !possible || !f.usable;
    $('weightedNote').textContent = !wantWeighted || c.weighted ? '' : possible ? S.weightedZero : c.recipe === 'parabola' ? S.weightedOffParabola : S.weightedOff;
  }
  function update(typing) {
    let failure = null;
    $('status').textContent = '';
    clearError();
    try { last = L.prepare(read()); valid = true; }
    catch (e) { if (!e.field) throw e; failure = e; valid = false; if (e.empty) last = null; }
    if (failure && !failure.empty) { if (typing) errorTimer = setTimeout(showError, 700, failure); else showError(failure); }
    const c = last?.c, f = last?.f;
    for (const id of ['chart', 'residualChart', 'valuesBox', 'code', 'output', 'remark', 'result']) $(id).classList.toggle('stale', !valid);
    $('copy').disabled = $('download').disabled = !valid;
    $('chi2').disabled = !$('gauss').checked && !$('poisson').checked;
    showWeighting(c, f);
    $('undo').hidden = !undo; $('undo').textContent = undoLabel;
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    contextNote();
    $('readNote').textContent = valid ? readNote(c) : failure.empty ? failure.message : '';
    previous = Object.fromEntries(blocks.map(b => [b.id, b.code]));
    blocks = last ? L[lang](c) : [];
    draw(); showCode();
    $('empty').hidden = $('emptyCode').hidden = !!last;
    $('programBody').hidden = !last;
    $('result').textContent = last ? result(c, f) : '';
    $('remark').textContent = last ? remark(c, f) : '';
    $('output').textContent = last ? L.expected(c, f, lang) : '';
    $('warning').textContent = valid ? warnings(c, f) : last ? S.stale : '';
    clearTimeout(liveTimer); // cititoarele de ecran află rezultatul după ce utilizatorul termină de scris
    liveTimer = setTimeout(() => { $('live').textContent = valid ? $('result').textContent : ''; }, 1200);
    if (!last) return;
    const file = L.fileName(c);
    setHtml($('howto'), lang === 'python' ? S.howtoPython(file, L.needsScipy(c)) : S.howtoMatlab(file));
  }

  /* ---------- Întrebări ---------- */
  const pick = v => v && !Array.isArray(v) && typeof v === 'object' ? v[lang] : v;
  function verdict(box, q, chosen) {
    box.querySelectorAll('[data-a]').forEach(x => { x.classList.remove('right', 'wrong'); if (+x.dataset.a === chosen) x.classList.add(chosen === q.ok ? 'right' : 'wrong'); });
    box.querySelector('.notes').textContent = chosen === q.ok ? `${S.right} ${pick(q.e)}` : S.wrong;
  }
  function showQuiz() {
    const R = recipe();
    $('quiz').innerHTML = QUIZ[R].map((q, i) => `<div class="question" data-q="${i}"><p>${i + 1}. ${q.q}</p>${q.code ? `<pre>${paint(pick(q.code))}</pre>` : ''}<div class="answers">${pick(q.a).map((a, j) => `<button class="quiet small" data-a="${j}">${esc(a)}</button>`).join('')}</div><p class="notes" role="status"></p></div>`).join('');
    for (const [i, a] of Object.entries(answers[R] || {})) verdict($('quiz').children[i], QUIZ[R][i], a);
  }

  /* ---------- Starea formularului: exemple, date proprii, revenire ---------- */
  function fillFormulas(selected) {
    const c = { recipe: recipe(), model: $('model').value }, list = L.formulas(c) || {};
    $('formula').innerHTML = Object.keys(list).map(id => `<option value="${id}">${esc(L.formulaLabel(c, id))}</option>`).join('');
    if (selected && list[selected]) $('formula').value = selected;
  }
  const state = () => ({ recipe: shownRecipe, example: shownExample, own, dirty, edited: { ...edited }, formula: $('formula').value,
    values: { ...Object.fromEntries(FIELDS.map(id => [id, $(id).value])), ...Object.fromEntries(CHECKS.map(id => [id, $(id).checked])), weighted: wantWeighted } });
  function apply(s) {
    shownExample = s.example; own = s.own; dirty = s.dirty; edited = { ...s.edited };
    $('example').value = s.example;
    for (const id of FIELDS) $(id).value = s.values[id] ?? '';
    for (const id of CHECKS) $(id).checked = !!s.values[id];
    wantWeighted = !!s.values.weighted;
    fillFormulas(s.formula);
    last = null; blocks = [];
  }
  const fromExample = i => { const e = { ...DEFAULTS, ...EXAMPLES[recipe()][i] }; return { example: i, own: false, dirty: false, edited: {}, formula: e.formula, values: e }; };
  /* Pregătește rubricile rețetei alese, fără să schimbe datele. */
  function showRecipe(R) {
    shownRecipe = R;
    $('recipe').value = R;
    document.querySelectorAll('[data-for]').forEach(el => { el.hidden = !el.dataset.for.split(' ').includes(R); });
    $('purpose').textContent = T.purpose[R];
    $('ysLabel').textContent = R === 'hist' ? S.ysHist : S.ys;
    const kind = EXAMPLES[R][0].source ? S.real : S.simulated; // într-o rețetă, exemplele sunt toate de același fel
    $('example').innerHTML = `<optgroup label="${kind}">${EXAMPLES[R].map((e, i) => `<option value="${i}">${esc(e.name)}</option>`).join('')}</optgroup>`;
    current = 'fit';
    showQuiz();
  }
  function tableLabel() { $('tableLabel').textContent = recipe() !== 'hist' ? S.table : $('shape').value === 'freq' ? S.tableFreq : S.tableList; }
  /* Mijlocul dintre cele două valori din centru, cu cât mai puține cifre, dar sigur între ele. */
  function middle(values) {
    const x = [...values].sort((a, b) => a - b), k = x.length >> 1, a = x[k - 1], b = x[k];
    for (let p = 2; p < 16; p++) { const v = Number(((a + b) / 2).toPrecision(p)); if (v > a && v < b) return v; }
    return a;
  }
  function chooseRecipe() {
    const R = recipe(), left = drafts[shownRecipe] = state();
    if (left.recipe !== 'hist') lastTable = left;
    showRecipe(R);
    undo = null; undoLabel = S.undo;
    if (R !== 'hist' && lastTable?.own) { // datele proprii trec de la o rețetă la alta
      const before = drafts[R]?.own ? drafts[R] : null, base = before || { example: 0, edited: {}, formula: '', values: DEFAULTS };
      apply({ ...base, own: true, dirty: true, values: { ...base.values, ...Object.fromEntries([...SHARED, 'weighted', 'residuals', 'grid'].map(id => [id, lastTable.values[id]])) } });
      if (before && before.values.table.trim() && before.values.table !== lastTable.values.table) { undo = before; undoLabel = S.recover; }
      if (R === 'interp') try {
        const { x } = L.parseTable($('table').value, 'interp', $('method').value), x0 = L.toNumber($('x0').value);
        if (!(x0 >= L.low(x) && x0 <= L.high(x))) $('x0').value = middle(x);
      } catch (e) { if (!e.field) throw e; /* tabelul are o eroare, care se afișează oricum */ }
      if (!base.formula) suggest(true, true); else suggest();
    } else apply(drafts[R]?.dirty ? drafts[R] : fromExample(drafts[R]?.example ?? 0));
    tableLabel(); update();
  }
  /* Înlocuiește conținutul formularului; ce modificase utilizatorul poate fi readus cu „Anulează”. */
  function replaceWith(next) {
    undo = dirty ? state() : null; undoLabel = S.undo;
    apply(next);
    tableLabel(); update();
  }
  /* La schimbarea formei, aceleași măsurători se rescriu ca listă sau ca tabel de frecvențe. */
  function convertShape() {
    const freq = $('shape').value === 'freq', text = $('table').value;
    if (!text.trim()) return;
    try {
      const { x } = freq ? L.parseList(text) : L.parseFrequencies(text);
      if (freq) {
        const count = new Map();
        for (const v of [...x].sort((a, b) => a - b)) count.set(v, (count.get(v) || 0) + 1);
        if (count.size <= 300) $('table').value = [...count].map(p => p.join('\t')).join('\n');
      } else if (x.length <= L.LIST_MOST) $('table').value = Array.from({ length: Math.ceil(x.length / 20) }, (_, i) => x.slice(i * 20, i * 20 + 20).join(' ')).join('\n');
      else own = true;
    } catch (e) { if (!e.field) throw e; own = true; /* datele erau deja în forma nouă sau au o eroare */ }
  }
  /* Simbolul și unitatea rezultatului urmează formula și unitățile, cât timp nu au fost scrise de mână. */
  function suggest(symbol, reset) {
    if (reset) edited = { rs: false, ru: false };
    if (!L.isFit({ recipe: recipe() })) return;
    const [rs, ru] = L.suggestion({ recipe: recipe(), formula: $('formula').value, model: $('model').value, xu: $('xu').value.trim(), yu: $('yu').value.trim() });
    if (symbol && !edited.rs) $('rs').value = rs;
    if (!edited.ru) $('ru').value = ru;
  }

  /* ---------- Evenimente ---------- */
  $('form').addEventListener('input', e => {
    const id = e.target.id;
    if (id === 'recipe' || id === 'example') return;
    dirty = true; undo = null;
    if (id === 'table') own = true;
    if (id === 'weighted') wantWeighted = $('weighted').checked;
    if (id === 'rs' || id === 'ru') edited[id] = true;
    if (id === 'model') fillFormulas();
    if (id === 'model' || id === 'formula') suggest(true, true);
    if (id === 'xu' || id === 'yu') suggest();
    if (id === 'shape') { convertShape(); tableLabel(); }
    update(e.target.matches('textarea, input:not([type=checkbox]):not([type=color])'));
  });
  $('recipe').addEventListener('change', chooseRecipe);
  $('example').addEventListener('change', () => replaceWith(fromExample(+$('example').value)));
  $('reset').addEventListener('click', () => replaceWith(fromExample(shownExample)));
  $('start').addEventListener('click', () => {
    const hist = recipe() === 'hist';
    replaceWith({ example: shownExample, own: true, dirty: true, edited: {}, formula: '', values: { ...DEFAULTS, ...(hist ? { ys: T.labels.frequency, gauss: true, chi2: true, shape: $('shape').value } : {}) } });
    suggest(true, true);
    $('table').focus();
  });
  $('undo').addEventListener('click', () => { const s = undo; undo = null; apply(s); tableLabel(); update(); $('table').focus(); });
  $('terms').addEventListener('click', () => {
    $('termsText').hidden = !$('termsText').hidden;
    $('terms').setAttribute('aria-expanded', String(!$('termsText').hidden));
  });
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; blocks = []; update(); showQuiz(); }));
  $('code').addEventListener('click', e => {
    const el = e.target.closest('[data-block]');
    if (!el || String(getSelection())) return; // selectarea unui fragment nu schimbă blocul
    current = el.dataset.block;
    $('code').querySelectorAll('[data-block]').forEach(b => { const on = b === el; b.classList.toggle('current', on); b.querySelector('button').setAttribute('aria-pressed', on); });
    const before = el.getBoundingClientRect().top;
    showExplanation();
    scrollBy(0, el.getBoundingClientRect().top - before); // blocul ales rămâne pe loc
  });
  narrowPage.addEventListener('change', placeExplanation);
  let chartNarrow = null;
  new ResizeObserver(() => { const narrow = $('chart').clientWidth < 520; if (narrow !== chartNarrow) { chartNarrow = narrow; draw(); } }).observe($('chart'));
  document.fonts?.ready.then(draw); // lățimile textelor se măsoară cu fontul încărcat
  $('copy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(L.program(blocks)); $('status').textContent = S.copied; }
    catch { $('status').textContent = S.blocked; }
  });
  $('download').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([L.program(blocks)], { type: 'text/plain;charset=utf-8' }));
    a.download = L.fileName(last.c) + (lang === 'python' ? '.py' : '.m');
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $('quiz').addEventListener('click', e => {
    const b = e.target.closest('[data-a]');
    if (!b) return;
    const box = b.closest('[data-q]'), R = recipe();
    (answers[R] ||= {})[box.dataset.q] = +b.dataset.a;
    verdict(box, QUIZ[R][box.dataset.q], +b.dataset.a);
  });

  /* ---------- Subsolul: părere și notă, ca în scientific-graph ---------- */
  function footer() {
    const link = location.href.startsWith('http') ? location.href : document.querySelector('[rel=canonical]').href;
    $('footerTools').innerHTML = `<a href="mailto:radu.adrian@upb.ro?subject=${encodeURIComponent(document.title)}&body=${encodeURIComponent(link)}">${S.feedback}</a> · <span class="rate" id="rating">${S.rate} ${[1, 2, 3, 4, 5].map(i => `<button type="button" data-rate="${i}" aria-label="${i}/5">☆</button>`).join('')}</span> <span id="ratingNote" role="status" tabindex="-1"></span>`;
    const out = $('rating'), note = $('ratingNote');
    const thanks = () => { out.hidden = true; note.textContent = S.thanks; };
    let rated = false;
    try { rated = !!localStorage.getItem('rated-lab-code'); } catch { /* stocare blocată */ }
    if (rated) { thanks(); return; }
    out.addEventListener('click', e => {
      const el = e.target.closest('[data-rate]');
      if (!el) return;
      if (typeof window.goatcounter?.count !== 'function') { note.textContent = S.rateFailed; return; }
      window.goatcounter.count({ path: 'rate-lab-code-' + el.dataset.rate, event: true });
      try { localStorage.setItem('rated-lab-code', el.dataset.rate); } catch { /* stocare blocată */ }
      thanks(); note.focus();
    });
  }
  showRecipe(recipe()); apply(fromExample(0)); tableLabel(); update(); footer();
})();

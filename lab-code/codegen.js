/* Calculele și generatorul de cod. Fără acces la pagină, ca să poată fi testat separat.
   Rețete: linie, parabola, log, interp, hist. Textele vin din lang-ro.js, lang-en.js sau lang-es.js. */
(function (global) {
  'use strict';
  const T = () => global.LabText, E = () => T().err;

  /* ---------- Citirea datelor ---------- */
  const problem = (message, field) => Object.assign(Error(message), { field });
  const clean = t => t.replace(/[−–]/g, '-').replace(/\u00a0/g, ' ');
  const startsLikeNumber = t => /^\s*[+-]?[.,]?\d/.test(t);
  function toNumber(text) {
    let t = clean(text).trim().replace(/(\d) (?=\d{3}(?!\d))/g, '$1');
    if (t.includes('.') && t.includes(',')) { // separator de mii și separator zecimal
      if (/^[+-]?\d{1,3}(\.\d{3})+,\d+$/.test(t)) t = t.replace(/\./g, '');
      else if (/^[+-]?\d{1,3}(,\d{3})+\.\d+$/.test(t)) t = t.replace(/,/g, '');
      else return NaN;
    }
    t = t.replace(',', '.');
    if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t)) return NaN;
    const v = Number(t);
    if (!Number.isFinite(v)) return 1e300; // depășire: respinsă de verificarea domeniului
    return v === 0 && /[1-9]/.test(t.split(/e/i)[0]) ? 1e-300 : v;
  }
  /* Domeniul în care pătratele și ponderile nu depășesc precizia numerelor. */
  const inRange = v => v === 0 || Math.abs(v) >= 1e-50 && Math.abs(v) <= 1e50;
  function checkRange(values, field = 'table') { if (!values.every(inRange)) throw problem(E().range, field); }
  /* Când valorile diferă abia la a zecea cifră, calculele pierd precizia. */
  function checkOffset(values, name) {
    const d = high(values) - low(values);
    if (d > 0 && high(values.map(Math.abs)) > 1e9 * d) throw problem(E().offset(name), 'table');
  }

  const LOOSE = /\s*,\s+|\s+,\s*|\s+/;
  /* Desparte un rând în celule și spune ce separator are. Celulele goale se păstrează. */
  function cells(line) {
    const t = clean(line).replace(/\s+$/, '').replace(/^ +/, '');
    if (t.includes(';')) return { kind: 'semi', parts: t.replace(/[;\s]+$/, '').split(';') };
    if (t.includes('\t')) return { kind: 'tab', parts: t.split('\t') };
    const u = t.replace(/\s*,$/, '');
    if (LOOSE.test(u)) return { kind: u.split(/\s+/).some(p => /^,|,$/.test(p)) ? 'comma' : 'space', parts: u.split(LOOSE) };
    return { kind: u.includes(',') ? 'bare' : 'one', parts: u.split(',') };
  }
  /* Citește un tabel cu două coloane; primele rânduri care nu încep cu un număr sunt socotite cap de tabel. */
  function twoColumns(text) {
    const a = [], b = [], notes = [], kinds = [];
    let thousands = false, whole = false;
    text.split(/\r?\n/).forEach((line, i) => {
      if (!line.trim()) return;
      const { kind, parts } = cells(line), shown = line.trim().slice(0, 40), full = parts.filter(p => p.trim());
      if (!a.length && !startsLikeNumber(full[0] || '')) { notes.push(E().header(i + 1, shown)); return; }
      if (parts.length !== 2) throw problem(E().twoColumns(i + 1), 'table');
      const row = parts.map(toNumber);
      if (!row.every(Number.isFinite)) throw problem(E().notNumbers(i + 1, shown), 'table');
      for (const p of parts) { if (/^\s*\d{1,3},\d{3}\s*$/.test(p)) thousands = true; else if (/^\s*\d{3,}\s*$/.test(p)) whole = true; }
      kinds.push({ kind, line: i + 1, shown, row });
      a.push(row[0]); b.push(row[1]);
    });
    // „-4,2” poate fi o pereche sau un singur număr; se acceptă numai dacă tot tabelul este separat prin virgule
    const bare = kinds.filter(k => k.kind === 'bare');
    if (bare.length && kinds.some(k => k.kind !== 'bare' && k.kind !== 'comma')) throw problem(E().lonePair(bare[0].line, bare[0].shown), 'table');
    if (bare.length) notes.push(E().commaPairs(bare[0].shown, bare[0].row));
    if (thousands && whole) notes.push(E().thousands);
    checkRange([...a, ...b]);
    return { a, b, notes: notes.length > 4 ? [...notes.slice(0, 4), E().more(notes.length - 4)] : notes };
  }
  const leastPoints = (recipe, method) => recipe === 'parabola' ? 4 : recipe === 'interp' && method === 'linear' ? 2 : 3;
  function parseTable(text, recipe = 'linie', method = 'spline') {
    const { a: x, b: y, notes } = twoColumns(text), least = leastPoints(recipe, method);
    if (x.length < least) throw problem(recipe === 'interp' ? E().fewInterp(least) : E().fewPoints(least), 'table');
    if (x.length > 200) throw problem(E().manyPoints, 'table');
    const different = new Set(x).size;
    if (recipe === 'interp' && different < x.length) throw problem(E().repeatedX, 'table');
    if (different < 2) throw problem(E().sameX, 'table');
    if (recipe === 'parabola' && different < 3) throw problem(E().threeX, 'table');
    if (recipe !== 'interp' && new Set(y).size < 2) throw problem(E().sameY, 'table');
    checkOffset(x, 'x'); checkOffset(y, 'y');
    return { x, y, notes };
  }
  function checkList(x) {
    if (x.length < 5) throw problem(E().fewValues, 'table');
    if (new Set(x).size < 2) throw problem(E().sameValues, 'table');
    checkRange(x); checkOffset(x, 'x');
  }
  const LIST_MOST = 5000;
  function parseList(text) {
    const x = [], skipped = [], notes = [], lines = text.split(/\r?\n/).filter(l => l.trim());
    const rows = lines.map(l => clean(l).split(/\s*;\s*|\s*,\s+|\s+,\s*|\s+/).map(t => t.replace(/,$/, '')).filter(Boolean));
    // virgula are același sens în toată lista: separator dacă undeva leagă trei sau mai multe valori
    const commas = t => t.split(',').length - 1, single = t => /^[+-]?\d*,\d+(e[+-]?\d+)?$/i.test(t);
    const csv = rows.some(r => r.some(t => commas(t) > 1 && !Number.isFinite(toNumber(t))));
    if (csv && rows.some(r => r.length > 1 && r.some(single))) throw problem(E().mixedCommas, 'table');
    for (const row of rows) for (const raw of row) {
      if (!x.length && !startsLikeNumber(raw)) { skipped.push(raw); continue; }
      const values = csv ? raw.split(',').map(toNumber) : [toNumber(raw)];
      if (!values.every(Number.isFinite)) throw problem(E().notNumber(raw.slice(0, 40)), 'table');
      x.push(...values);
    }
    if (skipped.length) notes.push(E().skipped(skipped.join(' ').slice(0, 40)));
    if (csv && rows.some(r => r.some(single))) notes.push(E().csv);
    if (!csv && lines.length > 2 && rows.every(r => r.length === 2)) notes.push(E().twoInList);
    checkList(x);
    if (x.length > LIST_MOST) throw problem(E().longList(LIST_MOST), 'table');
    return { x, notes };
  }
  function parseFrequencies(text) {
    const { a: values, b: freq, notes } = twoColumns(text);
    if (freq.some(n => !Number.isInteger(n) || n < 0)) throw problem(E().badFrequency, 'table');
    if (values.length > 300) throw problem(E().manyRows, 'table');
    if (sum(freq) > 100000) throw problem(E().manyMeasurements, 'table');
    const x = values.flatMap((v, i) => Array(freq[i]).fill(v));
    checkList(x);
    return { x, values, freq, notes };
  }

  /* ---------- Calcule ---------- */
  const sum = a => a.reduce((s, v) => s + v, 0), mean = a => sum(a) / a.length;
  const low = a => a.reduce((s, v) => Math.min(s, v)), high = a => a.reduce((s, v) => Math.max(s, v));
  const span = a => high(a) - low(a), most = a => high(a.map(Math.abs));
  const rSquared = (y, res) => { const my = mean(y); return 1 - sum(res.map(r => r * r)) / sum(y.map(v => (v - my) ** 2)); };
  /* Valorile sunt departe de origine: ajustarea se face față de medie, ca să nu se piardă cifre. */
  const isFar = x => low(x.map(Math.abs)) > 3 * span(x);
  /* Dreaptă; cu u (incertitudinea fiecărui punct) regresia este ponderată, iar incertitudinile vin din u. */
  function fitLine(x, y, u) {
    const n = x.length, w = u ? u.map(v => 1 / v ** 2) : x.map(() => 1), W = sum(w);
    const mx = sum(x.map((v, i) => w[i] * v)) / W, my = sum(y.map((v, i) => w[i] * v)) / W;
    const Sxx = sum(x.map((v, i) => w[i] * (v - mx) ** 2));
    const m = sum(x.map((v, i) => w[i] * (v - mx) * (y[i] - my))) / Sxx, b = my - m * mx;
    const res = y.map((v, i) => (v - my) - m * (x[i] - mx)), chi2 = sum(res.map((r, i) => w[i] * r * r)), s = u ? 1 : Math.sqrt(chi2 / (n - 2));
    return { n, m, b, um: s / Math.sqrt(Sxx), ub: s * Math.sqrt(1 / W + mx * mx / Sxx), r2: rSquared(y, res), res, u, chi2, nu: n - 2,
      noise: 1e-14 * most(y) + 1e-15 * Math.abs(m) * most(x), model: v => my + m * (v - mx) };
  }
  /* Rezolvă A·X = B prin eliminare Gauss cu pivotare (pentru spline). */
  function solve(A, B) {
    const n = A.length, M = A.map((r, i) => [...r, ...B[i]]);
    for (let c = 0; c < n; c++) {
      let p = c;
      for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = 0; r < n; r++) if (r !== c && M[r][c] !== 0) {
        const k = M[r][c] / M[c][c];
        for (let j = c; j < M[r].length; j++) M[r][j] -= k * M[c][j];
      }
    }
    return M.map((r, i) => r.slice(n).map(v => v / r[i]));
  }
  /* Parabolă prin descompunere QR în variabila t = (x − mx)/k, fără ecuațiile normale, care pierd jumătate din cifre. */
  function fitParabola(x, y, u) {
    const n = x.length, mx = mean(x), k = Math.sqrt(mean(x.map(v => (v - mx) ** 2))), w = u ? u.map(v => 1 / v) : x.map(() => 1), three = [0, 1, 2];
    const t = x.map(v => (v - mx) / k), my = mean(y), dot = (a, b) => sum(a.map((v, i) => v * b[i]));
    const cols = [t.map((v, i) => w[i] * v * v), t.map((v, i) => w[i] * v), w], Q = [], R = three.map(() => [0, 0, 0]);
    cols.forEach((col, j) => {
      let v = col;
      for (let pass = 0; pass < 2; pass++) for (let i = 0; i < j; i++) { const r = dot(Q[i], v); R[i][j] += r; v = v.map((z, q) => z - r * Q[i][q]); }
      R[j][j] = Math.sqrt(dot(v, v));
      if (!(R[j][j] > 1e-6 * Math.sqrt(dot(col, col)))) throw problem(E().cluster, 'table');
      Q.push(v.map(z => z / R[j][j]));
    });
    const I = three.map(() => [0, 0, 0]); // inversa matricei triunghiulare R
    for (const j of three) for (let i = j; i >= 0; i--) I[i][j] = ((i === j ? 1 : 0) - sum(three.map(l => l > i && l <= j ? R[i][l] * I[l][j] : 0))) / R[i][i];
    const C = three.map(i => three.map(j => dot(I[i], I[j]))), wy = y.map((v, i) => w[i] * (v - my)), qy = Q.map(c => dot(c, wy));
    const q = I.map(r => dot(r, qy)), curve = z => q[0] * z * z + q[1] * z + q[2], res = y.map((v, i) => (v - my) - curve(t[i]));
    const chi2 = sum(res.map((r, i) => (w[i] * r) ** 2)), s2 = u ? 1 : chi2 / (n - 3);
    // înapoi de la t la x
    const B = [[1 / k ** 2, 0, 0], [-2 * mx / k ** 2, 1 / k, 0], [mx * mx / k ** 2, -mx / k, 1]];
    const p = B.map(r => dot(r, q)), up = B.map(r => Math.sqrt(s2 * sum(r.map((v, i) => v * dot(r, C[i])))));
    p[2] += my;
    return { n, p, up, r2: rSquared(y, res), res, u, chi2, nu: n - 3, noise: 1e-14 * most(y) + 1e-15 * (Math.abs(q[0]) + Math.abs(q[1])) * most(x) / k,
      model: v => my + curve((v - mx) / k), slope: v => (2 * q[0] * (v - mx) / k + q[1]) / k };
  }
  /* Interpolare; spline cubic „not-a-knot”, ca în SciPy și MATLAB. În noduri întoarce exact valorile măsurate. */
  function interpolator(xs, ys, method) {
    const o = xs.map((_, i) => i).sort((a, b) => xs[a] - xs[b]), x = o.map(i => xs[i]), y = o.map(i => ys[i]), n = x.length;
    const h = x.slice(1).map((v, i) => v - x[i]), d = h.map((v, i) => (y[i + 1] - y[i]) / v);
    const place = v => { let i = 0; while (i < n - 2 && v > x[i + 1]) i++; return i; };
    const atNodes = f => v => { const i = x.indexOf(v); return i < 0 ? f(v) : y[i]; };
    if (method === 'linear' || n < 3) return atNodes(v => { const i = place(v), s = (v - x[i]) / h[i]; return y[i] * (1 - s) + y[i + 1] * s; });
    if (n === 3) { const c = (d[1] - d[0]) / (h[0] + h[1]); return atNodes(v => y[0] + d[0] * (v - x[0]) + c * (v - x[0]) * (v - x[1])); }
    const A = x.map(() => Array(n).fill(0)), B = x.map(() => [0]);
    A[0][0] = h[1]; A[0][1] = -(h[0] + h[1]); A[0][2] = h[0];
    A[n - 1][n - 3] = h[n - 2]; A[n - 1][n - 2] = -(h[n - 3] + h[n - 2]); A[n - 1][n - 1] = h[n - 3];
    for (let i = 1; i < n - 1; i++) { A[i][i - 1] = h[i - 1]; A[i][i] = 2 * (h[i - 1] + h[i]); A[i][i + 1] = h[i]; B[i][0] = 6 * (d[i] - d[i - 1]); }
    const m = solve(A, B).map(r => r[0]); // derivatele a doua în noduri
    return atNodes(v => { const i = place(v), t = v - x[i]; return y[i] + t * (d[i] - h[i] * (2 * m[i] + m[i + 1]) / 6 + t * (m[i] / 2 + t * (m[i + 1] - m[i]) / (6 * h[i]))); });
  }
  function lnGamma(z) {
    let shift = 0;
    while (z < 15) { shift -= Math.log(z); z++; }
    return shift + (z - .5) * Math.log(z) - z + .5 * Math.log(2 * Math.PI) + 1 / (12 * z) - 1 / (360 * z ** 3) + 1 / (1260 * z ** 5);
  }
  /* Funcția gama incompletă superioară, normată: Q(a, x). */
  function gammaQ(a, x) {
    if (a <= 0) return 0;
    if (x <= 0) return 1;
    const front = Math.exp(a * Math.log(x) - x - lnGamma(a));
    if (x < a + 1) {
      let term = 1 / a, total = term;
      for (let k = 1; k < 1e5 && term > total * 1e-16; k++) { term *= x / (a + k); total += term; }
      return 1 - front * total;
    }
    let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
    for (let i = 1; i < 1e5; i++) {
      const an = -i * (i - a);
      b += 2;
      d = 1 / (an * d + b || 1e-300); c = b + an / c || 1e-300;
      h *= d * c;
      if (Math.abs(d * c - 1) < 1e-15) break;
    }
    return front * h;
  }
  const normalCdf = z => z < 0 ? gammaQ(.5, z * z / 2) / 2 : 1 - gammaQ(.5, z * z / 2) / 2;
  /* Testul χ²: F este funcția de repartiție la limite; intervalele cu sub 5 evenimente așteptate se grupează.
     Întoarce null dacă rămân prea puține grupuri. */
  function chiSquare(F, counts, n, parameters) {
    const O = [0], X = [0];
    counts.forEach((o, i) => {
      const e = n * ((i === counts.length - 1 ? 1 : F[i + 1]) - (i === 0 ? 0 : F[i]));
      if (X[X.length - 1] >= 5) { O.push(0); X.push(0); }
      O[O.length - 1] += o; X[X.length - 1] += e;
    });
    if (X[X.length - 1] < 5 && X.length > 1) { const o = O.pop(), e = X.pop(); O[O.length - 1] += o; X[X.length - 1] += e; }
    const chi2 = sum(O.map((o, i) => (o - X[i]) ** 2 / X[i])), nu = X.length - 1 - parameters;
    return nu < 1 ? null : { chi2, nu, p: gammaQ(nu / 2, chi2 / 2), groups: X.length };
  }
  const isCount = x => x.every(v => Number.isInteger(v) && v >= 0);
  /* Pasul citirilor, estimat după cifrele folosite: 10, 1, 0.1, 0.01 … Zecile se recunosc numai dacă sunt destule valori diferite. */
  function resolution(x) {
    const decimals = v => { const [m, e] = v.toExponential().split('e'); return Math.max(0, (m.split('.')[1] || '').length - Number(e)); };
    const all = [...new Set(x)], digits = high(all.map(decimals));
    let r = Number('1e-' + digits);
    if (digits === 0 && x.length >= 20 && all.length >= 8) while (r < 1e9 && all.every(v => v % (r * 10) === 0)) r *= 10;
    return r;
  }
  const near = q => Math.abs(q - Math.round(q)) <= 1e-6 * Math.max(1, Math.abs(q));
  function histogram(x, h, step) {
    const r = step || resolution(x), q = h / r, lo = low(x);
    if (step && !x.every(v => near((v - lo) / step))) throw problem(E().badStep, 'step');
    if (Math.round(q) < 1 || !near(q)) throw problem(E().badWidth(r, Number((r * Math.max(1, Math.round(q))).toPrecision(12)), !step), 'h');
    // Limitele cad la jumătatea distanței dintre două valori posibile, deci niciodată pe o valoare măsurată.
    const start = lo - r / 2, bins = Math.floor((high(x) - start) / h) + 1;
    if (!(bins <= 300)) throw problem(E().manyBins, 'h');
    const edges = Array.from({ length: bins + 1 }, (_, i) => start + h * i), counts = Array(bins).fill(0);
    for (const v of x) counts[Math.min(bins - 1, Math.floor((v - start) / h))]++;
    const n = x.length, m = mean(x), s = Math.sqrt(sum(x.map(v => (v - m) ** 2)) / (n - 1));
    return { step: r, edges, counts, centres: counts.map((_, i) => start + h * (i + .5)), n, mean: m, s, um: s / Math.sqrt(n), ul: Math.sqrt(m / n), ratio: s * s / m, ur: Math.sqrt(2 / (n - 1)),
      gauss: v => n * h / (s * Math.sqrt(2 * Math.PI)) * Math.exp(-((v - m) ** 2) / (2 * s * s)) };
  }
  const logX = c => c.model === 'pow' ? c.x.map(Math.log) : c.x;
  /* Incertitudinea totală a fiecărui punct, cu contribuția lui x trecută pe y prin pantă. */
  function pointUncertainty(c) {
    if (c.recipe === 'parabola') { const slope = c.ux > 0 ? fitParabola(c.x, c.y).slope : () => 0; return c.x.map(x => Math.hypot(c.uy, slope(x) * c.ux)); }
    const log = c.recipe === 'log', m = log ? fitLine(logX(c), c.y.map(Math.log)).m : fitLine(c.x, c.y).m;
    return c.x.map((x, i) => Math.hypot(log ? c.uy / c.y[i] : c.uy, m * c.ux / (log && c.model === 'pow' ? x : 1)));
  }
  const isFit = c => ['linie', 'parabola', 'log'].includes(c.recipe);
  const canWeight = c => c.recipe === 'parabola' ? c.uy > 0 : isFit(c) && (c.ux > 0 || c.uy > 0);
  function compute(c) {
    if (isFit(c)) for (const [u, v, id] of [[c.ux, c.x, 'ux'], [c.uy, c.y, 'uy']]) if (u > 0 && u < 1e-12 * most(v)) throw problem(E().tinyU, id);
    const weights = canWeight(c) ? pointUncertainty(c) : null, usable = !!weights && weights.every(v => v > 1e-13 * high(weights)), u = c.weighted && usable ? weights : null;
    if (c.recipe === 'parabola') return { ...fitParabola(c.x, c.y, u), usable, far: isFar(c.x) };
    if (isFit(c)) {
      const log = c.recipe === 'log', X = log ? logX(c) : c.x, Y = log ? c.y.map(Math.log) : c.y, f = { ...fitLine(X, Y, u), usable, far: isFar(X) };
      if (!u && usable) f.weightedU = fitLine(X, Y, weights).um;
      if (!log) return f;
      const A = Math.exp(f.b);
      if (!(A > 1e-300 && A < 1e300)) throw problem(E().farA, 'table');
      return { ...f, A, uA: A * f.ub, model: v => Math.exp(f.model(c.model === 'pow' ? Math.log(v) : v)) };
    }
    if (c.recipe === 'interp') {
      const model = interpolator(c.x, c.y, c.method), other = interpolator(c.x, c.y, c.method === 'spline' ? 'linear' : 'spline');
      return { model, y0: model(c.x0), other: c.x.length > 2 ? other(c.x0) : null };
    }
    const f = histogram(c.x, c.h, c.step);
    if (c.poisson) { const F = f.edges.map(e => gammaQ(Math.floor(e) + 1, f.mean)); f.poisson = f.counts.map((_, i) => f.n * (F[i + 1] - F[i])); if (c.chi2) f.testPoisson = chiSquare(F, f.counts, f.n, 1); }
    if (c.gauss) { const F = f.edges.map(e => normalCdf((e - f.mean) / f.s)); f.gaussian = f.counts.map((_, i) => f.n * (F[i + 1] - F[i])); if (c.chi2) f.testGauss = chiSquare(F, f.counts, f.n, 2); }
    return f;
  }
  /* Calculează și notează în configurație ce se poate genera: ponderi, teste, raportarea la medie. */
  function prepare(c) {
    const f = compute(c), key = c.recipe === 'interp' ? [f.y0] : c.recipe === 'hist' ? [f.mean, f.s] : c.recipe === 'parabola' ? [...f.p, ...f.up] : [f.m, f.b, f.um, f.ub];
    if (!key.every(Number.isFinite)) throw problem(E().numeric, 'table');
    return { f, c: { ...c, weighted: !!f.u, far: !!f.far, pas: f.step, testGauss: !!f.testGauss, testPoisson: !!f.testPoisson } };
  }

  /* ---------- Mărimea fizică obținută din coeficienți ---------- */
  const RECIP = 'abs(rezultat) * u_panta / abs(panta)';
  /* rel: formula împarte la pantă; positive: mărimea nu poate fi negativă. */
  const FORMULAS = {
    linie: {
      panta: { py: 'panta', u: 'u_panta', value: f => f.m },
      minus: { py: '-panta', u: 'u_panta', value: f => -f.m, positive: true },
      pendul: { py: '4 * np.pi**2 / panta', ml: '4 * pi^2 / panta', u: RECIP, value: f => 4 * Math.PI ** 2 / f.m, rel: true, positive: true }
    },
    parabola: {
      a: { py: 'a', u: 'u_a', value: f => f.p[0], unc: f => f.up[0] },
      dublu: { py: '2 * a', u: '2 * u_a', value: f => 2 * f.p[0], unc: f => 2 * f.up[0] }
    },
    exp: {
      minus: { py: '-panta', u: 'u_panta', value: f => -f.m, positive: true },
      plus: { py: 'panta', u: 'u_panta', value: f => f.m, positive: true },
      tau: { py: '-1 / panta', u: RECIP, value: f => -1 / f.m, rel: true, positive: true },
      half: { py: '-np.log(2) / panta', ml: '-log(2) / panta', u: RECIP, value: f => -Math.LN2 / f.m, rel: true, positive: true }
    },
    pow: { panta: { py: 'panta', u: 'u_panta', value: f => f.m } }
  };
  const formulas = c => FORMULAS[c.recipe === 'log' ? c.model : c.recipe];
  const formulaLabel = (c, id) => T().formulas[c.recipe === 'log' ? c.model : c.recipe][id];
  /* Panta nulă în limita rotunjirilor; aceeași condiție apare în programe. */
  const noSlope = (c, f) => { const Y = c.recipe === 'log' ? c.y.map(Math.log) : c.y; return Math.abs(f.m) * span(c.recipe === 'log' ? logX(c) : c.x) < 1e-9 * span(Y); };
  function derived(c, f) {
    const F = formulas(c)[c.formula];
    if (F.rel && noSlope(c, f)) return { value: NaN, u: NaN, status: 'zero' };
    const value = F.value(f), u = F.unc ? F.unc(f) : F.rel ? Math.abs(value) * f.um / Math.abs(f.m) : f.um;
    const status = F.rel && Math.abs(f.m) <= 2 * f.um ? 'wide' : F.positive && value < 0 && Math.abs(value) > 2 * u ? 'sign' : '';
    return { value, u, status };
  }

  /* ---------- Formatarea numerelor, ca %.Ng din C ---------- */
  function fmtG(v, p, lang) {
    if (!Number.isFinite(v)) return Number.isNaN(v) ? (lang === 'matlab' ? 'NaN' : 'nan') : (v < 0 ? '-' : '') + (lang === 'matlab' ? 'Inf' : 'inf');
    if (v === 0) return '0';
    let [mant, e] = v.toExponential(p - 1).split('e'), exp = Number(e), tie = false;
    if (lang === 'python') { // la egalitate exactă, Python rotunjește la cifra pară, iar MATLAB în sus
      const [full, fe] = Math.abs(v).toExponential(60).split('e'), digits = full.replace('.', '');
      if (/^50*$/.test(digits.slice(p)) && Number(digits[p - 1]) % 2 === 0) {
        mant = (v < 0 ? '-' : '') + digits[0] + (p > 1 ? '.' + digits.slice(1, p) : ''); exp = Number(fe); tie = true;
      }
    }
    const trim = t => t.includes('.') ? t.replace(/\.?0+$/, '') : t;
    if (exp < -4 || exp >= p) return trim(mant) + 'e' + (exp < 0 ? '-' : '+') + String(Math.abs(exp)).padStart(2, '0');
    return trim((tie ? Number(mant + 'e' + exp) : v).toFixed(p - 1 - exp));
  }
  const signed = (v, p) => (v < 0 ? '' : '+') + fmtG(v, p);

  /* Rotunjire zecimală, cu jumătatea în sus: 2,675 devine 2,68, deși în binar este puțin sub jumătate. */
  function decimal(v, place) {
    const [m, e] = Math.abs(v).toPrecision(14).split('e'), whole = Math.round(Number(`${m}e${Number(e || 0) + place}`));
    const t = Number(`${whole}e${-place}`).toFixed(Math.min(100, Math.max(0, place)));
    return (v < 0 && whole > 0 ? '−' : '') + (T().comma ? t.replace('.', ',') : t);
  }
  /* Rezultat rotunjit pentru referat: incertitudinea cu o cifră (două dacă începe cu 1 sau 2). */
  function rounded(value, u) {
    if (!Number.isFinite(value) || !(u > 0) || !Number.isFinite(u) || u < 1e-13 * Math.abs(value)) return null;
    const digits = u.toExponential()[0] <= '2' ? 2 : 1;
    const place = digits - 1 - Math.floor(Math.log10(u)), size = Math.floor(Math.log10(Math.max(Math.abs(value), u)));
    if (size > 4 || size < -2 || place < 0) {
      const d = Math.min(20, Math.max(0, place + size));
      return { value: decimal(value / 10 ** size, d), u: decimal(u / 10 ** size, d), power: size };
    }
    return { value: decimal(value, place), u: decimal(u, place), power: 0 };
  }

  /* ---------- Limba programului ----------
     Șabloanele au nume și comentarii românești. Textele care nu se traduc (scrise de utilizator sau luate
     din fișierul de limbă) stau între două semne invizibile, eliminate la sfârșit. */
  const keep = t => `\u0001${t}\u0002`, word = id => T().code.names[id] || id, missing = new Set();
  function translate(code) {
    const { names, comments } = T().code, own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
    return code.split(/(\u0001[^\u0002]*\u0002)/).map(part => part[0] === '\u0001' ? part.slice(1, -1)
      : part.replace(/([#%] )([^\n]*)|[A-Za-z_]\w*/g, (all, mark, text) => {
        if (mark === undefined) return own(names, all) ? names[all] : all;
        if (!text) return all;
        if (own(comments, text)) return mark + comments[text];
        missing.add(text);
        return all;
      })).join('');
  }

  /* ---------- Texte introduse de utilizator, protejate pentru fiecare limbaj ---------- */
  const pyText = t => t.replace(/\\/g, '\\\\').replace(/"/g, '\\"'), mlText = t => t.replace(/'/g, "''");
  const py = { text: t => keep(pyText(t)), plot: t => keep(pyText(t.replace(/\$/g, '\\$'))), f: t => keep(pyText(t).replace(/[{}]/g, '$&$&')) };
  const ml = { text: t => keep(mlText(t)), plot: t => keep(mlText(t.replace(/[\\{}_^]/g, '\\$&'))), f: t => keep(mlText(t.replace(/\\/g, '\\\\').replace(/%/g, '%%'))) };
  const hasUnit = u => u && u !== '1';
  const axis = (s, u) => hasUnit(u) ? `${s} (${u})` : s;
  const tail = u => hasUnit(u) ? ' ' + u : '';
  /* Unitatea top/bottom, eventual cu bottom la pătrat. */
  function perUnit(top, bottom, power = '') {
    if (!hasUnit(bottom)) return hasUnit(top) ? top : '';
    if (!hasUnit(top) && !power && /^[A-Za-zΩµμ]+$/.test(bottom)) return bottom + '⁻¹';
    const unit = /[\/·* ]/.test(bottom) || power && /[²³⁻\^\d]/.test(bottom) ? `(${bottom})` : bottom;
    return `${hasUnit(top) ? top : '1'}/${unit}${power}`;
  }
  const slopeUnit = c => perUnit(c.yu, c.xu);
  /* Simbolul și unitatea care rezultă din formula aleasă. */
  function suggestion(c) {
    const R = c.recipe;
    if (R === 'linie') return c.formula === 'pendul' ? ['g', perUnit(c.xu, c.yu)] : [c.formula === 'minus' ? 'r' : 'k', slopeUnit(c)];
    if (R === 'parabola') return [T().symbols[c.formula === 'dublu' ? 'acc' : 'a'], perUnit(c.yu, c.xu, '²')];
    if (R !== 'log') return ['', ''];
    if (c.model === 'pow') return ['n', ''];
    return { minus: ['μ', perUnit('', c.xu)], plus: ['b', perUnit('', c.xu)], tau: ['τ', c.xu], half: ['x½', c.xu] }[c.formula];
  }
  /* Numerele întregi foarte mari se scriu cu exponent, altfel NumPy nu le poate folosi. */
  const literal = v => Number.isInteger(v) && Math.abs(v) >= 1e15 ? v.toExponential() : String(v);
  function wrapNumbers(values, indent, end = '') {
    const rows = [[]];
    let width = 0;
    for (const v of values.map(literal)) {
      if (width + v.length + 2 > 62) { rows.push([]); width = 0; }
      rows[rows.length - 1].push(v); width += v.length + 2;
    }
    return rows.map(r => r.join(', ')).join(`,${end}\n${' '.repeat(indent)}`);
  }

  /* ---------- Liniile afișate de program ----------
     type spune ce fel de linie este; name este eticheta, care poate fi orice text. */
  function report(c) {
    const N = T().labels, num = (name, v, u, unit) => ({ type: 'num', name, v, u, unit }), quality = { type: c.weighted ? 'chi2' : 'r2' };
    const R = num(c.rs, 'rezultat', 'u_rezultat', c.ru);
    if (c.recipe === 'linie') return [num(N.slope, 'panta', 'u_panta', slopeUnit(c)), num(N.intercept, 'ordonata', 'u_ordonata', c.yu), quality, R];
    if (c.recipe === 'parabola') return [num('a', 'a', 'u_a', perUnit(c.yu, c.xu, '²')), num('b', 'b', 'u_b', slopeUnit(c)), num('c', 'c', 'u_c', c.yu), quality, R];
    if (c.recipe === 'log') return [num(N.slope, 'panta', 'u_panta', c.model === 'exp' ? perUnit('', c.xu) : ''), num('A', 'A', 'u_A', c.model === 'exp' ? c.yu : ''), quality, R];
    if (c.recipe === 'interp') return [{ type: 'point', unit: c.yu }];
    return [{ type: 'n' }, num(N.mean, 'media', 'u_media', c.xu), num(N.deviation, 's', null, c.xu),
      ...(c.poisson ? [num('lambda', 'media', 'u_lambda', c.xu), num(N.ratio, 'raport', 'u_raport', '')] : []),
      ...(c.testGauss ? [{ type: 'test', name: 'Gauss', v: 'gauss' }] : []), ...(c.testPoisson ? [{ type: 'test', name: 'Poisson', v: 'poisson' }] : [])];
  }
  function values(c, f) {
    if (c.recipe === 'interp') return { y0: f.y0 };
    if (c.recipe === 'hist') return { N: f.n, media: f.mean, u_media: f.um, s: f.s, u_lambda: f.ul, raport: f.ratio, u_raport: f.ur, gauss: f.testGauss, poisson: f.testPoisson };
    const r = derived(c, f), all = { rezultat: r.value, u_rezultat: r.u };
    if (c.recipe === 'parabola') return { ...all, a: f.p[0], b: f.p[1], c: f.p[2], u_a: f.up[0], u_b: f.up[1], u_c: f.up[2] };
    return { ...all, panta: f.m, u_panta: f.um, ordonata: f.b, u_ordonata: f.ub, A: f.A, u_A: f.uA };
  }
  const pyPrint = c => report(c).map(({ type, name, v, u, unit }) => ({
    r2: () => 'print(f"R2 = {R2:.5f}")', n: () => 'print(f"N = {N}")', chi2: () => 'print(f"chi2 = {chi2:.4g}, nu = {nu}")',
    test: () => `print(f"${name}: chi2 = {chi2_${v}:.4g}, nu = {nu_${v}}, p = {p_${v}:.3g}")`,
    point: () => `print(f"${py.f(c.ys)}({x0:.12g}${py.f(tail(c.xu))}) = {y0:.6g}${py.f(tail(unit))}")`,
    num: () => `print(f"${py.f(name)} = {${v}:.6g}${u ? ` +/- {${u}:.2g}` : ''}${py.f(tail(unit))}")`
  }[type]()));
  const mlPrint = c => report(c).map(({ type, name, v, u, unit }) => ({
    r2: () => "fprintf('R2 = %.5f\\n', R2);", n: () => "fprintf('N = %d\\n', N);", chi2: () => "fprintf('chi2 = %.4g, nu = %d\\n', chi2, nu);",
    test: () => `fprintf('${name}: chi2 = %.4g, nu = %d, p = %.3g\\n', chi2_${v}, nu_${v}, p_${v});`,
    point: () => `fprintf('${ml.f(c.ys)}(%.12g${ml.f(tail(c.xu))}) = %.6g${ml.f(tail(unit))}\\n', x0, y0);`,
    num: () => `fprintf('${ml.f(name)} = %.6g${u ? ' +/- %.2g' : ''}${ml.f(tail(unit))}\\n', ${v}${u ? ', ' + u : ''});`
  }[type]()));
  /* Ce trebuie să afișeze programul, pentru verificare. */
  function expected(c, f, lang = 'python') {
    const V = values(c, f), g = (v, p) => fmtG(v, p, lang);
    const lines = report(c).map(({ type, name, v, u, unit }) => ({
      r2: () => `R2 = ${f.r2.toFixed(5)}`, n: () => `N = ${V.N}`, chi2: () => `chi2 = ${g(f.chi2, 4)}, nu = ${f.nu}`,
      test: () => `${name}: chi2 = ${g(V[v].chi2, 4)}, nu = ${V[v].nu}, p = ${g(V[v].p, 3)}`,
      point: () => `${c.ys}(${g(c.x0, 12)}${tail(c.xu)}) = ${g(V.y0, 6)}${tail(unit)}`,
      num: () => `${name} = ${g(V[v], 6)}${u ? ` +/- ${g(V[u], 2)}` : ''}${tail(unit)}`
    }[type]()));
    if (isFit(c) && derived(c, f).status === 'zero') lines.unshift(T().code.text.zeroSlope);
    return lines.join('\n');
  }
  const residualLabel = c => c.recipe === 'log' ? `${T().labels.residuals} (ln y)` : axis(T().labels.residuals, c.yu);

  /* ---------- Python ---------- */
  const tested = c => c.testGauss || c.testPoisson;
  const scipyNames = c => [c.testGauss && 'erf', (tested(c) || c.poisson) && 'gammaincc'].filter(Boolean);
  const needsScipy = c => c.recipe === 'interp' ? c.method === 'spline' : c.recipe === 'hist' && scipyNames(c).length > 0;
  function python(c) {
    const out = [], R = c.recipe, F = isFit(c) && formulas(c)[c.formula], printed = pyPrint(c), text = id => py.text(T().code.text[id]);
    const nums = (v, name) => wrapNumbers(v, word(name).length + 13), hist = R === 'hist';
    const exotic = /[^\x00-\x7f]/.test(printed.join('') + (F && F.rel ? text('zeroSlope') : ''));
    out.push(['start', [exotic && 'import sys', 'import numpy as np', 'import matplotlib.pyplot as plt',
      R === 'interp' && c.method === 'spline' && 'from scipy.interpolate import CubicSpline',
      hist && needsScipy(c) && `from scipy.special import ${scipyNames(c).join(', ')}`,
      exotic && '', exotic && '# simbolurile pe care consola nu le poate scrie apar ca ?', exotic && 'if hasattr(sys.stdout, "reconfigure"):',
      exotic && '    sys.stdout.reconfigure(errors="replace")']]);
    out.push(['data', hist ? [
      c.origin && `# ${keep(c.origin)}`,
      ...(c.freq ? [`valori = np.array([${nums(c.values, 'valori')}])  # ${keep(axis(c.xs, c.xu))}`,
        `aparitii = np.array([${nums(c.freq, 'aparitii')}])  # de cate ori apare fiecare`, 'x = np.repeat(valori, aparitii)']
        : [`x = np.array([${nums(c.x, 'x')}])  # ${keep(axis(c.xs, c.xu))}`]),
      `h = ${literal(c.h)}  # latimea unui interval, multiplu al pasului`, `pas = ${literal(c.pas)}  # cea mai mica diferenta posibila intre valori`
    ] : [
      c.origin && `# ${keep(c.origin)}`,
      `x = np.array([${nums(c.x, 'x')}])  # ${keep(axis(c.xs, c.xu))}`, `y = np.array([${nums(c.y, 'y')}])  # ${keep(axis(c.ys, c.yu))}`,
      c.ux > 0 && `ux = ${literal(c.ux)}  # incertitudinea lui x`, c.uy > 0 && `uy = ${literal(c.uy)}  # incertitudinea lui y`,
      R === 'interp' && `x0 = ${literal(c.x0)}  # punctul in care cautam valoarea`]]);

    const log = R === 'log', pow = log && c.model === 'pow', X = log ? 'X' : 'x', Y = log ? 'Y' : 'y';
    const centred = c.weighted || c.far; // dreapta se scrie față de punctul mediu (xm, ym)
    if (R === 'linie' || log) {
      const terms = [c.uy > 0 && (log ? '(uy / y)**2' : 'uy**2'), c.ux > 0 && (pow ? '(panta0 * ux / x)**2' : '(panta0 * ux)**2')].filter(Boolean).join(' + ');
      out.push(['fit', [
        log && `if np.any(y <= 0)${pow ? ' or np.any(x <= 0)' : ''}:`, log && `    raise ValueError("${text('positive')}")`,
        log && (pow ? 'X = np.log(x)' : 'X = x'), log && 'Y = np.log(y)',
        ...(c.weighted ? [
          c.ux > 0 && `panta0 = np.polyfit(${X} - np.mean(${X}), ${Y}, 1)[0]  # prima estimare a pantei`,
          '# incertitudinea fiecarui punct, apoi ponderile', `u = np.sqrt(${terms}) * np.ones(len(x))`,
          'w = 1 / u**2', `xm = np.sum(w * ${X}) / np.sum(w)`, `ym = np.sum(w * ${Y}) / np.sum(w)`,
          `Sxx = np.sum(w * (${X} - xm)**2)`, `panta = np.sum(w * (${X} - xm) * (${Y} - ym)) / Sxx`, 'ordonata = ym - panta * xm'
        ] : c.far ? [
          `xm = np.mean(${X})  # valorile sunt departe de zero, deci le raportam la medie`, `panta, ym = np.polyfit(${X} - xm, ${Y}, 1)`, 'ordonata = ym - panta * xm'
        ] : [`panta, ordonata = np.polyfit(${X}, ${Y}, 1)`]),
        log && 'A = np.exp(ordonata)']]);
      const residuals = centred ? `reziduuri = ${Y} - ym - panta * (${X} - xm)` : `reziduuri = ${Y} - (panta * ${X} + ordonata)`;
      out.push(['unc', c.weighted ? [
        residuals, 'u_panta = 1 / np.sqrt(Sxx)', 'u_ordonata = np.sqrt(1 / np.sum(w) + xm**2 / Sxx)',
        log && 'u_A = A * u_ordonata', 'chi2 = np.sum(w * reziduuri**2)', 'nu = len(x) - 2'
      ] : [
        'n = len(x)', residuals, 's = np.sqrt(np.sum(reziduuri**2) / (n - 2))',
        `Sxx = np.sum((${X} - np.mean(${X}))**2)`, 'u_panta = s / np.sqrt(Sxx)', `u_ordonata = s * np.sqrt(1/n + np.mean(${X})**2 / Sxx)`,
        log && 'u_A = A * u_ordonata', `R2 = 1 - np.sum(reziduuri**2) / np.sum((${Y} - np.mean(${Y}))**2)`]]);
    }
    const dx = c.far ? '(x - xm)' : 'x', arg = c.far ? 'x - xm' : 'x';
    if (R === 'parabola') {
      out.push(['fit', [c.far && 'xm = np.mean(x)  # valorile sunt departe de zero, deci le raportam la medie', ...(c.weighted ? [
        c.ux > 0 && `coef0 = np.polyfit(${arg}, y, 2)  # prima estimare`, c.ux > 0 && `panta0 = 2 * coef0[0] * ${dx} + coef0[1]  # panta in fiecare punct`,
        '# incertitudinea fiecarui punct', `u = np.sqrt(uy**2${c.ux > 0 ? ' + (panta0 * ux)**2' : ''}) * np.ones(len(x))`,
        `coef, cov = np.polyfit(${arg}, y, 2, w=1/u, cov="unscaled")`
      ] : [`coef, cov = np.polyfit(${arg}, y, 2, cov=True)`]),
      ...(c.far ? ['# inapoi de la x - xm la x', 'M = np.array([[1, 0, 0], [-2*xm, 1, 0], [xm**2, -xm, 1]])', 'a, b, c = M @ coef', 'cov = M @ cov @ M.T'] : ['a, b, c = coef'])]]);
      out.push(['unc', ['u_a, u_b, u_c = np.sqrt(np.diag(cov))', `reziduuri = y - np.polyval(coef, ${arg})`,
        ...(c.weighted ? ['chi2 = np.sum((reziduuri / u)**2)', 'nu = len(x) - 3'] : ['R2 = 1 - np.sum(reziduuri**2) / np.sum((y - np.mean(y))**2)'])]]);
    }
    if (F) out.push(['result', F.rel ? [
      `if abs(panta) * (np.max(${X}) - np.min(${X})) < 1e-9 * (np.max(${Y}) - np.min(${Y})):`,
      `    print("${text('zeroSlope')}")`, '    rezultat = u_rezultat = np.nan', 'else:', `    rezultat = ${F.py}`, `    u_rezultat = ${F.u}`
    ] : [`rezultat = ${F.py}`, `u_rezultat = ${F.u}`]]);
    if (R === 'interp') {
      out.push(['fit', ['ordine = np.argsort(x)', 'x = x[ordine]', 'y = y[ordine]', c.method === 'spline' && 'curba = CubicSpline(x, y)']]);
      out.push(['result', ['if x0 < x[0] or x0 > x[-1]:', `    print("${text('outside')}")`,
        c.method === 'spline' ? 'y0 = float(curba(x0))' : 'y0 = np.interp(x0, x, y)']]);
    }
    if (hist) {
      out.push(['fit', ['inceput = np.min(x) - pas/2', 'k = int(np.floor((np.max(x) - inceput) / h)) + 1', 'limite = inceput + h * np.arange(k + 1)',
        'frecvente, _ = np.histogram(x, bins=limite)', 'centre = limite[:-1] + h/2']]);
      out.push(['unc', ['N = len(x)', 'media = np.mean(x)', 's = np.std(x, ddof=1)', 'u_media = s / np.sqrt(N)',
        c.poisson && 'u_lambda = np.sqrt(media / N)', c.poisson && 'raport = s**2 / media', c.poisson && 'u_raport = np.sqrt(2 / (N - 1))']]);
      if (c.gauss || c.poisson) out.push(['result', [
        c.gauss && 'x_g = np.linspace(limite[0], limite[-1], 300)',
        c.gauss && 'z = (x_g - media) / s', c.gauss && 'gauss = N * h / (s * np.sqrt(2 * np.pi)) * np.exp(-z**2 / 2)',
        c.poisson && 'F_p = gammaincc(np.floor(limite) + 1, media)  # probabilitatea pana la fiecare limita',
        c.poisson && 'poisson = N * np.diff(F_p)  # frecventa asteptata in fiecare interval']]);
      if (tested(c)) out.push(['test', [
        'def test_chi2(F, frecvente, N, parametri):',
        '    F[0], F[-1] = 0, 1  # intervalele de la capete includ si cozile',
        '    asteptate = N * np.diff(F)',
        '    O, E = [0], [0]',
        '    for obs, ast in zip(frecvente, asteptate):',
        '        if E[-1] >= 5:  # grupul are destule evenimente, incepe altul',
        '            O.append(0)',
        '            E.append(0)',
        '        O[-1] += obs',
        '        E[-1] += ast',
        '    if E[-1] < 5 and len(E) > 1:  # restul trece la grupul anterior',
        '        obs, ast = O.pop(), E.pop()',
        '        O[-1] += obs',
        '        E[-1] += ast',
        '    O, E = np.array(O), np.array(E)',
        '    chi2 = np.sum((O - E)**2 / E)',
        '    nu = len(E) - 1 - parametri',
        '    p = gammaincc(nu / 2, chi2 / 2) if nu > 0 else np.nan',
        '    return chi2, nu, p',
        '',
        c.testGauss && 'F_g = 0.5 * (1 + erf((limite - media) / (s * np.sqrt(2))))',
        c.testGauss && 'chi2_gauss, nu_gauss, p_gauss = test_chi2(F_g, frecvente, N, 2)',
        c.testPoisson && 'chi2_poisson, nu_poisson, p_poisson = test_chi2(F_p, frecvente, N, 1)']]);
    }
    out.push(['print', printed]);

    const plot = [];
    if (hist) {
      plot.push('fig, ax = plt.subplots(figsize=(7, 5))',
        `ax.bar(centre, frecvente, width=h, color="${c.color}", alpha=0.5,\n       label="${text('data')}")`,
        `ax.bar(centre, frecvente, width=h, fill=False, edgecolor="${c.color}")  # conturul`,
        c.sqrtBars && 'ax.errorbar(centre, frecvente, yerr=np.sqrt(frecvente), fmt="none",\n            color="black", capsize=3)',
        c.gauss && `ax.plot(x_g, gauss, "-", color="${c.lineColor}", linewidth=2,\n        label=f"Gauss: ${text('mean')} {media:.4g}, s = {s:.3g}")`,
        c.poisson && 'ax.plot(centre, poisson, "o--", color="#246d47",\n        label=f"Poisson: lambda = {media:.4g}")');
    } else {
      const err = [c.ux > 0 && 'xerr=ux', c.uy > 0 && 'yerr=uy'].filter(Boolean).join(', ');
      const lineAt = x => centred ? `ym + panta * (${x} - xm)` : `panta * ${x} + ordonata`;
      const curve = {
        linie: ['x_dreapta = np.linspace(np.min(x), np.max(x), 100)', `y_dreapta = ${lineAt('x_dreapta')}`],
        parabola: ['x_curba = np.linspace(np.min(x), np.max(x), 200)', `y_curba = np.polyval(coef, x_curba${c.far ? ' - xm' : ''})`],
        log: [`x_curba = np.${pow ? 'geom' : 'lin'}space(np.min(x), np.max(x), 200)`, `y_curba = np.exp(${lineAt(pow ? 'np.log(x_curba)' : 'x_curba')})`],
        interp: c.method === 'spline' ? ['# cate 30 de puncte intre doua masuratori vecine', 'x_curba = np.concatenate([np.linspace(p, q, 30) for p, q in zip(x[:-1], x[1:])])', 'y_curba = curba(x_curba)']
          : ['x_curba, y_curba = x, y  # segmente drepte intre puncte vecine']
      }[R];
      const label = { linie: 'f"y = {panta:.4g} x {ordonata:+.3g}"', parabola: 'f"y = {a:.4g} x² {b:+.3g} x {c:+.3g}"',
        log: pow ? 'f"y = {A:.4g} x^({panta:.4g})"' : 'f"y = {A:.4g} exp({panta:.4g} x)"', interp: `"${text(c.method)}"` }[R];
      const v = R === 'linie' ? 'dreapta' : 'curba';
      plot.push(...curve, '', 'fig, ax = plt.subplots(figsize=(7, 5))',
        err ? `ax.errorbar(x, y, ${err}, fmt="o", color="${c.color}",\n            capsize=3, label="${text('data')}")`
          : `ax.plot(x, y, "o", color="${c.color}", label="${text('data')}")`,
        `ax.plot(x_${v}, y_${v}, "-", color="${c.lineColor}",\n        label=${label})`,
        R === 'interp' && `ax.plot(x0, y0, "D", color="black", markersize=8,\n        label=f"${text('interpolated')}: {y0:.6g}")`,
        log && c.logAxes && pow && 'ax.set_xscale("log")',
        log && c.logAxes && 'ax.set_yscale("log")');
    }
    out.push(['plot', plot]);
    out.push(['style', [
      `ax.set_xlabel("${py.plot(axis(c.xs, c.xu))}")`, `ax.set_ylabel("${py.plot(axis(c.ys, c.yu))}")`,
      c.title && `ax.set_title("${py.plot(c.title)}")`,
      c.grid && `ax.grid(True, ${log && c.logAxes ? 'which="both", ' : ''}alpha=0.3)`,
      'ax.legend()', 'fig.tight_layout()', `fig.savefig("${keep(T().code.png)}", dpi=300)`]]);
    if (isFit(c) && c.residuals) out.push(['resid', [
      'fig2, ax2 = plt.subplots(figsize=(7, 3))', `ax2.axhline(0, color="${c.lineColor}")`,
      c.weighted ? `ax2.errorbar(x, reziduuri, yerr=u, fmt="o", color="${c.color}", capsize=3)` : `ax2.plot(x, reziduuri, "o", color="${c.color}")`,
      log && c.logAxes && pow && 'ax2.set_xscale("log")',
      `ax2.set_xlabel("${py.plot(axis(c.xs, c.xu))}")`, `ax2.set_ylabel("${py.plot(residualLabel(c))}")`,
      'fig2.tight_layout()', `fig2.savefig("${keep(T().code.png2)}", dpi=300)`]]);
    out.push(['save', ['plt.show()']]);
    return finish(out, '#', c);
  }

  /* ---------- MATLAB ---------- */
  function matlab(c) {
    const out = [], R = c.recipe, F = isFit(c) && formulas(c)[c.formula], hist = R === 'hist', text = id => ml.text(T().code.text[id]), textF = id => ml.f(T().code.text[id]);
    const nums = (v, name) => wrapNumbers(v, word(name).length + 4, ' ...');
    const rgb = h => '[' + [1, 3, 5].map(i => +(parseInt(h.slice(i, i + 2), 16) / 255).toFixed(2)).join(' ') + ']';
    out.push(['start', ['clear; close all; clc;']]);
    out.push(['data', hist ? [
      c.origin && `% ${keep(c.origin)}`,
      ...(c.freq ? [`valori = [${nums(c.values, 'valori')}];  % ${keep(axis(c.xs, c.xu))}`,
        `aparitii = [${nums(c.freq, 'aparitii')}];  % de cate ori apare fiecare`, 'x = repelem(valori, aparitii);']
        : [`x = [${nums(c.x, 'x')}];  % ${keep(axis(c.xs, c.xu))}`]),
      `h = ${literal(c.h)};  % latimea unui interval, multiplu al pasului`, `pas = ${literal(c.pas)};  % cea mai mica diferenta posibila intre valori`
    ] : [
      c.origin && `% ${keep(c.origin)}`,
      `x = [${nums(c.x, 'x')}];  % ${keep(axis(c.xs, c.xu))}`, `y = [${nums(c.y, 'y')}];  % ${keep(axis(c.ys, c.yu))}`,
      c.ux > 0 && `ux = ${literal(c.ux)};  % incertitudinea lui x`, c.uy > 0 && `uy = ${literal(c.uy)};  % incertitudinea lui y`,
      R === 'interp' && `x0 = ${literal(c.x0)};  % punctul in care cautam valoarea`]]);

    const log = R === 'log', pow = log && c.model === 'pow', X = log ? 'X' : 'x', Y = log ? 'Y' : 'y', centred = c.weighted || c.far;
    if (R === 'linie' || log) {
      const terms = [c.uy > 0 && (log ? '(uy ./ y).^2' : 'uy.^2'), c.ux > 0 && (pow ? '(panta0 * ux ./ x).^2' : '(panta0 * ux).^2')].filter(Boolean).join(' + ');
      out.push(['fit', [
        log && `if any(y <= 0)${pow ? ' || any(x <= 0)' : ''}`, log && `    error('${textF('positive')}');`, log && 'end',
        log && (pow ? 'X = log(x);' : 'X = x;'), log && 'Y = log(y);',
        ...(c.weighted ? [
          c.ux > 0 && `p = polyfit(${X} - mean(${X}), ${Y}, 1);`, c.ux > 0 && 'panta0 = p(1);  % prima estimare a pantei',
          '% incertitudinea fiecarui punct, apoi ponderile', `u = sqrt(${terms}) .* ones(size(x));`,
          'w = 1 ./ u.^2;', `xm = sum(w .* ${X}) / sum(w);`, `ym = sum(w .* ${Y}) / sum(w);`,
          `Sxx = sum(w .* (${X} - xm).^2);`, `panta = sum(w .* (${X} - xm) .* (${Y} - ym)) / Sxx;`, 'ordonata = ym - panta * xm;'
        ] : c.far ? [
          `xm = mean(${X});  % valorile sunt departe de zero, deci le raportam la medie`, `p = polyfit(${X} - xm, ${Y}, 1);`, 'panta = p(1);', 'ym = p(2);', 'ordonata = ym - panta * xm;'
        ] : [`p = polyfit(${X}, ${Y}, 1);`, 'panta = p(1);', 'ordonata = p(2);']),
        log && 'A = exp(ordonata);']]);
      const residuals = centred ? `reziduuri = ${Y} - ym - panta * (${X} - xm);` : `reziduuri = ${Y} - (panta * ${X} + ordonata);`;
      out.push(['unc', c.weighted ? [
        residuals, 'u_panta = 1 / sqrt(Sxx);', 'u_ordonata = sqrt(1 / sum(w) + xm^2 / Sxx);',
        log && 'u_A = A * u_ordonata;', 'chi2 = sum(w .* reziduuri.^2);', 'nu = numel(x) - 2;'
      ] : [
        'n = numel(x);', residuals, 's = sqrt(sum(reziduuri.^2) / (n - 2));',
        `Sxx = sum((${X} - mean(${X})).^2);`, 'u_panta = s / sqrt(Sxx);', `u_ordonata = s * sqrt(1/n + mean(${X})^2 / Sxx);`,
        log && 'u_A = A * u_ordonata;', `R2 = 1 - sum(reziduuri.^2) / sum((${Y} - mean(${Y})).^2);`]]);
    }
    const dx = c.far ? '(x - xm)' : 'x', arg = c.far ? 'x - xm' : 'x';
    if (R === 'parabola') {
      out.push(['fit', [c.far && 'xm = mean(x);  % valorile sunt departe de zero, deci le raportam la medie', ...(c.weighted ? [
        c.ux > 0 && `coef0 = polyfit(${arg}, y, 2);  % prima estimare`, c.ux > 0 && `panta0 = 2 * coef0(1) * ${dx} + coef0(2);  % panta in fiecare punct`,
        '% incertitudinea fiecarui punct', `u = sqrt(uy.^2${c.ux > 0 ? ' + (panta0 * ux).^2' : ''}) .* ones(size(x));`,
        `D = [${dx}.^2; ${dx}; ones(size(x))]' ./ u';  % fiecare ecuatie se imparte la u`, '[Q, Rq] = qr(D, 0);', "coef = (Rq \\ (Q' * (y ./ u)'))';", 'Rinv = inv(Rq);', "cov_coef = Rinv * Rinv';"
      ] : [`[coef, S] = polyfit(${arg}, y, 2);`, 'Rinv = inv(S.R);', "cov_coef = (Rinv * Rinv') * S.normr^2 / S.df;"]),
      ...(c.far ? ['% inapoi de la x - xm la x', 'M = [1 0 0; -2*xm 1 0; xm^2 -xm 1];', "abc = M * coef';", "cov_coef = M * cov_coef * M';"] : ['abc = coef;']),
      'a = abc(1);', 'b = abc(2);', 'c = abc(3);']]);
      out.push(['unc', ['u_coef = sqrt(diag(cov_coef));', 'u_a = u_coef(1);', 'u_b = u_coef(2);', 'u_c = u_coef(3);', `reziduuri = y - polyval(coef, ${arg});`,
        ...(c.weighted ? ['chi2 = sum((reziduuri ./ u).^2);', 'nu = numel(x) - 3;'] : ['R2 = 1 - sum(reziduuri.^2) / sum((y - mean(y)).^2);'])]]);
    }
    if (F) out.push(['result', F.rel ? [
      `if abs(panta) * (max(${X}) - min(${X})) < 1e-9 * (max(${Y}) - min(${Y}))`,
      `    fprintf('${textF('zeroSlope')}\\n');`, '    rezultat = NaN;', '    u_rezultat = NaN;', 'else', `    rezultat = ${F.ml || F.py};`, `    u_rezultat = ${F.u};`, 'end'
    ] : [`rezultat = ${F.ml || F.py};`, `u_rezultat = ${F.u};`]]);
    if (R === 'interp') {
      out.push(['fit', ['[x, ordine] = sort(x);', 'y = y(ordine);', `metoda = '${c.method === 'spline' ? 'spline' : 'linear'}';`]]);
      out.push(['result', ['if x0 < x(1) || x0 > x(end)', `    disp('${text('outside')}');`, 'end', 'y0 = interp1(x, y, x0, metoda);']]);
    }
    if (hist) {
      out.push(['fit', ['inceput = min(x) - pas/2;', 'k = floor((max(x) - inceput) / h) + 1;', 'limite = inceput + h * (0:k);',
        'frecvente = histcounts(x, limite);', 'centre = limite(1:end-1) + h/2;']]);
      out.push(['unc', ['N = numel(x);', 'media = mean(x);', 's = std(x);', 'u_media = s / sqrt(N);',
        c.poisson && 'u_lambda = sqrt(media / N);', c.poisson && 'raport = s^2 / media;', c.poisson && 'u_raport = sqrt(2 / (N - 1));']]);
      if (c.gauss || c.poisson) out.push(['result', [
        c.gauss && 'x_g = linspace(limite(1), limite(end), 300);',
        c.gauss && 'z = (x_g - media) / s;', c.gauss && 'gauss = N * h / (s * sqrt(2 * pi)) * exp(-z.^2 / 2);',
        c.poisson && '% probabilitatea pana la fiecare limita, apoi frecventa asteptata', c.poisson && "F_p = gammainc(media, floor(limite) + 1, 'upper');",
        c.poisson && 'poisson = N * diff(F_p);']]);
      if (tested(c)) out.push(['test', [
        c.testGauss && 'F_g = 0.5 * (1 + erf((limite - media) / (s * sqrt(2))));',
        c.testGauss && '[chi2_gauss, nu_gauss, p_gauss] = test_chi2(F_g, frecvente, N, 2);',
        c.testPoisson && '[chi2_poisson, nu_poisson, p_poisson] = ...\n    test_chi2(F_p, frecvente, N, 1);']]);
    }
    out.push(['print', mlPrint(c)]);

    const plot = [];
    if (hist) {
      plot.push('figure; hold on; box on;',
        `bar(centre, frecvente, 1, 'FaceColor', ${rgb(c.color)}, ...\n    'FaceAlpha', 0.5, 'EdgeColor', ${rgb(c.color)}, ...\n    'DisplayName', '${text('data')}');`,
        c.sqrtBars && `errorbar(centre, frecvente, sqrt(frecvente), 'k', ...\n    'LineStyle', 'none', 'HandleVisibility', 'off');`,
        c.gauss && `plot(x_g, gauss, '-', 'Color', ${rgb(c.lineColor)}, 'LineWidth', 2, ...\n    'DisplayName', sprintf('Gauss: ${textF('mean')} %.4g, s = %.3g', media, s));`,
        c.poisson && `plot(centre, poisson, 'o--', 'Color', [0.14 0.43 0.28], ...\n    'MarkerFaceColor', [0.14 0.43 0.28], ...\n    'DisplayName', sprintf('Poisson: lambda = %.4g', media));`,
        'ylim([0, 1.3 * max(ylim)]);  % loc pentru legenda');
    } else {
      const lineAt = x => centred ? `ym + panta * (${x} - xm)` : `panta * ${x} + ordonata`;
      const curve = {
        linie: ['x_dreapta = linspace(min(x), max(x), 100);', `y_dreapta = ${lineAt('x_dreapta')};`],
        parabola: ['x_curba = linspace(min(x), max(x), 200);', `y_curba = polyval(coef, x_curba${c.far ? ' - xm' : ''});`],
        log: [pow ? 'x_curba = logspace(log10(min(x)), log10(max(x)), 200);' : 'x_curba = linspace(min(x), max(x), 200);', `y_curba = exp(${lineAt(pow ? 'log(x_curba)' : 'x_curba')});`],
        interp: c.method === 'spline' ? ['% cate 30 de puncte intre doua masuratori vecine', "x_curba = x(1:end-1) + linspace(0, 1, 30)' .* diff(x);", "x_curba = min(x_curba(:)', x(end));", 'y_curba = interp1(x, y, x_curba, metoda);']
          : ['x_curba = x;  % segmente drepte intre puncte vecine', 'y_curba = y;']
      }[R];
      const label = { linie: "sprintf('y = %.4g x %+.3g', panta, ordonata)", parabola: "sprintf('y = %.4g x² %+.3g x %+.3g', a, b, c)",
        log: pow ? "sprintf('y = %.4g x\\\\^(%.4g)', A, panta)" : "sprintf('y = %.4g exp(%.4g x)', A, panta)", interp: `'${text(c.method)}'` }[R];
      const v = R === 'linie' ? 'dreapta' : 'curba';
      plot.push(...curve, `culoare = ${rgb(c.color)};`, '', 'figure; hold on; box on;',
        c.ux > 0 && `plot([x - ux; x + ux], [y; y], '-', 'Color', culoare, ...\n    'HandleVisibility', 'off');`,
        c.uy > 0 ? `puncte = errorbar(x, y, uy .* ones(size(y)), 'o');` : `puncte = plot(x, y, 'o');`,
        `set(puncte, 'Color', culoare, 'MarkerFaceColor', culoare, ...\n    'MarkerSize', 4, 'DisplayName', '${text('data')}');`,
        `plot(x_${v}, y_${v}, '-', 'Color', ${rgb(c.lineColor)}, ...\n    'LineWidth', 1.5, 'DisplayName', ...\n    ${label});`,
        R === 'interp' && `plot(x0, y0, 'kd', 'MarkerFaceColor', 'k', 'MarkerSize', 8, ...\n    'DisplayName', sprintf('${textF('interpolated')}: %.6g', y0));`,
        log && c.logAxes && pow && "set(gca, 'XScale', 'log');",
        log && c.logAxes && "set(gca, 'YScale', 'log');");
    }
    out.push(['plot', plot]);
    out.push(['style', [
      `xlabel('${ml.plot(axis(c.xs, c.xu))}');`, `ylabel('${ml.plot(axis(c.ys, c.yu))}');`,
      c.title && `title('${ml.plot(c.title)}');`, c.grid && 'grid on;', "legend('show', 'Location', 'best');",
      `print(gcf, '${keep(T().code.png)}', '-dpng', '-r300');`]]);
    if (isFit(c) && c.residuals) out.push(['resid', [
      'figure; hold on; box on;', `plot([min(x) max(x)], [0 0], '-', 'Color', ${rgb(c.lineColor)});`,
      c.weighted ? `errorbar(x, reziduuri, u, 'o', 'Color', ${rgb(c.color)});` : `plot(x, reziduuri, 'o', 'Color', ${rgb(c.color)});`,
      log && c.logAxes && pow && "set(gca, 'XScale', 'log');",
      `xlabel('${ml.plot(axis(c.xs, c.xu))}');`, `ylabel('${ml.plot(residualLabel(c))}');`, `print(gcf, '${keep(T().code.png2)}', '-dpng', '-r300');`]]);
    if (tested(c)) out.push(['func', [
      'function [chi2, nu, p] = test_chi2(F, frecvente, N, parametri)',
      'F(1) = 0;  % intervalele de la capete includ si cozile',
      'F(end) = 1;',
      'asteptate = N * diff(F);',
      'O = 0;',
      'E = 0;',
      'for i = 1:numel(frecvente)',
      '    if E(end) >= 5  % grupul are destule evenimente, incepe altul',
      '        O(end+1) = 0;',
      '        E(end+1) = 0;',
      '    end',
      '    O(end) = O(end) + frecvente(i);',
      '    E(end) = E(end) + asteptate(i);',
      'end',
      'if E(end) < 5 && numel(E) > 1  % restul trece la grupul anterior',
      '    O(end-1) = O(end-1) + O(end);',
      '    E(end-1) = E(end-1) + E(end);',
      '    O(end) = [];',
      '    E(end) = [];',
      'end',
      'chi2 = sum((O - E).^2 ./ E);',
      'nu = numel(E) - 1 - parametri;',
      'p = NaN;',
      'if nu > 0',
      "    p = gammainc(chi2 / 2, nu / 2, 'upper');",
      'end',
      'end']]);
    return finish(out, '%', c);
  }

  function finish(blocks, mark, c) {
    const { heads } = T().code;
    return blocks.map(([id, lines], i) => ({ id, code: translate(`${mark} ${keep(`${i + 1}. ${heads[c.recipe + '.' + id] || heads[id]}`)}\n` + lines.filter(l => typeof l === 'string').join('\n')) }));
  }
  const program = blocks => blocks.map(b => b.code).join('\n\n') + '\n';
  const fileName = c => T().code.files[c.recipe];

  global.LabCode = { problem, toNumber, inRange, parseTable, parseList, parseFrequencies, LIST_MOST, resolution, prepare, derived, formulas, formulaLabel, noSlope, canWeight, isFit, needsScipy, suggestion,
    fmtG, signed, rounded, gammaQ, python, matlab, program, expected, axis, residualLabel, isCount, low, high, span, fileName, missing };
})(globalThis);

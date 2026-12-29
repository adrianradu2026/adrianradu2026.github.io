/* Datele exemplelor; numele și descrierile vin din fișierul de limbă.
   Datele simulate: y se calculează din legea fizică, cu erori întâmplătoare de mărimea incertitudinilor declarate. */
(function (global) {
  'use strict';
  const T = global.LabText, pairs = (x, y) => x.map((v, i) => `${v}\t${y[i]}`).join('\n');
  const make = (id, more) => {
    const t = T.examples[id];
    return { origin: T.code.simulated, title: t.name, ...more, ...t, source: t.source && [t.source, more.link] };
  };
  const points = (id, [xs, xu, ys, yu], [ux, uy], x, y, more) => make(id, { xs, xu, ys, yu, ux, uy, table: pairs(x, y), ...more });

  global.LabExamples = {
    linie: [
      points('pendulum', ['l', 'm', 'T²', 's²'], [.002, .034], [.21, .32, .43, .54, .67, .81, .94], [.867, 1.297, 1.713, 2.231, 2.725, 3.215, 3.796], { formula: 'pendul', rs: 'g', ru: 'm/s²' }),
      points('ohm', ['I', 'A', 'U', 'V'], [.0002, .045], [.008, .015, .023, .031, .039, .047], [.85, 1.57, 2.27, 3.06, 3.89, 4.73], { formula: 'panta', rs: 'R', ru: 'Ω' }),
      points('source', ['I', 'A', 'U', 'V'], [.002, .012], [.035, .1, .17, .245, .31, .4, .48], [1.508, 1.451, 1.389, 1.339, 1.261, 1.161, 1.103], { formula: 'minus', rs: 'r', ru: 'Ω' }),
      points('hooke', ['Δl', 'm', 'F', 'N'], [.0005, .025], [.005, .011, .016, .023, .029, .036, .042, .049], [.17, .31, .53, .75, .95, 1.14, 1.32, 1.56], { formula: 'panta', rs: 'k', ru: 'N/m' })
    ],
    parabola: [
      points('cart', ['t', 's', 's', 'm'], [0, .01], [.2, .4, .6, .8, 1, 1.2, 1.4, 1.6, 1.8, 2], [.089, .175, .261, .395, .557, .767, 1.013, 1.249, 1.565, 1.865], { formula: 'dublu', rs: T.symbols.acc, ru: 'm/s²' })
    ],
    log: [
      points('gamma', ['d', 'm', 'n', 's⁻¹'], [.0002, 8], [0, .003, .006, .009, .012, .015, .018, .021, .024], [1176, 798, 534, 345, 235, 161, 124, 80, 39], { model: 'exp', formula: 'minus', rs: 'μ', ru: 'm⁻¹', weighted: true }),
      points('cooling', ['t', 's', 'ΔT', 'K'], [.5, .15], [0, 20, 45, 70, 100, 130, 165, 200, 245, 290], [41.5, 33.2, 24.6, 18.4, 12.9, 8.7, 5.9, 3.7, 2.4, 1.3], { model: 'exp', formula: 'tau', rs: 'τ', ru: 's', weighted: true }),
      points('power', ['r', 'm', 'E', 'W/m²'], [.002, .003], [.1, .15, .23, .35, .55, .8, 1.2, 1.8], [9.801, 4.504, 1.905, .812, .326, .159, .074, .031], { model: 'pow', formula: 'panta', rs: 'n', ru: '', weighted: true })
    ],
    interp: [
      points('thermistor', ['T', '°C', 'R', 'kΩ'], [0, 0], [0, 10, 20, 30, 40, 50, 60], [33.62, 20.17, 12.54, 8.037, 5.302, 3.588, 2.486], { x0: 25, method: 'spline' })
    ],
    hist: [
      make('rutherford', { link: 'https://doi.org/10.1080/14786441008636955', shape: 'freq', table: [57, 203, 383, 525, 532, 408, 273, 139, 45, 27, 10, 4, 0, 1, 1].map((n, k) => `${k}\t${n}`).join('\n'),
        xu: '', h: 1, gauss: false, poisson: true, chi2: true, sqrtBars: true }),
      make('michelson', { link: 'https://doi.org/10.1214/aos/1176343997', table: ['850 740 900 1070 930 850 950 980 980 880 1000 980 930 650 760 810 1000 1000 960 960',
        '960 940 960 940 880 800 850 880 900 840 830 790 810 880 880 830 800 790 760 800', '880 880 880 860 720 720 620 860 970 950 880 910 850 870 840 840 850 840 840 840',
        '890 810 810 820 800 770 760 740 750 760 910 920 890 860 880 720 840 850 850 780', '890 840 780 810 760 810 790 810 820 850 870 870 810 740 810 940 950 800 810 870'].join('\n'),
        xu: 'km/s', h: 50, gauss: true, poisson: false, chi2: true, sqrtBars: false })
    ]
  };
})(globalThis);

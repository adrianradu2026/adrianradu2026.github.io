/* English texts. Same keys as lang-ro.js, the original. */
(function (global) {
  'use strict';
  const n_ = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
  const degrees = n => n_(n, 'degree') + ' of freedom';

  const err = {
    range: 'Non-zero values must lie, in magnitude, between 10⁻⁵⁰ and 10⁵⁰. Use a more suitable unit.',
    offset: name => `The ${name} values differ only from about the tenth digit on, so the calculations would lose precision. Subtract the same reference value from all of them.`,
    header: (i, t) => `Row ${i} (“${t}”) was treated as a table header.`,
    twoColumns: i => `Row ${i}: exactly two columns are needed, both filled in.`,
    notNumbers: (i, t) => `Row ${i}: “${t}” does not contain two numbers.`,
    lonePair: (i, t) => `Row ${i}: “${t}” could be a single number with a decimal comma or a pair. Separate the two values as in the other rows.`,
    commaPairs: (t, r) => `A comma without a space was read as a column separator: “${t}” means ${r[0]} and ${r[1]}. If it is a decimal comma, the second column is missing.`,
    thousands: 'The comma was read as a decimal separator (1,250 means 1.25). If it separates thousands, delete it.',
    more: n => `Further notes of the same kind: ${n}.`,
    fewPoints: n => `At least ${n === 4 ? 'four' : 'three'} points are needed; otherwise their scatter cannot be estimated.`,
    fewInterp: n => n === 2 ? 'Linear interpolation needs at least two points.' : 'Spline interpolation needs at least three points. With two, choose the linear method.',
    manyPoints: 'The table can have at most 200 points.',
    repeatedX: 'For interpolation, each x value must appear only once.',
    sameX: 'All x values are equal, so the slope is not defined.',
    threeX: 'A parabola needs at least three different x values.',
    sameY: 'All y values are equal, so there is no dependence to study.',
    fewValues: 'A histogram needs at least five values.',
    sameValues: 'All values are equal. The standard deviation is zero, so no distribution can be built.',
    mixedCommas: 'The comma seems to be used both as a decimal separator and between values. Separate the values with spaces or semicolons.',
    notNumber: t => `“${t}” is not a number.`,
    skipped: t => `The text “${t}” at the beginning was ignored.`,
    csv: 'The comma was read everywhere as a separator between values, not as a decimal comma.',
    twoInList: 'Every row has two values. If the data are a table of values and frequencies, delete them, change “Data format” and paste them again.',
    longList: n => `The list can have at most ${n} values. For more, use a table of values and frequencies.`,
    badFrequency: 'The frequencies in the second column must be whole numbers, zero or greater.',
    manyRows: 'The frequency table can have at most 300 rows.',
    manyMeasurements: 'The total number of measurements can be at most 100,000.',
    cluster: 'The x values are too tightly grouped: in practice there are only two different values, and a parabola needs at least three. Add points further apart.',
    badStep: 'Not all values fit this step. Leave the box empty to have the step estimated from the data.',
    badWidth: (r, h, guessed) => `The reading step is ${r}${guessed ? ' (estimated from the data)' : ''}, so the bin width must be a multiple of it, for example ${h}. Otherwise some bins would cover more possible values than others.`,
    manyBins: 'The bin width is too small: there would be more than 300 bins.',
    tinyU: 'The uncertainty is smaller than the precision of the calculations. Check the value or enter 0.',
    farA: 'The x values are so far from zero that A cannot be calculated. Subtract a reference value from x, for example the first one.',
    numeric: 'The result exceeds the precision of the calculations. Use more suitable units.',
    empty: 'Paste or type your data into the table.',
    uncertainty: name => `The uncertainty of ${name} must be a positive number or zero.`,
    width: h => `The bin width must be a positive number, for example ${h}.`,
    step: 'The reading step must be a positive number. Leave the box empty to have it estimated from the data.',
    poissonCounts: 'The Poisson distribution describes counts: all values must be whole and non-negative. Choose Gauss for continuous quantities.',
    poissonWide: 'The values are too widely spread to plot a Poisson distribution. Choose Gauss.',
    logY: 'The logarithm requires strictly positive y values.',
    powX: 'A power law requires strictly positive x values.',
    x0missing: (a, b) => `Enter the x value at which you want y, between ${a} and ${b}.`,
    x0outside: (a, b) => `The x value must be between ${a} and ${b}. Outside the measured range this would be extrapolation.`
  };

  const formulas = {
    linie: { panta: 'the slope itself', minus: '−slope (internal resistance)', pendul: '4π² / slope (pendulum)' },
    parabola: { a: 'coefficient a', dublu: '2a (acceleration)' },
    exp: { minus: '−slope (attenuation coefficient, decay rate)', plus: 'slope (growth rate)', tau: '−1 / slope (time constant)', half: '−ln 2 / slope (half-life, half-thickness)' },
    pow: { panta: 'slope (the exponent)' }
  };
  const symbols = { acc: 'acceleration', a: 'coefficient a' };
  const labels = { slope: 'slope', intercept: 'intercept', mean: 'mean', deviation: 'standard deviation', ratio: 's^2/mean', residuals: 'Residuals', frequency: 'Frequency', result: 'result' };

  const code = {
    names: { panta: 'slope', panta0: 'slope0', u_panta: 'u_slope', ordonata: 'intercept', u_ordonata: 'u_intercept', reziduuri: 'residuals', rezultat: 'result', u_rezultat: 'u_result',
      x_dreapta: 'x_line', y_dreapta: 'y_line', x_curba: 'x_curve', y_curba: 'y_curve', curba: 'curve', ordine: 'order', metoda: 'method', culoare: 'data_color', puncte: 'pts',
      valori: 'vals', aparitii: 'freqs', pas: 'step', inceput: 'start', limite: 'edges', frecvente: 'counts', centre: 'centres', media: 'avg', u_media: 'u_avg', raport: 'ratio', u_raport: 'u_ratio',
      parametri: 'n_params', asteptate: 'expected', ast: 'pred' },
    comments: {
      'simbolurile pe care consola nu le poate scrie apar ca ?': 'symbols the console cannot write appear as ?', 'de cate ori apare fiecare': 'how many times each one occurs',
      'latimea unui interval, multiplu al pasului': 'bin width, a multiple of the step', 'cea mai mica diferenta posibila intre valori': 'smallest possible difference between values',
      'incertitudinea lui x': 'uncertainty of x', 'incertitudinea lui y': 'uncertainty of y', 'punctul in care cautam valoarea': 'the point at which we want the value',
      'prima estimare a pantei': 'first estimate of the slope', 'incertitudinea fiecarui punct, apoi ponderile': 'uncertainty of each point, then the weights',
      'valorile sunt departe de zero, deci le raportam la medie': 'the values are far from zero, so we measure them from the mean', 'prima estimare': 'first estimate',
      'panta in fiecare punct': 'slope at each point', 'incertitudinea fiecarui punct': 'uncertainty of each point', 'inapoi de la x - xm la x': 'back from x - xm to x',
      'probabilitatea pana la fiecare limita': 'probability up to each edge', 'frecventa asteptata in fiecare interval': 'expected frequency in each bin',
      'probabilitatea pana la fiecare limita, apoi frecventa asteptata': 'probability up to each edge, then the expected frequency',
      'intervalele de la capete includ si cozile': 'the end bins also include the tails', 'grupul are destule evenimente, incepe altul': 'the group has enough events, start another',
      'restul trece la grupul anterior': 'the remainder joins the previous group', conturul: 'outline', 'cate 30 de puncte intre doua masuratori vecine': '30 points between neighbouring measurements',
      'segmente drepte intre puncte vecine': 'straight segments between neighbouring points', 'fiecare ecuatie se imparte la u': 'each equation is divided by u', 'loc pentru legenda': 'room for the legend' },
    png: 'graph.png', png2: 'residuals.png',
    text: { positive: 'The logarithm requires strictly positive values.', zeroSlope: 'The slope is zero: the quantity cannot be calculated.', outside: 'Warning: x0 is outside the measured range.',
      data: 'Experimental data', mean: 'mean', spline: 'Spline interpolation', linear: 'Linear interpolation', interpolated: 'Interpolated value' },
    heads: { start: 'Setup', data: 'Measured data', fit: 'Regression line', unc: 'Uncertainties', result: 'Physical quantity', print: 'Printing the results', plot: 'Graph',
      style: 'Labels, appearance and saving', resid: 'Residual plot', save: 'Showing the graphs', test: 'Chi-squared test', func: 'Function for the chi-squared test',
      'parabola.fit': 'Regression parabola', 'log.fit': 'Regression after taking logarithms', 'interp.fit': 'Sorting the points', 'interp.result': 'Interpolated value',
      'hist.fit': 'Bins and frequencies', 'hist.unc': 'Mean and spread', 'hist.result': 'Theoretical distribution' },
    files: { linie: 'linear_regression', parabola: 'parabola_fit', log: 'logarithmic_fit', interp: 'interpolation', hist: 'histogram_fit' },
    simulated: 'Simulated data, not real measurements'
  };

  const examples = {
    pendulum: { name: 'Simple pendulum', context: 'The table gives the period squared, T², after ten oscillations were timed and averaged. The slope of T² against length gives g.' },
    ohm: { name: 'Ohm’s law', context: 'Find the resistance of a conductor from current and voltage measurements.' },
    source: { name: 'Real voltage source', context: 'The terminal voltage is measured as a function of current. The descending characteristic gives the electromotive force and the internal resistance.' },
    hooke: { name: 'Hooke’s law', context: 'The elongation of a spring is measured for several forces. The slope of force against elongation is the spring constant.' },
    cart: { name: 'Uniformly accelerated motion', context: 'The position of a cart on an inclined plane at different moments.' },
    gamma: { name: 'Gamma-ray attenuation', context: 'The count rate, after subtracting the background, for different absorber thicknesses. The simulation assumes the same uncertainty for all rates; in real measurements it is calculated from the raw number of counts.' },
    cooling: { name: 'Cooling of a body', context: 'The measured quantity is the excess temperature above the surroundings, ΔT, which decreases exponentially.' },
    power: { name: 'Distance law', context: 'The irradiance from a small source, measured at different distances. The log–log graph gives the exponent.' },
    thermistor: { name: 'Thermistor calibration', title: 'Thermistor calibration curve', context: 'The resistance of a thermistor at several temperatures, calculated without random errors. The exact value at 25 °C is 10 kΩ.' },
    rutherford: { name: 'Alpha particles, Rutherford and Geiger', title: 'Counting alpha particles (1910)', xs: 'Particles in one interval', ys: 'Number of intervals',
      origin: 'Real data: Rutherford and Geiger, Phil. Mag. 20, 698 (1910)',
      context: 'Scintillations produced by the alpha particles from a polonium source, counted in 2608 intervals of 7.5 s each. The authors name missed scintillations as the main source of error.',
      source: 'E. Rutherford, H. Geiger, H. Bateman, Philosophical Magazine 20 (1910), pp. 698–707, table on p. 701' },
    michelson: { name: 'Speed of light, Michelson', title: 'Speed of light, Michelson (1879)', xs: 'c − 299,000', ys: 'Frequency',
      origin: 'Real data: A. A. Michelson, speed of light in air (1879)',
      context: 'One hundred determinations of the speed of light in air, from 1879, with 299,000 km/s subtracted. On this scale, the reference value used by Stigler is 734.5 km/s. The mean exceeds it by 118 km/s, although its statistical uncertainty is only 8 km/s: the histogram does not reveal systematic errors. The five series of 20 values (the rows of the table) have means of 909, 856, 845, 820.5 and 831.5 km/s, so they are not perfectly comparable either.',
      source: 'A. A. Michelson, Astronomical Papers 1 (1882), pp. 109–145, from S. M. Stigler, The Annals of Statistics 5 (1977), pp. 1055–1098, Table 6' }
  };

  const purpose = {
    linie: 'For two linearly related quantities. The slope of the line usually gives the physical quantity.',
    parabola: 'For a second-degree dependence, y = ax² + bx + c.',
    log: 'For laws that become straight lines after taking logarithms: attenuation, decay, cooling, power laws.',
    interp: 'For reading a value between the points of a calibration curve. It does not establish a law or give a slope.',
    hist: 'For the same quantity measured many times: pulse counts or repeated measurements.'
  };

  const POISSON_UNC = { t: 'Mean and spread', all: ['The standard deviation s describes the spread of a single measurement. The mean has two uncertainties here: <code>u_avg</code> = s/√N comes from the observed spread, while <code>u_lambda</code> = √(mean/N) is valid only if the data are Poisson. For a Poisson distribution the variance s² equals the mean, so their ratio must be close to 1.', 'The uncertainty of the ratio, √(2/(N−1)), is approximate and assumes independent counts. If the ratio differs from 1 by much more than this, use <code>u_avg</code>, not <code>u_lambda</code>. Possible causes are an unstable source or detector dead time.'] };
  const P_VALUE = 'The p-value answers the question: if the assumed distribution is correct, how often does a deviation at least this large occur? Here p is approximate, because the mean and s are calculated from the same data: a correct Gaussian distribution gives p below 0.05 in about 6–8% of cases, not 5%. Do not draw firm conclusions close to the threshold. A large value does not prove the distribution; it only shows that the data do not contradict it.';
  const PARABOLA_TIP = 'Do not raise the degree just to bring the curve closer to the points: you would be fitting the measurement errors, not the physical law.';
  const LIST_U = { python: 'If each point has a different uncertainty, write an array with as many values as there are points: <code>uy = np.array([0.04, 0.05, …])</code>.', matlab: 'If each point has a different uncertainty, write a row vector with as many values as there are points: <code>uy = [0.04, 0.05, …];</code>.' };
  const both = f => ({ python: f('python'), matlab: f('matlab') });
  const explain = {
    start: { t: 'Setup',
      python: ['Loads the libraries: NumPy for calculations, Matplotlib for graphs and, for some recipes, functions from SciPy. The short names <code>np</code> and <code>plt</code> are conventions used almost everywhere.', 'If <code>ModuleNotFoundError</code> appears, install the libraries with the command below the program, typed in a terminal, not in Python. Then run it again.'],
      matlab: ['Deletes all variables from the workspace, closes the figures and clears the command window, so that the results do not depend on what you ran before.', 'If you still need any variables or graphs, save them before pressing Run or delete this line.'] },
    data: { t: 'Measured data', all: ['The x and y values are stored in two arrays of equal length. Each x value corresponds to the y value in the same position.', 'Replace the numbers with your own. The program uses a point as the decimal separator: <code>0.21</code>, not <code>0,21</code>. If you change the unit, change the values too: the label does not convert them.'] },
    'interp.data': { t: 'Measured data', all: ['The calibration points are stored in two arrays of equal length, and <code>x0</code> is the x value at which you want y.', 'For the inverse reading, for example the temperature T that corresponds to a resistance R, put R in the x column and T in the y column.'] },
    'hist.data': { t: 'Measured data', all: ['The measured values are stored in a single array, in any order. If you entered a frequency table, the array is obtained by repeating each value as many times as it occurred. The variable <code>h</code> is the width of a bin (of one bar), and <code>step</code> is the smallest possible difference between two readings.', 'The step is estimated from the digits used. If the instrument has a different resolution, enter it under “Reading step”. Try several widths, but only multiples of the step: for readings in steps of 0.01, for example 0.02, 0.03 or 0.05. Otherwise some bins would cover more possible values than others and false peaks would appear.'] },
    fit: { t: 'Regression line', all: ['<code>polyfit</code> finds the line for which the sum of the squared vertical deviations is smallest. The digit 1 is the degree of the polynomial. The line passes <em>among</em> the points, not through each one: this is regression, not interpolation.', 'If the points deviate systematically from the line, first check the instrument and the measurement conditions. If these are in order, the law may not be linear: try the parabola recipe or the one with logarithmic axes.'] },
    'fit.w': { t: 'Weighted regression', ...both(l => ['Each point has the weight 1/u², so the more precise points count more. If you also entered the uncertainty of x, it is transferred to y by multiplying it by a first estimate of the slope. The procedure is approximate and assumes independent errors. When all points have the same uncertainties, the weights are equal: the slope stays the same and only its uncertainty changes.', LIST_U[l] + ' If the uncertainty of x is large compared with the distances between points, a special method is needed, for example Deming regression.']) },
    'parabola.fit': { t: 'Regression parabola',
      python: ['Degree 2 asks for a parabola. The coefficients come in the order a, b, c, starting with the highest power. With <code>cov=True</code> you also get the covariance matrix, from which the uncertainties are obtained.', PARABOLA_TIP],
      matlab: ['Degree 2 asks for a parabola. The coefficients come in the order a, b, c, starting with the highest power. The structure <code>S</code> contains what is needed for the covariance matrix, from which the uncertainties are obtained.', PARABOLA_TIP] },
    'parabola.fit.w': { t: 'Weighted parabola', ...both(l => ['The deviation of each point is divided by its uncertainty, so the more precise points count more. If you also entered the uncertainty of x, it is transferred to y through the slope of the parabola, 2ax + b, which differs from point to point.', LIST_U[l]]) },
    'log.fit': { t: 'Regression after taking logarithms',
      exp: ['From y = A·exp(b·x) it follows that ln y = ln A + b·x, a straight line. The regression is done on ln y, the slope is b, and A = exp(intercept).', 'In both languages <code>log</code> is the <em>natural</em> logarithm. Do not replace it with <code>log10</code> only here: you would also have to change the slope (multiplied by ln 10), A (10 to the power of the intercept) and the plotted curve.'],
      pow: ['From y = A·xⁿ it follows that ln y = ln A + n·ln x, a straight line in log–log coordinates. The slope is the exponent n itself.', 'In both languages <code>log</code> is the <em>natural</em> logarithm. With <code>log10</code> in both lines the exponent stays the same, but you would have to change A (10 to the power of the intercept) and the plotted curve.'] },
    'log.fit.w': { t: 'Weighted regression after taking logarithms',
      exp: ['The regression is done on ln y, and the uncertainty of a point becomes u(ln y) ≈ uy/y, a good approximation as long as uy is much smaller than y. Points with small y therefore get a small weight. The uncertainty of x is added through the slope.', 'Check the value of <code>uy</code>. If y is a <em>raw</em> number of counts, its uncertainty is √y. If y is a rate from which the background was subtracted, u² = N/t² + N_b/t_b², where N and N_b are the raw numbers of counts for the sample and the background. When the uncertainty differs from point to point, write an array with as many values as there are points.'],
      pow: ['The regression relates ln y to ln x, and the uncertainties become relative: uy/y and ux/x. The second is transferred to y by multiplying it by the slope. The approximation is good as long as the uncertainties are much smaller than the values.', 'If your uncertainties are percentages, write the corresponding fraction instead of the ratio of <code>uy</code> to <code>y</code>: for 2%, <code>0.02</code>.'] },
    'interp.fit': { t: 'Sorting the points', all: ['Interpolation requires increasing x values. The points are sorted by x and y is rearranged in the same way, so that the pairs are not mixed up.', 'Do not sort x and y separately: you would break the pairs without any error being reported.'] },
    'hist.fit': { t: 'Bins and frequencies', ...both(l => ['The range of values is divided into bins of width h, then the measurements falling in each one are counted. The edges are placed halfway between two possible values (for example 6.5 for whole numbers or 1.255 for readings in steps of 0.01), so that no value falls on an edge.',
      `As a check, add <code>${l === 'python' ? 'print(np.sum(counts), len(x))' : 'disp([sum(counts) numel(x)])'}</code> at the end of the block. The two numbers must be equal.`]) },
    unc: { t: 'Uncertainties', all: ['The residuals show how far each point is from the line. Their scatter gives the standard uncertainty of the slope and of the intercept. We divide by n − 2 because two parameters have already been determined from the data.', 'The uncertainties you entered appear on the graph, but enter the calculation only if you tick weighted regression. With only three or four points, the scatter is estimated roughly. An R² close to 1 does not by itself prove that the model is correct: look at the residuals too.'] },
    'unc.w': { t: 'Uncertainties', all: ['The uncertainties of the results now come from the uncertainties you entered, not from the scatter of the points. The quantity <code>chi2</code> compares the two: χ² = Σ(r/u)², where r is the residual of a point and u its uncertainty.', 'If the uncertainties are correct and the errors independent, <code>chi2</code> is close to <code>nu</code>, the number of degrees of freedom, with a spread of about √(2·nu). A much larger value indicates underestimated uncertainties or an unsuitable model. A much smaller one may mean overestimated uncertainties, correlated errors or processed values. With one or two degrees of freedom, the comparison says little.'] },
    'parabola.unc': { t: 'Uncertainties', all: ['The diagonal of the covariance matrix holds the squares of the standard uncertainties of the coefficients. They are estimated from the scatter of the points around the parabola.', 'The uncertainties you entered are used only if you tick weighted regression. If the uncertainty of a is comparable to a, the data do not justify a parabola.'] },
    'log.unc': { t: 'Uncertainties', all: ['The calculation is the same as for a straight line, applied to the logarithms. R² also refers to the logarithms.', 'All points have the same weight in ln y here. If the small values are much less precise, as happens with low counts, they influence the result too much. In that case tick weighted regression.'] },
    'hist.unc': { t: 'Mean and spread', all: ['The standard deviation s describes the spread of a single measurement. If the measurements are independent and made under the same conditions, the uncertainty of the mean is √N times smaller, because random errors partly cancel out.', 'More measurements reduce the uncertainty of the mean, but not s. Systematic errors, for example a stopwatch with an offset, are not reduced this way either.'] },
    'hist.unc.p': POISSON_UNC, 'hist.unc.g.p': POISSON_UNC,
    result: { t: 'Physical quantity', all: ['The quantity you want is calculated from the fit coefficients, and its uncertainty from the uncertainty of the coefficient used.', 'For another experiment, change the formula and the uncertainty together. If the result is k·slope, its uncertainty is |k|·u_slope. If you use several coefficients, the covariance between them matters too.'] },
    'result.rel': { t: 'Physical quantity', all: ['The quantity is obtained by dividing by the slope, so its <em>relative</em> uncertainty equals that of the slope. A zero slope cannot be inverted: the program checks this before calculating.', 'The uncertainty formula is a good approximation only when the uncertainty of the slope is much smaller than the slope. If you change only the constant in the formula, the uncertainty updates by itself.'] },
    'interp.result': { t: 'Interpolated value',
      spline: ['The spline curve joins the points with smoothly connected third-degree polynomials; with three points it reduces to a parabola. It is suitable when the quantity varies smoothly and the points are precise.', 'The program does not calculate the uncertainty of y0. It depends on the uncertainties of the points, on the position of x0 and on how well the curve describes the real variation. The difference from linear interpolation shows how much the method matters, but it is not an uncertainty. Do not use the curve outside the measured range.'],
      linear: ['A linear variation is assumed between two neighbouring points. This is the method used when reading tables.', 'The program does not calculate the uncertainty of y0. Halfway between two points with independent and equal errors u, it is u/√2; the deviation of the real curve from the straight line is added to it. Outside the measured range, <code>np.interp</code> returns the end value, while <code>interp1</code> returns <code>NaN</code>.'] },
    'hist.result.g': { t: 'Gaussian distribution', all: ['The curve uses the mean and the standard deviation calculated from the data, so no separate fit is needed. The probability density is multiplied by N·h so that it can be compared with the frequencies.', 'The direct comparison with the height of the bars is good only if h is smaller than s. If the histogram is visibly asymmetric or has two peaks, the mean and s are no longer enough to describe it.'] },
    'hist.result.p': { t: 'Poisson distribution', all: ['The distribution has a single parameter, the mean lambda, calculated from the data. The function <code>gammaincc</code> (<code>gammainc</code> in MATLAB) gives the probability of counting at most k events. The difference between two edges, multiplied by N, is the expected frequency in that bin.', 'Poisson describes raw counts made in equal time intervals: whole values, with no background subtracted and no division by time. When the mean exceeds about 20, it is well approximated by a Gaussian distribution with s = √mean.'] },
    'hist.result.g.p': { t: 'Gaussian and Poisson distributions', all: ['The Gaussian uses the mean and the standard deviation from the data, while Poisson uses only the mean. The Gaussian curve is the density multiplied by N·h, and the Poisson points are the expected frequencies in each bin.', 'Compare the widths: for Poisson the spread is necessarily √mean, whereas for the Gaussian it is the measured one. When the mean exceeds about 20 and the data are Poisson, the two almost coincide.'] },
    test: { t: 'The χ² test',
      python: ['It compares the measured frequencies O with the expected ones E: χ² = Σ(O − E)²/E. Neighbouring bins with fewer than 5 expected events are grouped, otherwise the test is not reliable. The number of degrees of freedom is the number of groups minus 1, minus the number of parameters calculated from the data: one for Poisson, two for Gauss.', P_VALUE],
      matlab: ['It compares the measured frequencies O with the expected ones E: χ² = Σ(O − E)²/E. The calculation is done by the function <code>test_chi2</code>, written at the end of the program. The last argument is the number of parameters calculated from the data: one for Poisson, two for Gauss.', P_VALUE] },
    func: { t: 'Function for the χ² test', all: ['It groups neighbouring bins until each group has at least 5 expected events, then calculates χ², the number of degrees of freedom and the p-value. <code>gammainc</code> is part of MATLAB itself, so you do not need a toolbox.', 'Keep the function at the end of the file: in versions older than R2024a, this is the only place allowed in a script.'] },
    print: { t: 'Printing the results', all: ['The code <code>.6g</code> means six significant figures and <code>.2g</code> means two. Trailing zeros are not shown: 9.800 appears as 9.8.', 'In your report, round the result to the same decimal place as its uncertainty, as in the line below the graph.'] },
    'interp.print': { t: 'Printing the result', all: ['The code <code>.6g</code> means at most six significant figures, while <code>.12g</code> keeps all the digits of x0.', 'Not all the digits shown are physically meaningful. In your report, keep as many decimals as the calibration points have.'] },
    'hist.print': { t: 'Printing the results', all: ['The code <code>.6g</code> means six significant figures; the uncertainties have two, p has three and χ² four. Trailing zeros are not shown.', 'In your report, round the mean to the same decimal place as its uncertainty, as in the line below the graph.'] },
    'log.print': { t: 'Printing the results',
      exp: ['The code <code>.6g</code> means six significant figures and <code>.2g</code> means two. Trailing zeros are not shown: 9.800 appears as 9.8.', 'In your report, round the result to the same decimal place as its uncertainty, as in the line below the graph.'],
      pow: ['The code <code>.6g</code> means six significant figures and <code>.2g</code> means two. The unit of A is not shown because it depends on the exponent: it is the unit of y divided by the unit of x to the power n.', 'In your report, round the exponent to the same decimal place as its uncertainty and compare it with the theoretical value.'] },
    plot: { t: 'Graph', all: ['The data are drawn as separate points and the model as a continuous line. The line is drawn only over the measured range.', 'Replace <code>"o"</code> with <code>"s"</code> for squares or <code>"^"</code> for triangles. MATLAB uses single quotes.'] },
    'interp.plot': { t: 'Graph', all: ['The measured points and the interpolation curve, which passes through each of them. The black diamond is the value you want.', 'Look at the curve between the points: if it has ripples that the data do not justify, choose linear interpolation or measure more points.'] },
    'log.plot': { t: 'Graph',
      exp: ['The graph shows the measured values, not their logarithms. The logarithmic y axis turns the exponential into a straight line.', 'Delete the line containing <code>log</code> at the end of the block to see the curve on linear axes.'],
      pow: ['The graph shows the measured values, not their logarithms. When both axes are logarithmic, a power law becomes a straight line.', 'Delete the two lines containing <code>log</code> at the end of the block to see the curve on linear axes.'] },
    'log.plot.lin': { t: 'Graph', all: ['The graph shows the measured values and the curve obtained from the logarithmic regression, on linear axes.', 'Tick “Use logarithmic axes” to see whether the points fall on a straight line. It is the simplest check of the law.'] },
    'hist.plot': { t: 'Graph', all: ['The bars touch because the bins are adjacent. If you choose the uncertainty bars, they have length √n, a suitable estimate when the frequency n is small compared with the total.', 'If one bin holds a large share of the N measurements, its bar is too long: the uncertainty is √(n(1 − n/N)). An empty bin has no uncertainty bar, but this does not mean that its frequency is exactly zero. The number <code>0.5</code> sets the transparency of the bars.'] },
    style: { t: 'Labels, appearance and saving', all: ['Each axis needs the symbol of the quantity and its unit, if it has one. The graph is saved as <code>graph.png</code> in the working folder at 300 dpi, enough for a printed report. The file is overwritten at each run.', 'The limits of an axis are set with <code>ax.set_xlim(0, 1)</code> in Python or <code>xlim([0 1])</code> in MATLAB. On a logarithmic axis both limits must be positive.'] },
    resid: { t: 'Residual plot', all: ['A residual is the difference between the measured value and the one given by the model. If the model is suitable, the points are scattered at random on both sides of the zero line.', 'Look for a regular pattern: an arc suggests that the law is not the assumed one, while a single very distant point may be a reading mistake. The graph is saved as <code>residuals.png</code> and overwritten at each run.'] },
    'log.resid': { t: 'Residual plot', all: ['The residuals are calculated for ln y, because that is where the regression was done. A residual of 0.02 means a deviation of about 2% in y.', 'If the residuals grow towards small values of y, those values are less precise. Use weighted regression. The graph is saved as <code>residuals.png</code>.'] },
    save: { t: 'Showing the graphs', all: ['<code>plt.show()</code> opens the graph windows, and the program waits until you close them. In a notebook, the graphs appear directly below the cell.', 'Keep this line last: anything written after it runs only once the windows are closed.'] }
  };

  const quiz = {
    linie: [
      { q: 'Find the mistake. For the pendulum, the program runs but g comes out far too large. Why?', code: { python: 'slope, intercept = np.polyfit(y, x, 1)', matlab: 'p = polyfit(y, x, 1);' },
        a: ['x and y are swapped', 'The degree must be 2', 'There are too few points'], ok: 0,
        e: 'The first argument is the independent variable, x. Swapped, they give the slope of l against T², and the computer reports nothing.' },
      { q: 'You entered the period T in the y column, not T². Which line do you add before the regression?', a: { python: ['y = y**2', 'y = y^2', 'y = 2*y'], matlab: ['y = y.^2;', 'y = y^2;', 'y = 2*y;'] }, ok: 0,
        e: { python: 'In Python powers are written **. The sign ^ is a bitwise operation, which does not exist for decimal numbers, so an error appears. Change the axis label too, and the uncertainty becomes u(T²) = 2T·u(T).', matlab: 'The dot in .^ squares each element. Without it, MATLAB attempts a matrix power and reports an error. Change the axis label too, and the uncertainty becomes u(T²) = 2T·u(T).' } },
      { q: 'Where do you take the slope from to calculate g?', a: ['From the first and last measured points', 'From a spline curve through all the points', 'From the regression line'], ok: 2,
        e: 'Regression uses all the measurements and reduces the effect of random errors. A spline curve passes through every point, so it follows the errors too.' }
    ],
    parabola: [
      { q: 'For s = s₀ + v₀t + (acc/2)·t², how do you get the acceleration from the coefficient a of t²?', a: ['acc = a', 'acc = 2a', 'acc = a/2'], ok: 1, e: 'The coefficient of t² is half the acceleration.' },
      { q: 'A ninth-degree polynomial passes exactly through all 10 points. Is it a better model?', a: ['Yes, the residuals are zero', 'No, it follows the measurement errors too'], ok: 1, e: 'Through any ten points with different x values there passes a polynomial of degree nine at most. A perfect match therefore checks nothing.' }
    ],
    log: [
      { q: 'You want the attenuation coefficient μ from n = n₀·exp(−μd). Which line is correct?', a: { python: ['Y = np.log(y)', 'Y = np.log10(y)', 'Y = np.exp(y)'], matlab: ['Y = log(y);', 'Y = log10(y);', 'Y = exp(y);'] }, ok: 0, e: 'With the natural logarithm, the slope is −μ itself. With log10 it would still have to be multiplied by ln 10.' },
      { q: 'After subtracting the background, a rate came out as −3 ± 10. What do you do?', a: ['I delete the point and keep the rest', 'I stop the series at a thickness chosen beforehand, before the signal is lost in the background'], ok: 1, e: 'The logarithm of a negative value is not a real number. Here the value is compatible with zero, because its uncertainty is larger than 3; a result of −3 ± 0.1 would instead point to a wrong background. If you delete only the negative values, you keep those that are too large and the slope comes out wrong. Choose the end of the series by a criterion set beforehand, or fit an exponential plus background directly.' },
      { q: 'All points have the same uncertainty uy. After taking logarithms, which point is the least precise?', a: ['The one with large y', 'The one with small y', 'They are all the same'], ok: 1, e: 'u(ln y) ≈ uy/y, so it grows as y decreases. This is why weighted regression gives small values a smaller weight.' }
    ],
    interp: [
      { q: 'Your points have visible measurement errors and you are looking for a physical law. What do you choose?', a: ['Spline interpolation', 'Regression'], ok: 1, e: 'The spline curve passes through every point, and so through the errors too. For a law, use regression.' },
      { q: 'The thermistor was calibrated between 0 and 60 °C. Can you read the resistance at 90 °C from the same curve?', a: ['Yes, the curve can be extended', 'No, that would be extrapolation'], ok: 1, e: 'Outside the measured range nothing constrains the curve any more, and the error can grow very quickly.' }
    ],
    hist: [
      { q: 'You recorded 100 pulses in one minute. What is the statistical uncertainty of the count?', a: ['1', '10', '100'], ok: 1, e: 'For Poisson counts, the uncertainty is estimated as √n = √100 = 10, that is, 10%. The rule applies to the raw number of pulses, not to the rate or to the result after subtracting the background.' },
      { q: 'You repeat the measurement 400 times instead of 100, under the same conditions. How do s and the uncertainty of the mean change?', a: ['Both are halved', 's stays roughly the same and the uncertainty of the mean is halved', 'Both stay the same'], ok: 1, e: 'The standard deviation s describes a single measurement. The uncertainty of the mean is s/√N if the measurements are independent.' },
      { q: 'The χ² test for Poisson gives p = 0.40. What can you say?', a: ['The data certainly follow a Poisson distribution', 'The data are compatible with a Poisson distribution', 'The probability that the distribution is Poisson is 40%'], ok: 1, e: 'The test can reject a distribution, but it cannot prove one. The p-value refers to random deviations, not to the probability of the hypothesis.' },
      { q: 'Which distribution usually suits a time measured by hand 80 times?', a: ['Poisson', 'Gauss'], ok: 1, e: 'Time is a continuous quantity affected by many small, independent errors, so the Gaussian distribution is usually a good approximation. Poisson describes counts.' }
    ]
  };

  const ui = {
    real: 'Real data', simulated: 'Simulated data', source: 'Source', forReport: 'For your report', meanOf: s => `mean of ${s}`,
    renamed: 'You changed a unit or an uncertainty, but the values are still those of the example: changing the unit does not convert them.',
    leftovers: list => `The data are yours, but some entries are left over from the example: ${list}. Check that they fit.`,
    left: { title: 'title', symbols: 'symbols', units: 'units', uncertainties: 'uncertainties', formula: 'formula for the quantity' },
    shared: 'Your table is carried over to the other fitting recipes and to interpolation. It is kept only while this page stays open.',
    undo: 'Undo replacement', recover: 'Recover previous table',
    ysHist: 'Label of the y axis', ys: 'Quantity y',
    table: 'Table: x and y, one pair per row (you can paste from Excel)', tableFreq: 'Table: the value and how many times it occurred, one pair per row', tableList: 'List of measured values, separated by spaces or on separate rows',
    readRows: (r, n) => `${n_(r, 'row')}, ${n_(n, 'measurement')} in total`, readValues: (n, a) => `${n_(n, 'value')}, the first being ${a}`, readPairs: (n, a) => `${n_(n, 'pair')}, the first being ${a}`, read: t => `Read ${t}.`,
    stale: 'The data you entered contain an error. The graph and the program are those from before it.',
    weightedOff: 'Weighted regression is not applied: it needs a non-zero uncertainty of y or x.', weightedOffParabola: 'Weighted regression is not applied: for a parabola it needs the uncertainty of y.', weightedZero: 'Weighted regression is not applied: some points would have zero uncertainty. Enter the uncertainty of y.',
    estimated: r => `estimated: ${r}`,
    aboutHist: (n, k) => `Histogram of ${n_(n, 'value')} in ${n_(k, 'bin')}`, aboutPoints: n => `Graph with ${n_(n, 'point')}`,
    aboutAxis: (name, label, a, b) => `${name} axis: ${label}, from ${a} to ${b}.`, aboutMost: (label, n) => `y axis: ${label}, at most ${n}.`, bothLog: 'Both axes are logarithmic.', yLog: 'The y axis is logarithmic.',
    aboutResiduals: (n, r) => `Residual plot for ${n_(n, 'point')}. Largest residual, in magnitude: ${r}. All values are in the table below the graph.`,
    model: 'model', residual: 'residual', interval: 'bin', counted: 'frequency', expected: 'expected frequency', to: 'to',
    exact: 'The points lie exactly on the curve. Instead of zero, the program may show very small numbers, of the order of 10⁻¹⁵, which come from rounding.',
    emf: b => `The intercept is the voltage at zero current, that is, the electromotive force: ${b}.`,
    throughZero: b => `The intercept, ${b}, is compatible with zero.`,
    notZero: b => `The intercept, ${b}, differs from zero by more than two uncertainties. If the law requires a line through the origin, look for a systematic error, for example an instrument that was not zeroed.`,
    chi: (x, n) => `Weighted regression: χ² = ${x} for ${degrees(n)}.`,
    chiBig: 'The deviations are larger than the entered uncertainties allow: either these are underestimated or the model is not suitable.',
    chiSmall: 'The deviations are unusually small compared with the entered uncertainties. These may be overestimated, and the errors may be correlated.', chiGood: 'The deviations agree with the entered uncertainties.', chiFew: 'There are too few points to check the uncertainties.',
    weightedWould: (a, b) => `Here the uncertainty comes only from the scatter of the points. With the entered uncertainties and weighted regression, the uncertainty of the slope would be ${a} instead of ${b}.`,
    chiTest: (x, n, p) => `χ² = ${x} for ${degrees(n)}, p ≈ ${p}`,
    impossible: name => `The χ² test for ${name} cannot be done: after grouping the bins with fewer than 5 expected events, too few groups remain. More measurements are needed; if you already have many, try narrower bins.`,
    spread: (r, u, level) => `Poisson, spread: the variance divided by the mean is ${r} ± ${u}, ${['compatible with', 'borderline compared with', 'different from'][level]} the theoretical value 1.`,
    shape: t => `Poisson, shape: ${t}.`,
    poissonGood: 'The data are compatible with a Poisson distribution.', poissonBad: 'The data do not fit a Poisson distribution. Use the mean with the uncertainty s/√N.',
    poissonSpread: 'The shape is acceptable, but the spread is not. The ratio of variance to mean is more sensitive to a wrong spread, so the Poisson distribution is not suitable.',
    poissonShape: 'The spread is as expected, but the shape is not. Look for isolated values or two peaks on the graph.',
    poissonEdge: 'The result is borderline. More measurements could show whether the distribution is Poisson.',
    gauss: ['The data are compatible with a Gaussian distribution.', 'The result is borderline and the test is approximate: it neither confirms nor rules out a Gaussian distribution.', 'The data fit a Gaussian distribution poorly.'],
    fewValues: n => `With only ${n_(n, 'value')}, the test detects only large deviations.`,
    tooGood: 'Such good agreement is unusual. Check that the measurements are independent.',
    otherMethod: (spline, y) => `With ${spline ? 'linear' : 'spline'} interpolation you would get ${y}. The difference shows how much the method matters, but it is not an uncertainty. The program does not calculate the uncertainty of the interpolated value.`,
    zeroSlope: 'The slope is zero, so the quantity obtained by dividing by the slope cannot be calculated. Instead of a zero slope, the program may show a very small number caused by rounding.',
    wideSlope: 'The slope is compatible with zero, so the quantity obtained by dividing by the slope is practically undetermined. Do not include it in your report.',
    signs: { minus: 'The slope is positive, so the internal resistance would come out negative. Check the signs and the order of the columns.', pendul: 'The slope is negative, so the pendulum formula makes no sense for these data.',
      grows: 'The slope is positive: the data grow exponentially. Under “Quantity sought”, choose “slope (growth rate)”.', falls: 'The slope is negative: the data decrease exponentially. Under “Quantity sought”, choose a formula with a minus sign.' },
    pendulumY: u => `The formula 4π²/slope requires T² on the y axis, in s². The unit of y is currently “${u || 'not filled in'}”.`,
    pendulumX: u => `The formula 4π²/slope requires the length on the x axis. With the unit “${u || 'not filled in'}”, g does not come out in m/s².`,
    farLine: 'The x values are far from zero, so the intercept is extrapolated and has a large uncertainty. The slope is not affected.',
    farExp: 'The x values are far from zero, and A is the value extrapolated to x = 0. Subtract a reference value from x, for example the first one.',
    farParabola: 'The x values are far from zero, so b and c are extrapolated and have large uncertainties. Subtract a reference value from x, for example the first one.',
    wideX: 'The uncertainty of x is large compared with the measured range. Ordinary regression then underestimates the slope, even when it is weighted.',
    wideLog: 'Some uncertainties exceed 30% of the value. After taking logarithms, the calculated uncertainties are only a guide.',
    poissonUnit: u => `You entered the unit “${u}”. The Poisson distribution applies only to raw counts made in equal intervals, not to quantities with units or to rates.`,
    wideBins: 'The bins are wider than the standard deviation. The Gaussian curve can no longer be compared directly with the height of the bars; the χ² test remains valid.',
    wavy: 'Between the points, the spline curve goes far outside the measured values. Choose linear interpolation or measure more points.',
    paleColor: 'One of the chosen colours is hard to see on a white background.',
    badlyConditioned: 'With x values this large or this small, MATLAB may show the warning “badly conditioned”. You can avoid it by expressing x in a multiple of the unit, for example THz instead of Hz.',
    change: 'What you can change or check.', changed: 'changed',
    howtoPython: (file, scipy) => `Save the program as <code>${file}.py</code>. Open a terminal in the folder where you saved it and run <code>python ${file}.py</code>. The first time, install the libraries in the same terminal with <code>python -m pip install numpy matplotlib${scipy ? ' scipy' : ''}</code>.`,
    howtoMatlab: file => `Save the program as <code>${file}.m</code>, open it in MATLAB and press Run. The file name cannot contain spaces or hyphens. The program begins by deleting the variables and closing the open figures.`,
    right: 'Correct.', wrong: 'No, try again.', copied: 'Copied.', blocked: 'The browser blocked copying. Use Download.',
    feedback: 'Send feedback', rate: 'Rate the application', thanks: 'Thank you!', rateFailed: 'The rating could not be sent. Try again later or turn off content blocking.'
  };

  global.LabText = { lang: 'en', comma: false, err, formulas, symbols, labels, code, examples, purpose, explain, quiz, ui };
})(globalThis);

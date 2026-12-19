// Quiz questions for the Balmer series lab (English).
const QUIZ=[
 {q:"The lines of the Balmer series are emitted in transitions of the hydrogen atom…",o:["from the levels n = 3, 4, 5… to the level n = 2", "from the levels n = 2, 3, 4… to the level n = 1", "between neighbouring levels only"],a:0,
  e:"1/λ<sub>vac</sub> = R(1/2² − 1/n²); the transitions to n = 1 form the Lyman series, in the ultraviolet."},
 {q:"In the plot of 1/λ<sub>vac</sub> against 1/n², the Balmer lines lie on a straight line with…",o:["slope −R and intercept R/4", "slope R and zero intercept", "slope −R/4 and intercept R"],a:0,
  e:"1/λ<sub>vac</sub> = R/4 − R·(1/n²): both the slope and the intercept give the Rydberg constant."},
 {q:"Predict, then check: towards shorter wavelengths, the successive hydrogen lines are…",o:["closer and closer together, up to the series limit", "farther and farther apart, with no limit", "equally spaced, down to the series limit"],a:0,
  e:"As n grows, 1/n² tends to zero and λ tends to the limit λ<sub>∞</sub> = 4/R ≈ 364.7 nm in vacuum."},
 {q:"Predict, then check: the hydrogen line with the longest wavelength in the visible range is…",o:["Hα (n = 3), red", "Hβ (n = 4), blue-green", "Hε (n = 7), violet"],a:0,
  e:"The smallest energy jump to n = 2 is from n = 3: λ = 656.3 nm in air."},
 {make(){
  const fit = window.balmerFit();
  const value = Number((fit ? fit.slope : -10.968).toFixed(3));
  const num = value.toFixed(3).replace('.', '.');
  const a = -value / 10;
  const result = a.toFixed(3).replace('.', '.');
  return {q:`${fit ? "Your fitted slope is" : "For a sample fit, the slope is"} ${num} µm⁻¹. What is the hydrogen Rydberg constant in the stated units? Give three decimal places.`,
    a, u:"× 10⁷ m⁻¹", abs:0.001, e:`R = −(${num}) × 10⁶ m⁻¹ = ${result} × 10⁷ m⁻¹.`};
 }},
 {make(){
  const fit = window.balmerFit();
  const value = Number((fit ? fit.intercept : 2.7420).toFixed(4));
  const num = value.toFixed(4).replace('.', '.');
  const a = 1000 / value;
  const result = a.toFixed(1).replace('.', '.');
  return {q:`${fit ? "Your fitted intercept is" : "For a sample fit, the intercept is"} ${num} µm⁻¹. What is the series limit in vacuum, to 0.1 nm?`,
    a, u:"nm", abs:0.12, e:`λ<sub>∞</sub> = 1000 / ${num} nm = ${result} nm.`};
 }},
 {make(){const n1=qr(1,3),n2=n1+qr(1,4),a=1e9/(1.0968e7*(1/(n1*n1)-1/(n2*n2)));return{q:`Calculate: with R = 1.0968 × 10⁷ m⁻¹, what is the vacuum wavelength emitted by hydrogen in the transition from n = ${n2} to n = ${n1}?`,a,u:"nm",tol:0.01,e:`1/λ<sub>vac</sub> = R(1/${n1}² − 1/${n2}²), so λ = ${qf(a,4)} nm.`};}},
 {make(){const n=qr(2,8),a=13.5984/(n*n);return{q:`Calculate: the ionisation energy of hydrogen from the ground state is 13.5984 eV. What is the binding energy of the electron on level n = ${n}?`,a,u:"eV",tol:0.01,e:`|E<sub>n</sub>| = 13.5984 eV/n² = ${qf(a,4)} eV.`};}}
];

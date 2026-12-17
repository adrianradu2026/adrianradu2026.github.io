// Quiz questions for the Balmer series lab (English).
const QUIZ=[
 {q:"The lines of the Balmer series are emitted in transitions of the hydrogen atom…",o:["from the levels n = 3, 4, 5… to the level n = 2", "from the levels n = 2, 3, 4… to the level n = 1", "between neighboring levels only"],a:0,
  e:"1/λ = R(1/2² − 1/n²); the transitions to n = 1 form the Lyman series, in the ultraviolet."},
 {q:"In the plot of 1/λ against 1/n², the Balmer lines lie on a straight line with…",o:["slope −R and intercept R/4", "slope R and zero intercept", "slope −R/4 and intercept R"],a:0,
  e:"1/λ = R/4 − R·(1/n²): both the slope and the intercept give the Rydberg constant."},
 {q:"Predict, then check: toward shorter wavelengths, the successive hydrogen lines are…",o:["closer and closer together, up to the series limit", "farther and farther apart, with no limit", "equally spaced, down to the series limit"],a:0,
  e:"As n grows, 1/n² tends to zero and λ tends to the limit λ<sub>∞</sub> = 4/R ≈ 364.6 nm."},
 {q:"Predict, then check: the hydrogen line with the longest wavelength in the visible range is…",o:["Hα (n = 3), red", "Hβ (n = 4), blue-green", "Hε (n = 7), violet"],a:0,
  e:"The smallest energy jump to n = 2 is from n = 3: λ = 656.3 nm."},
 {q:`Measure in the app: from the hydrogen lines measured on the calibrated plate, what Rydberg constant do you obtain?`,a:1.097,u:"× 10⁷ m⁻¹",tol:0.01,e:`R ≈ 1.097 × 10⁷ m⁻¹ (accepted within 1%).`},
 {q:`Measure in the app: what series limit λ<sub>∞</sub> follows from your line?`,a:364.6,u:"nm",tol:0.012,e:`λ<sub>∞</sub> = 4/R ≈ 364.6 nm (accepted within 1.2%).`},
 {make(){const n1=qr(1,3),n2=n1+qr(1,4),a=1e9/(1.097e7*(1/(n1*n1)-1/(n2*n2)));return{q:`Calculate: with R = 1.097 × 10⁷ m⁻¹, what is the wavelength emitted by hydrogen in the transition from n = ${n2} to n = ${n1}?`,a,u:"nm",tol:0.01,e:`1/λ = R(1/${n1}² − 1/${n2}²), so λ = ${qf(a,4)} nm.`};}},
 {make(){const n=qr(2,8),a=13.606/(n*n);return{q:`Calculate: the ionization energy of hydrogen from the ground state is 13.606 eV. What is the binding energy of the electron on level n = ${n}?`,a,u:"eV",tol:0.01,e:`E<sub>n</sub> = 13.606 eV/n² = ${qf(a,4)} eV.`};}}
];

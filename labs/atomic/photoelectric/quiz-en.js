// Quiz questions for the photoelectric effect lab (English).
const QUIZ=[
 {q:"The retarding voltage that nulls the photocurrent depends on…",o:["the frequency of the light and the photocathode, not on the intensity", "the intensity of the light, not on its frequency", "the area of the anode and its distance from the cathode"],a:0,
  e:"eU₀ = hν − W: each electron takes the energy of a single photon."},
 {q:"Light with a frequency below the threshold of the photocathode…",o:["ejects no electrons, however intense it is", "ejects electrons if it is intense enough", "ejects electrons after a long enough exposure"],a:0,
  e:"A photon with hν < W cannot free an electron, and the photons do not add up their energies."},
 {q:"Predict, then check: you open the iris (more light), same filter. The photocurrent at zero voltage and the stopping voltage…",o:["the current increases, the stopping voltage stays the same", "both increase", "the current stays the same, the stopping voltage increases"],a:0,
  e:"More photons eject more electrons, but each electron has the same maximum energy."},
 {q:"Predict, then check: you change the filter from yellow (578 nm) to ultraviolet (365 nm). The stopping voltage…",o:["increases", "decreases", "stays the same"],a:0,
  e:"A shorter wavelength means a higher frequency: U₀ = (hν − W)/e grows by more than 1 V."},
 {q:`Measure in the app: from the slope of the line U₀(ν) for one photocathode, what value of Planck’s constant do you obtain?`,a:6.626,u:"× 10⁻³⁴ J·s",tol:0.06,e:`h = e·slope ≈ 6.63 × 10⁻³⁴ J·s (accepted within 6%).`},
 {q:`Measure in the app: sodium photocathode. What work function do you obtain from the intercept of the line?`,a:2.29,u:"eV",tol:0.06,e:`W ≈ 2.29 eV for sodium (accepted within 6%).`},
 {make(){const l=[365.0,404.7,435.8,546.1][qr(0,3)],W=qr(140,220)/100,a=1239.84/l-W;return{q:`Calculate: light with λ = ${qf(l,4)} nm falls on a photocathode with W = ${qf(W)} eV. What retarding voltage nulls the photocurrent?`,a,u:"V",tol:0.015,e:`U₀ = (hc/λ − W)/e = ${qf(a,3)} V, with hc = 1239.84 eV·nm.`};}},
 {make(){const W=qr(140,480)/100,a=1239.84/W;return{q:`Calculate: what is the threshold wavelength of a metal with the work function W = ${qf(W)} eV?`,a,u:"nm",tol:0.01,e:`λ₀ = hc/W = ${qf(a,4)} nm.`};}}
];

// Quiz questions for the Franck–Hertz experiment lab (English).
const QUIZ=[
 {q:"The anode current shows equally spaced minima because…",o:["an electron can give an atom only a definite energy, the excitation energy", "the gas becomes a conductor only at certain values of the voltage", "the cathode emits the electrons in pulses, at regular intervals"],a:0,
  e:"After an inelastic collision the electron is left almost without energy and can no longer overcome the retarding voltage: the current drops. This shows that atomic energies are quantised."},
 {q:"The position of the first minimum does not equal the excitation energy exactly because…",o:["the contact potential between the electrodes shifts the whole curve", "the first collision of each electron is always elastic", "the gas is too cold at the beginning of the measurement"],a:0,
  e:"All the minima are shifted by the same amount, so the differences between them are unaffected."},
 {q:"Predict, then check: neon tube, the accelerating voltage raised gradually. The number of luminous zones between the grids…",o:["grows by one for about every 19 V", "stays equal to one, whatever the voltage", "decreases by one for about every 19 V"],a:0,
  e:"Each zone marks the place where the electrons have again reached the excitation energy; the excited neon atoms emit visible (red-orange) light."},
 {q:"Predict, then check: you switch from neon to mercury vapour. The spacing of the minima…",o:["becomes almost four times smaller (about 4.9 V)", "becomes almost four times larger (about 75 V)", "does not change: it depends only on the tube"],a:0,
  e:"The first excitation energy of mercury is 4.89 eV; the emitted radiation, at 253.7 nm, is ultraviolet and invisible."},
 {q:`Measure in the app: mercury vapour tube. What excitation energy do you obtain from the spacing of the minima?`,a:4.89,u:"eV",tol:0.05,e:`E ≈ 4.89 eV (accepted within 5%).`},
 {q:`Measure in the app: neon tube. What excitation energy do you obtain from the spacing of the minima?`,a:18.7,u:"eV",tol:0.05,e:`E ≈ 18.7 eV (accepted within 5%; the accepted range is 18.4–19.0 eV).`},
 {make(){const E=qr(30,200)/10,a=1239.84/E;return{q:`Calculate: an atom excited with E = ${qf(E)} eV returns to the ground state emitting one photon. What is its wavelength?`,a,u:"nm",tol:0.01,e:`λ = hc/E = 1239.84 eV·nm/E = ${qf(a,4)} nm.`};}},
 {make(){const E=qr(40,200)/10,n1=qr(1,2),n2=n1+qr(1,3),u0=qr(10,30)/10,U1=Math.round((u0+n1*E)*10)/10,U2=Math.round((u0+n2*E)*10)/10,a=(U2-U1)/(n2-n1);return{q:`Calculate: minimum number ${n1} is at U₁ = ${qf(U1)} V and minimum number ${n2} at ${qf(U2)} V. What is the excitation energy?`,a,u:"eV",tol:0.01,e:`E = ΔU/Δn = ${qf(a,3)} eV.`};}}
];

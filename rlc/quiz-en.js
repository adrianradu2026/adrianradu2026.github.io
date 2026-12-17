// Quiz questions for the series RLC circuit app (English).
const QUIZ=[
 {q:'At resonance in a series RLC circuit, the current is…',o:['maximal and in phase with the source voltage','minimal and in phase with the source voltage','maximal and shifted by 90° from the voltage'],a:0,
  e:'At f<sub>0</sub> the reactances cancel, X<sub>L</sub> = X<sub>C</sub>, so |Z| = R is minimal: I = U/R is maximal and φ = 0 (cos φ = 1).'},
 {q:'Below the resonance frequency (f < f<sub>0</sub>), the series RLC circuit behaves…',o:['capacitively: the current leads the voltage','inductively: the current lags the voltage','like a pure resistor'],a:0,
  e:'At low frequency X<sub>C</sub> = 1/ωC is larger than X<sub>L</sub> = ωL, so X = X<sub>L</sub> − X<sub>C</sub> < 0 and φ < 0: the current leads the voltage.'},
 {q:'Predict, then check (R = 10 Ω, L = 100 mH, C = 10 µF, U<sub>0</sub> = 10 V, frequency f<sub>0</sub>): the effective voltage on the capacitor, compared with the effective source voltage U, is…',o:['about 10 times larger','about 10 times smaller','practically equal to it'],a:0,
  e:'At resonance U<sub>L</sub> = U<sub>C</sub> = Q<sub>0</sub>U, with Q<sub>0</sub> = (1/R)√(L/C) = 10 here: U<sub>C</sub> ≈ 70.7 V, while U = 7.07 V. The voltages on L and C cancel each other in the sum.'},
 {q:'Predict, then check: you increase R, keeping L and C. The resonance frequency and the bandwidth Δf…',o:['f<sub>0</sub> stays the same, Δf grows','f<sub>0</sub> decreases, Δf stays the same','both grow'],a:0,
  e:'f<sub>0</sub> = 1/(2π√(LC)) does not depend on R, while Δf = f<sub>0</sub>/Q<sub>0</sub> = R/(2πL) grows with R: the resonance curve becomes lower and wider.'},
 {q:'Measure in the app: R = 10 Ω, L = 100 mH, C = 10 µF, U<sub>0</sub> = 10 V, frequency f<sub>0</sub> (resonance). What is the effective current I, in mA?',a:10/Math.SQRT2/10*1000,u:'mA',tol:0.01,
  e:'At resonance |Z| = R, so I = U/R = (U<sub>0</sub>/√2)/R ≈ 707 mA (accepted within 1%).'},
 {make(){const w=2*Math.PI*100,Z=Math.hypot(10,w*0.1-1/(w*1e-5));return{q:'Measure in the app: R = 10 Ω, L = 100 mH, C = 10 µF, frequency set by hand to f = 100 Hz. What is the impedance |Z|?',a:Z,u:'Ω',tol:0.01,
  e:`X<sub>L</sub> = ωL ≈ 62.8 Ω, X<sub>C</sub> = 1/ωC ≈ 159.2 Ω, |Z| = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²) ≈ ${qf(Z)} Ω (accepted within 1%).`};}},
 {make(){const L=qr(1,100)*10,C=qr(1,100),f=1/(2*Math.PI*Math.sqrt(L*1e-3*C*1e-6));return{q:`Calculate: L = ${L} mH and C = ${C} µF in series. What is the resonance frequency f<sub>0</sub>?`,a:f,u:'Hz',tol:0.01,
  e:`f<sub>0</sub> = 1/(2π√(LC)) = ${qf(f)} Hz.`};}},
 {make(){const R=qr(1,100),L=qr(1,100)*10,C=qr(1,100),Q=Math.sqrt(L*1e-3/(C*1e-6))/R;return{q:`Calculate: R = ${R} Ω, L = ${L} mH, C = ${C} µF in series. What is the quality factor Q<sub>0</sub>?`,a:Q,u:'',tol:0.01,
  e:`Q<sub>0</sub> = (1/R)√(L/C) = ${qf(Q)}. You can check it in the table of the app.`};}}
];

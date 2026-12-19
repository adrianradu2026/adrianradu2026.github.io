// Quiz questions for the Pockels effect (English).
const QUIZ=[
 {q:"How does the electro-optic phase shift depend on voltage in the Pockels effect?",o:["linearly","quadratically","it does not"],a:0,e:"The Pockels effect is the linear electro-optic effect; the quadratic one is the Kerr effect."},
 {q:"Why is the polariser set at 45° to the optic axis?",o:["so that the ordinary and extraordinary waves have equal amplitudes","so that light is not absorbed","so that the beam is not deflected"],a:0,e:"Only with equal amplitudes does the interference after the analyser give full contrast."},
 {q:"Predict, then check: going from crossed to parallel analyser at the same voltage, a minimum becomes…",o:["a maximum","still a minimum","half the maximum"],a:0,e:"sin²(Γ/2) and cos²(Γ/2) are complementary."},
 {q:"Predict, then check: with the DC voltage at a minimum of the curve and a small modulation, the light signal has…",o:["twice the frequency","the same frequency and maximum amplitude","zero amplitude and no variation"],a:0,e:"At an extremum the curve is symmetric: both half-cycles increase the intensity."},
 {make(){const L=qr(20,40),d=qr(1,3),rc=qr(200,240),u=632.8e-9*d*1e-3/(L*1e-3*rc*1e-12);return{q:`Calculate: the half-wave voltage at 632.8 nm for L = ${L} mm, d = ${d} mm and r<sub>c</sub> = ${rc} pm/V (in V).`,a:u,u:"V",tol:0.02,e:`U<sub>π</sub> = λ·d/(L·r<sub>c</sub>) = ${qf(u,3)} V.`};}},
 {make(){const up=qr(200,400),u=qr(20,180),I=100*Math.sin(Math.PI*u/up/2)**2;return{q:`Calculate: the transmission between crossed polarisers for U = ${u} V, if U<sub>π</sub> = ${up} V and Γ₀ = 0 (in %).`,a:I,u:"%",tol:0.03,e:`I = sin²(π·U/(2·U<sub>π</sub>)) = ${qf(I,3)} %.`};}},
 {q:"Measure in the app: the half-wave voltage for the He–Ne laser is between…",o:["170 and 310 V","20 and 60 V","800 and 1000 V"],a:0,e:"U<sub>π</sub> = λ·d/(L·r<sub>c</sub>), with L between 20 and 30 mm."},
 {q:"Measure in the app: at the minima of the curve the photodetector shows…",o:["1–4 %","exactly 0 %","more than 20 %"],a:0,e:"The extinction of the polarisers is not perfect."}
];

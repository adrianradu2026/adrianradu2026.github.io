// Quiz questions for the Kronig–Penney model app (English).
const QUIZ=[
 {q:"Why do band gaps appear at the edge of the Brillouin zone?",o:["the electron wave is Bragg-reflected by the lattice and standing waves of different energies form","the electrons repel each other","the kinetic energy is zero there"],a:0,e:"At k = n·π/d the reflections from all the cells add in phase."},
 {q:"What happens to a level of one well when N identical wells are put side by side?",o:["it splits into N closely spaced levels","it remains a single level, N times deeper","it disappears"],a:0,e:"Coupling by tunnelling lifts the degeneracy: N levels, which form a band for large N."},
 {q:"Predict, then check: if you thicken the barriers, the allowed bands…",o:["become narrower","become wider","do not change"],a:0,e:"Tunnelling falls, the coupling between wells falls, and the bands approach the levels of the isolated well."},
 {q:"Predict, then check: if you raise the barrier, the effective mass at the bottom of the first band…",o:["increases","decreases","stays equal to the free-electron mass"],a:0,e:"The band flattens, and m* is inversely proportional to the curvature."},
 {q:"Measure in the app: what is the gap between bands 1 and 2 for V₀ = 8 eV, a = 0.40 nm, b = 0.10 nm (in eV)?",a:2.311,u:"eV",tol:0.02,e:"Read it in the table of the topic “Energy bands”."},
 {q:"Measure in the app: what is the effective mass at the bottom of band 1 for the same values (in free-electron masses)?",a:1.370,u:"mₑ",tol:0.03,e:"Read it in the table of the topic “Effective mass and band filling”."},
 {make(){const d=qr(30,80,5)/100,E=0.0381*(Math.PI/d)**2;return{q:`Calculate: the free-electron energy at the edge of the first Brillouin zone, k = π/d, for d = ${qf(d,2)} nm (in eV; ħ²/(2mₑ) = 0.0381 eV·nm²).`,a:E,u:"eV",tol:0.03,e:`E = (ħ²/2mₑ)·(π/d)² = ${qf(E,3)} eV.`};}},
 {make(){const W=qr(5,30)/10,d=qr(30,80,5)/100,m=0.1524/(W*d*d);return{q:`Calculate: the effective mass at the bottom of a tight-binding band of width W = ${qf(W,2)} eV with d = ${qf(d,2)} nm, in free-electron masses (ħ²/mₑ = 0.0762 eV·nm²).`,a:m,u:"mₑ",tol:0.03,e:`m*/mₑ = 2·(ħ²/mₑ)/(W·d²) = ${qf(m,3)}.`};}}
];

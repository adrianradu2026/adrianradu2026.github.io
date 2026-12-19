// Quiz questions for the Flammersfeld method lab (English).
const QAR=Math.PI*0.005**2,QTP=(g,m,V)=>2*Math.PI*Math.sqrt(m/1000*V/1000/(g*(101325+9.81*m/1000/QAR)*QAR*QAR));   // tube section (m²); period (s) for m in g, V in L
const QUIZ=[
 {q:"The piston oscillates on the gas cushion because, when it is displaced,…",o:["the pressure of the enclosed gas changes and pushes it back towards equilibrium", "the air flow through the tube pulls it back towards the centre", "the walls of the tube act on it like an elastic spring"],a:0,
  e:"For pV<sup>γ</sup> constant, a displacement x changes the pressure by −γpAx/V: the stiffness is γpA²/V."},
 {q:"Why does the adiabatic exponent appear in the period?",o:["the oscillations are too fast for the gas to exchange heat with the walls", "the gas is heated by the friction of the piston on the tube", "the reservoir is thermally insulated from the room"],a:0,
  e:"A very slow cycle would be isothermal, and the effective exponent would tend to 1."},
 {q:"Predict, then check: larger reservoir (2 L instead of 0.6 L), same piston and gas. The period…",o:["increases, as √V", "decreases", "does not change"],a:0,
  e:"T = 2π√(mV/(γpA²)): a larger volume is a softer spring."},
 {q:"Predict, then check: argon instead of nitrogen, same m and V. The period…",o:["decreases: γ is larger for a monatomic gas", "increases: argon is heavier than nitrogen", "does not change: it depends only on m and V"],a:0,
  e:"γ = 5/3 for Ar and 7/5 for N₂; T ∝ 1/√γ."},
 {make(){const a=QTP(1.4,12,1);return{q:`Measure in the app: N₂, m = 12 g, V = 1 L. What is the period of the oscillations?`,a,u:"s",tol:0.03,e:`T = 2π√(mV/(γpA²)) with p = p₀ + mg/A ≈ 102.8 kPa and A = π(5 mm)²: T ≈ ${qf(a,3)} s (accepted within 3%; time many cycles).`};}},
 {q:`Measure in the app: argon. What adiabatic exponent do you obtain?`,a:1.667,u:"",tol:0.04,e:`γ = 4π²mV/(pA²T²) ≈ 1.67 for argon (accepted within 4%).`},
 {make(){const G=[[1.4,"N₂"],[1.294,"CO₂"],[1.667,"Ar"]][qr(0,2)],m=[8,12,16,20][qr(0,3)],V=[0.6,1,1.5,2][qr(0,3)],a=QTP(G[0],m,V);return{q:`Calculate: ${G[1]} (γ = ${qf(G[0])}), piston of ${m} g, tube radius 5 mm, reservoir of ${qf(V)} L, atmospheric pressure 101325 Pa. What is the period? (g = 9.81 m/s²)`,a,u:"s",tol:0.01,e:`p = p₀ + mg/A and T = 2π√(mV/(γpA²)) = ${qf(a,3)} s.`};}},
 {make(){const m=[8,12,16,20][qr(0,3)],V=[0.6,1,1.5,2][qr(0,3)],g0=qr(125,167)/100,T=Math.round(QTP(g0,m,V)*1000)/1000,p=101325+9.81*m/1000/QAR,a=4*Math.PI**2*m/1000*V/1000/(p*QAR*QAR*T*T);return{q:`Calculate: piston of ${m} g, tube radius 5 mm, V = ${qf(V)} L, p₀ = 101325 Pa; the measured period is ${qf(T,4)} s. What is γ?`,a,u:"",tol:0.01,e:`γ = 4π²mV/(pA²T²) = ${qf(a,3)}, with p = p₀ + mg/A.`};}}
];

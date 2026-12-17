// Quiz questions for the Ampère's law lab (English).
const CR=1e4*1e-4*4e-7*Math.PI*2*Math.PI*50;   // V per ampere-turn
const QUIZ=[
 {q:"The voltage of a closed Rogowski coil around the bundle depends on…",o:["only the total current enclosed by the coil", "the distance from the bundle to the coil", "the shape of the path followed by the coil"],a:0,
  e:"The coil measures ∮B·dl, which by Ampère’s law equals μ₀ times the enclosed current, whatever the path."},
 {q:"If the bundle of conductors lies outside the closed path, the circulation of B is…",o:["zero", "the same as inside", "doubled"],a:0,
  e:"No current pierces the surface bounded by the path, so ∮B·dl = 0, although B itself is not zero along the path."},
 {q:"Predict, then check: the Rogowski coil is wound twice around the bundle. The voltage…",o:["doubles", "stays the same", "is halved"],a:0,
  e:"Going twice around the current, the path encloses it twice: ∮B·dl = 2μ₀NI."},
 {q:"Predict, then check: the coil is not fully closed (a section is missing). The reading…",o:["drops and depends on where the bundle is", "stays exactly the same, wherever the bundle is", "becomes zero, wherever the bundle is"],a:0,
  e:"An open path does not give the full circulation; the missing contribution depends on how close the conductors are to the gap."},
 {q:`Measure in the app: 200-turn tap, I = 1.00 A, coil closed around the bundle. What voltage does the millivoltmeter show?`,a:CR*200*1000,u:"mV",tol:0.05,e:`U = nS₀μ₀ωNI ≈ 0.395 mV per ampere-turn × 200 A ≈ ${qf(CR*200*1000,3)} mV (accepted within 5%: the turn area differs by a few per cent).`},
 {q:`Measure in the app: 100-turn tap, I = 1.50 A, Rogowski coil wound twice around the bundle. What voltage do you read?`,a:CR*2*100*1.5*1000,u:"mV",tol:0.05,e:`The enclosed current counts twice: U = C·2NI ≈ ${qf(CR*300*1000,3)} mV (accepted within 5%).`},
 {make(){const N=[100,200,470][qr(0,2)],I=qr(10,200)/100,a=CR*N*I*1000;return{q:`Calculate: Rogowski coil with n = 10⁴ turns/m and S₀ = 1 cm², at 50 Hz, around ${N} turns carrying I = ${qf(I)} A. What rms voltage is induced?`,a,u:"mV",tol:0.01,e:`U = nS₀μ₀ωNI = ${qf(a,3)} mV.`};}},
 {make(){const N=[100,200,470][qr(0,2)],I=qr(10,200)/100,r=qr(2,10),a=4e-7*Math.PI*N*I/(2*Math.PI*r/100)*1000;return{q:`Calculate: a bundle of ${N} turns with I = ${qf(I)} A; what is the field at r = ${r} cm from the bundle, treated as a long straight current?`,a,u:"mT",tol:0.01,e:`∮B·dl = 2πrB = μ₀NI, so B = μ₀NI/(2πr) = ${qf(a,3)} mT.`};}}
];

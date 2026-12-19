// Quiz questions for the Faraday's law lab (English).
const QUIZ=[
 {q:"The area of one lobe of the voltage induced by the falling magnet equals…",o:["N·ΔΦ, the total change of flux through the coil","the product of the peak voltage and the speed of the magnet","the kinetic energy of the magnet"],a:0,
  e:"∫ε dt = −N·ΔΦ, whatever the rate at which the flux changes."},
 {q:"Why does the induced voltage cross zero when the magnet is at the centre of the coil?",o:["the flux is largest there, so its derivative is zero","the magnet stops moving at that moment","the magnet's field is zero at the centre of the coil"],a:0,
  e:"ε = −N dΦ/dt; at the maximum of the flux dΦ/dt = 0."},
 {q:"Predict, then check: you drop the magnet from four times the height. The lobe area…",o:["stays the same","doubles","quadruples"],a:0,
  e:"The speed grows, the pulses are taller and narrower, but ΔΦ is the same."},
 {q:"Predict, then check: you double the speed of the rotating coil. The voltage amplitude…",o:["doubles, and the frequency doubles too","doubles, the frequency stays the same","stays the same, only the frequency doubles"],a:0,
  e:"ε₀ = NBAω and f = ω/2π."},
 {q:`Measure in the app: at 900 rpm and 1.00 A, what amplitude ε₀ do you measure?`,a:11.0,u:"mV",tol:0.06,e:`ε₀ = NBAω, with B ≈ 0.78 mT, N = 100, A = 16 cm², ω = 94.2 rad/s: about 11 mV.`},
 {q:`Measure in the app: what field B do the Helmholtz coils give at 1.00 A?`,a:0.78,u:"mT",tol:0.06,e:`B = 0.7155·μ₀·130·1 A/0.15 m ≈ 0.78 mT.`},
 {make(){const N=qr(100,400,50),a=qr(10,25)/10,m=qr(4,12)/10,A=N*4e-7*Math.PI*m/(2*a/100)*1000;return{q:`Calculate: a magnet of moment m = ${qf(m)} A·m² passes through the centre of a coil of ${N} turns and radius ${qf(a)} cm. What is the area of one lobe of the induced voltage?`,a:A,u:"mV·s",tol:0.01,e:`Area = N·μ₀m/(2a) = ${qf(A,3)} mV·s.`};}},
 {make(){const N=qr(50,200,10),B=qr(5,30)/10,s=qr(3,6),rpm=qr(10,30)*60,a=N*B*1e-3*(s/100)**2*2*Math.PI*rpm/60*1000;return{q:`Calculate: a coil of ${N} turns, ${s} cm × ${s} cm, spins at ${rpm} rpm in a field of ${qf(B)} mT. What is the amplitude of the induced voltage?`,a,u:"mV",tol:0.01,e:`ε₀ = NBAω = ${qf(a,3)} mV.`};}}
];

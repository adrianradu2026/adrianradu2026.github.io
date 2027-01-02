// Quiz questions for the coaxial cable (English).
const QUIZ=[
 {q:"What happens to a pulse at the shorted end of a cable?",o:["it is reflected inverted","it is reflected with the same sign","it is completely absorbed"],a:0,e:"Γ = (0 − Z₀)/(0 + Z₀) = −1."},
 {q:"What does the propagation speed in a coaxial cable depend on?",o:["the permittivity of the insulation","the diameter of the cable","the pulse voltage"],a:0,e:"v = c/√ε<sub>r</sub>."},
 {q:"Predict, then check: with a resistor equal to Z₀ at the end, the echo…",o:["vanishes","doubles","is inverted"],a:0,e:"Γ = 0: the cable is matched."},
 {q:"Predict, then check: if you double the cable length, the echo delay…",o:["doubles","stays the same","grows four times"],a:0,e:"Δt = 2L/v."},
 {q:"Measure in the app: what is the echo delay on the 20 m RG-58 cable (ns)? (approximately)",a:202,u:"ns",tol:0.04,e:"Δt = 2L/v ≈ 40 m/(0.66·3·10⁸ m/s) ≈ 200 ns."},
 {q:"Measure in the app: what is the characteristic impedance of the RG-59 cable (Ω)? (approximately)",a:75,u:"Ω",tol:0.05,e:"The echo vanishes for R ≈ 75 Ω."},
 {make(){const L=qr(10,100),dt=qr(95,125)*L/10,v=2*L/(dt*1e-9)/1e8;return{q:`Calculate: the echo from the end of a ${L} m cable arrives after ${qf(dt,4)} ns. What is the propagation speed (in 10⁸ m/s)?`,a:v,u:"·10⁸ m/s",tol:0.01,e:`v = 2L/Δt = ${qf(v,4)}·10⁸ m/s.`};}},
 {make(){const Z=[50,75,93][qr(0,2)],R=qr(10,200),G=(R-Z)/(R+Z);return{q:`Calculate: the reflection coefficient for a cable with Z₀ = ${Z} Ω terminated in R = ${R} Ω.`,a:G,u:"",abs:0.01,e:`Γ = (R − Z₀)/(R + Z₀) = ${qf(G,3)}.`};}}
];

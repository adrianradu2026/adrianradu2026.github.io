// Quiz questions for the vibrating string lab (English).
const QUIZ=[
 {q:"What does the speed of transverse waves on a stretched string depend on?",o:["on the tension and the mass per unit length: v = √(T/μ)","only on the length of the string","on the generator frequency"],a:0,
  e:"The speed is a property of the stretched string; the length and the frequency only select which standing waves form."},
 {q:"Why does the string resonate only at certain frequencies?",o:["the fixed ends are nodes, so the length must hold a whole number of half-wavelengths","the generator cannot produce other frequencies","damping stops the other frequencies at the bridges"],a:0,
  e:"From L = nλ/2 and λ = v/f it follows that fₙ = nv/(2L)."},
 {q:"Predict, then check: you move the driver to the middle of the string. Which resonances do you see?",o:["only those with an odd number of antinodes","only those with an even number of antinodes","all of them, as before"],a:0,
  e:"The middle is a node of every even mode, and sin(nπ/2) = 0 for even n."},
 {q:"Predict, then check: you replace the 1 kg mass with a 4 kg one. The fundamental frequency…",o:["doubles","increases 4 times","stays the same"],a:0,
  e:"f₁ = (1/2L)√(T/μ), and the tension grows 4 times."},
 {q:`Measure in the app: with the driver at the middle, at what multiple of the fundamental does the first resonance above it appear (thin string)?`,a:3,u:"",abs:0.05,e:`Mode 2 is missing, so the next resonance is the third harmonic, at 3f₁.`},
 {q:`Measure in the app: the 0.80 mm steel string, L = 80 cm, mass 0.5 kg, driver next to the bridge. What is the ratio f₆/f₁?`,a:7.22,u:"",tol:0.03,e:`For a flexible string it would be 6; the stiffness of the thick wire raises it to about 7.2.`},
 {make(){const L=qr(40,90,5)/100,m=qr(1,8)/2,mu=qr(3,20)/10,n=qr(1,5),f=n/(2*L)*Math.sqrt(m*9.81/(mu/1000));return{q:`Calculate: a string with μ = ${qf(mu)} g/m and a vibrating length of ${qf(L*100)} cm is stretched by a ${qf(m)} kg mass. What is the frequency of the mode with ${n} antinodes?`,a:f,u:"Hz",tol:0.01,e:`fₙ = (n/2L)·√(mg/μ) = ${qf(f)} Hz.`};}},
 {make(){const L=qr(40,90,5)/100,m=qr(1,8)/2,f=qr(80,300),mu=m*9.81/(2*L*f)**2*1000;return{q:`Calculate: a string ${qf(L*100)} cm long, stretched by a ${qf(m)} kg mass, has a fundamental frequency of ${f} Hz. What is its mass per unit length?`,a:mu,u:"g/m",tol:0.01,e:`μ = mg/(2Lf)² = ${qf(mu)} g/m.`};}}
];

// Quiz questions for the mechanical waves app (English).
const QUIZ=[
 {q:"How does a pulse come back from the fixed end of a string?",o:["inverted","upright","it does not come back"],a:0,
  e:"The displacement of the fixed end must stay zero, so the reflected pulse cancels the incident one there."},
 {q:"What is the group velocity?",o:["the speed of the envelope of a wave packet, dω/dk","the speed of a crest, ω/k","the speed of the particles of the medium"],a:0,
  e:"Energy and information travel at the group velocity."},
 {q:"Predict, then check: a pulse passes from a string onto one 4 times heavier. The reflected pulse is…",o:["inverted, with one third of the amplitude","upright, with one third of the amplitude","inverted, with the same amplitude"],a:0,
  e:"c₂ = c₁/2, so R = (c₂ − c₁)/(c₂ + c₁) = −1/3."},
 {q:"Predict, then check: on deep water, the crests of a group of waves…",o:["appear at the back of the group and overtake it","stay in place within the group","appear at the front and fall behind"],a:0,
  e:"The phase velocity is twice the group velocity."},
 {q:`Read in the app: the fundamental frequency of the string with both ends fixed, at a tension of 100 N.`,a:50,u:"Hz",tol:0.01,e:`c = √(100/0.01) = 100 m/s, f₁ = c/2L = 50 Hz.`},
 {q:`Read in the app: the Mach angle for M = 2.`,a:30,u:"°",tol:0.01,e:`sin θ = 1/2, so θ = 30°.`},
 {make(){const T=qr(20,200,10),mu=qr(2,20),c=Math.sqrt(T/(mu/1000));return{q:`Calculate: the wave speed on a string with tension ${T} N and mass ${mu} g/m.`,a:c,u:"m/s",tol:0.01,e:`c = √(T/μ) = ${qf(c)} m/s.`};}},
 {make(){const f=qr(200,1000,50),v=qr(10,60),c=340,fp=f*c/(c-v);return{q:`Calculate: a ${f} Hz siren approaches an observer at rest at ${v} m/s (c = 340 m/s). What frequency does the observer hear?`,a:fp,u:"Hz",tol:0.005,e:`f′ = f·c/(c − v) = ${qf(fp)} Hz.`};}}
];

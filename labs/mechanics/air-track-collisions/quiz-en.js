// Quiz questions for the air-track collisions lab (English).
const QUIZ=[
 {q:"Why is the total momentum of the two gliders conserved even in a perfectly inelastic collision?",o:["the collision forces are internal, and no external forces act along the track","kinetic energy is conserved as well","the gliders have equal masses"],a:0,
  e:"Only an external force can change the total momentum; kinetic energy, on the other hand, is lost in the bumpers."},
 {q:"What does a coefficient of restitution e = 0 mean?",o:["the gliders move together after the collision","both gliders stop","kinetic energy is conserved"],a:0,
  e:"e = (v₂′ − v₁′)/(v₁ − v₂) = 0 means equal final velocities: a perfectly inelastic collision."},
 {q:"Predict, then check: glider 1 hits glider 2, at rest and of the same mass, with elastic bumpers. What does glider 1 do?",o:["it almost stops","it bounces back with the same speed","it goes on at half its speed"],a:0,
  e:"For e ≈ 1 and equal masses, v₁′ = v₁(1 − e)/2 ≈ 0: nearly all the velocity passes to glider 2."},
 {q:"Predict, then check: in the spring separation, glider 1 has twice the mass of glider 2. Its velocity is…",o:["half that of glider 2, in the opposite direction","equal to that of glider 2, in the opposite direction","twice that of glider 2"],a:0,
  e:"The total momentum stays zero: m₁v₁′ = −m₂v₂′."},
 {q:`Measure in the app: read the flag width with the calliper. What is it (about 25 mm)?`,a:25,u:"mm",tol:0.08,e:`The flag is about 25 mm wide; the exact value differs from one student to another, with a resolution of 0.05 mm.`},
 {q:`Measure in the app: with the track level, the medium launcher and no added masses, what is the velocity of glider 1 at the first gate?`,a:0.4,u:"m/s",tol:0.08,e:`v = d/Δt ≈ 0.40 m/s for the medium launcher.`},
 {make(){const m1=qr(20,40)*10,m2=qr(15,40)*10,v=qr(25,60)/100,vf=m1*v/(m1+m2);return{q:`Calculate: a ${m1} g glider moving at ${qf(v)} m/s locks onto a ${m2} g glider at rest. With what velocity do they move off together?`,a:vf,u:"m/s",tol:0.01,e:`v′ = m₁v/(m₁ + m₂) = ${qf(vf,3)} m/s.`};}},
 {make(){const v1=qr(30,60)/100,r=[1.5,2,2.5,3][qr(0,3)],ee=qr(50,90)/100,v1p=Math.round(v1*(1-ee*r)/(1+r)*100)/100,v2p=Math.round(v1*(1+ee)/(1+r)*100)/100,e=(v2p-v1p)/v1;return{q:`Calculate: glider 1 hits glider 2, at rest, at ${qf(v1)} m/s; after the collision v₁′ = ${qf(v1p)} m/s and v₂′ = ${qf(v2p)} m/s. What is the coefficient of restitution?`,a:e,u:"",tol:0.01,e:`e = (v₂′ − v₁′)/v₁ = ${qf(e,3)}.`};}}
];

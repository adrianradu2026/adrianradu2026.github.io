// Quiz questions for the special relativity app (English).
const QUIZ=[
 {q:"Two events are simultaneous in frame S and happen at different places on the x axis. In a frame S′ moving along x, they are…",o:["not simultaneous","still simultaneous","simultaneous only if v &lt; c/2"],a:0,
  e:"Δct′ = −γβΔx ≠ 0: simultaneity depends on the frame."},
 {q:"Why do many muons reach the ground, although cτ₀ ≈ 660 m?",o:["in the Earth frame their lifetime is dilated by a factor γ","they move faster than light","they are formed close to the ground"],a:0,
  e:"The mean path becomes γβcτ₀, of the order of kilometres or tens of kilometres."},
 {q:"Predict, then check: a ship at 0.8c fires a projectile forward at 0.8c relative to itself. The projectile’s speed relative to the Earth is…",o:["about 0.976c","1.6c","exactly c"],a:0,
  e:"w = 1.6/(1 + 0.64) c ≈ 0.976c."},
 {q:"Predict, then check: if you put event B inside the light cone of A, can another observer see B before A?",o:["no, in no inertial frame","yes, if moving fast enough","only if B is to the left of A"],a:0,
  e:"For Δs² &gt; 0 the time order is the same in all inertial frames."},
 {q:`Read in the app: what is the factor γ for β = 0.8?`,a:5/3,u:"",tol:0.01,e:`γ = 1/√(1 − 0.64) = 1.667.`},
 {q:`Read in the app: in the twin paradox with L = 4 ly and β = 0.8, how many years pass on the traveller’s clock?`,a:6,u:"years",tol:0.01,e:`10 years pass on Earth, and 10/γ = 6 years for the traveller.`},
 {make(){const b=qr(50,99)/100,t=qr(1,20),G=1/Math.sqrt(1-b*b);return{q:`Calculate: a clock moves at ${qf(b)}c. How much time passes on Earth while ${t} s pass on the clock?`,a:G*t,u:"s",tol:0.01,e:`Δt = γΔτ = ${qf(G,4)}·${t} = ${qf(G*t,4)} s.`};}},
 {make(){const K=qr(1,50)*100,mc2=511,G=1+K/mc2,b=Math.sqrt(1-1/(G*G));return{q:`Calculate: what speed (v/c) does an electron (mc² = 511 keV) with kinetic energy ${K} keV have?`,a:b,u:"",tol:0.005,e:`γ = 1 + K/mc² = ${qf(G,4)}, v/c = √(1 − 1/γ²) = ${qf(b,4)}.`};}}
];

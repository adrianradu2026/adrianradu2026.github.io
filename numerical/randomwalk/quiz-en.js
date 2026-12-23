// Quiz questions for the random walk and diffusion app (English).
const QUIZ=[
 {make(){const n=qr(2,40)*100;const v=Math.sqrt(n);return{q:`A particle takes ${n} steps of length 1 in random directions. Calculate the root mean squared distance √⟨r²⟩ from the origin.`,a:v,u:"",tol:0.002,e:`⟨r²⟩ = n, so √⟨r²⟩ = √${n} = ${qf(v)}.`};}},
 {make(){const k=qr(2,6);return{q:`By what factor must the time grow for the cloud of particles to become ${k} times wider?`,a:k*k,u:"",tol:0.001,e:`The width grows like √t, so the time grows ${k}² = ${k*k} times.`};}},
 {make(){const D=qr(1,9)*1e-10,t=qr(1,60);const v=Math.sqrt(6*D*t)*1e6;return{q:`A molecule diffuses in 3 dimensions with D = ${qf(D*1e10)}·10⁻¹⁰ m²/s. Calculate √⟨r²⟩ = √(6Dt) after ${t} s, in micrometres.`,a:v,u:"μm",tol:0.002,e:`√(6·${qf(D*1e10)}·10⁻¹⁰·${t}) m = ${qf(v)} μm.`};}},
 {make(){const n=qr(4,40)*25;return{q:`After ${n} steps of length 1 in the plane, ⟨r²⟩ = ${n}. Calculate the diffusion coefficient D = ⟨r²⟩/(4n), with one step per unit of time.`,a:.25,u:"",tol:0.001,e:`D = ${n}/(4·${n}) = 0.25.`};}},
 {make(){const L=qr(10,60);const v=2*L*L/3;return{q:`Particles distributed uniformly in a square [−L, L]² with L = ${L}. Calculate ⟨r²⟩ = 2L²/3.`,a:v,u:"",tol:0.001,e:`2·${L}²/3 = ${qf(v)}.`};}},
 {q:"Why does the position after many steps have a Gaussian distribution?",o:["it is the sum of many independent steps with finite variance (central limit theorem)","because each step is Gaussian","because the steps are correlated"],a:0,e:"The result does not depend on the shape of a step."},
 {q:"What happens with Lévy flights?",o:["the variance of a step is infinite and the cloud no longer grows like √t","they become identical to the lattice walk","they stop after a few steps"],a:0,e:"The rare long jumps dominate."},
 {q:"What does Pólya’s theorem say?",o:["in 1D and 2D the walk surely returns to the origin, in 3D only with a probability of about 34 %","in any dimension the walk surely returns","in 3D the walk returns twice as often"],a:0,e:"The probability on the cubic lattice is about 0.3405."},
];

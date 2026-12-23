// Quiz questions for the heat equation app (English).
const QUIZ=[
 {make(){const n=qr(10,60);const dx=1/n,v=dx*dx/2;return{q:`Calculate the largest time step for the explicit scheme, with D = 1 and Δx = 1/${n} (condition r ≤ 1/2). Answer in units of 10⁻⁴.`,a:v*1e4,u:"",tol:0.002,e:`Δt ≤ Δx²/2 = 1/(2·${n}²) = ${qf(v*1e4)}·10⁻⁴.`};}},
 {make(){const dt=qr(1,9)/1e4,n=qr(10,40);const v=dt*n*n;return{q:`Calculate r = DΔt/Δx² for D = 1, Δt = ${qf(dt*1e4)}·10⁻⁴ and Δx = 1/${n}.`,a:v,u:"",tol:0.001,e:`r = ${qf(dt)}·${n}² = ${qf(v)}.`};}},
 {make(){const r=qr(1,9)/10;const v=1-4*r;return{q:`Calculate the amplification factor of the explicit scheme for the shortest wave (kΔx = π) when r = ${qf(r)}.`,a:v,u:"",tol:0.001,e:`G = 1 − 4r = ${qf(v)}${Math.abs(v)>1?', |G| > 1: unstable.':'.'}`};}},
 {make(){const r=qr(1,20)/2;const v=1/(1+4*r);return{q:`Calculate the amplification factor of the implicit scheme for kΔx = π when r = ${qf(r)}.`,a:v,u:"",tol:0.001,e:`G = 1/(1 + 4r) = ${qf(v)}.`};}},
 {make(){const k=qr(2,4);return{q:`The explicit scheme is stable for r ≤ 1/2. By what factor does the number of time steps grow if Δx is made ${k} times smaller, keeping r fixed?`,a:k*k,u:"",tol:0.001,e:`Δt ∝ Δx², so the steps grow ${k}² = ${k*k} times.`};}},
 {q:"What does the instability of the explicit scheme look like for r > 1/2?",o:["a saw tooth: neighbouring nodes alternate and the amplitude grows","the profile smooths out too fast","the temperature becomes constant"],a:0,e:"The shortest wave has G < −1."},
 {q:"Why can the Crank–Nicolson solution oscillate for large steps?",o:["for short waves G is close to −1, so they are not damped","because the scheme is unstable","because it is explicit"],a:0,e:"The scheme is stable but damps short waves only weakly."},
 {q:"What is conserved exactly when the ends of the rod are insulated?",o:["the total heat ∫u dx","the maximum temperature","the gradient in the middle"],a:0,e:"There is no heat flux through the ends."},
];

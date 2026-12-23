// Quiz questions for the pendulum ODE methods app (English).
const QUIZ=[
 {make(){const k=qr(2,10);return{q:`A method of order 2 has the error E at step h. By what factor does the error drop if the step is made ${k} times smaller?`,a:k*k,u:"",tol:0.001,e:`The error falls like h², so ${k}² = ${k*k} times.`};}},
 {make(){const k=qr(2,5);return{q:`By what factor does the error of Runge–Kutta 4 drop if the step is made ${k} times smaller?`,a:k**4,u:"",tol:0.001,e:`Order 4: ${k}⁴ = ${k**4}.`};}},
 {make(){const h=qr(1,5)/10,th=qr(1,9)/10,w=qr(1,9)/10;const v=w+h*(-Math.sin(th));return{q:`One Euler step for the pendulum (θ″ = −sin θ), with h = ${qf(h)}, θ = ${qf(th)} rad and ω = ${qf(w)}: calculate ω after the step.`,a:v,u:"",tol:0.001,e:`ω + h·(−sin θ) = ${qf(w)} − ${qf(h)}·sin ${qf(th)} = ${qf(v)}.`};}},
 {make(){const h=qr(1,5)/10;const v=1+h*h;return{q:`For the harmonic oscillator θ″ = −θ, one Euler step multiplies the energy by 1 + h². Calculate this factor for h = ${qf(h)}.`,a:v,u:"",tol:0.0005,e:`1 + ${qf(h)}² = ${qf(v)}.`};}},
 {make(){const th=qr(10,170);const v=1-Math.cos(th*Math.PI/180);return{q:`Calculate the energy E/(mgL) = 1 − cos θ₀ of the pendulum released from rest at θ₀ = ${th}°.`,a:v,u:"",tol:0.001,e:`1 − cos ${th}° = ${qf(v)}.`};}},
 {q:"What happens to the energy computed with the explicit Euler method, for the pendulum?",o:["it grows at every step, however small the step","it decreases towards zero","it stays exactly constant"],a:0,e:"For the harmonic oscillator, each step multiplies the energy by 1 + h²."},
 {q:"Why does the energy error stay bounded for the Verlet method?",o:["the method is symplectic and exactly conserves a slightly modified energy","because it has order 4","because it uses a variable step"],a:0,e:"Symplectic methods preserve area in phase space."},
 {q:"Which curve separates oscillations from rotations in phase space?",o:["the separatrix E = 2mgL, through the unstable top position","the axis ω = 0","the circle of radius 1"],a:0,e:"Below the separatrix the pendulum oscillates, above it it rotates."},
];

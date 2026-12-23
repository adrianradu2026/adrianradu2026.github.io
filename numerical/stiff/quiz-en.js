// Quiz questions for the stability and stiff equations app (English).
const QUIZ=[
 {make(){const k=qr(2,40)*5;const v=2/k;return{q:`Calculate the largest step for which explicit Euler is stable for y′ = −${k}·y.`,a:v,u:"",tol:0.0005,e:`|1 + hλ| ≤ 1 requires h ≤ 2/${k} = ${qf(v)}.`};}},
 {make(){const z=-qr(1,9)/2;const v=1/(1-z);return{q:`Calculate the amplification factor of implicit Euler, R(z) = 1/(1 − z), for z = hλ = ${qf(z)}.`,a:v,u:"",tol:0.001,e:`R = 1/(1 + ${qf(-z)}) = ${qf(v)}.`};}},
 {make(){const z=-qr(10,30)*2;const v=(1+z/2)/(1-z/2);return{q:`Calculate the amplification factor of the trapezoidal rule, R(z) = (1 + z/2)/(1 − z/2), for z = ${z}.`,a:v,u:"",tol:0.001,e:`R = (1 − ${-z/2})/(1 + ${-z/2}) = ${qf(v)}, close to −1: oscillations that die out slowly.`};}},
 {make(){const a=qr(2,9),b=qr(2,9)*100;const v=b/a;return{q:`A system has the eigenvalues −${a} and −${b}. Calculate the stiffness ratio.`,a:v,u:"",tol:0.001,e:`${b}/${a} = ${qf(v)}.`};}},
 {make(){const h=qr(1,9)/10;const v=Math.sqrt(1+h*h);return{q:`For the oscillator y″ = −y, explicit Euler multiplies the amplitude at every step by |1 + ih|. Calculate this factor for h = ${qf(h)}.`,a:v,u:"",tol:0.0005,e:`√(1 + ${qf(h)}²) = ${qf(v)} > 1, so the method is unstable for any step.`};}},
 {q:"What does it mean that a method is A-stable?",o:["its stability region contains the whole left half-plane","it has order at least 2","it is explicit"],a:0,e:"Then the step is not limited by stability for dissipative problems."},
 {q:"Why are explicit methods expensive for stiff equations?",o:["the step is limited by the fastest component, even after it has died out","because they solve a system at every step","because they have low order"],a:0,e:"The number of steps grows in proportion to the stiffness ratio."},
 {q:"Why can the trapezoidal solution oscillate for a very stiff problem?",o:["R(z) tends to −1 for z → −∞, so the fast component changes sign at every step","because the method is unstable","because it is explicit"],a:0,e:"The trapezoidal rule is A-stable but not L-stable."},
];

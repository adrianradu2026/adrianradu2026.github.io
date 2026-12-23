// Quiz questions for the Newton basins app (English).
const QUIZ=[
 {make(){const x=qr(2,9)/2;const y=x-(x*x-1)/(2*x);return{q:`Calculate one Newton step for f(z) = z² − 1, starting from z₀ = ${qf(x)} (a real number).`,a:y,u:"",tol:0.001,e:`z₁ = z₀ − (z₀² − 1)/(2z₀) = (z₀ + 1/z₀)/2 = ${qf(y)}.`};}},
 {make(){const n=qr(3,8);return{q:`How many complex roots does the polynomial z^${n} − 1 have?`,a:n,u:"",tol:0.001,e:`The ${n}th roots of unity: e^(2πik/${n}), k = 0, …, ${n-1}.`};}},
 {make(){const a=qr(2,9)/10;return{q:`Calculate: with relaxation factor a = ${qf(a)}, by about what factor is the error multiplied at each step near a simple root?`,a:Math.abs(1-a),u:"",tol:0.001,e:`N′(r) = 1 − a, so the error is multiplied by |1 − ${qf(a)}| = ${qf(Math.abs(1-a))}.`};}},
 {q:"Calculate the Newton iterate for f(z) = z³ − 2z + 2 starting from z₀ = 0.",a:1,u:"",tol:0.001,e:"f(0) = 2, f′(0) = −2, so z₁ = 0 − 2/(−2) = 1. Then from 1 it returns to 0: a cycle."},
 {q:"What does the basin boundary look like for z² − 1?",o:["a straight line: the imaginary axis","a fractal","a circle"],a:0,e:"Cayley showed in 1879 that each point reaches the nearer root."},
 {q:"What happens if you zoom in on a piece of the basin boundary for z³ − 1?",o:["all three colours appear again, at any magnification","the boundary becomes a straight line","one of the colours disappears"],a:0,e:"The boundary is a fractal: each of its points lies on the boundary of all the basins."},
 {q:"What do the black pixels mean for z³ − 2z + 2?",o:["points that fall into an attracting cycle and reach no root","double roots","points where f′ = 0"],a:0,e:"The cycle 0 → 1 → 0 attracts the nearby points."},
 {q:"Why does the number of steps grow near the basin boundaries?",o:["the first steps are very large and unpredictable, and the point gets close to a root late","because f(z) = 0 there","because the roots are on the boundaries"],a:0,e:"Near the boundaries, f′ can be small along the trajectory, and the steps z − f/f′ become large."},
];

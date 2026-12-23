// Quiz questions for the Laplace relaxation app (English).
const QUIZ=[
 {make(){const a=qr(-9,9)/10,b=qr(-9,9)/10,c=qr(-9,9)/10,d=qr(-9,9)/10;const v=(a+b+c+d)/4;return{q:`The neighbours of a node have potentials ${qf(a)}, ${qf(b)}, ${qf(c)} and ${qf(d)} V. Calculate the new value given by one Jacobi step.`,a:v,u:"V",tol:0.001,e:`Average: (${qf(a)} + ${qf(b)} + ${qf(c)} + ${qf(d)})/4 = ${qf(v)} V.`};}},
 {make(){const n=qr(10,100);const v=2/(1+Math.sin(Math.PI/(n+1)));return{q:`Calculate the optimal over-relaxation factor ω = 2/(1 + sin(π/(n + 1))) for n = ${n}.`,a:v,u:"",tol:0.001,e:`ω = ${qf(v)}.`};}},
 {make(){const v0=qr(0,9)/10,g=qr(0,9)/10,w=1+qr(1,9)/10;const v=v0+w*(g-v0);return{q:`A node has V = ${qf(v0)}, and the average of its neighbours is ${qf(g)}. Calculate the new value given by SOR with ω = ${qf(w)}.`,a:v,u:"",tol:0.001,e:`V + ω(V* − V) = ${qf(v0)} + ${qf(w)}·(${qf(g)} − ${qf(v0)}) = ${qf(v)}.`};}},
 {make(){const k=qr(2,4);return{q:`With Gauss–Seidel, the number of iterations grows like n². By what factor does it grow if the grid becomes ${k} times finer on each axis?`,a:k*k,u:"",tol:0.001,e:`${k}² = ${k*k}.`};}},
 {make(){const r=qr(990,999)/1000;const v=Math.ceil(Math.log(1e-6)/Math.log(r));return{q:`The error is multiplied by ${qf(r)} at each iteration. At least how many iterations are needed to reduce it 10⁶ times?`,a:v,u:"",tol:0.002,e:`n = ln(10⁻⁶)/ln(${qf(r)}) ≈ ${v}.`};}},
 {q:"Which component of the error does relaxation remove with most difficulty?",o:["the smooth component, varying slowly over the grid","the node-to-node oscillations","the errors on the walls"],a:0,e:"Its reduction factor is the closest to 1."},
 {q:"Why is Gauss–Seidel faster than Jacobi?",o:["it uses the already updated values at once","it uses more neighbours","it uses a larger time step"],a:0,e:"For the model problem, its convergence factor is the square of the Jacobi one."},
 {q:"What does a small residual mean?",o:["each node is almost the average of its neighbours, but the error can still be large","the solution is exact","the grid is fine enough"],a:0,e:"With slow convergence, the error can be hundreds of times larger than the residual."},
];

// Quiz questions for the Monte Carlo method app (English).
const QUIZ=[
 {make(){const N=qr(2,9)*1000,k=Math.round(N*Math.PI/4*(1+(Math.random()-.5)*.02));const v=4*k/N;return{q:`Of ${N} random points in the unit square, ${k} fall inside the quarter circle. Calculate the estimate of π.`,a:v,u:"",tol:0.0005,e:`π ≈ 4·${k}/${N} = ${qf(v)}.`};}},
 {make(){const s=qr(5,20)/10,N=qr(1,9)*10000;const v=s/Math.sqrt(N);return{q:`One trial has standard deviation σ = ${qf(s)}. Calculate the standard error of the mean for N = ${N} (in units of 10⁻³).`,a:v*1000,u:"",tol:0.002,e:`σ/√N = ${qf(s)}/√${N} = ${qf(v*1000)}·10⁻³.`};}},
 {make(){const k=qr(2,10);return{q:`By what factor must the number of points grow for the Monte Carlo error to drop ${k} times?`,a:k*k,u:"",tol:0.001,e:`The error ∝ 1/√N, so N grows ${k}² = ${k*k} times.`};}},
 {make(){const d=qr(3,12);const m=Math.floor(Math.pow(1e6,1/d)+1e-9);return{q:`A regular grid with at most 10⁶ points in ${d} dimensions: how many points does it have per axis?`,a:m,u:"",tol:0.001,e:`m = ⌊10^(6/${d})⌋ = ${m}.`};}},
 {make(){const a=qr(11,19)/10;const v=a*a;return{q:`Through variance reduction, the standard deviation of one trial drops ${qf(a)} times. How many times fewer points are needed for the same accuracy?`,a:v,u:"",tol:0.002,e:`N ∝ σ², so ${qf(a)}² = ${qf(v)} times.`};}},
 {q:"Why is the mean-value estimate of 4/(1 + x²) more accurate than counting the points inside the quarter circle?",o:["it has a smaller standard deviation per trial","it uses more points","it is exact for polynomials"],a:0,e:"σ drops from 1.64 to 0.64."},
 {q:"Why is the Monte Carlo method advantageous in many dimensions?",o:["the error σ/√N does not depend explicitly on the number of dimensions","because random points are faster","because the error falls like 1/N²"],a:0,e:"A grid with N points has only N^(1/d) points per axis."},
 {q:"What is special about Halton points?",o:["they fill the domain as evenly as possible, without clusters or gaps","they are perfectly random","they lie on a regular grid"],a:0,e:"They are quasi-random: they have low discrepancy."},
];

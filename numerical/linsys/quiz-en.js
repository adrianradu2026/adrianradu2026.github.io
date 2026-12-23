// Quiz questions for the linear systems app (English).
const QUIZ=[
 {make(){const a=qr(2,9),b=qr(1,5),c=qr(1,5),d=qr(2,9);return{q:`Calculate the determinant of the matrix [[${a}, ${b}], [${c}, ${d}]].`,a:a*d-b*c,u:"",tol:0.001,e:`${a}·${d} − ${b}·${c} = ${a*d-b*c}.`};}},
 {make(){const n=qr(10,100,10);return{q:`Calculate approximately the operation count 2n³/3 for Gaussian elimination of a system with n = ${n} unknowns.`,a:2*n**3/3,u:"",tol:0.01,e:`2·${n}³/3 ≈ ${qf(2*n**3/3)}.`};}},
 {make(){const a=qr(2,9),b=qr(1,9);return{q:`Calculate the multiplier m = a₂₁/a₁₁ if a₁₁ = ${a} and a₂₁ = ${b}.`,a:b/a,u:"",tol:0.001,e:`m = ${b}/${a} ≈ ${qf(b/a)}.`};}},
 {make(){const k=qr(3,12);return{q:`Calculate: the condition number of a matrix is 10^${k}. About how many correct decimal digits remain in the solution, in double precision (about 16 digits)?`,a:16-k,u:"",tol:0.001,e:`About log₁₀ κ = ${k} digits are lost: ${16-k} remain.`};}},
 {q:"Calculate the optimal value ω = 2/(1 + sin(π/31)) for SOR on the 1D Poisson system with 30 unknowns.",a:2/(1+Math.sin(Math.PI/31)),u:"",tol:0.002,e:"sin(π/31) ≈ 0.1012, so ω ≈ 2/1.1012 ≈ 1.816."},
 {q:"Why is partial pivoting used?",o:["so that the multipliers do not exceed 1 and rounding errors are not amplified","so that the matrix becomes symmetric","to reduce the number of operations"],a:0,e:"A small pivot gives large multipliers, which multiply the rounding errors."},
 {q:"When does the Jacobi method converge for every starting point?",o:["when the spectral radius of the iteration matrix is smaller than 1","always","only for 2×2 systems"],a:0,e:"The error is multiplied asymptotically by ρ at each iteration."},
 {q:"How is the Gauss–Seidel spectral radius related to the Jacobi one for the tridiagonal system (−1, 2, −1)?",o:["it is its square","it is half of it","it is equal to it"],a:0,e:"That is why Gauss–Seidel needs about half the iterations of the Jacobi method."},
 {q:"What does changing the order of the equations do for iterative methods?",o:["it can turn a convergent method into a divergent one","nothing","it changes the solution of the system"],a:0,e:"The order decides from which coefficient each unknown is solved; diagonal dominance can be lost."},
];

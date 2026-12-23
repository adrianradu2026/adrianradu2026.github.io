// Quiz questions for the power method app (English).
const qsup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);   // digits as superscripts
const QUIZ=[
 {make(){const a=qr(1,5),b=qr(1,3),d=qr(1,5);const tr=a+d,dt=a*d-b*b,l=tr/2+Math.sqrt(tr*tr/4-dt);return{q:`Calculate the largest eigenvalue of the symmetric matrix [[${a}, ${b}], [${b}, ${d}]].`,a:l,u:"",tol:0.002,e:`λ = (a + d)/2 + √(((a − d)/2)² + b²) ≈ ${qf(l)}.`};}},
 {make(){const r=qr(2,9)/10,t=qr(6,12);const k=Math.ceil(t/-Math.log10(r));return{q:`Calculate: the ratio |λ₂/λ₁| is ${qf(r)}. About how many power-method steps reduce the error of the vector by a factor of 10^${t}?`,a:k,u:"",tol:0.06,e:`r^k = 10⁻${qsup(t)} ⇒ k = ${t}/(−log₁₀ ${qf(r)}) ≈ ${k}.`};}},
 {make(){const l1=qr(2,9),l2=qr(10,20),s=qr(1,9)+.5;const a=Math.abs(l1-s),b=Math.abs(l2-s);const tgt=a<b?l1:l2;return{q:`Calculate: a matrix has the eigenvalues ${l1} and ${l2}. To which eigenvalue does inverse iteration with shift σ = ${qf(s)} converge?`,a:tgt,u:"",tol:0.001,e:`It converges to the eigenvalue closest to σ: |${l1} − ${qf(s)}| = ${qf(a)}, |${l2} − ${qf(s)}| = ${qf(b)}.`};}},
 {q:"Calculate the square of the fundamental angular frequency for 6 equal masses connected between walls: ω² = 2 − 2cos(π/7).",a:2-2*Math.cos(Math.PI/7),u:"",tol:0.002,e:"cos(π/7) ≈ 0.90097, so ω² ≈ 0.19806 (in units of k/m)."},
 {q:"Which eigenvalue does the power method find?",o:["the one with the largest absolute value","the one with the smallest absolute value","the one closest to zero"],a:0,e:"The component along λ₁ grows fastest under repeated multiplication by A."},
 {q:"Which eigenvalue does inverse iteration (without shift) find?",o:["the one with the smallest absolute value","the one with the largest absolute value","their average"],a:0,e:"A⁻¹ has the eigenvalues 1/λᵢ; the largest of them comes from the smallest |λᵢ|."},
 {q:"What is the order of convergence of Rayleigh quotient iteration for symmetric matrices?",o:["cubic","linear","quadratic"],a:0,e:"The number of correct digits triples at each step."},
 {q:"Why does the power method not converge for the 90° rotation matrix?",o:["the eigenvalues are complex, ±i, and no real direction stays fixed","the matrix is not invertible","the starting vector is zero"],a:0,e:"The two eigenvalues have the same absolute value, and the vector keeps turning forever."},
];

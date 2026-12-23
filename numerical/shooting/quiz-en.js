// Quiz questions for the shooting method app (English).
const qsup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);   // digits as superscripts
const QUIZ=[
 {make(){const n=qr(0,6);return{q:`How many nodes (interior zero crossings) does the eigenstate with index n = ${n} have?`,a:n,u:"",abs:0.01,e:`State n has exactly n nodes (Sturm’s oscillation theorem).`};}},
 {make(){const n=qr(1,5);const v=n*n*Math.PI*Math.PI;return{q:`Calculate the energy of level ${n} in the infinite well of width 1, in units with ħ²/2m = 1: E = n²π².`,a:v,u:"",tol:0.01,e:`${n}²π² = ${qf(v)}.`};}},
 {make(){const n=qr(0,8);return{q:`Calculate the energy of level n = ${n} of the oscillator −ψ″ + x²ψ = Eψ.`,a:2*n+1,u:"",tol:0.001,e:`E = 2n + 1 = ${2*n+1}.`};}},
 {make(){const k=qr(4,14);const v=Math.ceil(k*Math.log2(10));return{q:`Bisection starts from an interval of length 1. At least how many iterations are needed to reduce it below 10⁻${qsup(k)}?`,a:v,u:"",tol:0.001,e:`2⁻ⁿ < 10⁻${qsup(k)} requires n ≥ ${k}·log₂10 ≈ ${qf(k*Math.log2(10))}, so n = ${v}.`};}},
 {make(){const k=qr(2,4);return{q:`The Numerov method has order 4. By what factor does the energy error drop if the number of steps grows ${2**k} times?`,a:16**k,u:"",tol:0.001,e:`(${2**k})⁴ = ${16**k}.`};}},
 {q:"Why are the energies of bound states discrete?",o:["only for certain energies does the solution from the left also satisfy the condition on the right","because the integration step is finite","because the potential is discretised"],a:0,e:"For other energies, the solution grows exponentially towards +∞ or −∞."},
 {q:"What advantage does the secant method have over bisection?",o:["it converges superlinearly, in far fewer iterations","it needs no function values","it always guarantees the lowest level"],a:0,e:"Bisection gains one bit per iteration; the secant also uses the size of F(E)."},
 {q:"What happens to the first two levels of a double well with a high barrier?",o:["they are very close, one symmetric and one antisymmetric state","they are exactly equal","they are separated by the barrier height"],a:0,e:"Their splitting is related to tunnelling through the barrier."},
];

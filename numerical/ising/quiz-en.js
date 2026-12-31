// Quiz questions for the Metropolis algorithm and Ising model app (English).
const QUIZ=[
 {make(){const s=qr(0,4)*2-4,h=qr(-5,5)/10,mn=x=>String(x).replace('-','−');const v=2*(s+h);return{q:`A spin sᵢ = +1 has neighbour sum Σsⱼ = ${mn(s)} and field h = ${mn(qf(h))}. Calculate ΔE = 2sᵢ(J·Σsⱼ + h) for flipping it, with J = 1.`,a:Math.round((v)*1e9)/1e9,u:"",abs:0.002,e:`ΔE = 2·(${mn(s)} + ${mn(qf(h))}) = ${mn(qf(v))}.`};}},
 {make(){const d=[4,8][qr(0,1)],t=qr(15,40)/10;const v=Math.exp(-d/t);return{q:`Calculate the Metropolis acceptance probability e^(−ΔE/T) for ΔE = ${d} and T = ${qf(t)}.`,a:v,u:"",tol:0.002,e:`e^(−${d}/${qf(t)}) = ${qf(v)}.`};}},
 {q:"Calculate the critical temperature Tc = 2/ln(1 + √2) of the Ising model on the square lattice (J = k_B = 1).",a:2.2692,u:"",tol:0.001,e:"Tc ≈ 2.269."},
 {make(){const t=qr(10,22)/10;const v=Math.pow(1-Math.pow(Math.sinh(2/t),-4),1/8);return{q:`Calculate the exact spontaneous magnetisation m = [1 − sinh⁻⁴(2/T)]^(1/8) for T = ${qf(t)}.`,a:v,u:"",tol:0.002,e:`m = ${qf(v)}.`};}},
 {make(){const t=qr(15,40)/10;const v=1-Math.exp(-2/t);return{q:`Calculate the probability of adding a parallel neighbour to the cluster in the Wolff algorithm, p = 1 − e^(−2J/T), for T = ${qf(t)}.`,a:v,u:"",tol:0.002,e:`p = 1 − e^(−2/${qf(t)}) = ${qf(v)}.`};}},
 {q:"When is a spin flip accepted in the Metropolis algorithm?",o:["always if ΔE ≤ 0, otherwise with probability e^(−ΔE/T)","only if ΔE < 0","with probability 1/2"],a:0,e:"The rule ensures detailed balance with the Boltzmann weight."},
 {q:"What is critical slowing down?",o:["near Tc, configurations change very slowly through single flips","the system stops at Tc","the computer works more slowly at Tc"],a:0,e:"The domains are very large and change with difficulty; cluster algorithms reduce it."},
 {q:"Why does the lattice stay magnetised up after the field becomes weakly negative, at low temperature?",o:["the state is metastable: a large enough nucleus must appear first","because the algorithm is wrong","because the energy does not depend on the field"],a:0,e:"This is how hysteresis arises."},
];

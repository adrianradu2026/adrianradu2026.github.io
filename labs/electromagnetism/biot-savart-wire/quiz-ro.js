// Întrebările quizului pentru laboratorul câmpul conductorului rectiliniu (română).
const MU=4e-7*Math.PI;
const QUIZ=[
 {q:"Câmpul unui conductor rectiliniu lung la distanța r este proporțional cu…",o:["1/r", "1/r²", "r"],a:0,
  e:"B = μ₀I/(2πr): liniile de câmp sunt cercuri, iar circulația 2πrB este egală cu μ₀I pentru orice cerc."},
 {q:"Două conductoare paralele cu curenți în același sens: la mijlocul distanței dintre ele câmpul este…",o:["zero", "dublul câmpului unui conductor", "același ca pentru un conductor"],a:0,
  e:"În punctul de mijloc cele două câmpuri sunt egale și opuse."},
 {q:"Anticipează, apoi verifică: dublezi distanța sondei față de un singur conductor. Câmpul…",o:["se înjumătățește", "devine de patru ori mai mic", "rămâne același"],a:0,
  e:"B ∝ 1/r."},
 {q:"Anticipează, apoi verifică: două conductoare cu curenți în sensuri opuse. Între ele, față de un singur conductor, câmpul este…",o:["mai puternic, fiindcă cele două câmpuri se adună", "mai slab, fiindcă cele două câmpuri se compensează parțial", "zero, fiindcă cele două câmpuri se compensează exact"],a:0,
  e:"Între conductoare cu curenți opuși cele două câmpuri circulare au același sens și se adună; în exterior se compensează parțial."},
 {q:`Măsoară în aplicație: un conductor, I = 100 A, sonda la r = 2,0 cm de conductor. Cât este B (abaterea de zero scăzută)?`,a:1.0,u:"mT",tol:0.04,e:`B = μ₀I/(2πr) = 2 × 10⁻⁷ × 100/0,02 T = 1,0 mT (se acceptă 4%).`},
 {q:`Măsoară în aplicație: două conductoare la 4 cm, curenți opuși de 100 A, sonda la mijloc. Cât este B?`,a:2.0,u:"mT",tol:0.04,e:`Fiecare conductor dă 1,0 mT la 2 cm, iar câmpurile se adună: 2,0 mT (se acceptă 4%).`},
 {make(){const I=qr(10,120),r=qr(10,100)/10,a=MU*I/(2*Math.PI*r/100)*1000;return{q:`Calculează: cât este câmpul la r = ${qf(r)} cm de un conductor rectiliniu lung parcurs de I = ${I} A?`,a,u:"mT",tol:0.01,e:`B = μ₀I/(2πr) = ${qf(a,3)} mT.`};}},
 {make(){const I=qr(20,120),s=I*2e-7*(1+qr(-5,5)/100)*1e5,a=2*Math.PI*s*1e-5/I*1e7;return{q:`Calculează: pentru I = ${I} A, graficul lui B în funcție de 1/r este o dreaptă cu panta ${qf(s,4)} × 10⁻⁵ T·m. Ce valoare a lui μ₀ rezultă?`,a,u:"× 10⁻⁷ T·m/A",tol:0.01,e:`μ₀ = 2π·pantă/I = ${qf(a,4)} × 10⁻⁷ T·m/A (valoarea acceptată este 4π × 10⁻⁷ ≈ 12,57 × 10⁻⁷).`};}}
];

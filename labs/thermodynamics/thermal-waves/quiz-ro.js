// Întrebările quizului pentru laboratorul undele termice (română).
const QUIZ=[
 {q:"O încălzire periodică aplicată la un capăt al unei bare metalice se propagă de-a lungul ei ca…",o:["o undă de temperatură puternic amortizată, tot mai întârziată cu distanța", "o undă neamortizată, care se propagă cu viteza sunetului în metal", "o schimbare instantanee de temperatură pe toată bara"],a:0,
  e:"Soluția ecuației căldurii este T ∝ e<sup>−x/δ</sup>·sin(2πt/P − x/δ), cu δ = √(DP/π)."},
 {q:"Difuzivitatea termică se obține din…",o:["panta întârzierii în funcție de distanță", "amplitudinea măsurată la primul senzor", "temperatura medie a întregii bare"],a:0,
  e:"Întârzierea pe o distanță L este Δt = L√(P/(4πD))."},
 {q:"Prezice, apoi verifică: fier în loc de cupru, aceeași distanță și aceeași perioadă. Întârzierea dintre cele două creste…",o:["este mai mare", "este mai mică", "este aceeași"],a:0,
  e:"Δt ∝ 1/√D: circa 23 mm²/s pentru fier față de circa 111 mm²/s pentru cupru."},
 {q:"Prezice, apoi verifică: o perioadă mai lungă (180 s în loc de 60 s). Unda este…",o:["mai lentă, dar mai puțin amortizată pe aceeași distanță", "mai rapidă, dar mai amortizată pe aceeași distanță", "neschimbată: diferă doar amplitudinea de la sursă"],a:0,
  e:"Viteza de fază este √(4πD/P), iar lungimea de amortizare √(DP/π) crește cu perioada."},
 {q:`Măsoară în aplicație: cupru, L = 25 mm, P = 120 s. Cât este întârzierea dintre crestele celor doi senzori?`,a:25*Math.sqrt(120/(4*Math.PI*111)),u:"s",tol:0.07,e:`Δt = L√(P/(4πD)) cu D ≈ 111 mm²/s: circa 7,3 s (se acceptă 7%).`},
 {q:`Măsoară în aplicație: fier. Ce difuzivitate obții din panta întârzierii în funcție de L?`,a:23,u:"mm²/s",tol:0.07,e:`D ≈ 23 mm²/s pentru fier (se acceptă 7%).`},
 {make(){const D=[111,92,23,165,12.5,44][qr(0,5)],P=[60,90,120,180][qr(0,3)],a=Math.sqrt(4*Math.PI*D/P);return{q:`Calculează: D = ${qf(D)} mm²/s și P = ${P} s. Cât este viteza de fază a undei termice?`,a,u:"mm/s",tol:0.01,e:`v = √(4πD/P) = ${qf(a,3)} mm/s.`};}},
 {make(){const P=[60,90,120,180][qr(0,3)],D0=[111,92,23,165,34,68][qr(0,5)],k=Math.round(Math.sqrt(P/(4*Math.PI*D0))*1000)/1000,a=P/(4*Math.PI*k*k);return{q:`Calculează: la P = ${P} s întârzierea crește cu distanța cu panta ${qf(k,4)} s/mm. Cât este difuzivitatea?`,a,u:"mm²/s",tol:0.01,e:`D = P/(4π·pantă²) = ${qf(a,3)} mm²/s.`};}}
];

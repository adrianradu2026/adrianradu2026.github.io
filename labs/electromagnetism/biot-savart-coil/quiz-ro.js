// Întrebările quizului pentru laboratorul câmpul spirelor și bobinelor (română).
const MU=4e-7*Math.PI;
const QUIZ=[
 {q:"Pe axa unei spire circulare, departe de ea (z ≫ R), câmpul scade ca…",o:["1/z³", "1/z", "1/z²"],a:0,
  e:"B = μ₀NIR²/[2(R² + z²)<sup>3/2</sup>] → μ₀NIR²/(2z³): la distanță mare spira se comportă ca un dipol magnetic."},
 {q:"La capetele unui solenoid lung, câmpul pe axă este…",o:["circa jumătate din câmpul din centru", "practic zero", "același ca și câmpul din centru"],a:0,
  e:"B = (μ₀NI/2L)(cos α₁ + cos α₂); la un capăt un unghi este 90°, celălalt aproape 0°, deci B ≈ μ₀NI/(2L)."},
 {q:"Anticipează, apoi verifică: aceleași N și I, raza spirei de 3 cm în loc de 6 cm. Câmpul în centru…",o:["se dublează", "se înjumătățește", "rămâne același"],a:0,
  e:"B = μ₀NI/(2R): o spiră mai mică are firul mai aproape de centru."},
 {q:"Anticipează, apoi verifică: un solenoid cu de două ori mai multe spire (aceeași lungime), același curent. Câmpul în centru…",o:["se dublează", "rămâne același", "devine de patru ori mai mare"],a:0,
  e:"B ∝ N/L: câmpul este proporțional cu numărul de spire pe unitatea de lungime."},
 {q:`Măsoară în aplicație: spire R = 6 cm, N = 3, I = 4,00 A, sonda în centru. Cât este B (cu abaterea de zero scăzută)?`,a:MU*3*4/(2*0.06)*1000,u:"mT",tol:0.03,e:`B = μ₀NI/(2R) ≈ ${qf(MU*12/0.12*1000,3)} mT (se acceptă 3%).`},
 {q:`Măsoară în aplicație: solenoidul cu 300 de spire (lungime 16 cm, diametru 2,6 cm), I = 2,00 A, sonda în centru. Cât este B?`,a:MU*300*2/Math.sqrt(0.16**2+4*0.013**2)*1000,u:"mT",tol:0.03,e:`B = μ₀NI/√(L² + 4R²) ≈ ${qf(MU*600/Math.sqrt(0.0256+0.000676)*1000,3)} mT (se acceptă 3%).`},
 {make(){const N=qr(1,10),R=qr(2,10),I=qr(1,5),z=qr(0,10),a=MU*N*I*(R/100)**2/(2*((R/100)**2+(z/100)**2)**1.5)*1000;return{q:`Calculează: o bobină plată cu N = ${N} spire de rază R = ${R} cm este parcursă de I = ${I} A. Cât este B pe axa ei la z = ${z} cm de centru?`,a,u:"mT",tol:0.01,e:`B = μ₀NIR²/[2(R² + z²)<sup>3/2</sup>] = ${qf(a,3)} mT.`};}},
 {make(){const N=qr(1,10)*100,L=qr(20,60),I=qr(1,5),a=MU*N*I/(L/100)*1000;return{q:`Calculează: un solenoid lung cu ${N} spire și lungimea ${L} cm este parcurs de I = ${I} A. Cât este câmpul în interior, departe de capete?`,a,u:"mT",tol:0.01,e:`B = μ₀NI/L = ${qf(a,3)} mT.`};}}
];

// Întrebările quizului pentru laboratorul spectroscopul cu prismă (română).
const QUIZ=[
 {q:"De ce fiecare element emite propriul set de linii spectrale?",o:["atomii lui au niveluri de energie proprii, iar fiecare linie este o tranziție între două dintre ele", "fiecare element ajunge în lampă la altă temperatură, care fixează culoarea luminii lui", "prisma deviază și colorează diferit lumina fiecărei lămpi așezate în fața fantei"],a:0,
  e:"hν = E<sub>i</sub> − E<sub>f</sub>: setul de niveluri, deci și setul de linii, este caracteristic elementului."},
 {q:"O soluție colorată așezată în fața unui bec cu incandescență produce…",o:["benzi întunecate în spectrul continuu, la lungimile de undă pe care le absoarbe", "linii luminoase pe fond întunecat, la lungimile de undă pe care le absoarbe", "o slăbire uniformă a întregului spectru, fără benzi"],a:0,
  e:"Becul dă un spectru continuu; soluția de permanganat absoarbe mai ales în verde, de aceea pare violetă."},
 {q:"Prezice, apoi verifică: deschizi fanta larg. Liniile spectrale…",o:["se lățesc, iar liniile apropiate se contopesc", "se îngustează, iar liniile apropiate se separă", "își păstrează lățimea, dar se deplasează spre roșu"],a:0,
  e:"Fiecare linie este o imagine a fantei: fanta îngustă dă linii fine, dar slabe, cea largă linii luminoase, dar late."},
 {q:"Prezice, apoi verifică: pe scala spectroscopului cu prismă, liniile sunt mai înghesuite…",o:["spre capătul roșu, unde dispersia prismei este mai mică", "spre capătul violet, unde dispersia prismei este mai mică", "nicăieri: scala unei prisme este uniformă în lungimi de undă"],a:0,
  e:"Indicele de refracție variază mai repede la lungimi de undă mici, deci capătul violet este întins, iar cel roșu comprimat; de aceea este nevoie de o curbă de etalonare."},
 {q:`Măsoară în aplicație: după etalonarea cu mercur, măsoară linia galbenă a lămpii cu sodiu. Ce lungime de undă obții?`,a:589.3,u:"nm",abs:4,e:`Dubletul D al sodiului: 589,0 și 589,6 nm, media 589,3 nm (se acceptă ±4 nm).`},
 {q:`Măsoară în aplicație: tubul cu heliu, cea mai intensă linie dintre pozițiile liniilor mercurului de la 435,8 și 491,6 nm. Ce lungime de undă obții?`,a:447.1,u:"nm",abs:4,e:`Linia heliului de la 447,1 nm (se acceptă ±4 nm).`},
 {make(){const l=qr(400,700),a=1239.84/l;return{q:`Calculează: cât este energia unui foton cu λ = ${l} nm?`,a,u:"eV",tol:0.01,e:`E = hc/λ = 1239,84 eV·nm/λ = ${qf(a,4)} eV.`};}},
 {make(){const l=qr(400,700),a=2.99792458e8/(l*1e-9)/1e14;return{q:`Calculează: cât este frecvența luminii cu λ = ${l} nm?`,a,u:"× 10¹⁴ Hz",tol:0.01,e:`ν = c/λ = ${qf(a,4)} × 10¹⁴ Hz.`};}}
];

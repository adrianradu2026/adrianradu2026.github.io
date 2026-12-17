// Întrebările quizului pentru laboratorul inelele lui Newton (română).
const QUIZ=[
 {q:"În lumină reflectată, centrul figurii (unde lentila atinge placa) este…",o:["întunecat", "luminos", "colorat"],a:0,
  e:"Grosimea stratului este zero, dar reflexia pe placă (mediu mai dens) adaugă o jumătate de lungime de undă: cele două unde sunt în antifază."},
 {q:"De ce se folosește panta lui D<sub>k</sub>² în funcție de k, în loc de un singur inel?",o:["un mic spațiu în centru (praf) deplasează numerotarea, dar nu și panta", "inelele sunt ușor eliptice, iar panta mediază cele două diametre ale lor", "microscopul are o eroare de zero care afectează doar primul inel"],a:0,
  e:"Cu un spațiu e₀, D<sub>k</sub>² = 4λR(k + k₀)/n; constanta k₀ doar deplasează dreapta, iar panta ei 4λR/n nu este afectată."},
 {q:"Prezice, apoi verifică: pui apă între lentilă și placă. Inelele…",o:["se strâng: diametrele lor scad de √1,333 ori", "se lărgesc: diametrele lor cresc de √1,333 ori", "nu se schimbă: le scade doar contrastul"],a:0,
  e:"D<sub>k</sub>² = 4kλR/n: grosimea optică a stratului este de n ori mai mare, deci fiecare inel apare la o rază mai mică."},
 {q:"Prezice, apoi verifică: spre exterior, inelele…",o:["sunt tot mai dese", "sunt echidistante", "sunt tot mai rare"],a:0,
  e:"Grosimea crește ca r², deci r<sub>k</sub> ∝ √k: distanța dintre inele succesive scade."},
 {q:`Măsoară în aplicație: lampa cu sodiu, R = 1 m, aer. Cât este D₁₀² − D₅², în mm²?`,a:5*4*589.3e-9*1e6,u:"mm²",tol:0.02,e:`D<sub>k+m</sub>² − D<sub>k</sub>² = 4mλR/n = 5 × 4 × 589,3 nm × 1 m ≈ 11,79 mm² (se acceptă 2%).`},
 {q:`Măsoară în aplicație: lampa cu sodiu, R = 1 m, apă între lentilă și placă. Cât este panta dreptei D<sub>k</sub>² în funcție de k, în mm² pe ordin?`,a:4*589.3e-9/1.333*1e6,u:"mm²",tol:0.02,e:`panta = 4λR/n = 2,357 mm²/1,333 ≈ 1,768 mm² (se acceptă 2%).`},
 {make(){const l=[546.1,589.3,632.8][qr(0,2)],R=[0.5,1,2][qr(0,2)],k=qr(1,20),a=2*Math.sqrt(k*l*1e-9*R)*1000;return{q:`Calculează: lumină de ${qf(l)} nm, o lentilă cu R = ${qf(R)} m, strat de aer. Cât este diametrul inelului întunecat k = ${k} (contact perfect)?`,a,u:"mm",tol:0.01,e:`D<sub>k</sub> = 2√(kλR) = ${qf(a,3)} mm.`};}},
 {make(){const l=[546.1,589.3,632.8][qr(0,2)],s=qr(100,900)/100,a=s*1e-6/(4*l*1e-9);return{q:`Calculează: cu lumină de ${qf(l)} nm în aer, dreapta D<sub>k</sub>² în funcție de k are panta ${qf(s,3)} mm². Cât este raza de curbură a lentilei?`,a,u:"m",tol:0.01,e:`R = pantă/(4λ) = ${qf(a,3)} m.`};}}
];

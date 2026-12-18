// Întrebările quizului pentru laboratorul atenuarea radiației gamma (română).
const QUIZ=[
 {q:"Intensitatea unui fascicul gamma îngust scade exponențial cu grosimea deoarece…",o:["fiecare foton este scos din fascicul într-un singur eveniment", "fotonii sunt frânați treptat de-a lungul drumului", "detectorul se saturează când plăcile sunt prea subțiri"],a:0,
  e:"dN = −μN dx dă N = N₀e<sup>−μx</sup>; particulele încărcate, în schimb, își pierd energia treptat și au un parcurs."},
 {q:"În geometria cu fascicul larg, coeficientul de atenuare aparent este mai mic deoarece…",o:["fotonii împrăștiați în plăci mai ajung la detector", "sursa pare mai intensă când nu este colimată", "plăcile sunt efectiv mai subțiri pentru un fascicul larg"],a:0,
  e:"Fotonii împrăștiați sunt numărați ca și cum nu ar fi interacționat (build-up); colimatorul din fața detectorului îi elimină."},
 {q:"Prezice, apoi verifică: plăci de plumb, ⁶⁰Co în loc de ¹³⁷Cs. Radiația este…",o:["mai penetrantă: coeficientul de atenuare este mai mic", "mai puțin penetrantă: coeficientul de atenuare este mai mare", "la fel de penetrantă: coeficientul este același"],a:0,
  e:"În plumb, μ/ρ scade de la 0,110 cm²/g la 662 keV la 0,059 cm²/g la 1,25 MeV."},
 {q:"Prezice, apoi verifică: aceeași masă pe unitatea de arie (g/cm²) de aluminiu, fier sau cupru atenuează fotonii de 662 keV…",o:["aproape la fel: μ/ρ este aproape același", "foarte diferit: μ/ρ crește cu densitatea", "deloc: doar plumbul îi atenuează"],a:0,
  e:"La aceste energii domină împrăștierea Compton, care depinde de numărul de electroni pe gram, aproape același pentru elementele ușoare și medii; plumbul diferă din cauza efectului fotoelectric."},
 {q:`Măsoară în aplicație: ¹³⁷Cs, plăci de plumb, fascicul îngust. Ce coeficient masic de atenuare obții?`,a:0.110,u:"cm²/g",tol:0.08,e:`μ/ρ ≈ 0,110 cm²/g pentru plumb la 662 keV (se acceptă 8%).`},
 {q:`Măsoară în aplicație: ¹³⁷Cs, plumb, fascicul îngust. Cât este grosimea de înjumătățire?`,a:Math.LN2/(0.110*11.35),u:"cm",tol:0.08,e:`d<sub>½</sub> = ln 2/μ, cu μ = 0,110 cm²/g × 11,35 g/cm³ ≈ 1,25 cm⁻¹: circa 0,56 cm (se acceptă 8%).`},
 {make(){const mu=qr(20,150)/100,d=qr(5,40)/10,a=Math.exp(-mu*d);return{q:`Calculează: μ = ${qf(mu)} cm⁻¹. Ce fracțiune din fotonii unui fascicul îngust trece prin ${qf(d)} cm?`,a,u:"",tol:0.01,e:`N/N₀ = e<sup>−μd</sup> = ${qf(a,3)}.`};}},
 {make(){const mu=qr(20,150)/100,a=Math.LN2/mu;return{q:`Calculează: μ = ${qf(mu)} cm⁻¹. Cât este grosimea de înjumătățire?`,a,u:"cm",tol:0.01,e:`d<sub>½</sub> = ln 2/μ = ${qf(a,3)} cm.`};}}
];

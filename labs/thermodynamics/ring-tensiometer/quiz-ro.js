// Întrebările quizului pentru laboratorul tensiometrul cu inel (română).
const QUIZ=[
 {q:"Forța maximă asupra unui inel subțire de rază R scos dintr-un lichid este F = 4πRσ, nu 2πRσ, deoarece…",o:["pelicula de lichid trage atât de marginea interioară, cât și de cea exterioară a inelului", "inelul este cântărit de două ori, o dată în lichid și o dată în aer", "tensiunea superficială a lichidului se dublează chiar înainte de rupere"],a:0,
  e:"Pelicula are două suprafețe, fiecare de lungime 2πR."},
 {q:"Tensiunea superficială este…",o:["forța pe unitatea de lungime care acționează de-a lungul suprafeței unui lichid", "presiunea din interiorul lichidului, chiar sub suprafața lui liberă", "greutatea lichidului ridicat de inel, pe unitatea de arie"],a:0,
  e:"σ se măsoară în N/m = J/m²."},
 {q:"Prezice, apoi verifică: același lichid la 40 °C în loc de 15 °C. Forța maximă…",o:["scade puțin", "crește puțin", "nu se schimbă"],a:0,
  e:"Pentru apă σ scade cu circa 0,15 mN/m pe kelvin."},
 {q:"Prezice, apoi verifică: inel cu raza de 12 mm în loc de 6 mm, același lichid. Forța maximă…",o:["se dublează", "devine de patru ori mai mare", "rămâne aceeași"],a:0,
  e:"F<sub>max</sub> = 4πRσ este proporțională cu raza; panta lui F<sub>max</sub>(R) dă σ."},
 {q:`Măsoară în aplicație: apă la 20 °C, inel cu raza de 9 mm. Cât este forța maximă chiar înainte de ruperea peliculei?`,a:4*Math.PI*9*72.8/1000,u:"mN",tol:0.04,e:`F<sub>max</sub> = 4πRσ = 4π × 9 mm × 72,8 mN/m ≈ 8,23 mN (se acceptă 4%).`},
 {q:`Măsoară în aplicație: etanol la 20 °C. Ce tensiune superficială obții din panta lui F<sub>max</sub>(R)?`,a:22.3,u:"mN/m",tol:0.05,e:`σ (mN/m) = 1000·pantă (mN/mm)/(4π) ≈ 22,3 mN/m pentru etanol (se acceptă 5%).`},
 {make(){const s=qr(200,750)/10,R=[6,9,12,15][qr(0,3)],a=4*Math.PI*R*s/1000;return{q:`Calculează: σ = ${qf(s)} mN/m, inel cu raza de ${R} mm. Cât este forța maximă?`,a,u:"mN",tol:0.01,e:`F<sub>max</sub> = 4πRσ = ${qf(a,3)} mN.`};}},
 {make(){const s0=qr(200,750)/10,k=Math.round(4*Math.PI*s0)/1000,a=k*1000/(4*Math.PI);return{q:`Calculează: dreapta F<sub>max</sub>(R) are panta ${qf(k,4)} mN/mm. Cât este tensiunea superficială?`,a,u:"mN/m",tol:0.01,e:`σ (mN/m) = 1000·pantă (mN/mm)/(4π) = ${qf(a,3)} mN/m.`};}}
];

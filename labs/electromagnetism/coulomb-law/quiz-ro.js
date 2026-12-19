// Întrebările quizului pentru laboratorul forța electrostatică (română).
const E0=8.8541878e-12,G=9.80665,MF=(r,d,U)=>E0*Math.PI*(r/100)**2*(U*1e3)**2/(2*(d/1000)**2)/G*1000;   // apparent mass in g
const QUIZ=[
 {q:"Forța de atracție dintre armăturile unui condensator plan este F = ε₀SU²/(2d²). Factorul 1/2 apare deoarece…",o:["fiecare armătură se află în câmpul E/2 produs doar de cealaltă armătură", "doar jumătate din sarcina fiecărei armături este liberă", "armăturile sunt circulare, nu pătrate, deci aria este mai mică"],a:0,
  e:"Câmpul E = U/d dintre armături este suma câmpurilor celor două armături; asupra unei armături nu acționează propriul câmp."},
 {q:"Dacă dublezi tensiunea la distanță fixă, forța…",o:["devine de patru ori mai mare", "devine de două ori mai mare", "rămâne exact aceeași"],a:0,
  e:"F ∝ U²: atât sarcina, cât și câmpul sunt proporționale cu U."},
 {q:"Anticipează, apoi verifică: aceeași tensiune, distanța dublată. Creșterea masei aparente…",o:["devine de patru ori mai mică", "devine de două ori mai mică", "rămâne exact aceeași"],a:0,
  e:"F ∝ 1/d²."},
 {q:"Anticipează, apoi verifică: armăturile mai mari (raza 8 cm în loc de 6 cm), aceleași U și d. Forța…",o:["crește de circa 1,8 ori", "rămâne aceeași", "crește de circa 1,3 ori"],a:0,
  e:"F ∝ S ∝ r²: (8/6)² ≈ 1,78."},
 {make(){const a=MF(6,4,3);return{q:`Măsoară în aplicație: armături cu raza 6 cm, distanța 4 mm, U = 3,0 kV. Cât este creșterea indicației balanței m − m₀?`,a,u:"g",tol:0.07,e:`F = ε₀SU²/(2d²) ≈ 28 mN, adică Δm = F/g ≈ ${qf(a,3)} g (se acceptă 7%: câmpurile de margine și o mică eroare a distanței adaugă câteva procente).`};}},
 {q:`Măsoară în aplicație: armături și distanță fixe; cât este raportul dintre indicațiile Δm la 4 kV și la 2 kV?`,a:4,u:"",tol:0.06,e:`F ∝ U², deci raportul este 4 (se acceptă 6%).`},
 {make(){const r=[6,8][qr(0,1)],d=qr(2,6),U=qr(10,50)/10,a=MF(r,d,U);return{q:`Calculează: armături cu raza ${r} cm, distanța ${d} mm, U = ${qf(U)} kV. Ce creștere a masei aparente arată balanța? (g = 9,807 m/s²)`,a,u:"g",tol:0.01,e:`Δm = ε₀πr²U²/(2d²g) = ${qf(a,3)} g.`};}},
 {make(){const r=[6,8][qr(0,1)],d=qr(2,6),s=E0*(1+qr(-5,5)/100)*Math.PI*(r/100)**2/(2*(d/1000)**2),a=2*s*(d/1000)**2/(Math.PI*(r/100)**2)*1e12;return{q:`Calculează: pentru armături cu raza ${r} cm la ${d} mm, dreapta F în funcție de U² are panta ${qf(s,4)} N/V². Ce valoare a lui ε₀ rezultă?`,a,u:"× 10⁻¹² F/m",tol:0.01,e:`ε₀ = 2d²·pantă/S = ${qf(a,4)} × 10⁻¹² F/m.`};}}
];

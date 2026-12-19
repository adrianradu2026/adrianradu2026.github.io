// Întrebările quizului pentru laboratorul vitezei sunetului în solide (română).
const QUIZ=[
 {q:"Unde se adună pulberea în tubul lui Kundt?",o:["în nodurile de deplasare ale undei staționare din aer","în ventrele de deplasare","uniform de-a lungul tubului"],a:0,e:"În ventre aerul vibrează puternic și aruncă pulberea, care se depune unde aerul stă pe loc."},
 {q:"De ce oțelul și aluminiul au viteze ale sunetului aproape egale?",o:["raportul E/ρ este aproape același","au aceeași densitate","au același modul de elasticitate"],a:0,e:"v = √(E/ρ); oțelul are E și ρ de aproape trei ori mai mari."},
 {q:"Prezice, apoi verifică: prinzi bara la L/4 și 3L/4 în loc de mijloc. Distanța dintre grămezi…",o:["se înjumătățește","se dublează","rămâne aceeași"],a:0,e:"Frecvența se dublează (armonica a doua), deci λ în aer se înjumătățește."},
 {q:"Prezice, apoi verifică: folosești bara de 1500 mm în loc de cea de 1000 mm, prinsă la mijloc. Distanța dintre grămezi…",o:["crește de 1,5 ori","scade de 1,5 ori","rămâne aceeași"],a:0,e:"f = v/(2L) scade, deci λ_aer = v_aer/f crește proporțional cu L."},
 {q:"Măsoară în aplicație: cât este raportul dintre viteza sunetului în oțel și în cupru?",a:1.37,u:"",tol:0.05,e:"Aproximativ 5150/3750 ≈ 1,37."},
 {q:"Măsoară în aplicație: cât este raportul dintre vitezele obținute pentru aceeași bară prin cele două metode (Kundt împărțit la timpul de zbor)?",a:1,u:"",tol:0.02,e:"Metodele măsoară aceeași viteză: raportul este 1."},
 {make(){const t=qr(18,26),L=qr(10,15)/10,d=qr(60,100),v=331.3*Math.sqrt(1+t/273.15)*L/(d/1000);return{q:`Calculează: la ${t} °C, bara de ${qf(L)} m prinsă la mijloc produce în tubul lui Kundt grămezi la ${d} mm una de alta. Cât este viteza sunetului în bară?`,a:v,u:"m/s",tol:0.01,e:`v = v_aer·L/d, cu v_aer = 331,3√(1 + t/273,15); v = ${qf(v,4)} m/s.`};}},
 {make(){const rho=qr(26,90)*100,v=qr(34,55)*100,E=rho*v*v/1e9;return{q:`Calculează: un material cu densitatea ${rho} kg/m³ conduce sunetul cu ${v} m/s. Cât este modulul lui Young?`,a:E,u:"GPa",tol:0.01,e:`E = ρv² = ${qf(E,3)} GPa.`};}}
];

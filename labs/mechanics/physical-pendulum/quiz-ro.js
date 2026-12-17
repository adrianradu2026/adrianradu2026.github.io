// Întrebările quizului pentru laboratorul pendulul fizic (română).
const G=9.8055,TR=(R1,R2)=>{const k2=(R1*R1+R2*R2)/2,d=R1;return 2*Math.PI*Math.sqrt((k2+d*d)/(G*d)/100);};   // ring on a knife edge, cm
const QUIZ=[
 {q:"Pendulul fizic are aceeași perioadă ca un pendul simplu de lungime…",o:["(k² + d²)/d, lungimea redusă", "d, distanța de la axă la centrul de masă", "k, raza de girație"],a:0,
  e:"T = 2π√((k² + d²)/(gd)) este perioada unui pendul simplu de lungime l = (k² + d²)/d, întotdeauna mai mare decât d."},
 {q:"Dacă se neglijează corecția de amplitudine finită, valoarea lui g calculată dintr-o perioadă măsurată la θ<sub>0</sub> = 20°…",o:["iese prea mică, cu circa 0,8%", "iese prea mare, cu circa 0,8%", "nu este afectată de amplitudine"],a:0,
  e:"La amplitudine finită T ≈ T<sub>0</sub>(1 + θ<sub>0</sub>²/16): perioada măsurată este mai mare decât T<sub>0</sub>, iar g ∝ 1/T² iese mai mic. La 4° efectul este doar de 0,03%."},
 {q:"Prezice, apoi verifică: la bara cu orificii, pe măsură ce orificiul de suspensie se mută de la centrul de masă spre capăt, perioada…",o:["întâi scade, are un minim la d = k, apoi crește", "scade tot timpul, până la un minim la capăt", "crește tot timpul, până la un maxim la capăt"],a:0,
  e:"T² ∝ (k² + d²)/d = d + k²/d are un minim la d = k: foarte aproape de centrul de masă pendulul este foarte lent, iar departe de el lungimea redusă mare îl face din nou lent."},
 {q:"Prezice, apoi verifică: cu cronometrul manual în loc de poarta optică, pentru același N…",o:["rezultatele pentru g sunt mult mai împrăștiate", "rezultatele sunt mai precise", "rezultatele sunt sistematic mai mari"],a:0,
  e:"Eroarea de reacție de circa 0,08 s la pornire și la oprire este mult mai mare decât 1 ms al numărătorului electronic; la N mare contribuția ei relativă scade, dar poarta optică rămâne mult mai bună."},
 {make(){const a=TR(10.5,21)*(1+(4*Math.PI/180)**2/16);return{q:`Măsoară în aplicație: inel pe muchie de cuțit, R<sub>1</sub> = 10,5 cm, R<sub>2</sub> = 21 cm, θ<sub>0</sub> = 4°, poarta optică. Cât este perioada T = t/N?`,a,u:"s",tol:0.005,e:`d = R<sub>1</sub>, k² = (R<sub>1</sub>² + R<sub>2</sub>²)/2, T = 2π√((k² + d²)/(gd)) ≈ ${qf(a,4)} s (se acceptă 0,5%).`};}},
 {make(){const a=TR(7,14)*(1+(4*Math.PI/180)**2/16);return{q:`Măsoară în aplicație: inel cu R<sub>1</sub> = 7 cm, R<sub>2</sub> = 14 cm, θ<sub>0</sub> = 4°, poarta optică. Cât este perioada?`,a,u:"s",tol:0.005,e:`Lungimea redusă este (k² + d²)/d = 24,5 cm, deci T ≈ ${qf(a,4)} s (se acceptă 0,5%).`};}},
 {make(){const k=qr(50,250)/10,d=qr(30,300)/10,g0=9.8055,T=Math.round(2*Math.PI*Math.sqrt((k*k+d*d)/(g0*d)/100)*1000)/1000,a=4*Math.PI**2*(k*k+d*d)/100/(d*T*T);return{q:`Calculează: un corp cu raza de girație k = ${qf(k,3)} cm, suspendat la d = ${qf(d,3)} cm de centrul lui de masă, are perioada T = ${qf(T)} s la amplitudine mică. Cât este g?`,a,u:"m/s²",tol:0.01,e:`g = 4π²(k² + d²)/(dT²) = ${qf(a)} m/s².`};}},
 {make(){const k=qr(50,250)/10,d=qr(30,300)/10,a=(k*k+d*d)/d;return{q:`Calculează: cât este lungimea redusă a unui pendul fizic cu k = ${qf(k,3)} cm și d = ${qf(d,3)} cm?`,a,u:"cm",tol:0.01,e:`l = (k² + d²)/d = ${qf(a)} cm.`};}}
];

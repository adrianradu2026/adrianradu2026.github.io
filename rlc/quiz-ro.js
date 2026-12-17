// Întrebările quizului pentru aplicația cu circuitul RLC serie (română).
const QUIZ=[
 {q:'La rezonanță, într-un circuit RLC serie, curentul este…',o:['maxim și în fază cu tensiunea sursei','minim și în fază cu tensiunea sursei','maxim și defazat cu 90° față de tensiune'],a:0,
  e:'La f<sub>0</sub> reactanțele se compensează, X<sub>L</sub> = X<sub>C</sub>, deci |Z| = R este minimă: I = U/R este maxim și φ = 0 (cos φ = 1).'},
 {q:'Sub frecvența de rezonanță (f < f<sub>0</sub>), circuitul RLC serie se comportă…',o:['capacitiv: curentul este înaintea tensiunii','inductiv: curentul rămâne în urma tensiunii','ca un rezistor pur'],a:0,
  e:'La frecvențe joase X<sub>C</sub> = 1/ωC este mai mare decât X<sub>L</sub> = ωL, deci X = X<sub>L</sub> − X<sub>C</sub> < 0 și φ < 0: curentul este înaintea tensiunii.'},
 {q:'Prezice, apoi verifică (R = 10 Ω, L = 100 mH, C = 10 µF, U<sub>0</sub> = 10 V, frecvența f<sub>0</sub>): tensiunea efectivă pe condensator, comparată cu tensiunea efectivă a sursei U, este…',o:['de circa 10 ori mai mare','de circa 10 ori mai mică','practic egală cu ea'],a:0,
  e:'La rezonanță U<sub>L</sub> = U<sub>C</sub> = Q<sub>0</sub>U, cu Q<sub>0</sub> = (1/R)√(L/C) = 10 aici: U<sub>C</sub> ≈ 70,7 V, în timp ce U = 7,07 V. Tensiunile pe L și pe C se compensează în sumă.'},
 {q:'Prezice, apoi verifică: mărești R, păstrând L și C. Frecvența de rezonanță și lărgimea de bandă Δf…',o:['f<sub>0</sub> rămâne aceeași, Δf crește','f<sub>0</sub> scade, Δf rămâne aceeași','cresc amândouă'],a:0,
  e:'f<sub>0</sub> = 1/(2π√(LC)) nu depinde de R, iar Δf = f<sub>0</sub>/Q<sub>0</sub> = R/(2πL) crește cu R: curba de rezonanță devine mai joasă și mai largă.'},
 {q:'Măsoară în aplicație: R = 10 Ω, L = 100 mH, C = 10 µF, U<sub>0</sub> = 10 V, frecvența f<sub>0</sub> (rezonanța). Cât este curentul efectiv I, în mA?',a:10/Math.SQRT2/10*1000,u:'mA',tol:0.01,
  e:'La rezonanță |Z| = R, deci I = U/R = (U<sub>0</sub>/√2)/R ≈ 707 mA (se acceptă 1%).'},
 {make(){const w=2*Math.PI*100,Z=Math.hypot(10,w*0.1-1/(w*1e-5));return{q:'Măsoară în aplicație: R = 10 Ω, L = 100 mH, C = 10 µF, frecvența fixată manual la f = 100 Hz. Cât este impedanța |Z|?',a:Z,u:'Ω',tol:0.01,
  e:`X<sub>L</sub> = ωL ≈ 62,8 Ω, X<sub>C</sub> = 1/ωC ≈ 159,2 Ω, |Z| = √(R² + (X<sub>L</sub> − X<sub>C</sub>)²) ≈ ${qf(Z)} Ω (se acceptă 1%).`};}},
 {make(){const L=qr(1,100)*10,C=qr(1,100),f=1/(2*Math.PI*Math.sqrt(L*1e-3*C*1e-6));return{q:`Calculează: L = ${L} mH și C = ${C} µF în serie. Cât este frecvența de rezonanță f<sub>0</sub>?`,a:f,u:'Hz',tol:0.01,
  e:`f<sub>0</sub> = 1/(2π√(LC)) = ${qf(f)} Hz.`};}},
 {make(){const R=qr(1,100),L=qr(1,100)*10,C=qr(1,100),Q=Math.sqrt(L*1e-3/(C*1e-6))/R;return{q:`Calculează: R = ${R} Ω, L = ${L} mH, C = ${C} µF în serie. Cât este factorul de calitate Q<sub>0</sub>?`,a:Q,u:'',tol:0.01,
  e:`Q<sub>0</sub> = (1/R)√(L/C) = ${qf(Q)}. Îl poți verifica în tabelul aplicației.`};}}
];

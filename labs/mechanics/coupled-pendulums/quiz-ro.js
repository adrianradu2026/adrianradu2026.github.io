// Întrebările quizului pentru pendule cuplate (română).
const QUIZ=[
 {q:"De ce perioada modului în fază nu depinde de resort?",o:["resortul nu se deformează","resortul este prea slab","pendulele sunt grele"],a:0,e:"Pendulele se mișcă la fel, deci distanța dintre punctele de prindere rămâne constantă."},
 {q:"Ce se întâmplă cu schimbul de energie dacă pendulele nu sunt identice?",o:["nu mai este complet","devine mai rapid și complet","dispare cu totul"],a:0,e:"Modurile nu mai au amplitudini egale în fiecare pendul, așa că primul pendul nu se mai oprește de tot."},
 {q:"Prezice, apoi verifică: dacă muți resortul mai departe de axe, perioada bătăilor…",o:["scade","crește","rămâne aceeași"],a:0,e:"Cuplajul κ crește ca a², deci ω₂ − ω₁ crește."},
 {q:"Prezice, apoi verifică: față de T₁, perioada modului în antifază este…",o:["mai mică","mai mare","egală"],a:0,e:"Resortul adaugă un moment de revenire: ω₂ > ω₁."},
 {make(){const a=qr(170,200)/100,b=a-qr(4,20)/100,t=a*b/(a-b);return{q:`Calculează: perioada bătăilor pentru T₁ = ${qf(a,3)} s și T₂ = ${qf(b,3)} s (în s).`,a:t,u:"s",tol:0.01,e:`T_b = T₁·T₂/(T₁ − T₂) = ${qf(t,3)} s.`};}},
 {make(){const a=qr(170,200)/100,b=a-qr(4,20)/100,K=(a*a-b*b)/(a*a+b*b);return{q:`Calculează: gradul de cuplaj pentru T₁ = ${qf(a,3)} s și T₂ = ${qf(b,3)} s.`,a:K,u:"",tol:0.02,e:`K = (T₁² − T₂²)/(T₁² + T₂²) = ${qf(K,3)}.`};}},
 {q:"Măsoară în aplicație: la pornirea doar a primului pendul, când primul pendul stă pe loc, al doilea…",o:["oscilează cu amplitudine maximă","stă și el","oscilează cu jumătate din amplitudine"],a:0,e:"Energia a trecut integral la al doilea pendul."},
 {q:"Măsoară în aplicație: perioada T₁ a pendulelor este de aproximativ…",o:["1,8–2,0 s","0,5 s","5 s"],a:0,e:"Lungimea este între 0,82 și 0,96 m, deci T₁ = 2π√(l/g) ≈ 1,8–2,0 s."}
];

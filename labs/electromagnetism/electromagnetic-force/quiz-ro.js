// Întrebările quizului pentru laboratorul forța electromagnetică (română).
const BM=i=>0.075*1.6*Math.tanh(i/1.6);   // field of the electromagnet (T) vs its current (A), as in the app
const QUIZ=[
 {q:"Forța asupra unui conductor rectiliniu de lungime l parcurs de curentul I, perpendicular pe un câmp uniform B, este…",o:["F = BIl, perpendiculară și pe conductor, și pe câmp", "F = BI/l, perpendiculară și pe conductor, și pe câmp", "F = BIl, orientată de-a lungul liniilor de câmp"],a:0,
  e:"dF = I dl × B: forța este perpendiculară pe curent și pe câmp și își schimbă sensul odată cu curentul."},
 {q:"De ce laturile verticale ale cadrului nu influențează balanța?",o:["forțele asupra lor sunt orizontale, egale și opuse", "prin ele nu trece curent, ci doar prin latura de jos", "câmpul este nul peste tot în afara întrefierului"],a:0,
  e:"Curenții din cele două laturi verticale au sensuri opuse, deci forțele se compensează; doar latura orizontală de jos, din întrefier, dă o forță verticală."},
 {q:"Anticipează, apoi verifică: inversezi curentul prin cadru. Indicația balanței…",o:["se schimbă cu aceeași cantitate în sens opus", "nu se schimbă: forța depinde doar de câmp", "se dublează, deoarece cele două forțe se adună"],a:0,
  e:"Forța își schimbă sensul odată cu curentul: m − m₀ își schimbă semnul."},
 {q:"Anticipează, apoi verifică: cadrul de 4 cm cu două spire, față de cel de 4 cm cu o spiră, la același curent dă o forță…",o:["de două ori mai mare", "aceeași", "de patru ori mai mare"],a:0,
  e:"Fiecare spiră contribuie cu BIl: F = nBIl."},
 {make(){const a=BM(1)*5*0.04/9.81*1000;return{q:`Măsoară în aplicație: curentul electromagnetului 1 A, cadrul cu l = 4 cm (o spiră), I = 5,00 A. Cât este variația indicației balanței |m − m₀|?`,a,u:"g",tol:0.07,e:`B ≈ 67 mT, F = BIl ≈ 13 mN, |Δm| = F/g ≈ ${qf(a,3)} g (se acceptă 7%: constanta electromagnetului variază cu câteva procente).`};}},
 {q:`Măsoară în aplicație: același câmp și același curent; cât este raportul dintre |m − m₀| pentru cadrul de 8 cm și cel pentru cadrul de 2 cm?`,a:4,u:"",tol:0.05,e:`F ∝ l: raportul este 4 (se acceptă 5%).`},
 {make(){const B=qr(20,150),I=qr(5,50)/10,l=[1,2,4,8][qr(0,3)],a=B*1e-3*I*l/100*1000;return{q:`Calculează: B = ${B} mT, I = ${qf(I)} A, l = ${l} cm (o spiră). Cât este forța?`,a,u:"mN",tol:0.01,e:`F = BIl = ${qf(a,3)} mN.`};}},
 {make(){const I=qr(10,50)/10,l=[2,4,8][qr(0,2)],dm=qr(30,300)/100,a=dm*1e-3*9.81/(I*l/100)*1000;return{q:`Calculează: un cadru cu o spiră, cu l = ${l} cm, parcurs de I = ${qf(I)} A, schimbă indicația balanței cu ${qf(dm)} g. Cât este B? (g = 9,81 m/s²)`,a,u:"mT",tol:0.01,e:`B = Δm·g/(Il) = ${qf(a,3)} mT.`};}}
];

// Întrebările quizului pentru aplicația cu spira modelată (română). Poligon regulat cu n laturi înscris în cercul de rază R: B = nμ0I tg(π/n)/(2πR).
const MU=4e-7*Math.PI,BP=(n,I,R)=>n*MU*I*Math.tan(Math.PI/n)/(2*Math.PI*R);
const QUIZ=[
 {q:'Care porțiuni ale firului contribuie cel mai mult la câmpul magnetic în O?',o:['cele mai apropiate de O','cele mai depărtate de O','toate contribuie la fel'],a:0,
  e:'În legea Biot–Savart dB ∝ I dl × r̂ / r²: un element de curent contribuie cu atât mai mult cu cât este mai aproape de O (pentru același unghi văzut din O, contribuția este proporțională cu 1/r). De aceea câmpul se schimbă mult când tragi firul spre centru.'},
 {q:'La o spiră circulară dublezi raza, la același curent. Câmpul în centru…',o:['se înjumătățește','scade de 4 ori','nu se schimbă'],a:0,
  e:'B = μ<sub>0</sub>I/(2R): lungimea firului se dublează, dar fiecare element este de două ori mai departe, deci contribuția lui este de 4 ori mai mică; în total B se înjumătățește.'},
 {q:'Prezice, apoi verifică cu formele predefinite: pătratul are colțurile pe cercul de 50 cm. Față de cercul de 50 cm, câmpul în O al pătratului este…',o:['mai mare','mai mic','același'],a:0,
  e:'Cu excepția colțurilor, pătratul se află în interiorul cercului, mai aproape de O, deci elementele lui contribuie mai mult: B/B<sub>cerc</sub> = 4/π ≈ 1,273.'},
 {q:'Prezice, apoi verifică cu formele predefinite: triunghi, pătrat, pentagon, hexagon, cerc, toate înscrise în cercul de 50 cm. Pe măsură ce crește numărul de laturi, B(O)…',o:['scade spre valoarea cercului','crește spre valoarea cercului','rămâne același, oricare ar fi numărul de laturi'],a:0,
  e:'B/B<sub>cerc</sub> = (n/π) tg(π/n): 1,654 pentru triunghi, 1,273 pentru pătrat, 1,156 pentru pentagon, 1,103 pentru hexagon, tinzând la 1. Cu mai multe laturi, poligonul se apropie de cerc.'},
 {q:'Măsoară în aplicație: forma Pătrat, I = 2 A. Cât este B(O), în µT?',a:BP(4,2,0.5)*1e6,u:'µT',tol:0.01,
  e:'B = 2μ<sub>0</sub>I/(πR) = 3,2 µT pentru R = 50 cm (se acceptă 1%).'},
 {q:'Măsoară în aplicație: forma Triunghi echilateral, I = 1 A. Cât este B(O), în µT?',a:BP(3,1,0.5)*1e6,u:'µT',tol:0.01,
  e:'B = 3√3μ<sub>0</sub>I/(2πR) ≈ 2,078 µT pentru R = 50 cm (se acceptă 1%).'},
 {make(){const R=qr(2,50),I=qr(1,100)/20,B=MU*I/(2*R/100)*1e6;return{q:`Calculează: o spiră circulară de rază R = ${R} cm este parcursă de I = ${qf(I)} A. Cât este câmpul în centrul ei, în µT?`,a:B,u:'µT',tol:0.01,
  e:`B = μ<sub>0</sub>I/(2R) = ${qf(B)} µT.`};}},
 {make(){const n=qr(3,8),R=qr(10,50),I=qr(1,100)/20,B=BP(n,I,R/100)*1e6;return{q:`Calculează: un fir îndoit sub forma unui poligon regulat cu ${n} laturi, înscris într-un cerc de rază R = ${R} cm, este parcurs de I = ${qf(I)} A. Cât este câmpul în centru, în µT? Indicație: un segment rectiliniu aflat la distanța h de O, văzut din O sub semiunghiul φ de fiecare parte, dă μ<sub>0</sub>I sin φ/(2πh).`,a:B,u:'µT',tol:0.01,
  e:`Fiecare latură este la h = R cos(π/n) și dă μ<sub>0</sub>I sin(π/n)/(2πh); cele n laturi dau B = nμ<sub>0</sub>I tg(π/n)/(2πR) = ${qf(B)} µT.`};}}
];

// Întrebările quizului pentru laboratorul roții lui Maxwell (română).
const QUIZ=[
 {q:"De ce roata lui Maxwell coboară mult mai încet decât un corp în cădere liberă?",o:["aproape toată energia potențială devine energie de rotație","firele o trag în sus cu o forță aproape egală cu greutatea, fără legătură cu rotația","aerul o frânează puternic"],a:0,
  e:"a = g/(1 + I/(mr²)); raportul I/(mr²) de ordinul a 100 înseamnă că energia de rotație este de o sută de ori mai mare decât cea de translație."},
 {q:"Ce mărime trebuie măsurată cel mai precis pentru a obține un moment de inerție bun?",o:["raza axului (plus jumătate din grosimea firului)","masa roții","înălțimea de pornire"],a:0,
  e:"I = mr²(g/a − 1): eroarea relativă a lui I conține de două ori eroarea relativă a lui r, iar r are doar câțiva milimetri."},
 {q:"Prezice, apoi verifică: înlocuiești discul de oțel cu discul de aluminiu de aceleași dimensiuni (masa de aproape trei ori mai mică). Ce se întâmplă cu timpul de coborâre?",o:["rămâne aproape același","scade de aproape trei ori","crește de aproape trei ori"],a:0,
  e:"Accelerația depinde doar de raportul I/(mr²), adică de felul în care este distribuită masa. Aluminiul ajunge cu câteva procente mai repede, pentru că axul de oțel reprezintă o parte mai mare din masa ansamblului."},
 {q:"Prezice, apoi verifică: folosești, la aceeași roată, axul de 5 mm în loc de cel de 3 mm. Roata coboară…",o:["mai repede","mai încet","la fel"],a:0,
  e:"Raportul I/(mr²) scade când r crește, deci accelerația crește."},
 {q:"Măsoară în aplicație: cu discul de oțel și axul de 4 mm, cât este raportul dintre accelerațiile obținute pe cele două căi, (jumătate din panta dreptei v² în funcție de h + d/2)/(dublul pantei dreptei h(t²))?",a:1,u:"",tol:0.03,
  e:"Ambele căi dau aceeași accelerație: raportul este 1 în limita incertitudinilor."},
 {q:"Măsoară în aplicație: pentru o roată, cât este raportul H₁/H₀ pentru H₀ = 300 mm împărțit la același raport pentru H₀ = 700 mm?",a:1,u:"",tol:0.05,
  e:"Fracțiunea de energie pierdută nu depinde de înălțime: raportul este 1, cu abateri de 1–3 % de la o coborâre la alta."},
 {make(){const h=qr(30,70)/100,t=qr(25,50)/10,a=2*h/t/t;return{q:`Calculează: roata coboară ${qf(h)} m din repaus în ${qf(t)} s. Cât este accelerația?`,a,u:"m/s²",tol:0.01,e:`a = 2h/t² = ${qf(a,3)} m/s².`};}},
 {make(){const m=qr(300,1100)/1000,r=qr(30,55)/10,a=qr(40,140)/1000,I=m*(r/1000)**2*(9.81/a-1);return{q:`Calculează: o roată cu masa ${qf(m)} kg coboară cu a = ${qf(a)} m/s² pe un ax cu raza efectivă r = ${qf(r)} mm. Cât este momentul de inerție, în kg·m² (g = 9,81 m/s²)?`,a:I,u:"kg·m²",tol:0.01,e:`I = mr²(g/a − 1) = ${qf(I,3)} kg·m².`};}}
];

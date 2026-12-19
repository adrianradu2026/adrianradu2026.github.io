// Întrebările quizului pentru laboratorul legea lui Ampère (română).
const CR=1e4*1e-4*4e-7*Math.PI*2*Math.PI*50;   // V per ampere-turn
const QUIZ=[
 {q:"Tensiunea unei bobine Rogowski închise în jurul mănunchiului depinde…",o:["doar de curentul total înlănțuit de bobină", "de distanța de la mănunchi la bobină", "de forma conturului urmat de bobină"],a:0,
  e:"Bobina măsoară ∮B·dl, care, conform legii lui Ampère, este egală cu μ₀ înmulțit cu curentul înlănțuit, oricare ar fi conturul."},
 {q:"Dacă mănunchiul de conductoare se află în afara conturului închis, circulația lui B este…",o:["zero", "aceeași ca în interior", "dublă"],a:0,
  e:"Niciun curent nu străbate suprafața mărginită de contur, deci ∮B·dl = 0, deși B însuși nu este zero de-a lungul conturului."},
 {q:"Anticipează, apoi verifică: bobina Rogowski este înfășurată de două ori în jurul mănunchiului. Tensiunea…",o:["se dublează", "rămâne aceeași", "se înjumătățește"],a:0,
  e:"Ocolind curentul de două ori, conturul îl înlănțuie de două ori: ∮B·dl = 2μ₀NI."},
 {q:"Anticipează, apoi verifică: bobina nu este complet închisă (lipsește o porțiune). Indicația…",o:["scade și depinde de poziția mănunchiului", "rămâne exact aceeași, oriunde ar fi mănunchiul", "devine zero, oriunde ar fi mănunchiul"],a:0,
  e:"Un contur deschis nu dă circulația completă; contribuția lipsă depinde de cât de aproape sunt conductoarele de porțiunea lipsă."},
 {q:`Măsoară în aplicație: priza de 200 de spire, I = 1,00 A, bobina închisă în jurul mănunchiului. Ce tensiune arată milivoltmetrul?`,a:CR*200*1000,u:"mV",tol:0.05,e:`U = nS₀μ₀ωNI ≈ 0,395 mV pe amper-spiră × 200 A ≈ ${qf(CR*200*1000,3)} mV (se acceptă 5%: aria spirei diferă cu câteva procente).`},
 {q:`Măsoară în aplicație: priza de 100 de spire, I = 1,50 A, bobina Rogowski înfășurată de două ori în jurul mănunchiului. Ce tensiune citești?`,a:CR*2*100*1.5*1000,u:"mV",tol:0.05,e:`Curentul înlănțuit se numără de două ori: U = C·2NI ≈ ${qf(CR*300*1000,3)} mV (se acceptă 5%).`},
 {make(){const N=[100,200,470][qr(0,2)],I=qr(10,200)/100,a=CR*N*I*1000;return{q:`Calculează: bobină Rogowski cu n = 10⁴ spire/m și S₀ = 1 cm², la 50 Hz, în jurul a ${N} spire parcurse de I = ${qf(I)} A. Ce tensiune efectivă se induce?`,a,u:"mV",tol:0.01,e:`U = nS₀μ₀ωNI = ${qf(a,3)} mV.`};}},
 {make(){const N=[100,200,470][qr(0,2)],I=qr(10,200)/100,r=qr(2,10),a=4e-7*Math.PI*N*I/(2*Math.PI*r/100)*1000;return{q:`Calculează: un mănunchi de ${N} spire cu I = ${qf(I)} A; cât este câmpul la r = ${r} cm de mănunchi, tratat ca un curent rectiliniu lung?`,a,u:"mT",tol:0.01,e:`∮B·dl = 2πrB = μ₀NI, deci B = μ₀NI/(2πr) = ${qf(a,3)} mT.`};}}
];

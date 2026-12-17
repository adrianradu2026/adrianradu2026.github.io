// Întrebările quizului pentru laboratorul potențialul de contact metal–semiconductor (română).
const KB=8.617e-5;
const QUIZ=[
 {q:"La contactul dintre un metal și un semiconductor se formează o barieră de potențial deoarece…",o:["electronii trec până când nivelurile Fermi se egalează, lăsând un strat sărăcit", "metalul se oxidează, iar stratul de oxid este un izolator pentru electroni", "semiconductorul se topește la contact și își schimbă acolo structura"],a:0,
  e:"Transferul de sarcină curbează benzile semiconductorului și creează bariera eU<sub>D</sub>."},
 {q:"La o tensiune mică constantă, curentul prin contact, când temperatura crește…",o:["crește rapid, aproape exponențial", "scade lent, aproape liniar", "rămâne practic același"],a:0,
  e:"Purtătorii trec bariera prin emisie termică, ∝ e<sup>−e(U<sub>D</sub> − U₀)/(kT)</sup>."},
 {q:"Prezice, apoi verifică: dacă nu readuci U₀ la valoarea aleasă la fiecare citire, punctele ln[R<sub>d</sub>/(kT)<sup>½</sup>] în funcție de 1000/T…",o:["se abat de la dreaptă", "rămân exact pe dreaptă", "se duc toate în origine"],a:0,
  e:"Panta e(U<sub>D</sub> − U₀)/k presupune U₀ constant; pe măsură ce dioda se încălzește, rezistorul serie face ca U₀ să scadă."},
 {q:"Prezice, apoi verifică: încălzirea și răcirea dau valori puțin diferite pentru U<sub>D</sub>, deoarece…",o:["temperatura diodei rămâne în urma celei a termometrului", "bariera este schimbată definitiv de prima încălzire", "curentul își schimbă sensul când dioda se răcește"],a:0,
  e:"La încălzire dioda este puțin mai rece decât termometrul, la răcire puțin mai caldă; media celor două este cea mai bună estimare."},
 {q:`Măsoară în aplicație: germaniu cu contact de wolfram, U₀ = 30 mV menținut constant, încălzire până la circa 70 °C. Ce înălțime a barierei U<sub>D</sub> obții?`,a:0.30,u:"V",abs:0.03,e:`Pentru contactul wolfram–germaniu U<sub>D</sub> ≈ 0,30 V (se acceptă ±0,03 V).`},
 {make(){const a=Math.sqrt(298.15/333.15)*Math.exp(0.27/KB*(1/298.15-1/333.15));return{q:`Măsoară în aplicație: contact Ge–W, U₀ = 30 mV. Cât este raportul dintre curenții la 60 °C și la 25 °C?`,a,u:"",tol:0.12,e:`I ∝ (kT)<sup>½</sup>e<sup>−e(U<sub>D</sub> − U₀)/(kT)</sup>: raportul este de circa ${qf(a,2)} (se acceptă 12%).`};}},
 {make(){const U0=qr(20,40),s=qr(20,40)*100,a=U0/1000+KB*s;return{q:`Calculează: cu U₀ = ${U0} mV, dreapta ln[R<sub>d</sub>/(kT)<sup>½</sup>] în funcție de 1/T are panta ${s} K. Cât este U<sub>D</sub>?`,a,u:"V",tol:0.01,e:`U<sub>D</sub> = U₀ + (k<sub>B</sub>/e)·pantă = ${qf(a,3)} V.`};}},
 {make(){const U0=qr(20,40),I=qr(5,90),a=U0/I*1000;return{q:`Calculează: la U₀ = ${U0} mV curentul este ${I} µA. Cât este rezistența diferențială R<sub>d</sub> = U₀/I?`,a,u:"Ω",tol:0.01,e:`R<sub>d</sub> = ${qf(a,3)} Ω.`};}}
];

// Întrebările quizului pentru laboratorul temperatura Curie și întârzierea termică (română).
const QUIZ=[
 {q:"În timpul unei rampe constante de temperatură, proba este…",o:["în urma peretelui cuptorului cu aproximativ r·τ", "mereu la temperatura peretelui", "înaintea peretelui"],a:0,
  e:"Din C·dT<sub>s</sub>/dt = G(T − T<sub>s</sub>): în regim staționar T − T<sub>s</sub> = rτ, cu τ = C/G."},
 {q:"De ce se ia temperatura Curie ca medie a citirilor de la încălzire și de la răcire?",o:["întârzierea termică are semne opuse în cele două cazuri și se compensează", "termometrul nu este liniar, iar media îi corectează scala", "tranziția are loc de două ori, la două temperaturi diferite"],a:0,
  e:"La încălzire termometrul arată T<sub>C</sub> + rτ, la răcire T<sub>C</sub> − rτ."},
 {q:"Prezice, apoi verifică: o rampă mai lentă (1 K/min în loc de 10 K/min). Cele două treceri prin 50%…",o:["se apropie", "se depărtează", "rămân unde erau"],a:0,
  e:"Distanța dintre ele este 2rτ, proporțională cu viteza."},
 {q:"Prezice, apoi verifică: la răcire, trecerea prin 50% se citește la o temperatură a termometrului…",o:["mai mică decât la încălzire", "mai mare decât la încălzire", "egală cu cea de la încălzire"],a:0,
  e:"La răcire proba este mai caldă decât peretele, deci peretele trebuie să coboare sub T<sub>C</sub> până revine semnalul."},
 {q:`Măsoară în aplicație: proba F1 la r = 10 K/min. Cât este diferența dintre temperaturile semnalului de 50% la încălzire și la răcire?`,a:18,u:"K",abs:1.5,e:`2rτ, cu τ ≈ 0,9 min pentru F1: circa 18 K (se acceptă ±1,5 K).`},
 {q:`Măsoară în aplicație: proba F2. Ce temperatură Curie obții?`,a:132,u:"°C",abs:9,e:`Circa 132 °C; diferă cu până la 8 °C de la o sesiune la alta (se acceptă ±9 °C).`},
 {make(){const tc=qr(900,1800)/10,lag=qr(10,150)/10,Th=Math.round((tc+lag)*10)/10,Tc=Math.round((tc-lag)*10)/10,a=(Th+Tc)/2;return{q:`Calculează: semnalul de 50% se citește la ${qf(Th,5)} °C la încălzire și la ${qf(Tc,5)} °C la răcire, la aceeași viteză. Cât este temperatura Curie?`,a,u:"°C",abs:0.2,e:`T<sub>C</sub> = (T↑ + T↓)/2 = ${qf(a,5)} °C.`};}},
 {make(){const r=[3,6,10][qr(0,2)],tau=qr(8,18)/10,tc=qr(90,180),Th=Math.round((tc+r*tau)*10)/10,Tc=Math.round((tc-r*tau)*10)/10,a=(Th-Tc)/(2*r);return{q:`Calculează: la r = ${r} K/min semnalul de 50% este la ${qf(Th,5)} °C la încălzire și la ${qf(Tc,5)} °C la răcire. Cât este constanta de timp termică?`,a,u:"min",tol:0.02,e:`τ = (T↑ − T↓)/(2r) = ${qf(a,3)} min.`};}}
];

// Întrebările quizului pentru laboratorul formulele lui Fresnel (română).
const QUIZ=[
 {q:"La unghiul Brewster, lumina reflectată este…",o:["complet polarizată s, fiindcă R<sub>p</sub> = 0", "complet polarizată p, fiindcă R<sub>s</sub> = 0", "nepolarizată, fiindcă R<sub>p</sub> = R<sub>s</sub>"],a:0,
  e:"Pentru polarizarea p reflectanța se anulează la i<sub>B</sub>, deci tot ce se reflectă oscilează perpendicular pe planul de incidență. Așa elimină ochelarii polarizanți reflexiile de pe apă."},
 {q:"La unghiul Brewster, razele reflectată și refractată sunt…",o:["perpendiculare una pe alta", "paralele una cu alta", "amândouă la unghiul critic"],a:0,
  e:"i<sub>B</sub> + r = 90°; împreună cu sin i = n sin r, aceasta dă tg i<sub>B</sub> = n."},
 {q:"Prezice, apoi verifică: polarizare s; pe măsură ce unghiul de incidență crește de la 5° la 85°, reflectanța R<sub>s</sub>…",o:["crește monoton spre 1", "întâi scade la zero, apoi crește", "rămâne circa 4%"],a:0,
  e:"Doar R<sub>p</sub> are un zero (la unghiul Brewster); R<sub>s</sub> crește continuu de la circa 4% la incidență normală până la 100% la incidență razantă."},
 {q:"Prezice, apoi verifică: sticlă flint în loc de sticlă crown. Unghiul Brewster…",o:["crește", "scade", "rămâne același"],a:0,
  e:"tg i<sub>B</sub> = n: un indice mai mare (1,62 în loc de 1,52) dă un unghi Brewster mai mare (58,3° în loc de 56,6°)."},
 {make(){const a=Math.atan(1.517)*180/Math.PI;return{q:`Măsoară în aplicație: sticlă crown, fasciculul reflectat, polarizare p. La ce unghi intensitatea reflectată este minimă?`,a,u:"°",abs:1,e:`i<sub>B</sub> = arctg n = arctg 1,517 ≈ ${qf(a,3)}° (se acceptă ±1°, fiindcă scala are o mică eroare de zero). Ia puncte din grad în grad în jurul minimului.`};}},
 {make(){const a=((0.62/2.62)**2)*100;return{q:`Măsoară în aplicație: sticlă flint, fasciculul reflectat, polarizare s, unghi de incidență mic (5°). Ce reflectanță R = I/I₀ obții, în %?`,a,u:"%",abs:0.5,e:`La incidență aproape normală R = ((n − 1)/(n + 1))² ≈ ${qf(a,3)}% pentru n = 1,62 (se acceptă ±0,5 puncte procentuale, din cauza zgomotului și a fondului).`};}},
 {make(){const n=1.3+qr(0,50)/100,a=Math.atan(n)*180/Math.PI;return{q:`Calculează: cât este unghiul Brewster pentru un material cu n = ${qf(n,3)}?`,a,u:"°",abs:0.1,e:`i<sub>B</sub> = arctg n = ${qf(a,4)}°.`};}},
 {make(){const n=1.3+qr(0,120)/100,a=((n-1)/(n+1))**2*100;return{q:`Calculează: ce fracțiune din lumină este reflectată la incidență normală de o suprafață cu n = ${qf(n,3)}, în %?`,a,u:"%",tol:0.01,e:`R = ((n − 1)/(n + 1))² = ${qf(a,3)}%.`};}}
];

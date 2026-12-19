// Întrebările quizului pentru constanta lui Planck cu LED-uri (română).
const QUIZ=[
 {q:"De ce se determină h din panta dreptei U<sub>p</sub>(f) și nu dintr-un singur LED?",o:["pragul conține o constantă care depinde de convenție; panta nu","un singur LED nu emite fotoni","frecvența unui LED nu poate fi măsurată"],a:0,e:"U<sub>p</sub> = h·f/e + constantă: constanta deplasează dreapta, dar nu îi schimbă panta."},
 {q:"De ce se măsoară maximul de ordinul întâi de ambele părți ale imaginii centrale?",o:["dispare eroarea de zero a cercului gradat","lumina este mai intensă","se dublează lungimea de undă"],a:0,e:"θ = (θ<sub>dr</sub> − θ<sub>st</sub>)/2 nu depinde de poziția zeroului."},
 {q:"Prezice, apoi verifică: care LED are tensiunea de prag mai mare?",o:["cel albastru","cel roșu","cel infraroșu"],a:0,e:"Fotonii albaștri au energia cea mai mare dintre cele trei, deci cer cea mai mare tensiune."},
 {q:"Prezice, apoi verifică: pe scară logaritmică, caracteristica I(U) a unui LED la curenți mici este…",o:["o dreaptă","o parabolă","orizontală"],a:0,e:"I ∝ exp(e·U/(n·k<sub>B</sub>T)), deci lg I crește liniar cu U."},
 {q:"Măsoară în aplicație: cât este tensiunea pe LED-ul roșu la 10 mA (V)? (aproximativ)",a:1.90,u:"V",tol:0.04,e:"LED-urile roșii AlInGaP au circa 1,9 V la 10 mA."},
 {q:"Măsoară în aplicație: sub ce unghi față de imaginea centrală apare maximul LED-ului albastru (grade)? (aproximativ)",a:16.2,u:"°",abs:0.6,e:"sin θ = λ/d = 465/1666,7, deci θ ≈ 16,2°."},
 {make(){const l=qr(400,950,10),E=1239.84/l;return{q:`Calculează: energia unui foton cu λ = ${l} nm (în eV).`,a:E,u:"eV",tol:0.01,e:`E = h·c/λ = 1239,84/${l} = ${qf(E,4)} eV.`};}},
 {make(){const th=qr(140,330)/10,l=1e6/600*Math.sin(th*Math.PI/180);return{q:`Calculează: o rețea cu 600 de trăsături/mm dă maximul de ordinul întâi la θ = ${qf(th,3)}°. Cât este λ (nm)?`,a:l,u:"nm",tol:0.01,e:`λ = d·sin θ = 1666,7·sin ${qf(th,3)}° = ${qf(l,4)} nm.`};}}
];

// Întrebările quizului pentru aplicația despre modelul Kronig–Penney (română).
const QUIZ=[
 {q:"De ce apar benzi interzise la marginea zonei Brillouin?",o:["unda electronului este reflectată Bragg de rețea și se formează unde staționare cu energii diferite","electronii se resping între ei","acolo energia cinetică este nulă"],a:0,e:"La k = n·π/d reflexiile de la toate celulele se adună în fază."},
 {q:"Ce se întâmplă cu un nivel al unei gropi când se alătură N gropi identice?",o:["se despică în N niveluri apropiate","rămâne un singur nivel, de N ori mai adânc","dispare"],a:0,e:"Cuplajul prin tunelare ridică degenerarea: N niveluri, care la N mare formează o bandă."},
 {q:"Prezice, apoi verifică: dacă îngroși barierele, benzile permise…",o:["se îngustează","se lărgesc","nu se schimbă"],a:0,e:"Tunelarea scade, cuplajul dintre gropi scade, iar benzile se apropie de nivelurile gropii izolate."},
 {q:"Prezice, apoi verifică: dacă ridici bariera, masa efectivă de la baza primei benzi…",o:["crește","scade","rămâne egală cu masa electronului liber"],a:0,e:"Banda devine mai plată, iar m* este invers proporțională cu curbura."},
 {q:"Măsoară în aplicație: cât este banda interzisă dintre benzile 1 și 2 pentru V₀ = 8 eV, a = 0,40 nm, b = 0,10 nm (în eV)?",a:2.311,u:"eV",tol:0.02,e:"Se citește în tabelul temei „Benzile de energie”."},
 {q:"Măsoară în aplicație: cât este masa efectivă la baza benzii 1 pentru aceleași valori (în mase ale electronului liber)?",a:1.370,u:"mₑ",tol:0.03,e:"Se citește în tabelul temei „Masa efectivă și umplerea benzilor”."},
 {make(){const d=qr(30,80,5)/100,E=0.0381*(Math.PI/d)**2;return{q:`Calculează: energia electronului liber la marginea primei zone Brillouin, k = π/d, pentru d = ${qf(d,2)} nm (în eV; ħ²/(2mₑ) = 0,0381 eV·nm²).`,a:E,u:"eV",tol:0.03,e:`E = (ħ²/2mₑ)·(π/d)² = ${qf(E,3)} eV.`};}},
 {make(){const W=qr(5,30)/10,d=qr(30,80,5)/100,m=0.1524/(W*d*d);return{q:`Calculează: masa efectivă la baza unei benzi de legături tari cu lățimea W = ${qf(W,2)} eV și d = ${qf(d,2)} nm, în mase ale electronului liber (ħ²/mₑ = 0,0762 eV·nm²).`,a:m,u:"mₑ",tol:0.03,e:`m*/mₑ = 2·(ħ²/mₑ)/(W·d²) = ${qf(m,3)}.`};}}
];

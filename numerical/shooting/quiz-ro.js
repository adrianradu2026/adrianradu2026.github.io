// Întrebările quizului pentru aplicația despre metoda tragerii (română).
const qsup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);   // digits as superscripts
const QUIZ=[
 {make(){const n=qr(0,6);return{q:`Câte noduri (treceri prin zero în interior) are starea proprie cu indicele n = ${n}?`,a:n,u:"",abs:0.01,e:`Starea n are exact n noduri (teorema de oscilație Sturm).`};}},
 {make(){const n=qr(1,5);const v=n*n*Math.PI*Math.PI;return{q:`Calculează energia nivelului ${n} în groapa infinită de lățime 1, în unitățile ħ²/2m = 1: E = n²π².`,a:v,u:"",tol:0.01,e:`${n}²π² = ${qf(v)}.`};}},
 {make(){const n=qr(0,8);return{q:`Calculează energia nivelului n = ${n} al oscilatorului −ψ″ + x²ψ = Eψ.`,a:2*n+1,u:"",tol:0.001,e:`E = 2n + 1 = ${2*n+1}.`};}},
 {make(){const k=qr(4,14);const v=Math.ceil(k*Math.log2(10));return{q:`Bisecția pornește de la un interval de lungime 1. Câte iterații sunt necesare, cel puțin, pentru a-l reduce sub 10⁻${qsup(k)}?`,a:v,u:"",tol:0.001,e:`2⁻ⁿ < 10⁻${qsup(k)} cere n ≥ ${k}·log₂10 ≈ ${qf(k*Math.log2(10))}, deci n = ${v}.`};}},
 {make(){const k=qr(2,4);return{q:`Metoda Numerov are ordinul 4. De câte ori scade eroarea energiei dacă numărul de pași crește de ${2**k} ori?`,a:16**k,u:"",tol:0.001,e:`(${2**k})⁴ = ${16**k}.`};}},
 {q:"De ce sunt discrete energiile stărilor legate?",o:["doar pentru anumite energii soluția din stânga satisface și condiția din dreapta","pentru că pasul de integrare este finit","pentru că potențialul este discretizat"],a:0,e:"Pentru celelalte energii, soluția crește exponențial spre +∞ sau −∞."},
 {q:"Ce avantaj are metoda secantei față de bisecție?",o:["converge superliniar, în mult mai puține iterații","nu are nevoie de valori ale funcției","garantează întotdeauna cel mai mic nivel"],a:0,e:"Bisecția câștigă un bit pe iterație; secanta folosește și mărimea lui F(E)."},
 {q:"Ce se întâmplă cu primele două niveluri ale unei gropi duble cu barieră înaltă?",o:["sunt foarte apropiate, o stare simetrică și una antisimetrică","sunt egale exact","sunt separate de înălțimea barierei"],a:0,e:"Despicarea lor este legată de tunelarea prin barieră."},
];

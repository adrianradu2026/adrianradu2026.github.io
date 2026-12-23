// Întrebările quizului pentru aplicația despre metodele numerice pentru pendul (română).
const QUIZ=[
 {make(){const k=qr(2,10);return{q:`O metodă de ordinul 2 are eroarea E la pasul h. De câte ori scade eroarea dacă pasul se micșorează de ${k} ori?`,a:k*k,u:"",tol:0.001,e:`Eroarea scade ca h², deci de ${k}² = ${k*k} ori.`};}},
 {make(){const k=qr(2,5);return{q:`De câte ori scade eroarea metodei Runge–Kutta 4 dacă pasul se micșorează de ${k} ori?`,a:k**4,u:"",tol:0.001,e:`Ordinul 4: ${k}⁴ = ${k**4}.`};}},
 {make(){const h=qr(1,5)/10,th=qr(1,9)/10,w=qr(1,9)/10;const v=w+h*(-Math.sin(th));return{q:`Un pas Euler pentru pendul (θ″ = −sin θ), cu h = ${qf(h)}, θ = ${qf(th)} rad și ω = ${qf(w)}: calculează ω după pas.`,a:v,u:"",tol:0.001,e:`ω + h·(−sin θ) = ${qf(w)} − ${qf(h)}·sin ${qf(th)} = ${qf(v)}.`};}},
 {make(){const h=qr(1,5)/10;const v=1+h*h;return{q:`Pentru oscilatorul armonic θ″ = −θ, un pas Euler înmulțește energia cu 1 + h². Calculează acest factor pentru h = ${qf(h)}.`,a:v,u:"",tol:0.0005,e:`1 + ${qf(h)}² = ${qf(v)}.`};}},
 {make(){const th=qr(10,170);const v=1-Math.cos(th*Math.PI/180);return{q:`Calculează energia E/(mgL) = 1 − cos θ₀ a pendulului lăsat liber din repaus de la θ₀ = ${th}°.`,a:v,u:"",tol:0.001,e:`1 − cos ${th}° = ${qf(v)}.`};}},
 {q:"Ce se întâmplă cu energia calculată prin metoda lui Euler explicită, pentru pendul?",o:["crește la fiecare pas, oricât de mic ar fi pasul","scade spre zero","rămâne exact constantă"],a:0,e:"Pentru oscilatorul armonic, fiecare pas înmulțește energia cu 1 + h²."},
 {q:"De ce rămâne mărginită eroarea energiei pentru metoda Verlet?",o:["metoda este simplectică și conservă exact o energie ușor modificată","pentru că are ordinul 4","pentru că folosește un pas variabil"],a:0,e:"Metodele simplectice păstrează aria în spațiul fazelor."},
 {q:"Ce curbă separă oscilațiile de rotații în spațiul fazelor?",o:["separatoarea E = 2mgL, prin poziția instabilă de sus","axa ω = 0","cercul de rază 1"],a:0,e:"Sub separatoare pendulul oscilează, deasupra ei se rotește."},
];

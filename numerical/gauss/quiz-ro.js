// Întrebările quizului pentru aplicația despre cuadratura Gauss (română).
const QUIZ=[
 {make(){const n=qr(2,12);return{q:`Care este gradul de exactitate al regulii Gauss–Legendre cu ${n} noduri?`,a:2*n-1,u:"",tol:0.001,e:`Gradul este 2n − 1 = ${2*n-1}.`};}},
 {make(){const d=qr(3,21);const n=Math.ceil((d+1)/2);return{q:`Câte noduri Gauss–Legendre sunt necesare, cel puțin, pentru a integra exact un polinom de grad ${d}?`,a:n,u:"",tol:0.001,e:`Trebuie 2n − 1 ≥ ${d}, deci n = ${n}.`};}},
 {make(){const c=qr(1,9);const v=c*(5/9*Math.exp(-Math.sqrt(.6))+8/9+5/9*Math.exp(Math.sqrt(.6)));return{q:`Calculează aproximarea Gauss cu 3 noduri pentru integrala lui ${c}·eˣ pe [−1, 1] (noduri 0, ±√(3/5); ponderi 8/9, 5/9).`,a:v,u:"",tol:0.001,e:`${c}·[8/9 + 5/9·(e^(−0,7746) + e^(0,7746))] = ${qf(v)}.`};}},
 {make(){const a=qr(1,5);const v=2*a*a/3;return{q:`Regula Gauss cu 2 noduri, ±1/√3, are ponderile 1. Calculează aproximarea pentru integrala lui ${a}²x² pe [−1, 1].`,a:v,u:"",tol:0.001,e:`${a*a}·(1/3 + 1/3) = ${qf(v)}, egală cu valoarea exactă, deoarece gradul 2 ≤ 3.`};}},
 {q:"Cât este suma ponderilor oricărei reguli exacte pentru constante, pe intervalul [−1, 1]?",a:2,u:"",tol:0.001,e:"Integrala lui 1 pe [−1, 1] este 2, deci Σ wᵢ = 2."},
 {q:"De ce sunt nodurile Gauss rădăcinile polinomului Legendre Pₙ?",o:["Pₙ este ortogonal pe toate polinoamele de grad mai mic, iar termenul q·Pₙ se anulează în noduri","pentru că rădăcinile lui Pₙ sunt echidistante","pentru că Pₙ are coeficienți întregi"],a:0,e:"Restul împărțirii la Pₙ este integrat exact de interpolare, iar câtul nu contribuie."},
 {q:"De ce nu se folosesc reguli Newton–Cotes cu multe noduri?",o:["apar ponderi negative și suma |wᵢ| crește, amplificând erorile","pentru că nodurile nu includ capetele","pentru că gradul de exactitate scade"],a:0,e:"De la 9 noduri apar ponderi negative; regula devine instabilă."},
 {q:"Pentru ce fel de funcții avantajul cuadraturii Gauss aproape dispare?",o:["pentru funcții nenetede, ca |x|","pentru polinoame de grad mare","pentru funcții exponențiale"],a:0,e:"Eroarea depinde de derivata de ordinul 2n, care nu există pentru |x|."},
];

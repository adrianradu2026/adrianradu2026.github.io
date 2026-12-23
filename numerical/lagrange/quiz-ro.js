// Întrebările quizului pentru aplicația despre interpolarea Lagrange (română).
const QUIZ=[
 {make(){const a=qr(-3,3),b=qr(1,5),c=qr(-4,4);const x=qr(1,9)/10;const y=c+(b-c)*(x+1)/2;return{q:`Calculează valoarea în x = ${qf(x)} a dreptei care trece prin (−1, ${c}) și (1, ${b}).`,a:Math.round((y)*1e9)/1e9,u:"",abs:0.002,e:`p(x) = ${c}·(1 − x)/2 + ${b}·(1 + x)/2 = ${qf(y)}.`};}},
 {make(){const n=qr(2,12);return{q:`Câte puncte sunt necesare pentru a determina un polinom de grad ${n}?`,a:n+1,u:"",tol:0.001,e:`Un polinom de grad ${n} are ${n+1} coeficienți.`};}},
 {make(){const n=qr(3,9),k=qr(0,n);const x=-Math.cos((2*k+1)*Math.PI/(2*n+2));return{q:`Calculează nodul Cebîșev x_${k} = −cos((2k + 1)π/(2n + 2)) pentru n = ${n}.`,a:Math.round((x)*1e9)/1e9,u:"",abs:0.002,e:`x_${k} = −cos(${2*k+1}π/${2*n+2}) ≈ ${qf(x)}.`};}},
 {q:"Calculează polinomul de bază ℓ₀(x) = (x − x₁)/(x₀ − x₁) în x = 0,5, pentru nodurile x₀ = 0 și x₁ = 1.",a:0.5,u:"",tol:0.001,e:"ℓ₀(0,5) = (0,5 − 1)/(0 − 1) = 0,5."},
 {q:"Ce se întâmplă cu eroarea interpolării funcției lui Runge pe noduri echidistante când crește numărul de noduri?",o:["crește, cu oscilații tot mai mari la margini","scade spre zero","rămâne constantă"],a:0,e:"Este fenomenul Runge: eroarea crește exponențial cu n."},
 {q:"Unde sunt îndesite nodurile Cebîșev?",o:["spre marginile intervalului","în mijlocul intervalului","sunt echidistante"],a:0,e:"Sunt proiecțiile pe axă ale unor puncte egal distanțate pe un semicerc."},
 {q:"Cum crește constanta Lebesgue pentru noduri Cebîșev?",o:["ca logaritmul lui n","exponențial","ca n²"],a:0,e:"Λ ≈ (2/π)·ln(n + 1) + 1, deci rămâne mică chiar pentru sute de noduri."},
 {q:"De ce nu este locală interpolarea polinomială globală?",o:["schimbarea unei singure valori modifică polinomul pe tot intervalul","pentru că polinomul are grad mic","pentru că nodurile sunt fixe"],a:0,e:"Fiecare polinom de bază ℓₖ este nenul aproape peste tot."},
];

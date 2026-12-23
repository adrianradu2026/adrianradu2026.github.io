// Întrebările quizului pentru aplicația despre bazinele lui Newton (română).
const QUIZ=[
 {make(){const x=qr(2,9)/2;const y=x-(x*x-1)/(2*x);return{q:`Calculează un pas Newton pentru f(z) = z² − 1, pornind de la z₀ = ${qf(x)} (număr real).`,a:y,u:"",tol:0.001,e:`z₁ = z₀ − (z₀² − 1)/(2z₀) = (z₀ + 1/z₀)/2 = ${qf(y)}.`};}},
 {make(){const n=qr(3,8);return{q:`Câte rădăcini complexe are polinomul z^${n} − 1?`,a:n,u:"",tol:0.001,e:`Rădăcinile de ordinul ${n} ale unității: e^(2πik/${n}), k = 0, …, ${n-1}.`};}},
 {make(){const a=qr(2,9)/10;return{q:`Calculează: cu factorul de relaxare a = ${qf(a)}, cu cât se înmulțește aproximativ eroarea la fiecare pas, lângă o rădăcină simplă?`,a:Math.abs(1-a),u:"",tol:0.001,e:`N′(r) = 1 − a, deci eroarea se înmulțește cu |1 − ${qf(a)}| = ${qf(Math.abs(1-a))}.`};}},
 {q:"Calculează iterația Newton pentru f(z) = z³ − 2z + 2 pornind de la z₀ = 0.",a:1,u:"",tol:0.001,e:"f(0) = 2, f′(0) = −2, deci z₁ = 0 − 2/(−2) = 1. Apoi din 1 se revine la 0: un ciclu."},
 {q:"Cum arată granița bazinelor pentru z² − 1?",o:["o dreaptă: axa imaginară","un fractal","un cerc"],a:0,e:"Cayley a arătat în 1879 că fiecare punct ajunge la rădăcina mai apropiată."},
 {q:"Ce se întâmplă dacă mărești o porțiune din granița bazinelor pentru z³ − 1?",o:["apar din nou toate cele trei culori, la orice mărire","granița devine o dreaptă","dispare una dintre culori"],a:0,e:"Granița este un fractal: fiecare punct al ei este pe granița tuturor bazinelor."},
 {q:"Ce înseamnă pixelii negri pentru z³ − 2z + 2?",o:["puncte care cad într-un ciclu atractor și nu ajung la nicio rădăcină","rădăcini duble","puncte unde f′ = 0"],a:0,e:"Ciclul 0 → 1 → 0 atrage punctele din jur."},
 {q:"De ce crește numărul de pași lângă granițele bazinelor?",o:["primii pași sunt foarte mari și imprevizibili, iar punctul ajunge târziu lângă o rădăcină","pentru că acolo f(z) = 0","pentru că rădăcinile sunt pe granițe"],a:0,e:"Lângă granițe, f′ poate fi mică pe traiectorie, iar pașii z − f/f′ devin mari."},
];

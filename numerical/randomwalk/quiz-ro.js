// Întrebările quizului pentru aplicația despre mersul aleatoriu și difuzie (română).
const QUIZ=[
 {make(){const n=qr(2,40)*100;const v=Math.sqrt(n);return{q:`O particulă face ${n} pași de lungime 1 în direcții aleatoare. Calculează distanța pătratică medie √⟨r²⟩ față de origine.`,a:v,u:"",tol:0.002,e:`⟨r²⟩ = n, deci √⟨r²⟩ = √${n} = ${qf(v)}.`};}},
 {make(){const k=qr(2,6);return{q:`De câte ori trebuie mărit timpul pentru ca norul de particule să devină de ${k} ori mai lat?`,a:k*k,u:"",tol:0.001,e:`Lățimea crește ca √t, deci timpul de ${k}² = ${k*k} ori.`};}},
 {make(){const D=qr(1,9)*1e-10,t=qr(1,60);const v=Math.sqrt(6*D*t)*1e6;return{q:`O moleculă difuzează în 3 dimensiuni cu D = ${qf(D*1e10)}·10⁻¹⁰ m²/s. Calculează √⟨r²⟩ = √(6Dt) după ${t} s, în micrometri.`,a:v,u:"μm",tol:0.002,e:`√(6·${qf(D*1e10)}·10⁻¹⁰·${t}) m = ${qf(v)} μm.`};}},
 {make(){const n=qr(4,40)*25;return{q:`După ${n} pași de lungime 1 în plan, ⟨r²⟩ = ${n}. Calculează coeficientul de difuzie D = ⟨r²⟩/(4n), cu un pas pe unitatea de timp.`,a:.25,u:"",tol:0.001,e:`D = ${n}/(4·${n}) = 0,25.`};}},
 {make(){const L=qr(10,60);const v=2*L*L/3;return{q:`Particule distribuite uniform într-un pătrat [−L, L]² cu L = ${L}. Calculează ⟨r²⟩ = 2L²/3.`,a:v,u:"",tol:0.001,e:`2·${L}²/3 = ${qf(v)}.`};}},
 {q:"De ce poziția după mulți pași are distribuție gaussiană?",o:["este suma multor pași independenți cu varianță finită (teorema limită centrală)","pentru că fiecare pas este gaussian","pentru că pașii sunt corelați"],a:0,e:"Rezultatul nu depinde de forma unui pas."},
 {q:"Ce se întâmplă cu zborurile Lévy?",o:["varianța unui pas este infinită și norul nu mai crește ca √t","devin identice cu plimbarea pe rețea","se opresc după câțiva pași"],a:0,e:"Salturile rare și lungi domină."},
 {q:"Ce spune teorema lui Pólya?",o:["în 1D și 2D plimbarea revine sigur în origine, în 3D doar cu probabilitatea de circa 34 %","în orice dimensiune plimbarea revine sigur","în 3D plimbarea revine de două ori mai des"],a:0,e:"Probabilitatea în rețeaua cubică este circa 0,3405."},
];

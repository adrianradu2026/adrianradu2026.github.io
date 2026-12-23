// Întrebările quizului pentru aplicația despre sisteme liniare (română).
const QUIZ=[
 {make(){const a=qr(2,9),b=qr(1,5),c=qr(1,5),d=qr(2,9);return{q:`Calculează determinantul matricei [[${a}, ${b}], [${c}, ${d}]].`,a:a*d-b*c,u:"",tol:0.001,e:`${a}·${d} − ${b}·${c} = ${a*d-b*c}.`};}},
 {make(){const n=qr(10,100,10);return{q:`Calculează aproximativ numărul de operații 2n³/3 pentru eliminarea Gauss a unui sistem cu n = ${n} necunoscute.`,a:2*n**3/3,u:"",tol:0.01,e:`2·${n}³/3 ≈ ${qf(2*n**3/3)}.`};}},
 {make(){const a=qr(2,9),b=qr(1,9);return{q:`Calculează multiplicatorul m = a₂₁/a₁₁ dacă a₁₁ = ${a} și a₂₁ = ${b}.`,a:b/a,u:"",tol:0.001,e:`m = ${b}/${a} ≈ ${qf(b/a)}.`};}},
 {make(){const k=qr(3,12);return{q:`Calculează: numărul de condiționare al unei matrice este 10^${k}. Câte cifre zecimale corecte rămân aproximativ în soluție, în dublă precizie (circa 16 cifre)?`,a:16-k,u:"",tol:0.001,e:`Se pierd circa log₁₀ κ = ${k} cifre: rămân ${16-k}.`};}},
 {q:"Calculează valoarea optimă ω = 2/(1 + sin(π/31)) pentru SOR pe sistemul Poisson 1D cu 30 de necunoscute.",a:2/(1+Math.sin(Math.PI/31)),u:"",tol:0.002,e:"sin(π/31) ≈ 0,1012, deci ω ≈ 2/1,1012 ≈ 1,816."},
 {q:"De ce se folosește pivotarea parțială?",o:["ca multiplicatorii să nu depășească 1 și erorile de rotunjire să nu fie amplificate","ca matricea să devină simetrică","ca să scadă numărul de operații"],a:0,e:"Un pivot mic dă multiplicatori mari, care înmulțesc erorile de rotunjire."},
 {q:"Când converge metoda Jacobi pentru orice punct de start?",o:["când raza spectrală a matricei de iterație este mai mică decât 1","întotdeauna","doar pentru sisteme 2×2"],a:0,e:"Eroarea se înmulțește asimptotic cu ρ la fiecare iterație."},
 {q:"Ce relație are raza spectrală Gauss–Seidel cu cea Jacobi pentru sistemul tridiagonal (−1, 2, −1)?",o:["este pătratul ei","este jumătate din ea","este egală cu ea"],a:0,e:"De aceea Gauss–Seidel are nevoie de circa jumătate din iterațiile metodei Jacobi."},
 {q:"Ce face schimbarea ordinii ecuațiilor pentru metodele iterative?",o:["poate transforma o metodă convergentă într-una divergentă","nu schimbă nimic","schimbă soluția sistemului"],a:0,e:"Ordinea decide din ce coeficient se rezolvă fiecare necunoscută; dominanța diagonală se poate pierde."},
];

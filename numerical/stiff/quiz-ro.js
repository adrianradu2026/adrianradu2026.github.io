// Întrebările quizului pentru aplicația despre stabilitate și ecuații rigide (română).
const QUIZ=[
 {make(){const k=qr(2,40)*5;const v=2/k;return{q:`Calculează pasul maxim pentru care Euler explicită este stabilă pentru y′ = −${k}·y.`,a:v,u:"",tol:0.0005,e:`|1 + hλ| ≤ 1 cere h ≤ 2/${k} = ${qf(v)}.`};}},
 {make(){const z=-qr(1,9)/2;const v=1/(1-z);return{q:`Calculează factorul de amplificare al metodei Euler implicite, R(z) = 1/(1 − z), pentru z = hλ = ${qf(z)}.`,a:v,u:"",tol:0.001,e:`R = 1/(1 + ${qf(-z)}) = ${qf(v)}.`};}},
 {make(){const z=-qr(10,30)*2;const v=(1+z/2)/(1-z/2);return{q:`Calculează factorul de amplificare al trapezelor, R(z) = (1 + z/2)/(1 − z/2), pentru z = ${z}.`,a:v,u:"",tol:0.001,e:`R = (1 − ${-z/2})/(1 + ${-z/2}) = ${qf(v)}, aproape de −1: oscilații care se sting încet.`};}},
 {make(){const a=qr(2,9),b=qr(2,9)*100;const v=b/a;return{q:`Un sistem are valorile proprii −${a} și −${b}. Calculează raportul de rigiditate.`,a:v,u:"",tol:0.001,e:`${b}/${a} = ${qf(v)}.`};}},
 {make(){const h=qr(1,9)/10;const v=Math.sqrt(1+h*h);return{q:`Pentru oscilatorul y″ = −y, metoda Euler explicită înmulțește amplitudinea la fiecare pas cu |1 + ih|. Calculează acest factor pentru h = ${qf(h)}.`,a:v,u:"",tol:0.0005,e:`√(1 + ${qf(h)}²) = ${qf(v)} > 1, deci metoda este instabilă pentru orice pas.`};}},
 {q:"Ce înseamnă că o metodă este A-stabilă?",o:["regiunea ei de stabilitate conține tot semiplanul stâng","are ordinul cel puțin 2","este explicită"],a:0,e:"Atunci pasul nu este limitat de stabilitate pentru probleme disipative."},
 {q:"De ce sunt costisitoare metodele explicite pentru ecuații rigide?",o:["pasul este limitat de componenta cea mai rapidă, chiar după ce aceasta s-a stins","pentru că rezolvă un sistem la fiecare pas","pentru că au ordin mic"],a:0,e:"Numărul de pași crește proporțional cu raportul de rigiditate."},
 {q:"De ce poate oscila soluția dată de regula trapezelor pentru o problemă foarte rigidă?",o:["R(z) tinde la −1 pentru z → −∞, deci componenta rapidă schimbă semnul la fiecare pas","pentru că metoda este instabilă","pentru că este explicită"],a:0,e:"Trapezele sunt A-stabile, dar nu L-stabile."},
];

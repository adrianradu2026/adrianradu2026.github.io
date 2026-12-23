// Întrebările quizului pentru aplicația despre ecuația Laplace prin relaxare (română).
const QUIZ=[
 {make(){const a=qr(-9,9)/10,b=qr(-9,9)/10,c=qr(-9,9)/10,d=qr(-9,9)/10;const v=(a+b+c+d)/4;return{q:`Vecinii unui nod au potențialele ${qf(a)}, ${qf(b)}, ${qf(c)} și ${qf(d)} V. Calculează noua valoare dată de un pas Jacobi.`,a:v,u:"V",tol:0.001,e:`Media: (${qf(a)} + ${qf(b)} + ${qf(c)} + ${qf(d)})/4 = ${qf(v)} V.`};}},
 {make(){const n=qr(10,100);const v=2/(1+Math.sin(Math.PI/(n+1)));return{q:`Calculează factorul optim de suprarelaxare ω = 2/(1 + sin(π/(n + 1))) pentru n = ${n}.`,a:v,u:"",tol:0.001,e:`ω = ${qf(v)}.`};}},
 {make(){const v0=qr(0,9)/10,g=qr(0,9)/10,w=1+qr(1,9)/10;const v=v0+w*(g-v0);return{q:`Un nod are V = ${qf(v0)}, iar media vecinilor este ${qf(g)}. Calculează valoarea nouă dată de SOR cu ω = ${qf(w)}.`,a:v,u:"",tol:0.001,e:`V + ω(V* − V) = ${qf(v0)} + ${qf(w)}·(${qf(g)} − ${qf(v0)}) = ${qf(v)}.`};}},
 {make(){const k=qr(2,4);return{q:`Cu Gauss–Seidel, numărul de iterații crește ca n². De câte ori crește dacă grila devine de ${k} ori mai fină pe fiecare axă?`,a:k*k,u:"",tol:0.001,e:`${k}² = ${k*k}.`};}},
 {make(){const r=qr(990,999)/1000;const v=Math.ceil(Math.log(1e-6)/Math.log(r));return{q:`Eroarea scade cu factorul ${qf(r)} la fiecare iterație. Câte iterații sunt necesare, cel puțin, pentru a o reduce de 10⁶ ori?`,a:v,u:"",tol:0.002,e:`n = ln(10⁻⁶)/ln(${qf(r)}) ≈ ${v}.`};}},
 {q:"Ce componentă a erorii elimină cel mai greu relaxarea?",o:["componenta netedă, cu variație lentă pe grilă","oscilațiile de la un nod la altul","erorile de pe pereți"],a:0,e:"Factorul ei de reducere este cel mai apropiat de 1."},
 {q:"De ce este Gauss–Seidel mai rapidă decât Jacobi?",o:["folosește imediat valorile deja actualizate","folosește mai mulți vecini","folosește un pas de timp mai mare"],a:0,e:"Pentru problema-model, factorul de convergență este pătratul celui Jacobi."},
 {q:"Ce înseamnă un reziduu mic?",o:["fiecare nod este aproape media vecinilor, dar eroarea poate fi încă mare","soluția este exactă","grila este destul de fină"],a:0,e:"Pentru convergență lentă, eroarea poate fi de sute de ori mai mare decât reziduul."},
];

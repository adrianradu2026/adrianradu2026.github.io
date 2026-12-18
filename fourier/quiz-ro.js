// Întrebările quizului pentru aplicația de analiză și sinteză Fourier (română).
const QUIZ=[
 {q:'O funcție pară, f(−t) = f(t), are seria Fourier formată din…',o:['valoarea medie și termeni în cosinus','doar termeni în sinus','termeni în sinus și în cosinus, în proporții egale'],a:0,
  e:'cos nωt este o funcție pară, iar sin nωt una impară; produsul f(t) sin nωt este impar, deci integrala lui pe o perioadă este nulă și b<sub>n</sub> = 0. În aplicație, fazele semnalelor simetrice față de t = 0 sunt doar 0° sau 180°.'},
 {q:'Prezice, apoi verifică: unda pătrată (semnal dreptunghiular cu D = 0,5) conține…',o:['doar armonicile impare','doar armonicile pare','toate armonicile'],a:0,
  e:'a<sub>n</sub> = (4/nπ) sin(nπ/2) se anulează pentru n par. Unda pătrată are simetrie de semiundă, f(t + T/2) = −f(t); armonicile pare nu au această proprietate, deci lipsesc.'},
 {q:'Prezice, apoi verifică în scara logaritmică: cum scad amplitudinile armonicilor la semnalul triunghiular, în comparație cu unda pătrată?',o:['ca 1/n², mai repede decât la unda pătrată (1/n)','ca 1/n, la fel ca la unda pătrată','nu scad: toate armonicile au aceeași amplitudine'],a:0,
  e:'Un salt al semnalului dă amplitudini proporționale cu 1/n; un semnal continuu, dar cu „colțuri” (derivata are un salt), dă amplitudini proporționale cu 1/n². Cu cât semnalul este mai neted, cu atât spectrul scade mai repede.'},
 {q:'Fenomenul Gibbs: la o undă pătrată, când crești N de la 10 la 100, depășirea maximă a sumei parțiale…',o:['rămâne aproximativ 9 % din salt, dar vârful se îngustează','scade de 10 ori','dispare complet'],a:0,
  e:'Eroarea pătratică medie scade spre zero, dar lângă salt depășirea tinde la aproximativ 8,95 % din salt pentru orice N mare; doar lățimea vârfului scade. Factorii de netezire Fejér sau Lanczos o elimină.'},
 {q:'Pornești sunetul și apeși „Faze aleatoare”. Ce se schimbă?',o:['forma semnalului, dar nu puterea lui și aproape deloc sunetul','puterea semnalului, dar nu forma lui','nimic: fazele nu influențează semnalul'],a:0,
  e:'Forma depinde de faze, dar puterea medie (teorema lui Parseval) depinde numai de amplitudini, iar urechea este aproape insensibilă la fazele armonicilor.'},
 {q:'Măsoară în aplicație: unda pătrată de amplitudine 1 (D = 0,5). Cât este amplitudinea A<sub>3</sub> a armonicii a treia?',a:4/(3*Math.PI),tol:0.01,
  e:'Pentru n impar, A<sub>n</sub> = 4/(nπ), deci A<sub>3</sub> = 4/(3π) ≈ 0,4244 (se acceptă 1%).'},
 {make(){let U,D,n,A;do{U=qr(1,12);D=qr(5,45,5)/100;n=qr(1,4);A=4*U/(n*Math.PI)*Math.abs(Math.sin(n*Math.PI*D));}while(A<0.05*U);
  return{q:`Calculează: un semnal dreptunghiular ia valorile +U și −U, cu U = ${U} V, și stă la +U o fracțiune D = ${qf(D)} din perioadă. Cât este amplitudinea armonicii n = ${n}?`,a:A,u:'V',tol:0.01,
  e:`A<sub>n</sub> = (4U/nπ)|sin(nπD)| = ${qf(A)} V. Pentru U = 1 o poți verifica în aplicație, în tabelul coeficienților.`};}},
 {make(){const U=qr(2,40)*5,m=2*U/Math.PI;return{q:`Calculează: o tensiune sinusoidală de amplitudine U = ${U} V este redresată bialternanță, u(t) = |U sin ωt|. Cât este componenta continuă (valoarea medie) a tensiunii redresate?`,a:m,u:'V',tol:0.01,
  e:`a<sub>0</sub>/2 = 2U/π = ${qf(m)} V. În aplicație, pentru U = 1, valoarea medie a semnalului „redresat bialternanță” este 2/π ≈ 0,6366.`};}}
];

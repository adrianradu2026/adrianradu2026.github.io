// Întrebările quizului pentru aplicația despre spline-uri și cele mai mici pătrate (română).
const QUIZ=[
 {make(){const c=qr(470,500)/100;return{q:`Calculează accelerația gravitațională dacă ajustarea s = c₀ + c₁t + c₂t² dă c₂ = ${qf(c)} m/s².`,a:2*c,u:"m/s²",tol:0.001,e:`s = gt²/2 ⇒ g = 2c₂ = ${qf(2*c)} m/s².`};}},
 {make(){const n=qr(4,20);return{q:`Calculează media aritmetică a numerelor 1, 2, …, ${n}, adică constanta (polinom de grad 0) care aproximează cel mai bine aceste valori în sensul celor mai mici pătrate.`,a:(n+1)/2,u:"",tol:0.001,e:`Media minimizează suma pătratelor abaterilor: (${n} + 1)/2 = ${qf((n+1)/2)}.`};}},
 {make(){const n=qr(8,40),m=qr(1,3);return{q:`Calculează numărul de grade de libertate n − m − 1 pentru ${n} puncte ajustate cu un polinom de grad ${m}.`,a:n-m-1,u:"",tol:0.001,e:`${n} − ${m} − 1 = ${n-m-1}.`};}},
 {make(){const k=qr(2,9);return{q:`Calculează: de câte ori trebuie mărit numărul de puncte pentru ca incertitudinea unui coeficient să scadă de ${k} ori?`,a:k*k,u:"",tol:0.001,e:`Incertitudinea scade ca 1/√n, deci n crește de ${k}² = ${k*k} ori.`};}},
 {q:"Ce este supraajustarea?",o:["un model prea flexibil care învață zgomotul și prezice prost date noi","o ajustare cu grad prea mic","o eroare de rotunjire"],a:0,e:"Eroarea pe date scade, dar eroarea de validare crește."},
 {q:"Ce condiții leagă bucățile unui spline cubic în noduri?",o:["continuitatea valorii, a pantei și a derivatei a doua","doar continuitatea valorii","continuitatea derivatei a treia"],a:0,e:"Spline-ul cubic este de clasă C²."},
 {q:"De ce nu se folosește spline-ul de interpolare pentru date cu zgomot?",o:["pentru că trece exact prin puncte și urmărește zgomotul","pentru că nu trece prin puncte","pentru că nu poate fi calculat pentru mai mult de 10 puncte"],a:0,e:"Derivatele lui oscilează puternic; pentru date cu zgomot se folosește o ajustare."},
 {q:"Ce arată reziduurile împrăștiate aleator în jurul lui zero?",o:["că modelul descrie bine forma datelor","că modelul este greșit","că datele nu au zgomot"],a:0,e:"Un tipar sistematic în reziduuri ar arăta că modelul are o formă greșită."},
];

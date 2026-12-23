// Întrebările quizului pentru aplicația despre rădăcinile ecuațiilor (română).
const qsup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);   // digits as superscripts
const QUIZ=[
 {make(){const a=qr(2,30),x=qr(1,6);const y=(x+a/x)/2;return{q:`Calculează un pas Newton pentru √${a}, adică pentru f(x) = x² − ${a}, pornind de la x₀ = ${x}.`,a:y,u:"",tol:0.001,e:`x₁ = (x₀ + a/x₀)/2 = (${x} + ${a}/${x})/2 = ${qf(y)}.`};}},
 {make(){const L=qr(1,9),n=qr(5,30);return{q:`Calculează lungimea intervalului după ${n} pași de înjumătățire, pornind de la un interval de lungime ${L}.`,a:L/2**n,u:"",tol:0.01,e:`${L}/2^${n} ≈ ${qf(L/2**n)}.`};}},
 {make(){const t=qr(4,12);const n=Math.ceil(t*Math.log2(10));return{q:`Calculează: câți pași de înjumătățire sunt necesari, cel puțin, ca un interval de lungime 1 să ajungă sub 10⁻${qsup(t)}?`,a:n,u:"",tol:0.001,e:`2⁻ⁿ < 10⁻${qsup(t)} ⇔ n > ${t}·log₂10 ≈ ${qf(t*Math.log2(10))}, deci n = ${n}.`};}},
 {make(){const x0=qr(15,30)/10;const x1=x0-(x0**3-2*x0-5)/(3*x0*x0-2);return{q:`Calculează un pas Newton pentru f(x) = x³ − 2x − 5, pornind de la x₀ = ${qf(x0)}.`,a:x1,u:"",tol:0.001,e:`x₁ = x₀ − f(x₀)/f′(x₀) = ${qf(x0)} − ${qf(x0**3-2*x0-5)}/${qf(3*x0*x0-2)} ≈ ${qf(x1)}.`};}},
 {q:"Dacă eroarea lui Newton este 10⁻⁴ la un pas, cât este aproximativ la pasul următor (cu constanta C ≈ 1)?",o:["10⁻⁸","10⁻⁵","10⁻⁴"],a:0,e:"Convergența pătratică dublează numărul de cifre corecte: eₖ₊₁ ≈ C·eₖ²."},
 {q:"Ce ordin de convergență are metoda secantei?",o:["circa 1,618","1","2"],a:0,e:"Ordinul este (1 + √5)/2, raportul de aur."},
 {q:"Când converge iterația de punct fix x = g(x) spre rădăcina x*?",o:["când |g′(x*)| < 1 și startul este aproape","întotdeauna","doar când g′(x*) = 1"],a:0,e:"Eroarea se înmulțește la fiecare pas cu aproximativ g′(x*)."},
 {q:"Care metodă nu poate rata rădăcina, dacă f(a)·f(b) < 0?",o:["înjumătățirea","Newton","secanta"],a:0,e:"Intervalul păstrează mereu o schimbare de semn și se înjumătățește la fiecare pas."},
 {q:"De ce poate eșua Newton pentru arctg x pornind de la x₀ = 1,5?",o:["tangenta este aproape orizontală departe de rădăcină, iar pașii devin tot mai mari","funcția nu are rădăcină","derivata nu există în 0"],a:0,e:"Pentru |x₀| > 1,39 iterațiile sar de o parte și de alta a lui 0, tot mai departe."},
];

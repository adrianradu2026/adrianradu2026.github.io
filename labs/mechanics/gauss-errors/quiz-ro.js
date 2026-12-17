// Întrebările quizului pentru laboratorul distribuția normală a erorilor (română).
const QUIZ=[
 {q:"Pentru o distribuție normală, ce fracțiune din rezultate se află între x̄ − 2σ și x̄ + 2σ?",o:["circa 95%", "circa 68%", "circa 99,7%"],a:0,
  e:"Ariile de sub curba Gauss sunt 68,3% în ±σ, 95,4% în ±2σ și 99,7% în ±3σ."},
 {q:"Mediile unor eșantioane de câte n măsurători sunt împrăștiate cu abaterea standard…",o:["σ/√n", "σ", "σ/n"],a:0,
  e:"Medierea a n rezultate independente reduce împrăștierea de √n ori: media este mult mai sigură decât o singură măsurătoare, iar rezultatul se scrie x̄ ± σ/√n."},
 {q:"Prezice, apoi verifică: măsori diametrul (σ ≈ 0,02 mm) cu șublerul de 1/10 mm. Histograma…",o:["se strânge în foarte puține clase, iar distribuția reală nu se mai vede", "arată foarte clar curba Gauss", "devine mult mai lată decât cu micrometrul, cu aceeași formă"],a:0,
  e:"Rezoluția instrumentului (0,1 mm) este de câteva ori mai mare decât împrăștierea studiată: aproape toate citirile cad pe una sau două valori. Instrumentul trebuie să fie mult mai fin decât σ."},
 {q:"O eroare sistematică, de exemplu un zero greșit al instrumentului, când faci media multor măsurători…",o:["nu se reduce: deplasează toată curba", "scade ca 1/√n, ca erorile aleatoare", "lărgește curba Gauss fără să o deplaseze"],a:0,
  e:"Medierea reduce doar erorile aleatoare, care au ambele semne; o abatere constantă este aceeași la fiecare citire, deci media este deplasată exact cu ea."},
 {q:`Măsoară în aplicație: construiește o populație de câteva sute de valori (citirile tale plus eșantioanele colegilor). Ce procent din rezultate se află în ±σ față de medie?`,a:68.3,u:"%",abs:4,e:`Pentru o distribuție normală trebuie să fie apropiat de 68,3% (se acceptă ±4 puncte procentuale, din cauza populației finite și a lățimii claselor).`},
 {q:`Măsoară în aplicație: lungimea pieselor, micrometru, o populație de câteva sute de valori. Cât este abaterea standard σ a populației?`,a:0.06,u:"mm",abs:0.012,e:`Piesele sunt fabricate cu o împrăștiere de circa 0,06 mm în lungime; micrometrul adaugă foarte puțin, deci σ ≈ 0,06 mm (se acceptă ±0,012 mm).`},
 {make(){const s=qr(5,80)/1000,a=2*Math.sqrt(2*Math.log(2))*s;return{q:`Calculează: o distribuție Gauss are σ = ${qf(s,2)} mm. Cât este lățimea ei la jumătatea înălțimii?`,a,u:"mm",tol:0.01,e:`Lățimea la semiînălțime = 2σ√(2 ln 2) ≈ 2,355σ = ${qf(a,3)} mm.`};}},
 {make(){const s=qr(10,90)/1000,n=[10,20,25,50,100][qr(0,4)],a=s/Math.sqrt(n);return{q:`Calculează: măsurătorile individuale sunt împrăștiate cu σ = ${qf(s,2)} mm. Cât este abaterea standard a mediei a n = ${n} măsurători?`,a,u:"mm",tol:0.01,e:`σ<sub>m</sub> = σ/√n = ${qf(a,3)} mm.`};}}
];

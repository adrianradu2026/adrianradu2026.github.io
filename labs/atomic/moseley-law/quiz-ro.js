// Întrebările quizului pentru laboratorul legea lui Moseley (română).
const QUIZ=[
 {q:"Linia Kα este emisă atunci când…",o:["un electron din pătura L ocupă un loc liber din pătura K", "un electron din pătura K părăsește definitiv atomul", "nucleul excitat al atomului emite un foton gama"],a:0,
  e:"Fotonul excitator scoate un electron K; tranziția L → K dă Kα, iar M → K dă Kβ, de energie mai mare."},
 {q:"Conform legii lui Moseley, pentru liniile Kα ale diferitelor elemente…",o:["√E este o funcție liniară de numărul atomic Z", "E este direct proporțională cu numărul atomic Z", "E nu depinde de numărul atomic Z"],a:0,
  e:"E = (3/4)hcR(Z − σ)², cu σ ≈ 1: celălalt electron K ecranează o unitate din sarcina nucleului."},
 {q:"Prezice, apoi verifică: trecând de la cupru la molibden, picul Kα se deplasează…",o:["spre canale mai mari (energie mai mare)", "spre canale mai mici (energie mai mică)", "nicăieri: i se schimbă doar înălțimea"],a:0,
  e:"De la Z = 29 la Z = 42 energia crește de la 8,05 keV la 17,44 keV."},
 {q:"Prezice, apoi verifică: aceeași probă cu scintilatorul NaI(Tl) în locul detectorului semiconductor. Picurile…",o:["sunt mult mai late, iar Kα și Kβ nu se mai separă", "sunt mai înguste, iar Kα și Kβ se separă mai bine", "dispar, deoarece scintilatorul nu detectează raze X"],a:0,
  e:"Scintilatorul este mai sensibil, dar rezoluția lui în energie este mult mai slabă."},
 {q:`Măsoară în aplicație: proba de cupru, detector semiconductor (după etalonarea în energie). Cât este energia liniei Kα?`,a:8.05,u:"keV",tol:0.04,e:`E(Kα, Cu) = 8,05 keV (se acceptă 4%).`},
 {q:`Măsoară în aplicație: proba de molibden. Cât este energia liniei Kα?`,a:17.44,u:"keV",tol:0.04,e:`E(Kα, Mo) = 17,44 keV (se acceptă 4%).`},
 {make(){const Z=qr(20,50),a=0.010204*(Z-1)**2;return{q:`Calculează: cu legea lui Moseley E = 10,204 eV·(Z − 1)², cât este energia Kα a elementului cu Z = ${Z}?`,a,u:"keV",tol:0.01,e:`E = ${qf(a,4)} keV.`};}},
 {make(){const Z=qr(22,50),E=Math.round(0.010204*(Z-1)**2*100)/100,a=1+Math.sqrt(E/0.010204);return{q:`Calculează: o probă necunoscută are linia Kα la ${qf(E,4)} keV. Cât este numărul ei atomic, după legea lui Moseley E = 10,204 eV·(Z − 1)²?`,a,u:"",abs:0.3,e:`Z = 1 + √(E/10,204 eV) = ${Math.round(a)}.`};}}
];

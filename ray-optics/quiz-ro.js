// Întrebările quizului pentru aplicația de optică geometrică (română).
const QUIZ=[
 {q:"Unde trebuie pus obiectul față de o lentilă convergentă pentru ca ea să lucreze ca lupă?",o:["între focar și lentilă","dincolo de dublul distanței focale","exact la dublul distanței focale"],a:0,e:"Pentru p < f imaginea este virtuală, dreaptă și mărită."},
 {q:"De ce nu se poate înlătura aberația cromatică prin diafragmare?",o:["distanța dintre focarele culorilor nu depinde de deschidere","diafragma absoarbe albastrul","indicele de refracție crește cu deschiderea"],a:0,e:"f<sub>C</sub> − f<sub>F</sub> ≈ f/V depinde doar de sticlă și de distanța focală."},
 {q:"Prezice, apoi verifică: o lentilă plan-convexă focalizează mai bine un fascicul paralel dacă are spre lumină…",o:["fața curbă","fața plană","nu contează"],a:0,e:"Cu fața curbă înainte, deviația se împarte între cele două suprafețe și aberația de sfericitate scade de circa patru ori."},
 {q:"Prezice, apoi verifică: la o lunetă Kepler cu f₁ = 40 cm și f₂ = 10 cm, un fascicul înclinat cu 1° iese înclinat cu…",o:["4°, de cealaltă parte a axei","4°, de aceeași parte","0,25°"],a:0,e:"M = −f₁/f₂ = −4: imaginea este mărită de 4 ori și răsturnată."},
 {q:"Măsoară în aplicație: unde se formează imaginea unui obiect aflat la 40 cm de o lentilă convergentă cu f = 15 cm (cm)?",a:24,u:"cm",tol:0.02,e:"1/p′ = 1/15 − 1/40, deci p′ = 24 cm."},
 {q:"Măsoară în aplicație: cât este deviația minimă pentru galben într-o prismă de flint de 60° (grade)? (aproximativ)",a:59.6,u:"°",tol:0.02,e:"D<sub>min</sub> = 2·arcsin(n·sin 30°) − 60°, cu n = 1,728."},
 {make(){const f=qr(8,25),p=qr(30,60),q=1/(1/f-1/p);return{q:`Calculează: distanța imaginii pentru o lentilă convergentă cu f = ${f} cm și un obiect la ${p} cm (în cm).`,a:q,u:"cm",tol:0.01,e:`p′ = f·p/(p − f) = ${qf(q,4)} cm.`};}},
 {make(){const A=[45,60][qr(0,1)],n=qr(150,175)/100,D=(2*Math.asin(n*Math.sin(A*Math.PI/360))-A*Math.PI/180)*180/Math.PI;return{q:`Calculează: deviația minimă într-o prismă cu A = ${A}° și n = ${qf(n,3)} (în grade).`,a:D,u:"°",tol:0.01,e:`D<sub>min</sub> = 2·arcsin(n·sin(A/2)) − A = ${qf(D,4)}°.`};}}
];

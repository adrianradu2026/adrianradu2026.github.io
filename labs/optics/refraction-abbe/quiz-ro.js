// Întrebările quizului pentru refracție și refractometrul Abbe (română).
const QUIZ=[
 {q:"Când poate apărea reflexia totală?",o:["când lumina vine din mediul cu indice mai mare","când lumina vine din aer","la orice suprafață, la incidență normală"],a:0,e:"Este nevoie de n₁ > n₂ și de i > i<sub>c</sub>."},
 {q:"De ce raza care trece prin centrul semicilindrului nu se refractă pe fața curbă?",o:["cade perpendicular pe ea","fața curbă este prea subțire","se reflectă total"],a:0,e:"O rază radială are incidența zero pe suprafața cilindrică."},
 {q:"Prezice, apoi verifică: la trecerea din aer în plexiglas, la incidență oblică unghiul de refracție este…",o:["mai mic decât cel de incidență","mai mare","egal"],a:0,e:"sin r = sin i / n, cu n > 1."},
 {q:"Prezice, apoi verifică: dacă încălzești proba din refractometru, indicele citit…",o:["scade","crește","nu se schimbă"],a:0,e:"Densitatea lichidului scade la încălzire."},
 {q:"Măsoară în aplicație: care este unghiul limită pentru plexiglas, cu laserul roșu (grade)? (aproximativ)",a:42.2,u:"°",abs:0.8,e:"sin i<sub>c</sub> = 1/1,488."},
 {q:"Măsoară în aplicație: cu cât crește indicele de la apă la soluția de zahăr 20 %, la 20 °C? (aproximativ)",a:0.0308,u:"",abs:0.0015,e:"n crește de la 1,3330 la circa 1,3638."},
 {make(){const n=qr(133,170)/100,i=qr(20,70),r=Math.asin(Math.sin(i*Math.PI/180)/n)*180/Math.PI;return{q:`Calculează: o rază trece din aer într-un mediu cu n = ${qf(n,3)}, sub unghiul de incidență de ${i}°. Cât este unghiul de refracție (grade)?`,a:r,u:"°",tol:0.01,e:`sin r = sin i/n; r = ${qf(r,4)}°.`};}},
 {make(){const n=qr(133,180)/100,ic=Math.asin(1/n)*180/Math.PI;return{q:`Calculează: unghiul limită al reflexiei totale la suprafața dintre un mediu cu n = ${qf(n,3)} și aer (grade).`,a:ic,u:"°",tol:0.01,e:`sin i<sub>c</sub> = 1/n; i<sub>c</sub> = ${qf(ic,4)}°.`};}}
];

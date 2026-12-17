// Întrebările quizului pentru laboratorul metoda unghiului solid (română).
const QG=(r,d)=>(1-d/Math.sqrt(d*d+r*r))/2;   // geometry factor Ω/4π of a circular aperture
const QUIZ=[
 {q:"Factorul geometric G = Ω/4π este…",o:["fracțiunea din particulele emise care pornesc spre diafragmă", "eficacitatea de detecție a contorului pentru particulele care intră prin fereastră", "corecția pentru impulsurile pierdute în timpul mort al contorului"],a:0,
  e:"O sursă punctiformă emite izotrop, deci fracțiunea care intră prin diafragmă este unghiul solid sub care se vede aceasta, împărțit la 4π."},
 {q:"Departe de diafragmă (d mult mai mare decât raza ei r), factorul geometric este aproximativ…",o:["r²/(4d²)", "r/(2d)", "r²/d²"],a:0,
  e:"Ω ≈ πr²/d², iar G = Ω/4π; expresia exactă este G = ½[1 − d/√(d² + r²)]."},
 {q:"Prezice, apoi verifică: diafragmă cu raza de 10 mm în loc de 5 mm, aceeași distanță. Viteza netă de numărare…",o:["devine de circa patru ori mai mare", "devine de circa două ori mai mare", "rămâne practic aceeași"],a:0,
  e:"G este aproape proporțional cu aria diafragmei."},
 {q:"Prezice, apoi verifică: activitatea calculată din măsurători la distanțe și diafragme diferite…",o:["iese aceeași în limita erorilor, după ce se aplică toate corecțiile", "crește cu distanța, deoarece pe drum se pierd mai puține particule", "depinde de diafragmă, deoarece una mai mare colectează mai multe particule"],a:0,
  e:"A = n/(εG), cu n viteza netă adevărată: activitatea este a sursei, nu a geometriei."},
 {make(){const a=QG(10,50)/QG(10,100);return{q:`Măsoară în aplicație: diafragma cu raza de 10 mm. Cât este raportul dintre vitezele nete de numărare la 50 mm și la 100 mm?`,a,u:"",tol:0.08,e:`G(50 mm)/G(100 mm) ≈ ${qf(a,3)}, puțin sub 4 deoarece la 50 mm diafragma nu mai este mică față de distanță (se acceptă 8%; corectează timpul mort).`};}},
 {q:`Măsoară în aplicație: sursa S1. Ce activitate obții?`,a:4,u:"kBq",tol:0.28,e:`În aplicație activitatea sursei S1 este între 3 și 5 kBq, alta în fiecare sesiune (se acceptă 4 kBq ± 28%). Verifică dacă geometrii diferite dau aceeași valoare.`},
 {make(){const r=[5,10,15][qr(0,2)],d=qr(4,24)*5,a=QG(r,d);return{q:`Calculează: diafragmă cu raza ${r} mm la ${d} mm de o sursă punctiformă. Cât este factorul geometric G = Ω/4π?`,a,u:"",tol:0.01,e:`G = ½[1 − d/√(d² + r²)] = ${qf(a,3)}.`};}},
 {make(){const r=[5,10,15][qr(0,2)],d=qr(6,20)*5,n=qr(20,300)/10,a=n/(0.90*QG(r,d))/1000;return{q:`Calculează: diafragmă cu raza ${r} mm la ${d} mm; viteza netă adevărată este ${qf(n)} s⁻¹, iar eficacitatea ε = 0,90. Cât este activitatea sursei?`,a,u:"kBq",tol:0.01,e:`A = n/(εG) = ${qf(a,3)} kBq.`};}}
];

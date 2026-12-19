// Întrebările quizului pentru laboratorul dispersiei în prismă (română).
const QUIZ=[
 {q:"De ce desparte prisma culorile luminii albe?",o:["indicele de refracție al sticlei depinde de lungimea de undă","fețele prismei reflectă diferit fiecare culoare","culorile se propagă cu aceeași viteză, dar pe drumuri diferite"],a:0,
  e:"Violetul are indicele cel mai mare, deci este deviat cel mai mult (dispersie normală)."},
 {q:"De ce se măsoară indicele la deviație minimă?",o:["raza trece simetric, iar n = sin((A+δ)/2)/sin(A/2); în jurul minimului δ abia se schimbă cu orientarea prismei","la deviație minimă linia este cea mai luminoasă","doar atunci lumina iese prin a doua față"],a:0,
  e:"Fiind un extrem, δ nu depinde la ordinul întâi de mici erori de orientare a măsuței."},
 {q:"Prezice, apoi verifică: înlocuiești prisma de crown cu una de flint. Distanța unghiulară dintre linia violetă și cea galbenă a mercurului…",o:["crește de mai multe ori","rămâne aproape aceeași","scade"],a:0,
  e:"Flintul are o dispersie de câteva ori mai mare decât crownul."},
 {q:"Prezice, apoi verifică: citești doar vernierul A, apoi doar vernierul B (minus 180°), pentru aceeași poziție. Ce constați?",o:["diferă cu câteva minute, iar media lor este poziția corectă","sunt mereu identice","diferă exact cu 1°"],a:0,
  e:"Cercul gradat este ușor excentric; erorile celor două verniere sunt egale și de semne opuse."},
 {q:`Măsoară în aplicație: cu vârful prismei spre colimator, cât este unghiul dintre cele două imagini reflectate?`,a:120,u:"°",tol:0.005,e:`Aproximativ 2A = 120°, independent de orientarea exactă a prismei.`},
 {q:`Măsoară în aplicație: cât este deviația minimă a liniei verzi a mercurului (546,1 nm) în prisma de crown?`,a:38.8,u:"°",tol:0.012,e:`Pentru crown, n ≈ 1,519 la 546 nm, deci δmin ≈ 38,8°.`},
 {make(){const A=qr(55,65),d=qr(350,550)/10,n=Math.sin((A+d)/2*Math.PI/180)/Math.sin(A/2*Math.PI/180);return{q:`Calculează: o prismă cu unghiul A = ${A}° are, pentru o linie, deviația minimă ${qf(d)}°. Cât este indicele de refracție?`,a:n,u:"",tol:0.0005,e:`n = sin((A+δ)/2)/sin(A/2) = ${qf(n,5)}.`};}},
 {make(){const a=qr(1500,1700)/1000,b=qr(40,120)/10000,l=qr(420,680),n=a+b/(l/1000)**2;return{q:`Calculează: pentru o sticlă, n = ${qf(a)} + ${qf(b)}/λ² (λ în µm). O linie are n = ${qf(n,6)}. Ce lungime de undă are?`,a:l,u:"nm",tol:0.005,e:`λ = √(b/(n − a)) = ${qf(l)} nm.`};}}
];

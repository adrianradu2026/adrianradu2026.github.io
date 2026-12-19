// Întrebările quizului pentru microunde (română).
const QUIZ=[
 {q:"Ce componentă a câmpului electric trece printr-o rețea de sârme paralele?",o:["cea perpendiculară pe sârme","cea paralelă cu sârmele","ambele, la fel"],a:0,e:"Componenta paralelă induce curenți în sârme și este reflectată."},
 {q:"La ce distanță se află două noduri vecine ale unei unde staționare?",o:["λ/2","λ","λ/4"],a:0,e:"Nodurile se repetă la jumătate de lungime de undă."},
 {q:"Anticipează, apoi verifică: cu receptorul rotit la 90° și fără rețea, semnalul este…",o:["practic nul","maxim","jumătate din maxim"],a:0,e:"Legea lui Malus: cos² 90° = 0."},
 {q:"Anticipează, apoi verifică: cu receptorul la 90°, o rețea cu sârmele la 45° între emițător și receptor…",o:["face să reapară semnalul","nu schimbă nimic","dublează semnalul inițial"],a:0,e:"Rețeaua proiectează câmpul pe o direcție înclinată, care are o componentă pe direcția receptorului."},
 {q:"Măsoară în aplicație: care este lungimea de undă (mm)? (aproximativ)",a:28.5,u:"mm",tol:0.03,e:"λ = c/f ≈ 3·10⁸/10,5·10⁹ m ≈ 28,5 mm."},
 {q:"Măsoară în aplicație: la ce unghi θ apare primul maxim Bragg pentru orientarea (110)? (grade, aproximativ)",a:30,u:"°",abs:4,e:"sin θ = λ/(2d), cu d = a/√2 ≈ 2,8 cm."},
 {make(){const f=qr(80,120)/10,l=299.79/f;return{q:`Calculează: lungimea de undă în vid a unei microunde cu frecvența de ${qf(f,3)} GHz (în mm).`,a:l,u:"mm",tol:0.01,e:`λ = c/f = ${qf(l,4)} mm.`};}},
 {make(){const d=qr(30,50)/10,l=qr(27,32)/10,t=Math.asin(l/(2*d))*180/Math.PI;return{q:`Calculează: plane cristaline la d = ${qf(d,2)} cm, λ = ${qf(l,2)} cm. La ce unghi θ (față de plane) apare maximul Bragg de ordinul întâi (grade)?`,a:t,u:"°",tol:0.02,e:`sin θ = λ/(2d); θ = ${qf(t,3)}°.`};}}
];

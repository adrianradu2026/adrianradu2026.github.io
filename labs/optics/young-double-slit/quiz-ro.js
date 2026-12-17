// Întrebările quizului pentru laboratorul dispozitivul lui Young (română).
const NF=(d,b)=>{const m=d/b,K=Math.abs(m-Math.round(m))<1e-9?Math.round(m)-1:Math.floor(m);return 2*K+1;};
const QUIZ=[
 {q:"Interfranja în experimentul lui Young este i = λD/d. Dacă dublezi distanța dintre fante d…",o:["franjele devin de două ori mai dese", "franjele devin de două ori mai rare", "interfranja nu se schimbă"],a:0,
  e:"i ∝ 1/d: sursele mai depărtate dau o variație mai rapidă a diferenței de drum de-a lungul ecranului."},
 {q:"Luminozitatea franjelor scade departe de centru deoarece…",o:["franjele sunt modulate de figura de difracție a fiecărei fante", "fasciculul laser slăbește spre margini, ca orice fascicul", "ecranul este mai departe de fante la marginile figurii"],a:0,
  e:"I(x) este produsul dintre interferența cos² și anvelopa (sin u/u)² a unei fante, al cărei prim zero este la x = λD/b."},
 {q:"Prezice, apoi verifică: cu LED-ul alb, franjele…",o:["sunt colorate și se văd doar câteva", "sunt identice cu cele ale unui laser", "dispar complet de pe ecran"],a:0,
  e:"Fiecare lungime de undă are interfranja ei; ele coincid doar în centru, iar departe de el culorile se amestecă și franjele se estompează."},
 {q:"Prezice, apoi verifică: aceleași fante și aceeași distanță, laserul albastru (450 nm) în loc de cel roșu (650 nm). Interfranja…",o:["scade", "crește", "nu se schimbă"],a:0,
  e:"i = λD/d scade cu λ."},
 {q:`Măsoară în aplicație: laser He-Ne, distanța dintre fante d = 0,25 mm, D = 2,0 m. Cât este interfranja i?`,a:632.8e-9*2/0.25e-3*1000,u:"mm",tol:0.02,e:`i = λD/d = 632,8 nm × 2 m / 0,25 mm ≈ 5,06 mm (se acceptă 2%). Măsoară n interfranje deodată.`},
 {q:`Măsoară în aplicație: dioda laser roșie (650 nm), d = 0,10 mm, D = 1,0 m. Cât este interfranja?`,a:6.5,u:"mm",tol:0.02,e:`i = λD/d = 6,5 mm (se acceptă 2%).`},
 {make(){const d=[0.1,0.15,0.25,0.5][qr(0,3)],D=qr(10,60)/20,i=qr(10,150)/10,a=i*1e-3*d*1e-3/D*1e9;return{q:`Calculează: fante la ${qf(d)} mm una de alta, ecranul la D = ${qf(D)} m, interfranja i = ${qf(i)} mm. Cât este lungimea de undă?`,a,u:"nm",tol:0.01,e:`λ = id/D = ${qf(a,4)} nm.`};}},
 {make(){const d=[0.1,0.15,0.25,0.5][qr(0,3)],b=[0.02,0.04,0.08][qr(0,2)],a=NF(d,b);return{q:`Calculează: distanța dintre fante d = ${qf(d)} mm, lățimea unei fante b = ${qf(b)} mm. Câte franje luminoase se află în maximul central de difracție?`,a,u:"",abs:0.1,e:`Zeroul de difracție de la x = λD/b corespunde ordinului de interferență d/b = ${qf(d/b,3)}; franjele luminoase cu |k| < d/b sunt în interior (o franjă aflată exact în zero lipsește): ${a} franje.`};}}
];

// Întrebările quizului pentru laboratorul figurile Lissajous (română).
const QUIZ=[
 {q:"Frecvențe egale, amplitudini egale pe ecran și un defazaj de 90°. Figura este…",o:["un cerc", "un segment de dreaptă pe o diagonală", "un opt"],a:0,
  e:"Pentru ω<sub>x</sub> = ω<sub>y</sub> traiectoria este o elipsă; cu φ = π/2 axele ei sunt OX și OY, iar cu A = B devine cerc."},
 {q:"Dacă raportul frecvențelor este irațional, traiectoria…",o:["nu se închide niciodată și umple treptat tot dreptunghiul", "este întotdeauna o elipsă, mai mult sau mai puțin alungită", "este un segment de dreaptă pe una dintre diagonale"],a:0,
  e:"Mișcarea este periodică, cu traiectorie închisă, doar când ν<sub>y</sub>/ν<sub>x</sub> este un raport de numere întregi."},
 {q:"Anticipează, apoi verifică (modul Teorie): ν<sub>y</sub> : ν<sub>x</sub> = 2 : 1. Figura atinge latura de sus a dreptunghiului…",o:["de două ori, iar latura din dreapta o dată", "o dată, iar latura din dreapta de două ori", "de două ori, iar latura din dreapta de două ori"],a:0,
  e:"Într-o perioadă comună y face 2 oscilații, iar x una: ν<sub>y</sub>/ν<sub>x</sub> = n<sub>x</sub>/n<sub>y</sub> = 2/1."},
 {q:"Anticipează, apoi verifică (modul Laborator): cu cât raportul frecvențelor se apropie de valoarea exactă, figura…",o:["se rotește din ce în ce mai încet", "se rotește din ce în ce mai repede", "se strânge spre centru"],a:0,
  e:"O mică abatere acționează ca un defazaj care se schimbă lent; un ciclu complet durează 1/|n<sub>y</sub>ν<sub>y</sub> − n<sub>x</sub>ν<sub>x</sub>|."},
 {q:`Măsoară în aplicație: modul Teorie, ν<sub>y</sub> : ν<sub>x</sub> = 3 : 2, φ = 90°. De câte ori atinge figura latura de sus a dreptunghiului?`,a:3,u:"",abs:0.01,e:`n<sub>x</sub> = 3: y face trei oscilații în perioada comună (iar figura atinge latura din dreapta de două ori).`},
 {q:`Măsoară în aplicație: modul Laborator. Cu ν<sub>x</sub> în jur de 500 Hz, reglează ν<sub>y</sub> până când figura cu două atingeri pe latura de sus și una pe latura din dreapta stă pe loc, apoi măsoară ambele frecvențe cu frecvențmetrul. Cât este ν<sub>y</sub>/ν<sub>x</sub>?`,a:2,u:"",tol:0.004,e:`ν<sub>y</sub>/ν<sub>x</sub> = n<sub>x</sub>/n<sub>y</sub> = 2 (se acceptă 0,4%; folosește timpul de poartă de 10 s).`},
 {make(){const R=[[1,2],[2,1],[1,3],[3,1],[2,3],[3,2],[3,4],[4,3]][qr(0,7)],nx=R[0],ny=R[1],fx=qr(10,50)*12,a=fx*nx/ny;return{q:`Calculează: ν<sub>x</sub> = ${fx} Hz; figura stabilă are ${nx} punct(e) de contact cu latura de sus și ${ny} cu latura din dreapta. Cât este ν<sub>y</sub>?`,a,u:"Hz",tol:0.005,e:`ν<sub>y</sub> = ν<sub>x</sub>·n<sub>x</sub>/n<sub>y</sub> = ${qf(a,4)} Hz.`};}},
 {make(){const fx=qr(500,1500),df=qr(2,40)/100,a=1/df;return{q:`Calculează: ν<sub>x</sub> = ${fx} Hz și ν<sub>y</sub> = ${qf(fx+df,6)} Hz. În cât timp trece elipsa printr-un ciclu complet de forme?`,a,u:"s",tol:0.01,e:`T = 1/|ν<sub>y</sub> − ν<sub>x</sub>| = ${qf(a,3)} s.`};}}
];

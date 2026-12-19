// Întrebările quizului pentru fotoelasticitate (română).
const QUIZ=[
 {q:"Ce au în comun punctele de pe o franjă izocromatică?",o:["aceeași diferență a tensiunilor principale","aceeași direcție a tensiunilor principale","aceeași tensiune normală"],a:0,e:"Ordinul franjei este N = (σ₁ − σ₂)·t/f<sub>σ</sub>."},
 {q:"De ce în lumină albă numai franja de ordin zero este neagră?",o:["pentru N = 0 defazajul este nul la toate lungimile de undă","lumina albă este mai slabă","filtrul oprește celelalte franje"],a:0,e:"Pentru N ≠ 0, condiția de stingere este îndeplinită doar pentru unele lungimi de undă, deci rămâne o culoare."},
 {q:"Prezice, apoi verifică: în grinda încovoiată, franjele sunt…",o:["drepte paralele cu axa grinzii, echidistante","cercuri concentrice","drepte verticale"],a:0,e:"Tensiunea crește liniar cu distanța față de axa neutră."},
 {q:"Prezice, apoi verifică: pe marginea găurii, în punctele (0; ±5) de pe axa de tracțiune, ordinul franjei este, față de cel din (5; 0)…",o:["de trei ori mai mic","la fel","de trei ori mai mare"],a:0,e:"Acolo tensiunea tangențială este −σ₀, față de 3·σ₀ în punctele laterale."},
 {make(){const F=qr(300,900,50),fs=qr(95,125)/10,N=8*F/(Math.PI*50*fs);return{q:`Calculează: ordinul franjei în centrul unui disc cu D = 50 mm comprimat cu F = ${F} N, dacă f<sub>σ</sub> = ${qf(fs,3)} N/mm.`,a:N,u:"",tol:0.02,e:`N = 8·F/(π·D·f<sub>σ</sub>) = ${qf(N,3)}.`};}},
 {make(){const F=qr(400,1000,50),s0=F/250;return{q:`Calculează: tensiunea maximă pe marginea găurii pentru o placă cu w = 50 mm și t = 5 mm, întinsă cu F = ${F} N (în MPa).`,a:3*s0,u:"MPa",tol:0.02,e:`σ<sub>max</sub> = 3·F/(w·t) = ${qf(3*s0,3)} MPa.`};}},
 {q:"Măsoară în aplicație: la 1000 N, pe muchia grinzii, ordinul franjei este între…",o:["8 și 11","1 și 2","25 și 30"],a:0,e:"N = 3·F·a/(h²·f<sub>σ</sub>) = 104/f<sub>σ</sub>."},
 {q:"Măsoară în aplicație: fără sarcină (F = 0), în lumină de sodiu, modelul apare…",o:["complet întunecat","complet luminos","cu franje"],a:0,e:"Polariscopul este reglat pe câmp întunecat și N = 0 peste tot."}
];

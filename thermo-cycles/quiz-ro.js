// Întrebările quizului pentru aplicația cu cicluri termodinamice (română).
const QUIZ=[
 {q:"De ce depinde randamentul unui ciclu Carnot?",o:["doar de temperaturile celor două surse","de gazul folosit","de raportul volumelor pe izotermă"],a:0,
  e:"η = 1 − T<sub>rece</sub>/T<sub>cald</sub>, pentru orice substanță de lucru."},
 {q:"Ce reprezintă aria închisă de ciclu în diagrama p–V?",o:["lucrul mecanic efectuat pe ciclu","căldura primită de la sursa caldă","variația energiei interne"],a:0,
  e:"W = ∮p dV; în diagrama T–S aceeași valoare apare ca aria ∮T dS."},
 {q:"Prezice, apoi verifică: mărești raportul de comprimare al ciclului Otto de la 8 la 12. Randamentul…",o:["crește","scade","rămâne același"],a:0,
  e:"η = 1 − r<sup>1−γ</sup> crește cu r."},
 {q:"Prezice, apoi verifică: scoți regeneratorul din ciclul Stirling. Randamentul…",o:["scade sub cel Carnot","rămâne cel Carnot","crește"],a:0,
  e:"Căldura încălzirii izocore trebuie luată acum de la sursa caldă."},
 {q:`Citește în aplicație: randamentul ciclului Otto pentru aer (gaz ideal) cu r = 8.`,a:56.47,u:"%",tol:0.01,e:`η = 1 − 8^(−0,4) = 56,5 %.`},
 {q:`Citește în aplicație: randamentul ciclului Carnot între 300 K și 1500 K, pentru CO₂ van der Waals.`,a:80,u:"%",tol:0.01,e:`1 − 300/1500 = 80 %, indiferent de gaz și de model.`},
 {make(){const Tc=qr(280,350,10),Th=qr(500,1500,50),e=100*(1-Tc/Th);return{q:`Calculează: randamentul maxim al unei mașini termice care lucrează între ${Tc} K și ${Th} K.`,a:e,u:"%",tol:0.01,e:`η = 1 − ${Tc}/${Th} = ${qf(e)} %.`};}},
 {make(){const r=qr(6,20),e=100*(1-Math.pow(r,-0.4));return{q:`Calculează: randamentul unui ciclu Otto ideal cu raportul de comprimare ${r}, pentru aer (γ = 1,4).`,a:e,u:"%",tol:0.01,e:`η = 1 − ${r}^(−0,4) = ${qf(e)} %.`};}}
];

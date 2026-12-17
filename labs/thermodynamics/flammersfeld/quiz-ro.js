// Întrebările quizului pentru laboratorul metoda Flammersfeld (română).
const QAR=Math.PI*0.005**2,QTP=(g,m,V)=>2*Math.PI*Math.sqrt(m/1000*V/1000/(g*(101325+9.81*m/1000/QAR)*QAR*QAR));   // tube section (m²); period (s) for m in g, V in L
const QUIZ=[
 {q:"Pistonul oscilează pe perna de gaz deoarece, atunci când este deplasat,…",o:["presiunea gazului închis se schimbă și îl împinge înapoi spre echilibru", "curentul de aer din tub îl trage înapoi spre centru", "pereții tubului acționează asupra lui ca un resort elastic"],a:0,
  e:"Pentru pV<sup>γ</sup> constant, o deplasare x schimbă presiunea cu −γpAx/V: constanta elastică este γpA²/V."},
 {q:"De ce apare exponentul adiabatic în perioadă?",o:["oscilațiile sunt prea rapide pentru ca gazul să schimbe căldură cu pereții", "gazul este încălzit de frecarea pistonului cu tubul", "rezervorul este izolat termic de cameră"],a:0,
  e:"Un ciclu foarte lent ar fi izoterm, iar exponentul efectiv ar tinde la 1."},
 {q:"Prezice, apoi verifică: rezervor mai mare (2 L în loc de 0,6 L), același piston și același gaz. Perioada…",o:["crește, ca √V", "scade", "nu se schimbă"],a:0,
  e:"T = 2π√(mV/(γpA²)): un volum mai mare înseamnă un resort mai moale."},
 {q:"Prezice, apoi verifică: argon în loc de azot, aceleași m și V. Perioada…",o:["scade: γ este mai mare la un gaz monoatomic", "crește: argonul este mai greu decât azotul", "nu se schimbă: depinde doar de m și V"],a:0,
  e:"γ = 5/3 pentru Ar și 7/5 pentru N₂; T ∝ 1/√γ."},
 {make(){const a=QTP(1.4,12,1);return{q:`Măsoară în aplicație: N₂, m = 12 g, V = 1 L. Cât este perioada oscilațiilor?`,a,u:"s",tol:0.03,e:`T = 2π√(mV/(γpA²)) cu p = p₀ + mg/A ≈ 102,8 kPa și A = π(5 mm)²: T ≈ ${qf(a,3)} s (se acceptă 3%; cronometrează multe cicluri).`};}},
 {q:`Măsoară în aplicație: argon. Ce exponent adiabatic obții?`,a:1.667,u:"",tol:0.04,e:`γ = 4π²mV/(pA²T²) ≈ 1,67 pentru argon (se acceptă 4%).`},
 {make(){const G=[[1.4,"N₂"],[1.294,"CO₂"],[1.667,"Ar"]][qr(0,2)],m=[8,12,16,20][qr(0,3)],V=[0.6,1,1.5,2][qr(0,3)],a=QTP(G[0],m,V);return{q:`Calculează: ${G[1]} (γ = ${qf(G[0])}), piston de ${m} g, raza tubului 5 mm, rezervor de ${qf(V)} L, presiunea atmosferică 101325 Pa. Cât este perioada? (g = 9,81 m/s²)`,a,u:"s",tol:0.01,e:`p = p₀ + mg/A și T = 2π√(mV/(γpA²)) = ${qf(a,3)} s.`};}},
 {make(){const m=[8,12,16,20][qr(0,3)],V=[0.6,1,1.5,2][qr(0,3)],g0=qr(125,167)/100,T=Math.round(QTP(g0,m,V)*1000)/1000,p=101325+9.81*m/1000/QAR,a=4*Math.PI**2*m/1000*V/1000/(p*QAR*QAR*T*T);return{q:`Calculează: piston de ${m} g, raza tubului 5 mm, V = ${qf(V)} L, p₀ = 101325 Pa; perioada măsurată este ${qf(T,4)} s. Cât este γ?`,a,u:"",tol:0.01,e:`γ = 4π²mV/(pA²T²) = ${qf(a,3)}, cu p = p₀ + mg/A.`};}}
];

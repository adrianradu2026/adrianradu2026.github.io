// Întrebările quizului pentru laboratorul exponentul adiabatic pe cale acustică (română).
const QCS=(g,M,T)=>Math.sqrt(g*8.31446*T/(M/1000));   // speed of sound (m/s), M in g/mol
const QUIZ=[
 {q:"De ce viteza sunetului într-un gaz conține exponentul adiabatic γ?",o:["comprimările și destinderile sunt prea rapide pentru schimb de căldură", "gazul este încălzit de difuzor în timpul măsurătorii", "pereții tubului sunt izolați termic de cameră"],a:0,
  e:"Pentru un gaz ideal c² = γRT/M."},
 {q:"Distanța dintre două maxime vecine ale indicatorului de nivel este…",o:["o jumătate de lungime de undă", "o lungime de undă", "un sfert de lungime de undă"],a:0,
  e:"Indicatorul arată amplitudinea, deci ventrele de presiune în opoziție de fază apar ambele ca maxime, la λ/2 unul de altul."},
 {q:"Prezice, apoi verifică: mărești frecvența de la 800 Hz la 1600 Hz. Maximele de-a lungul tubului devin…",o:["de două ori mai apropiate", "de două ori mai depărtate", "la fel de depărtate"],a:0,
  e:"λ = c/f, iar viteza sunetului nu depinde de frecvență."},
 {q:"Prezice, apoi verifică: CO₂ în loc de N₂, aceeași frecvență și aceeași temperatură. Distanța dintre maxime…",o:["scade: sunetul este mai lent în CO₂", "crește: sunetul este mai rapid în CO₂", "nu se schimbă: depinde doar de f"],a:0,
  e:"c = √(γRT/M): CO₂ are și masă molară mai mare, și γ mai mic."},
 {make(){const a=QCS(1.4,28.014,300)/1000/2*100;return{q:`Măsoară în aplicație: N₂, 1000 Hz, 300 K. Cât este distanța dintre două maxime vecine?`,a,u:"cm",tol:0.03,e:`c = √(γRT/M) ≈ 353 m/s, deci λ/2 = c/(2f) ≈ ${qf(a,4)} cm (se acceptă 3%).`};}},
 {q:`Măsoară în aplicație: CO₂. Ce exponent adiabatic obții?`,a:1.294,u:"",tol:0.04,e:`γ = M(2fd)²/(RT) ≈ 1,29 pentru CO₂, unde d este distanța dintre maxime (se acceptă 4%).`},
 {make(){const G=[[1.4,28.014,"N₂"],[1.294,44.01,"CO₂"],[1.667,39.948,"Ar"],[1.667,4.003,"He"]][qr(0,3)],T=qr(26,34)*10,a=QCS(G[0],G[1],T);return{q:`Calculează: cât este viteza sunetului în ${G[2]} (γ = ${qf(G[0])}, M = ${qf(G[1],5)} g/mol) la T = ${T} K? (R = 8,314 J/(mol·K))`,a,u:"m/s",tol:0.01,e:`c = √(γRT/M) = ${qf(a,4)} m/s.`};}},
 {make(){const G=[[1.4,28.014],[1.294,44.01],[1.667,39.948]][qr(0,2)],M=G[1],f=[800,1000,1250,1600][qr(0,3)],T=[280,300,320][qr(0,2)],d=Math.round(QCS(G[0],M,T)/f*5000)/100,a=M/1000*(2*f*d/100)**2/(8.31446*T);return{q:`Calculează: un gaz cu M = ${qf(M,5)} g/mol la T = ${T} K; la f = ${f} Hz maximele sunt la ${qf(d)} cm unul de altul. Cât este γ?`,a,u:"",tol:0.01,e:`λ = 2d, c = λf, γ = Mc²/(RT) = ${qf(a,3)}.`};}}
];

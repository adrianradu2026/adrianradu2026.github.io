// Întrebările quizului pentru aplicația de relativitate restrânsă (română).
const QUIZ=[
 {q:"Două evenimente sunt simultane în sistemul S și se petrec în locuri diferite pe axa x. Într-un sistem S′ care se mișcă de-a lungul lui x, ele sunt…",o:["nesimultane","tot simultane","simultane doar dacă v &lt; c/2"],a:0,
  e:"Δct′ = −γβΔx ≠ 0: simultaneitatea depinde de sistem."},
 {q:"De ce ajung la sol mulți miuoni, deși cτ₀ ≈ 660 m?",o:["în sistemul Pământului timpul lor de viață este dilatat de γ ori","se mișcă mai repede decât lumina","se formează aproape de sol"],a:0,
  e:"Drumul mediu devine γβcτ₀, de ordinul kilometrilor sau zecilor de kilometri."},
 {q:"Prezice, apoi verifică: o navă cu 0,8c lansează înainte un proiectil cu 0,8c față de ea. Viteza proiectilului față de Pământ este…",o:["aproximativ 0,976c","1,6c","exact c"],a:0,
  e:"w = 1,6/(1 + 0,64) c ≈ 0,976c."},
 {q:"Prezice, apoi verifică: dacă pui evenimentul B în conul de lumină al lui A, poate un alt observator vedea B înaintea lui A?",o:["nu, în niciun sistem inerțial","da, dacă se mișcă destul de repede","doar dacă B este la stânga lui A"],a:0,
  e:"Pentru Δs² &gt; 0 ordinea în timp este aceeași în toate sistemele inerțiale."},
 {q:`Citește în aplicație: cât este factorul γ pentru β = 0,8?`,a:5/3,u:"",tol:0.01,e:`γ = 1/√(1 − 0,64) = 1,667.`},
 {q:`Citește în aplicație: în paradoxul gemenilor cu L = 4 ly și β = 0,8, câți ani trec pe ceasul călătorului?`,a:6,u:"ani",tol:0.01,e:`Pe Pământ trec 10 ani, iar pentru călător 10/γ = 6 ani.`},
 {make(){const b=qr(50,99)/100,t=qr(1,20),G=1/Math.sqrt(1-b*b);return{q:`Calculează: un ceas se mișcă cu ${qf(b)}c. Cât timp trece pe Pământ cât timp pe ceas trec ${t} s?`,a:G*t,u:"s",tol:0.01,e:`Δt = γΔτ = ${qf(G,4)}·${t} = ${qf(G*t,4)} s.`};}},
 {make(){const K=qr(1,50)*100,mc2=511,G=1+K/mc2,b=Math.sqrt(1-1/(G*G));return{q:`Calculează: ce viteză (v/c) are un electron (mc² = 511 keV) cu energia cinetică ${K} keV?`,a:b,u:"",tol:0.005,e:`γ = 1 + K/mc² = ${qf(G,4)}, v/c = √(1 − 1/γ²) = ${qf(b,4)}.`};}}
];

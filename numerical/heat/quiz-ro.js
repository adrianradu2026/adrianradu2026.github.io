// Întrebările quizului pentru aplicația despre ecuația căldurii (română).
const QUIZ=[
 {make(){const n=qr(10,60);const dx=1/n,v=dx*dx/2;return{q:`Calculează pasul de timp maxim pentru schema explicită, cu D = 1 și Δx = 1/${n} (condiția r ≤ 1/2). Răspunsul în unități de 10⁻⁴.`,a:v*1e4,u:"",tol:0.002,e:`Δt ≤ Δx²/2 = 1/(2·${n}²) = ${qf(v*1e4)}·10⁻⁴.`};}},
 {make(){const dt=qr(1,9)/1e4,n=qr(10,40);const v=dt*n*n;return{q:`Calculează r = DΔt/Δx² pentru D = 1, Δt = ${qf(dt*1e4)}·10⁻⁴ și Δx = 1/${n}.`,a:v,u:"",tol:0.001,e:`r = ${qf(dt)}·${n}² = ${qf(v)}.`};}},
 {make(){const r=qr(1,9)/10;const v=1-4*r;return{q:`Calculează factorul de amplificare al schemei explicite pentru unda cea mai scurtă (kΔx = π) când r = ${qf(r)}.`,a:v,u:"",tol:0.001,e:`G = 1 − 4r = ${qf(v)}${Math.abs(v)>1?', |G| > 1: instabilă.':'.'}`};}},
 {make(){const r=qr(1,20)/2;const v=1/(1+4*r);return{q:`Calculează factorul de amplificare al schemei implicite pentru kΔx = π când r = ${qf(r)}.`,a:v,u:"",tol:0.001,e:`G = 1/(1 + 4r) = ${qf(v)}.`};}},
 {make(){const k=qr(2,4);return{q:`Schema explicită este stabilă pentru r ≤ 1/2. De câte ori crește numărul de pași de timp dacă Δx se micșorează de ${k} ori, păstrând r fix?`,a:k*k,u:"",tol:0.001,e:`Δt ∝ Δx², deci pașii cresc de ${k}² = ${k*k} ori.`};}},
 {q:"Cum arată instabilitatea schemei explicite pentru r > 1/2?",o:["un dinte de fierăstrău: noduri vecine alternează și amplitudinea crește","profilul se netezește prea repede","temperatura devine constantă"],a:0,e:"Unda cea mai scurtă are G < −1."},
 {q:"De ce poate oscila soluția Crank–Nicolson pentru pași mari?",o:["pentru undele scurte G este aproape −1, deci ele nu sunt atenuate","pentru că schema este instabilă","pentru că este explicită"],a:0,e:"Schema este stabilă, dar atenuează slab undele scurte."},
 {q:"Ce se conservă exact când capetele barei sunt izolate?",o:["căldura totală ∫u dx","temperatura maximă","gradientul în mijloc"],a:0,e:"Nu există flux de căldură prin capete."},
];

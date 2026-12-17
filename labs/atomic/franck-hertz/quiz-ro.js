// Întrebările quizului pentru laboratorul experimentul Franck–Hertz (română).
const QUIZ=[
 {q:"Curentul anodic are minime echidistante deoarece…",o:["un electron poate ceda unui atom doar o energie bine definită, energia de excitare", "gazul devine conductor doar la anumite valori ale tensiunii", "catodul emite electronii în impulsuri, la intervale regulate"],a:0,
  e:"După o ciocnire inelastică electronul rămâne aproape fără energie și nu mai poate învinge tensiunea de frânare: curentul scade. Aceasta arată că energia atomilor este cuantificată."},
 {q:"Poziția primului minim nu este exact egală cu energia de excitare deoarece…",o:["potențialul de contact dintre electrozi deplasează toată curba", "prima ciocnire a fiecărui electron este întotdeauna elastică", "gazul este prea rece la începutul măsurătorii"],a:0,
  e:"Toate minimele sunt deplasate la fel, deci diferențele dintre ele nu sunt afectate."},
 {q:"Prezice, apoi verifică: tubul cu neon, tensiunea de accelerare mărită treptat. Numărul zonelor luminoase dintre grile…",o:["crește cu una la aproximativ fiecare 19 V", "rămâne egal cu unu, oricare ar fi tensiunea", "scade cu una la aproximativ fiecare 19 V"],a:0,
  e:"Fiecare zonă marchează locul în care electronii au atins din nou energia de excitare; atomii de neon excitați emit lumină vizibilă (roșu-portocalie)."},
 {q:"Prezice, apoi verifică: treci de la neon la vapori de mercur. Distanța dintre minime…",o:["devine de aproape patru ori mai mică (circa 4,9 V)", "devine de aproape patru ori mai mare (circa 75 V)", "nu se schimbă: depinde doar de tub"],a:0,
  e:"Prima energie de excitare a mercurului este 4,89 eV; radiația emisă, la 253,7 nm, este ultravioletă și invizibilă."},
 {q:`Măsoară în aplicație: tubul cu vapori de mercur. Ce energie de excitare obții din distanța dintre minime?`,a:4.89,u:"eV",tol:0.05,e:`E ≈ 4,89 eV (se acceptă 5%).`},
 {q:`Măsoară în aplicație: tubul cu neon. Ce energie de excitare obții din distanța dintre minime?`,a:18.7,u:"eV",tol:0.05,e:`E ≈ 18,7 eV (se acceptă 5%; intervalul acceptat este 18,4–19,0 eV).`},
 {make(){const E=qr(30,200)/10,a=1239.84/E;return{q:`Calculează: un atom excitat cu E = ${qf(E)} eV revine în starea fundamentală emițând un foton. Cât este lungimea lui de undă?`,a,u:"nm",tol:0.01,e:`λ = hc/E = 1239,84 eV·nm/E = ${qf(a,4)} nm.`};}},
 {make(){const E=qr(40,200)/10,n1=qr(1,2),n2=n1+qr(1,3),u0=qr(10,30)/10,U1=Math.round((u0+n1*E)*10)/10,U2=Math.round((u0+n2*E)*10)/10,a=(U2-U1)/(n2-n1);return{q:`Calculează: minimul numărul ${n1} este la U₁ = ${qf(U1)} V, iar minimul numărul ${n2} la ${qf(U2)} V. Cât este energia de excitare?`,a,u:"eV",tol:0.01,e:`E = ΔU/Δn = ${qf(a,3)} eV.`};}}
];

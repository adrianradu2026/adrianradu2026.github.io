// Întrebările quizului pentru laboratorul legea lui Malus (română).
const QUIZ=[
 {q:"Lumina nepolarizată trece printr-un polarizor ideal. Intensitatea transmisă este…",o:["jumătate din intensitatea incidentă", "toată intensitatea incidentă", "zero"],a:0,
  e:"Polarizorul păstrează doar componenta după axa lui; mediat pe toate direcțiile, cos² dă 1/2."},
 {q:"Când analizorul este rotit un cerc complet, intensitatea are…",o:["două maxime și două minime, la 180° unele de altele", "un maxim și un minim, la 180° unul de altul", "patru maxime și patru minime, la 45° unele de altele"],a:0,
  e:"I = I<sub>m</sub>cos²θ are perioada 180°: axa unui polarizor are direcție, dar nu are sens."},
 {q:"Prezice, apoi verifică: doi polarizori încrucișați și un al treilea între ei, cu axa la 45°. Lumina care trece este…",o:["un sfert din I<sub>m</sub>", "zero, fiindcă P și A sunt încrucișați", "jumătate din I<sub>m</sub>"],a:0,
  e:"I = (I<sub>m</sub>/4)sin²2φ, maximă la φ = 45°: polarizorul din mijloc rotește o parte din polarizare, astfel încât analizorul să o poată lăsa să treacă."},
 {q:"Prezice, apoi verifică: doar cu fasciculul laser (parțial polarizat) și analizorul, intensitatea minimă este…",o:["clar diferită de zero", "exact egală cu zero", "egală cu cea maximă"],a:0,
  e:"Lumina parțial polarizată nu se stinge niciodată complet; gradul de polarizare (I<sub>max</sub> − I<sub>min</sub>)/(I<sub>max</sub> + I<sub>min</sub>) este mai mic decât 1."},
 {q:`Măsoară în aplicație: trei polarizori, cel din mijloc la φ = 30° față de P. Cât este intensitatea transmisă împărțită la I<sub>m</sub> (maximul cu P și A paraleli)? Scade fondul.`,a:0.1875,u:"",abs:0.02,e:`I/I<sub>m</sub> = cos²30° · cos²60° = sin²60°/4 = 0,1875 (se acceptă ±0,02).`},
 {q:`Măsoară în aplicație: lampă + polarizor + analizor. Cât este I/I<sub>max</sub> când analizorul este la 60° de maxim (fondul scăzut)?`,a:0.25,u:"",abs:0.02,e:`cos²60° = 0,25 (se acceptă ±0,02).`},
 {make(){const I=qr(50,200),t=qr(10,80),a=I*Math.cos(t*Math.PI/180)**2;return{q:`Calculează: cu analizorul paralel cu polarizorul curentul este ${I} µA (fondul scăzut). Cât este la θ = ${t}°?`,a,u:"µA",tol:0.01,e:`I = I<sub>m</sub>cos²θ = ${qf(a,3)} µA.`};}},
 {make(){const M=qr(100,200),m=qr(5,60),a=(M-m)/(M+m);return{q:`Calculează: pentru lumină parțial polarizată intensitatea variază între I<sub>max</sub> = ${M} µA și I<sub>min</sub> = ${m} µA. Cât este gradul de polarizare?`,a,u:"",tol:0.01,e:`P = (I<sub>max</sub> − I<sub>min</sub>)/(I<sub>max</sub> + I<sub>min</sub>) = ${qf(a,3)}.`};}}
];

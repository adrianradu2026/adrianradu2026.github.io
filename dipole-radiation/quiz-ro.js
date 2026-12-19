// Întrebările quizului pentru aplicația despre radiația dipolului (română).
const QUIZ=[
 {q:"Cum sunt câmpurile E și B în zona de undă a unui dipol?",o:["perpendiculare între ele și pe direcția de propagare, în fază","paralele și în fază","perpendiculare și defazate cu 90°"],a:0,e:"În zona de undă E_θ = c·B_φ, în fază: undă transversală."},
 {q:"În ce direcție nu radiază deloc un dipol electric oscilant?",o:["de-a lungul axei lui","în planul ecuatorial","radiază la fel în toate direcțiile"],a:0,e:"Intensitatea este proporțională cu sin²θ."},
 {q:"Prezice, apoi verifică: dacă depărtezi sonda de la 1 λ la 2 λ, fluxul radial mediu înmulțit cu (k·r)²…",o:["rămâne același","scade de 4 ori","scade de 2 ori"],a:0,e:"⟨S⟩ scade ca 1/r², deci produsul cu r² este constant: energia se conservă."},
 {q:"Prezice, apoi verifică: trecând de la L = 0,5 λ la L = 1 λ, lobul principal…",o:["se îngustează","se lărgește","nu se schimbă"],a:0,e:"Lățimea la jumătate din putere scade de la 78° la circa 48°."},
 {q:"Măsoară în aplicație: care este directivitatea antenei cu L = 0,5 λ?",a:1.641,u:"",tol:0.02,e:"Dipolul în semiundă: D = 1,64 (2,15 dBi)."},
 {q:"Măsoară în aplicație: care este impedanța de undă în planul ecuatorial la 0,05 λ de dipol (în Ω)?",a:1092,u:"Ω",tol:0.03,e:"Lângă un dipol electric, E/H depășește mult 377 Ω."},
 {make(){const L=qr(2,10),lam=qr(2,6),R=20*Math.PI**2*(L/100/lam)**2;return{q:`Calculează: rezistența de radiație a unui dipol scurt cu L = ${L} cm la lungimea de undă λ = ${lam} m (în Ω).`,a:R,u:"Ω",tol:0.03,e:`R = 20·π²·(L/λ)² = ${qf(R,3)} Ω.`};}},
 {make(){const P=qr(10,100,10),r=qr(2,10),S=1.5*P/(4*Math.PI*(r*1000)**2)*1e9;return{q:`Calculează: intensitatea medie în planul ecuatorial la ${r} km de un dipol scurt care radiază ${P} W (directivitate 1,5), în nW/m².`,a:S,u:"nW/m²",tol:0.03,e:`⟨S⟩ = 1,5·P/(4π·r²) = ${qf(S,3)} nW/m².`};}}
];

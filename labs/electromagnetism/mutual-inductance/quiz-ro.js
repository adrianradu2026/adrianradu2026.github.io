// Întrebările quizului pentru inductanța mutuală (română).
const QUIZ=[
 {q:"Ce exprimă reciprocitatea inductanței mutuale?",o:["M₁₂ = M₂₁, oricât de diferite ar fi bobinele","M nu depinde de distanță","fluxul prin S este egal cu fluxul prin P"],a:0,e:"Formula lui Neumann este simetrică în cele două circuite."},
 {q:"Cum depinde M de distanță, la distanțe mari față de dimensiunile bobinelor coaxiale?",o:["ca 1/d³","ca 1/d","ca 1/d²"],a:0,e:"Bobinele se comportă ca dipoli magnetici, al căror câmp pe axă scade ca 1/d³."},
 {q:"Anticipează, apoi verifică: dacă dublezi frecvența (fără miez), tensiunea indusă în S, la același curent…",o:["se dublează","rămâne aceeași","scade la jumătate"],a:0,e:"U₂ = ωM·I₀, iar M nu depinde de frecvență."},
 {q:"Anticipează, apoi verifică: o bară de aluminiu introdusă prin ambele bobine, la 10 kHz…",o:["micșorează M","mărește M de zeci de ori","nu are niciun efect"],a:0,e:"Curenții turbionari se opun variației fluxului (legea lui Lenz)."},
 {q:"Măsoară în aplicație: cu S rotită la 90° față de P, la distanță mare, tensiunea indusă este…",o:["aproape zero","maximă","egală cu cea de la 0°"],a:0,e:"La distanță mare M ∝ cos θ, iar cos 90° = 0."},
 {q:"Măsoară în aplicație: cu S3 la 10 cm de P, fără bară, cât este raportul U₂/U_R la 1 kHz? (aproximativ)",a:0.046,u:"",tol:0.12,e:"U₂/U_R = ωM/R, cu M ≈ 0,074 mH la această distanță."},
 {make(){const f=qr(5,50)*100,U2=qr(20,400)/100,UR=qr(20,200)/100,M=U2*10/(2*Math.PI*f*UR)*1000;return{q:`Calculează: la f = ${f} Hz, U_R = ${qf(UR,2)} V pe rezistorul de 10 Ω și U₂ = ${qf(U2,2)} V în secundar. Cât este M (mH)?`,a:M,u:"mH",tol:0.02,e:`M = U₂R/(2πf·U_R) = ${qf(M,4)} mH.`};}},
 {make(){const M=qr(5,60)/100,L1=qr(3,9),L2=qr(10,60),k=M/Math.sqrt(L1*L2);return{q:`Calculează: M = ${qf(M,2)} mH, L_P = ${L1} mH, L_S = ${L2} mH. Cât este coeficientul de cuplaj k?`,a:k,u:"",tol:0.02,e:`k = M/√(L_P·L_S) = ${qf(k,4)}.`};}}
];

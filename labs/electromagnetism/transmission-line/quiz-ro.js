// Întrebările quizului pentru cablul coaxial (română).
const QUIZ=[
 {q:"Ce se întâmplă cu un impuls la capătul în scurtcircuit al unui cablu?",o:["se reflectă inversat","se reflectă cu același semn","este absorbit complet"],a:0,e:"Γ = (0 − Z₀)/(0 + Z₀) = −1."},
 {q:"De ce depinde viteza de propagare într-un cablu coaxial?",o:["de permitivitatea izolatorului","de diametrul cablului","de tensiunea impulsului"],a:0,e:"v = c/√ε<sub>r</sub>."},
 {q:"Anticipează, apoi verifică: cu un rezistor egal cu Z₀ la capăt, ecoul…",o:["dispare","se dublează","se inversează"],a:0,e:"Γ = 0: cablul este adaptat."},
 {q:"Anticipează, apoi verifică: dacă dublezi lungimea cablului, întârzierea ecoului…",o:["se dublează","rămâne aceeași","crește de patru ori"],a:0,e:"Δt = 2L/v."},
 {q:"Măsoară în aplicație: care este întârzierea ecoului pe cablul RG-58 de 20 m (ns)? (aproximativ)",a:202,u:"ns",tol:0.04,e:"Δt = 2L/v ≈ 40 m/(0,66·3·10⁸ m/s) ≈ 200 ns."},
 {q:"Măsoară în aplicație: ce impedanță caracteristică are cablul RG-59 (Ω)? (aproximativ)",a:75,u:"Ω",tol:0.05,e:"Ecoul dispare pentru R ≈ 75 Ω."},
 {make(){const L=qr(10,100),dt=qr(95,125)*L/10,v=2*L/(dt*1e-9)/1e8;return{q:`Calculează: ecoul de la capătul unui cablu de ${L} m sosește după ${qf(dt,4)} ns. Cât este viteza de propagare (în 10⁸ m/s)?`,a:v,u:"·10⁸ m/s",tol:0.01,e:`v = 2L/Δt = ${qf(v,4)}·10⁸ m/s.`};}},
 {make(){const Z=[50,75,93][qr(0,2)],R=qr(10,200),G=(R-Z)/(R+Z);return{q:`Calculează: coeficientul de reflexie pentru un cablu cu Z₀ = ${Z} Ω terminat pe R = ${R} Ω.`,a:G,u:"",abs:0.01,e:`Γ = (R − Z₀)/(R + Z₀) = ${qf(G,3)}.`};}}
];

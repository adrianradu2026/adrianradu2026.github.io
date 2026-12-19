// Quiz questions for mutual inductance (English).
const QUIZ=[
 {q:"What does the reciprocity of mutual inductance state?",o:["M₁₂ = M₂₁, however different the coils are","M does not depend on distance","the flux through S equals the flux through P"],a:0,e:"Neumann’s formula is symmetric in the two circuits."},
 {q:"How does M depend on distance, at distances large compared with the size of the coaxial coils?",o:["as 1/d³","as 1/d","as 1/d²"],a:0,e:"The coils behave like magnetic dipoles, whose field on the axis falls as 1/d³."},
 {q:"Predict, then check: if you double the frequency (no core), the voltage induced in S, at the same current…",o:["doubles","stays the same","halves"],a:0,e:"U₂ = ωM·I₀, and M does not depend on frequency."},
 {q:"Predict, then check: an aluminium rod pushed through both coils, at 10 kHz…",o:["reduces M","increases M tens of times","has no effect"],a:0,e:"Eddy currents oppose the change of flux (Lenz’s law)."},
 {q:"Measure in the app: with S turned to 90° relative to P, at large distance, the induced voltage is…",o:["almost zero","maximum","the same as at 0°"],a:0,e:"At large distance M ∝ cos θ, and cos 90° = 0."},
 {q:"Measure in the app: with S3 10 cm from P, no rod, what is the ratio U₂/U_R at 1 kHz? (approximately)",a:0.046,u:"",tol:0.12,e:"U₂/U_R = ωM/R, with M ≈ 0.074 mH at this distance."},
 {make(){const f=qr(5,50)*100,U2=qr(20,400)/100,UR=qr(20,200)/100,M=U2*10/(2*Math.PI*f*UR)*1000;return{q:`Calculate: at f = ${f} Hz, U_R = ${qf(UR,2)} V across the 10 Ω resistor and U₂ = ${qf(U2,2)} V in the secondary. What is M (mH)?`,a:M,u:"mH",tol:0.02,e:`M = U₂R/(2πf·U_R) = ${qf(M,4)} mH.`};}},
 {make(){const M=qr(5,60)/100,L1=qr(3,9),L2=qr(10,60),k=M/Math.sqrt(L1*L2);return{q:`Calculate: M = ${qf(M,2)} mH, L_P = ${L1} mH, L_S = ${L2} mH. What is the coupling coefficient k?`,a:k,u:"",tol:0.02,e:`k = M/√(L_P·L_S) = ${qf(k,4)}.`};}}
];

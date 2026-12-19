// Preguntas del cuestionario para la inductancia mutua (español).
const QUIZ=[
 {q:"¿Qué afirma la reciprocidad de la inductancia mutua?",o:["M₁₂ = M₂₁, por distintas que sean las bobinas","M no depende de la distancia","el flujo a través de S es igual al flujo a través de P"],a:0,e:"La fórmula de Neumann es simétrica en los dos circuitos."},
 {q:"¿Cómo depende M de la distancia, a distancias grandes comparadas con el tamaño de las bobinas coaxiales?",o:["como 1/d³","como 1/d","como 1/d²"],a:0,e:"Las bobinas se comportan como dipolos magnéticos, cuyo campo en el eje decae como 1/d³."},
 {q:"Predice y luego comprueba: si duplicas la frecuencia (sin núcleo), la tensión inducida en S, con la misma corriente…",o:["se duplica","no cambia","se reduce a la mitad"],a:0,e:"U₂ = ωM·I₀, y M no depende de la frecuencia."},
 {q:"Predice y luego comprueba: una barra de aluminio introducida a través de las dos bobinas, a 10 kHz…",o:["reduce M","aumenta M decenas de veces","no tiene efecto"],a:0,e:"Las corrientes de Foucault se oponen a la variación del flujo (ley de Lenz)."},
 {q:"Mide en la aplicación: con S girada 90° respecto a P, a gran distancia, la tensión inducida es…",o:["casi nula","máxima","igual que a 0°"],a:0,e:"A gran distancia M ∝ cos θ, y cos 90° = 0."},
 {q:"Mide en la aplicación: con S3 a 10 cm de P, sin barra, ¿cuánto vale el cociente U₂/U_R a 1 kHz? (aproximadamente)",a:0.046,u:"",tol:0.12,e:"U₂/U_R = ωM/R, con M ≈ 0,074 mH a esta distancia."},
 {make(){const f=qr(5,50)*100,U2=qr(20,400)/100,UR=qr(20,200)/100,M=U2*10/(2*Math.PI*f*UR)*1000;return{q:`Calcula: a f = ${f} Hz, U_R = ${qf(UR,2)} V en la resistencia de 10 Ω y U₂ = ${qf(U2,2)} V en el secundario. ¿Cuánto vale M (mH)?`,a:M,u:"mH",tol:0.02,e:`M = U₂R/(2πf·U_R) = ${qf(M,4)} mH.`};}},
 {make(){const M=qr(5,60)/100,L1=qr(3,9),L2=qr(10,60),k=M/Math.sqrt(L1*L2);return{q:`Calcula: M = ${qf(M,2)} mH, L_P = ${L1} mH, L_S = ${L2} mH. ¿Cuánto vale el coeficiente de acoplamiento k?`,a:k,u:"",tol:0.02,e:`k = M/√(L_P·L_S) = ${qf(k,4)}.`};}}
];

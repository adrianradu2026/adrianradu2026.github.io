// Preguntas del cuestionario de la aplicación sobre la radiación del dipolo (español).
const QUIZ=[
 {q:"¿Cómo son los campos E y B en la zona de onda de un dipolo?",o:["perpendiculares entre sí y a la dirección de propagación, en fase","paralelos y en fase","perpendiculares y desfasados 90°"],a:0,e:"En la zona de onda E_θ = c·B_φ, en fase: onda transversal."},
 {q:"¿En qué dirección no radia en absoluto un dipolo eléctrico oscilante?",o:["a lo largo de su eje","en el plano ecuatorial","radia igual en todas las direcciones"],a:0,e:"La intensidad es proporcional a sen²θ."},
 {q:"Predice y luego comprueba: si alejas la sonda de 1 λ a 2 λ, el flujo radial medio multiplicado por (k·r)²…",o:["no cambia","se reduce 4 veces","se reduce 2 veces"],a:0,e:"⟨S⟩ decrece como 1/r², así que su producto por r² es constante: la energía se conserva."},
 {q:"Predice y luego comprueba: al pasar de L = 0,5 λ a L = 1 λ, el lóbulo principal…",o:["se estrecha","se ensancha","no cambia"],a:0,e:"La anchura a media potencia baja de 78° a unos 48°."},
 {q:"Mide en la aplicación: ¿cuál es la directividad de la antena con L = 0,5 λ?",a:1.641,u:"",tol:0.02,e:"Dipolo de media onda: D = 1,64 (2,15 dBi)."},
 {q:"Mide en la aplicación: ¿cuál es la impedancia de onda en el plano ecuatorial a 0,05 λ del dipolo (en Ω)?",a:1092,u:"Ω",tol:0.03,e:"Junto a un dipolo eléctrico, E/H supera con mucho los 377 Ω."},
 {make(){const L=qr(2,10),lam=qr(2,6),R=20*Math.PI**2*(L/100/lam)**2;return{q:`Calcula: la resistencia de radiación de un dipolo corto con L = ${L} cm a la longitud de onda λ = ${lam} m (en Ω).`,a:R,u:"Ω",tol:0.03,e:`R = 20·π²·(L/λ)² = ${qf(R,3)} Ω.`};}},
 {make(){const P=qr(10,100,10),r=qr(2,10),S=1.5*P/(4*Math.PI*(r*1000)**2)*1e9;return{q:`Calcula: la intensidad media en el plano ecuatorial a ${r} km de un dipolo corto que radia ${P} W (directividad 1,5), en nW/m².`,a:S,u:"nW/m²",tol:0.03,e:`⟨S⟩ = 1,5·P/(4π·r²) = ${qf(S,3)} nW/m².`};}}
];

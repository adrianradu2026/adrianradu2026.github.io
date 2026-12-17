// Preguntas del cuestionario para el laboratorio de la red de difracción (español).
const TH=(l,N,k)=>Math.asin(k*l*1e-9*N*1e3)*180/Math.PI;   // l in nm, N lines/mm
const QUIZ=[
 {q:"¿Por qué cada línea se mide a ambos lados del máximo central, θ = (φ<sub>R</sub> − φ<sub>L</sub>)/2?",o:["para que el resultado no dependa de la posición de cero desconocida del anteojo", "para que la longitud de onda medida se duplique y sea más fácil de leer", "porque las líneas del lado derecho son siempre más brillantes"],a:0,
  e:"La lectura del círculo tiene un origen arbitrario; la diferencia de las dos lecturas simétricas es 2θ, sea cual sea el cero."},
 {q:"Con N rendijas, entre dos máximos principales vecinos hay…",o:["N − 2 máximos secundarios débiles", "N máximos secundarios débiles", "ningún máximo secundario"],a:0,
  e:"La intensidad se anula N − 1 veces entre dos máximos principales, así que aparecen N − 2 máximos secundarios; los máximos principales se estrechan como 1/N."},
 {q:"Predice y luego comprueba: en el primer orden del espectro del mercurio, ¿qué línea se desvía más?",o:["la línea amarilla (≈ 578 nm)", "la línea violeta (404,7 nm)", "todas se desvían igual"],a:0,
  e:"sen θ = kλ/d crece con λ: las longitudes de onda mayores se difractan más, al contrario que en un prisma."},
 {q:"Predice y luego comprueba: en la figura de difracción de N = 5 rendijas, ¿cuántos máximos secundarios hay entre dos máximos principales?",o:["3", "5", "4"],a:0,
  e:"N − 2 = 3 máximos secundarios, separados por N − 1 = 4 ceros."},
 {make(){const a=TH(546.1,600,1);return{q:`Mide en la aplicación: lámpara de mercurio, red de 600 líneas/mm, línea verde (546,1 nm), orden 1. ¿Cuál es el ángulo de difracción θ?`,a,u:"°",abs:0.1,e:`sen θ = λ/d = 546,1 nm × 600 mm⁻¹ = 0,3277, θ ≈ ${qf(a,4)}° (se acepta ±0,1°).`};}},
 {make(){const a=TH(577.0,300,2);return{q:`Mide en la aplicación: lámpara de mercurio, red de 300 líneas/mm, línea amarilla de 577,0 nm, orden 2. ¿Cuánto vale θ?`,a,u:"°",abs:0.1,e:`sen θ = 2λ/d = 0,3462, θ ≈ ${qf(a,4)}° (se acepta ±0,1°). Las dos líneas amarillas se separan claramente en el segundo orden.`};}},
 {make(){const N=[100,300,600][qr(0,2)],k=qr(1,2),t=qr(30,400)/10,a=Math.sin(t*Math.PI/180)/(N*1e3)/k*1e9;return{q:`Calcula: una red de ${N} líneas/mm muestra una línea en el orden k = ${k} a θ = ${qf(t,3)}°. ¿Cuál es su longitud de onda?`,a,u:"nm",tol:0.005,e:`λ = d sen θ/k = ${qf(a,4)} nm.`};}},
 {make(){const k=qr(1,3),a=589.3/(0.6*k);return{q:`Calcula: el doblete del sodio (589,0 y 589,6 nm) debe resolverse en el orden k = ${k}. ¿Cuál es el número mínimo de rendijas iluminadas N?`,a,u:"",tol:0.02,e:`λ/Δλ ≤ kN da N ≥ λ/(kΔλ) ≈ 589,3/(0,6k) = ${qf(a,3)}.`};}}
];

// Preguntas del cuestionario de la aplicación sobre el método de disparo (español).
const qsup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);   // digits as superscripts
const QUIZ=[
 {make(){const n=qr(0,6);return{q:`¿Cuántos nodos (pasos por cero en el interior) tiene el estado propio de índice n = ${n}?`,a:n,u:"",abs:0.01,e:`El estado n tiene exactamente n nodos (teorema de oscilación de Sturm).`};}},
 {make(){const n=qr(1,5);const v=n*n*Math.PI*Math.PI;return{q:`Calcula la energía del nivel ${n} en el pozo infinito de anchura 1, en unidades con ħ²/2m = 1: E = n²π².`,a:v,u:"",tol:0.01,e:`${n}²π² = ${qf(v)}.`};}},
 {make(){const n=qr(0,8);return{q:`Calcula la energía del nivel n = ${n} del oscilador −ψ″ + x²ψ = Eψ.`,a:2*n+1,u:"",tol:0.001,e:`E = 2n + 1 = ${2*n+1}.`};}},
 {make(){const k=qr(4,14);const v=Math.ceil(k*Math.log2(10));return{q:`La bisección parte de un intervalo de longitud 1. ¿Cuántas iteraciones se necesitan, como mínimo, para reducirlo por debajo de 10⁻${qsup(k)}?`,a:v,u:"",tol:0.001,e:`2⁻ⁿ < 10⁻${qsup(k)} exige n ≥ ${k}·log₂10 ≈ ${qf(k*Math.log2(10))}, así que n = ${v}.`};}},
 {make(){const k=qr(2,4);return{q:`El método de Numerov tiene orden 4. ¿Cuántas veces baja el error de la energía si el número de pasos crece ${2**k} veces?`,a:16**k,u:"",tol:0.001,e:`(${2**k})⁴ = ${16**k}.`};}},
 {q:"¿Por qué son discretas las energías de los estados ligados?",o:["solo para ciertas energías la solución desde la izquierda cumple también la condición de la derecha","porque el paso de integración es finito","porque el potencial está discretizado"],a:0,e:"Para las demás energías, la solución crece exponencialmente hacia +∞ o −∞."},
 {q:"¿Qué ventaja tiene el método de la secante frente a la bisección?",o:["converge superlinealmente, en muchas menos iteraciones","no necesita valores de la función","garantiza siempre el nivel más bajo"],a:0,e:"La bisección gana un bit por iteración; la secante usa también el tamaño de F(E)."},
 {q:"¿Qué ocurre con los dos primeros niveles de un pozo doble con una barrera alta?",o:["están muy próximos, un estado simétrico y otro antisimétrico","son exactamente iguales","están separados por la altura de la barrera"],a:0,e:"Su desdoblamiento está ligado al efecto túnel a través de la barrera."},
];

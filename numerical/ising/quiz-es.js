// Preguntas del cuestionario de la aplicación sobre el algoritmo de Metropolis y el modelo de Ising (español).
const QUIZ=[
 {make(){const s=qr(0,4)*2-4,h=qr(-5,5)/10;const v=2*(s+h);return{q:`Un espín sᵢ = +1 tiene la suma de vecinos Σsⱼ = ${s} y el campo h = ${qf(h)}. Calcula ΔE = 2sᵢ(J·Σsⱼ + h) para invertirlo, con J = 1.`,a:Math.round((v)*1e9)/1e9,u:"",abs:0.002,e:`ΔE = 2·(${s} + ${qf(h)}) = ${qf(v)}.`};}},
 {make(){const d=[4,8][qr(0,1)],t=qr(15,40)/10;const v=Math.exp(-d/t);return{q:`Calcula la probabilidad de aceptación de Metropolis e^(−ΔE/T) para ΔE = ${d} y T = ${qf(t)}.`,a:v,u:"",tol:0.002,e:`e^(−${d}/${qf(t)}) = ${qf(v)}.`};}},
 {q:"Calcula la temperatura crítica Tc = 2/ln(1 + √2) del modelo de Ising en la red cuadrada (J = k_B = 1).",a:2.2692,u:"",tol:0.001,e:"Tc ≈ 2,269."},
 {make(){const t=qr(10,22)/10;const v=Math.pow(1-Math.pow(Math.sinh(2/t),-4),1/8);return{q:`Calcula la imanación espontánea exacta m = [1 − senh⁻⁴(2/T)]^(1/8) para T = ${qf(t)}.`,a:v,u:"",tol:0.002,e:`m = ${qf(v)}.`};}},
 {make(){const t=qr(15,40)/10;const v=1-Math.exp(-2/t);return{q:`Calcula la probabilidad de añadir un vecino paralelo al cúmulo en el algoritmo de Wolff, p = 1 − e^(−2J/T), para T = ${qf(t)}.`,a:v,u:"",tol:0.002,e:`p = 1 − e^(−2/${qf(t)}) = ${qf(v)}.`};}},
 {q:"¿Cuándo se acepta la inversión de un espín en el algoritmo de Metropolis?",o:["siempre si ΔE ≤ 0; si no, con probabilidad e^(−ΔE/T)","solo si ΔE < 0","con probabilidad 1/2"],a:0,e:"La regla garantiza el balance detallado con el peso de Boltzmann."},
 {q:"¿Qué es la ralentización crítica?",o:["cerca de Tc, las configuraciones cambian muy despacio con inversiones individuales","el sistema se detiene en Tc","el ordenador trabaja más despacio en Tc"],a:0,e:"Los dominios son muy grandes y cambian con dificultad; los algoritmos de cúmulos la reducen."},
 {q:"¿Por qué la red sigue imantada hacia arriba cuando el campo se vuelve débilmente negativo, a baja temperatura?",o:["el estado es metaestable: primero debe aparecer un núcleo lo bastante grande","porque el algoritmo es erróneo","porque la energía no depende del campo"],a:0,e:"Así surge la histéresis."},
];

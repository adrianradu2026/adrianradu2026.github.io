// Preguntas del cuestionario para la balanza de Cavendish (español).
const QUIZ=[
 {q:"¿Por qué no hace falta conocer de antemano la constante de torsión del hilo?",o:["se obtiene del período de las oscilaciones","es despreciable","se simplifica junto con la masa de las bolas grandes"],a:0,e:"T = 2π√(I/κ), luego κ = 4π²I/T²."},
 {q:"¿Cuánto se desplaza el punto luminoso cuando la barra gira un ángulo θ?",o:["2Lθ","Lθ","Lθ/2"],a:0,e:"El rayo reflejado gira el doble del ángulo del espejo."},
 {q:"Predice y luego comprueba: si la escala estuviera el doble de lejos, ΔS sería…",o:["el doble","igual","el cuádruple"],a:0,e:"ΔS = 4Lθ₀ es proporcional a L."},
 {q:"Predice y luego comprueba: tras mover las bolas grandes, el punto luminoso…",o:["oscila de forma amortiguada en torno al nuevo equilibrio","salta directamente a la nueva posición","no se mueve"],a:0,e:"El péndulo de torsión está débilmente amortiguado y tiene un período de minutos."},
 {make(){const a=qr(-60,60),b=a+qr(40,90),c=Math.round(b-qr(78,86)/100*(b-a)),e=(a+2*b+c)/4;return{q:`Calcula: el equilibrio a partir de tres puntos de retorno sucesivos ${a} mm, ${b} mm y ${c} mm (en mm).`,a:e,u:"mm",abs:0.3,e:`(S₁ + 2S₂ + S₃)/4 = ${qf(e,4)} mm.`};}},
 {make(){const m=qr(10,20)/10,b=qr(45,60),F=6.674e-11*0.015*m/(b*b*1e-6)*1e10;return{q:`Calcula: la fuerza de atracción entre una bola de 15 g y otra de ${qf(m,2)} kg con los centros a ${b} mm (en 10⁻¹⁰ N).`,a:F,u:"·10⁻¹⁰ N",tol:0.01,e:`F = G·m·M/b² = ${qf(F,3)}·10⁻¹⁰ N.`};}},
 {q:"Mide en la aplicación: el período de las oscilaciones del punto luminoso es del orden de…",o:["8–10 minutos","10 segundos","una hora"],a:0,e:"El hilo, muy fino, da un período de 480–600 s."},
 {q:"Mide en la aplicación: con las bolas grandes en la posición neutra, el equilibrio del punto respecto a los de las posiciones I y II está…",o:["a medio camino entre ellos","igual que en la posición I","fuera de ellos"],a:0,e:"El par gravitatorio es nulo en la posición neutra e igual y de signo contrario en I y II."}
];

// Preguntas del cuestionario de la aplicación sobre órbitas keplerianas (español).
const QUIZ=[
 {q:"¿De qué depende el período de un satélite en una órbita elíptica?",o:["solo del semieje mayor","de la excentricidad","de la masa del satélite"],a:0,e:"T² = 4π²a³/(GM): ni la excentricidad ni la masa del satélite intervienen."},
 {q:"¿Qué expresa la segunda ley de Kepler (ley de las áreas)?",o:["la conservación del momento angular","la conservación de la energía","la igualdad de acción y reacción"],a:0,e:"La velocidad areolar es L/(2m), constante para una fuerza central."},
 {q:"Predice y luego comprueba: desde una órbita circular, un impulso breve en el sentido del movimiento eleva…",o:["el punto diametralmente opuesto de la órbita","el punto donde se dio el impulso","toda la órbita por igual"],a:0,e:"La órbita vuelve a pasar por el punto del impulso; cambia el apogeo, situado a 180°."},
 {q:"Predice y luego comprueba: una sonda que pasa por detrás de un planeta (respecto al sentido de su movimiento)…",o:["gana velocidad respecto al Sol","pierde velocidad respecto al Sol","no cambia su velocidad"],a:0,e:"La velocidad relativa gira hacia la dirección de movimiento del planeta, y su suma con U aumenta."},
 {q:"Mide en la aplicación: ¿cuál es el período de una órbita circular a 200 km de altitud (minutos)? (aproximadamente)",a:88.5,u:"min",tol:0.02,e:"T = 2π√(r³/GM) con r = 6571 km: unos 88 minutos."},
 {q:"Mide en la aplicación: ¿cuánto vale el primer impulso de la transferencia de Hohmann de 300 km a la órbita geoestacionaria (m/s)? (aproximadamente)",a:2426,u:"m/s",tol:0.02,e:"Δv₁ ≈ 2,43 km/s; el segundo es de unos 1,47 km/s."},
 {make(){const h=qr(200,2000,100),r=6371+h,v=Math.sqrt(398600.44/r);return{q:`Calcula: la velocidad en una órbita circular a ${h} km de altitud (GM = 398 600 km³/s², R = 6371 km), en km/s.`,a:v,u:"km/s",tol:0.01,e:`v = √(GM/r) = ${qf(v,4)} km/s.`};}},
 {make(){const a=qr(15,300)/10,T=Math.pow(a,1.5);return{q:`Calcula: el período de un cuerpo que orbita el Sol con un semieje mayor de ${qf(a,3)} UA (en años).`,a:T,u:"años",tol:0.01,e:`T = a^(3/2) = ${qf(T,4)} años.`};}}
];

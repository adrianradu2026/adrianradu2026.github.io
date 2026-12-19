// Preguntas del cuestionario para la fuerza centrípeta (español).
const QUIZ=[
 {q:"¿Qué fuerza real hace de fuerza centrípeta para el carrito?",o:["la tensión del hilo","la fuerza centrífuga","el peso"],a:0,e:"El hilo tira del carrito hacia el eje; la fuerza centrífuga solo existe en el sistema giratorio."},
 {q:"El brazo parece parado a 1,5 Hz, y a 3 Hz sigue pareciendo parado, con una sola imagen. A 6 Hz aparecen dos imágenes. ¿Cuál es la frecuencia de giro?",o:["3 Hz","1,5 Hz","6 Hz"],a:0,e:"La frecuencia buscada es la mayor con la que se ve una sola imagen."},
 {q:"Predice y luego comprueba: si duplicas la frecuencia de giro, la fuerza del hilo…",o:["se multiplica por 4","se duplica","no cambia"],a:0,e:"F es proporcional a f²."},
 {q:"Predice y luego comprueba: si duplicas la velocidad de lanzamiento de la bola, el ángulo de la huella en el borde…",o:["se reduce a la mitad","se duplica","no cambia"],a:0,e:"φ = ωR/v₀: la bola llega antes al borde y el disco gira menos entretanto."},
 {make(){const m=qr(1,5)*50,r=qr(10,24),f=qr(10,25)/10,F=m/1000*4*Math.PI*Math.PI*r/100*f*f;return{q:`Calcula: la fuerza centrípeta para m = ${m} g, r = ${r} cm y f = ${qf(f,2)} Hz (en N).`,a:F,u:"N",tol:0.01,e:`F = 4π²·m·r·f² = ${qf(F,3)} N.`};}},
 {make(){const w=qr(5,30)/10,v=qr(4,10)/10,p=w*0.2/v*180/Math.PI;return{q:`Calcula: el ángulo de la huella en el borde de un disco con R = 20 cm, para ω = ${qf(w,2)} rad/s y v₀ = ${qf(v,2)} m/s (en grados).`,a:p,u:"°",tol:0.01,e:`φ = ωR/v₀ = ${qf(p,3)}°.`};}},
 {q:"Mide en la aplicación: con el motor parado, ¿el sensor de fuerza marca exactamente cero?",o:["no, tiene un pequeño error de cero","sí","marca el peso del carrito"],a:0,e:"El error de cero aparece como ordenada en el origen de la recta F(m·r·f²)."},
 {q:"Mide en la aplicación: en el experimento B, ¿hacia dónde se curva la huella si el disco gira en sentido antihorario?",o:["en sentido horario respecto al radio de lanzamiento","en sentido antihorario","queda recta"],a:0,e:"La bola va recta mientras el disco se escapa bajo ella en sentido antihorario."}
];

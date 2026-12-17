// Preguntas del cuestionario para el laboratorio de la ley de Stefan–Boltzmann (español).
const QUIZ=[
 {q:"Según la ley de Stefan–Boltzmann, la potencia radiada por un cuerpo caliente es proporcional a…",o:["la cuarta potencia de su temperatura absoluta", "su temperatura absoluta", "el cuadrado de su temperatura absoluta"],a:0,
  e:"P = εσST⁴."},
 {q:"¿Cómo se halla la temperatura del filamento en este experimento?",o:["a partir de su resistencia, que crece con la temperatura de forma conocida", "con un termómetro en contacto con el vidrio de la bombilla", "por el color de la luz, comparado con una carta de colores"],a:0,
  e:"R(t) = R₀(1 + αt + βt²) para el wolframio; por eso hay que medir primero con cuidado la resistencia del filamento frío."},
 {q:"Predice y luego comprueba: llevas la termopila de 10 cm a 20 cm. Su señal…",o:["baja a la cuarta parte", "baja a la mitad", "no cambia"],a:0,
  e:"El flujo recibido de una fuente pequeña disminuye como 1/d²."},
 {q:"Predice y luego comprueba: en una gráfica doblemente logarítmica de la señal de la termopila frente a T, los puntos caen sobre una recta de pendiente…",o:["aproximadamente 4", "aproximadamente 1", "aproximadamente 2"],a:0,
  e:"ln U = const + 4 ln T; las pequeñas desviaciones se deben a la emisividad del wolframio, que cambia un poco con la temperatura."},
 {q:`Mide en la aplicación: ¿qué exponente n obtienes de la recta ln U<sub>th</sub> frente a ln T?`,a:4,u:"",tol:0.12,e:`n ≈ 4 (se acepta entre 3,5 y 4,5 aproximadamente).`},
 {q:`Mide en la aplicación: bombilla de 6 V a su tensión nominal (6 V). ¿Qué temperatura del filamento obtienes de su resistencia?`,a:2700,u:"K",tol:0.07,e:`Unos 2700 K (se acepta un 7%).`},
 {make(){const k=qr(40,150)/10,t=(-4.82e-3+Math.sqrt(4.82e-3**2+4*6.76e-7*(k-1)))/(2*6.76e-7),a=t+273.15;return{q:`Calcula: la resistencia de un filamento de wolframio es ${qf(k)} veces su resistencia a 0 °C. ¿Cuál es su temperatura? (R = R₀(1 + αt + βt²), α = 4,82 × 10⁻³ °C⁻¹, β = 6,76 × 10⁻⁷ °C⁻²)`,a,u:"K",tol:0.01,e:`t = [−α + √(α² + 4β(R/R₀ − 1))]/(2β) y T = t + 273,15 = ${qf(a,4)} K.`};}},
 {make(){const S=qr(10,40),T=qr(15,27)*100,a=0.3*5.6704e-8*S*1e-6*T**4;return{q:`Calcula: un filamento de ${S} mm² de superficie y emisividad 0,30 está a ${T} K. ¿Qué potencia radia? (σ = 5,670 × 10⁻⁸ W·m⁻²·K⁻⁴)`,a,u:"W",tol:0.01,e:`P = εσST⁴ = ${qf(a,3)} W.`};}}
];

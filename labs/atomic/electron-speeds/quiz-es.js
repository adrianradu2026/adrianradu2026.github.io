// Preguntas del cuestionario para el laboratorio de la distribución de velocidades de los electrones (español).
const QKQ=1.319e5;   // m·α²/(2k_B), K/A²
const QUIZ=[
 {q:"Sin tensión de ánodo, aun así circula una pequeña corriente de ánodo porque…",o:["los electrones salen del cátodo caliente con velocidades térmicas propias", "el ánodo los atrae incluso cuando no se le aplica tensión", "el campo magnético de la bobina los empuja hacia el ánodo"],a:0,
  e:"Los electrones emitidos forman un gas con distribución de Maxwell a la temperatura del cátodo."},
 {q:"El campo magnético de la bobina deja llegar al ánodo solo a los electrones…",o:["con rapidez transversal superior al umbral v₀ proporcional a la corriente de la bobina", "más lentos que una velocidad umbral v₀ proporcional a la corriente de la bobina", "emitidos exactamente a lo largo del eje, sea cual sea su velocidad"],a:0,
  e:"Los electrones más lentos se mueven en círculos demasiado pequeños para alcanzar el ánodo; v₀ = α·I<sub>B</sub>."},
 {q:"Predice y luego comprueba: la gráfica de ln I<sub>A</sub> frente a I<sub>B</sub>² es…",o:["una recta de pendiente negativa", "una recta de pendiente positiva", "una parábola"],a:0,
  e:"I<sub>A</sub> = I₀·e<sup>−mv₀²/(2kT)</sup>, con v₀ ∝ I<sub>B</sub>: la pendiente es −mα²/(2kT)."},
 {q:"Predice y luego comprueba: subes la tensión de filamento de 5 V a 7 V. La recta ln I<sub>A</sub>(I<sub>B</sub>²)…",o:["empieza más arriba y baja menos deprisa", "empieza más arriba y baja más deprisa", "empieza más abajo y baja menos deprisa"],a:0,
  e:"Un cátodo más caliente emite más electrones, y una fracción mayor de ellos son rápidos."},
 {q:`Mide en la aplicación: tensión de filamento 6 V. ¿Qué temperatura del gas de electrones obtienes de la pendiente?`,a:1300,u:"K",tol:0.07,e:`T = −(mα²/2k)/pendiente, con mα²/(2k) = 1,319 × 10⁵ K/A²: unos 1300 K (se acepta un 7%).`},
 {make(){const a=Math.exp(-QKQ*0.01/1300);return{q:`Mide en la aplicación: tensión de filamento 6 V. ¿Cuál es el cociente I<sub>A</sub>(I<sub>B</sub> = 100 mA)/I<sub>A</sub>(0)?`,a,u:"",tol:0.08,e:`e<sup>−1,319 × 10⁵ × 0,01/1300</sup> ≈ ${qf(a,3)} (se acepta un 8%).`};}},
 {make(){const T=qr(100,180)*10,a=Math.sqrt(2*1.380649e-23*T/9.1093837e-31)/1e5;return{q:`Calcula: ¿cuál es la velocidad más probable v<sub>p</sub> = √(2kT/m) de los electrones a T = ${T} K?`,a,u:"× 10⁵ m/s",tol:0.01,e:`v<sub>p</sub> = ${qf(a,4)} × 10⁵ m/s.`};}},
 {make(){const s=-qr(80,130),a=QKQ/(-s);return{q:`Calcula: la recta ln I<sub>A</sub> frente a I<sub>B</sub>² tiene pendiente ${s} A⁻². ¿Cuál es la temperatura? (mα²/(2k) = 1,319 × 10⁵ K/A²)`,a,u:"K",tol:0.01,e:`T = 1,319 × 10⁵/|pendiente| = ${qf(a,4)} K.`};}}
];

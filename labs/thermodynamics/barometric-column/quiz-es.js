// Preguntas del cuestionario para el laboratorio de la distribución barométrica (español).
const QUIZ=[
 {q:"En equilibrio térmico, el número de partículas por unidad de altura disminuye con la altura como…",o:["e<sup>−mgh/(kT)</sup>", "1/h", "una recta que baja hasta cero"],a:0,
  e:"Distribución de Boltzmann: la probabilidad de un estado de energía mgh es proporcional a e<sup>−mgh/(kT)</sup>."},
 {q:"La altura característica H = kT/(mg) es la altura…",o:["en la que la densidad cae en un factor e", "a la que ya no hay partículas", "de la partícula más alta"],a:0,
  e:"Compara la energía térmica kT con el peso mg de una partícula."},
 {q:"Predice y luego comprueba: agitación más intensa (III en lugar de I). Las bolas…",o:["se extienden más arriba: H aumenta", "se agrupan más cerca de la base", "se distribuyen igual"],a:0,
  e:"La agitación hace el papel de la temperatura: H ∝ T."},
 {q:"Predice y luego comprueba: en la gráfica de ln N<sub>h</sub> frente a h, los puntos caen sobre…",o:["una recta de pendiente −1/H", "una recta horizontal", "una parábola con un máximo"],a:0,
  e:"N<sub>h</sub> ∝ e<sup>−h/H</sup>; los recuentos fluctúan, así que hay que promediar varios fotogramas."},
 {q:`Mide en la aplicación: agitación II. ¿Qué altura característica H obtienes?`,a:4.4,u:"cm",tol:0.25,e:`Unos 4,4 cm; difiere hasta un 15% de una sesión a otra, y los recuentos fluctúan (se acepta un 25%).`},
 {q:`Mide en la aplicación: ¿cuál es el cociente entre las alturas características con agitación III y con agitación I?`,a:7.2/2.6,u:"",tol:0.25,e:`Aproximadamente 7,2/2,6 ≈ 2,8 (se acepta un 25%: promedia muchos fotogramas).`},
 {make(){const H=qr(25,80)/10,dh=qr(2,12),a=Math.exp(-dh/H);return{q:`Calcula: H = ${qf(H)} cm. ¿Cuál es el cociente entre los números de partículas de dos franjas de igual espesor, la segunda ${dh} cm más arriba?`,a,u:"",tol:0.01,e:`N₂/N₁ = e<sup>−Δh/H</sup> = ${qf(a,3)}.`};}},
 {make(){const T=qr(22,30)*10,M=[28.97,28.014,31.998,4.003][qr(0,3)],a=8.31446*T/(M/1000*9.81)/1000;return{q:`Calcula: ¿cuál es la altura de escala H = RT/(Mg) de una atmósfera isoterma de un gas con M = ${qf(M,4)} g/mol a T = ${T} K? (g = 9,81 m/s²)`,a,u:"km",tol:0.01,e:`H = RT/(Mg) = ${qf(a,3)} km.`};}}
];

// Preguntas del cuestionario para el laboratorio de la fibra óptica (español).
const QUIZ=[
 {q:"¿Qué mantiene la luz en el núcleo de una fibra óptica?",o:["la reflexión total en la superficie con el revestimiento, de índice menor","un espejo metálico depositado sobre la fibra","la absorción de la luz por el revestimiento"],a:0,
  e:"Los rayos que inciden en la superficie con un ángulo mayor que el crítico se reflejan totalmente."},
 {q:"¿Por qué el método del corte no necesita la pérdida de acoplamiento?",o:["ambas medidas usan el mismo acoplamiento de entrada, así que su pérdida se cancela en la diferencia","la pérdida de acoplamiento es siempre nula","se mide aparte con otro instrumento"],a:0,
  e:"Solo se corta la parte posterior a los dos primeros metros; la entrada no se toca."},
 {q:"Predice y luego comprueba: reduces a la mitad el radio del mandril (de 8 mm a 4 mm). La pérdida por vuelta…",o:["crece muchas veces (casi exponencialmente)","se duplica exactamente","no cambia"],a:0,
  e:"La pérdida varía aproximadamente como e^(−R/R₀), con R₀ de unos milímetros."},
 {q:"Predice y luego comprueba: en el mismo kilómetro, ¿qué fibra ensancha más un pulso corto?",o:["la de salto de índice","la de índice gradual","se ensanchan igual"],a:0,
  e:"En salto de índice los caminos de los rayos difieren mucho; el índice gradual iguala los tiempos."},
 {q:`Mide en la aplicación: la apertura numérica de la fibra de sílice de salto de índice, con el LED de 850 nm.`,a:0.22,u:"",tol:0.06,e:`Unos 0,22: el ángulo de aceptación es de unos 12,7°.`},
 {q:`Mide en la aplicación: el índice de grupo de la fibra de sílice de salto de índice.`,a:1.475,u:"",tol:0.008,e:`Unos 1,475, algo por encima del índice de fase de la sílice.`},
 {make(){const a=qr(5,40)/10,L=qr(2,20),p=qr(-15,-3),o=p-a*L;return{q:`Calcula: una fibra con una atenuación de ${qf(a)} dB/km y ${L} km de longitud recibe ${p} dBm. ¿Qué potencia sale (en dBm)?`,a:o,u:"dBm",tol:0.01,e:`P = ${p} − ${qf(a)}·${L} = ${qf(o)} dBm.`};}},
 {make(){const n1=qr(1450,1500)/1000,d=qr(5,20)/1000,n2=n1-d,na=Math.sqrt(n1*n1-n2*n2);return{q:`Calcula: el núcleo de una fibra tiene n₁ = ${qf(n1)}, el revestimiento n₂ = ${qf(n2)}. ¿Cuál es la apertura numérica?`,a:na,u:"",tol:0.01,e:`NA = √(n₁² − n₂²) = ${qf(na,3)}.`};}}
];

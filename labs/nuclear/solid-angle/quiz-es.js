// Preguntas del cuestionario para el laboratorio del método del ángulo sólido (español).
const QG=(r,d)=>(1-d/Math.sqrt(d*d+r*r))/2;   // geometry factor Ω/4π of a circular aperture
const QUIZ=[
 {q:"El factor geométrico G = Ω/4π es…",o:["la fracción de las partículas emitidas que se dirigen hacia el diafragma", "la eficiencia de detección del contador para las partículas que entran por la ventana", "la corrección por los pulsos perdidos durante el tiempo muerto del contador"],a:0,
  e:"Una fuente puntual emite de forma isótropa, así que la fracción que entra por el diafragma es el ángulo sólido que este subtiende dividido entre 4π."},
 {q:"Lejos del diafragma (d mucho mayor que su radio r), el factor geométrico es aproximadamente…",o:["r²/(4d²)", "r/(2d)", "r²/d²"],a:0,
  e:"Ω ≈ πr²/d², y G = Ω/4π; la expresión exacta es G = ½[1 − d/√(d² + r²)]."},
 {q:"Predice y luego comprueba: diafragma de 10 mm de radio en lugar de 5 mm, misma distancia. La tasa neta de recuento…",o:["se hace unas cuatro veces mayor", "se hace unas dos veces mayor", "queda prácticamente igual"],a:0,
  e:"G es casi proporcional al área del diafragma."},
 {q:"Predice y luego comprueba: la actividad calculada a partir de medidas a distintas distancias y diafragmas…",o:["sale igual dentro de los errores, una vez aplicadas todas las correcciones", "crece con la distancia, porque se pierden menos partículas por el camino", "depende del diafragma, porque uno mayor recoge más partículas"],a:0,
  e:"A = n/(εG), con n la tasa neta verdadera: la actividad es de la fuente, no de la geometría."},
 {make(){const a=QG(10,50)/QG(10,100);return{q:`Mide en la aplicación: diafragma de 10 mm de radio. ¿Cuál es el cociente entre las tasas netas de recuento a 50 mm y a 100 mm?`,a,u:"",tol:0.08,e:`G(50 mm)/G(100 mm) ≈ ${qf(a,3)}, algo menos de 4 porque a 50 mm el diafragma ya no es pequeño frente a la distancia (se acepta un 8%; corrige el tiempo muerto).`};}},
 {q:`Mide en la aplicación: fuente S1. ¿Qué actividad obtienes?`,a:4,u:"kBq",tol:0.28,e:`En la aplicación la actividad de S1 está entre 3 y 5 kBq, distinta en cada sesión (se acepta 4 kBq ± 28%). Comprueba que geometrías distintas dan el mismo valor.`},
 {make(){const r=[5,10,15][qr(0,2)],d=qr(4,24)*5,a=QG(r,d);return{q:`Calcula: diafragma de radio ${r} mm a ${d} mm de una fuente puntual. ¿Cuánto vale el factor geométrico G = Ω/4π?`,a,u:"",tol:0.01,e:`G = ½[1 − d/√(d² + r²)] = ${qf(a,3)}.`};}},
 {make(){const r=[5,10,15][qr(0,2)],d=qr(6,20)*5,n=qr(20,300)/10,a=n/(0.90*QG(r,d))/1000;return{q:`Calcula: diafragma de radio ${r} mm a ${d} mm; la tasa neta verdadera es ${qf(n)} s⁻¹ y la eficiencia ε = 0,90. ¿Cuál es la actividad de la fuente?`,a,u:"kBq",tol:0.01,e:`A = n/(εG) = ${qf(a,3)} kBq.`};}}
];

// Preguntas del cuestionario para el laboratorio del campo en un condensador plano (español).
const QUIZ=[
 {q:"Entre las placas de un condensador plano (separación mucho menor que las placas), el campo es…",o:["uniforme, E = U/d", "máximo cerca de la placa positiva", "máximo en el centro"],a:0,
  e:"Lejos de los bordes las líneas de campo son paralelas y equiespaciadas, y E = −dV/dx es constante."},
 {q:"El potencial medido con la sonda de llama entre las placas…",o:["crece linealmente de una placa a la otra", "es constante en todo el espacio entre las placas", "crece como x², más deprisa junto a la placa cargada"],a:0,
  e:"V(x) = Ux/d: la pendiente de V(x) es el campo."},
 {q:"Predice y luego comprueba: misma tensión, separación duplicada de 4 cm a 8 cm. El campo…",o:["se reduce a la mitad", "se duplica", "no cambia"],a:0,
  e:"E = U/d."},
 {q:"Predice y luego comprueba: separación fija, tensión triplicada. El campo…",o:["se triplica", "no cambia", "se hace nueve veces mayor"],a:0,
  e:"E ∝ U."},
 {q:`Mide en la aplicación: d = 8 cm, U = 200 V. ¿Qué marca el medidor de campo?`,a:2.5,u:"kV/m",tol:0.04,e:`E = U/d = 200 V/0,08 m = 2,5 kV/m (se acepta un 4%, el error de calibración del medidor).`},
 {q:`Mide en la aplicación: d = 4 cm, U = 100 V, sonda de llama en el punto medio entre las placas. ¿Qué potencial lee?`,a:50,u:"V",abs:3,e:`V = U/2 = 50 V (se acepta ±3 V).`},
 {make(){const U=qr(20,250),d=qr(4,12),a=U/(d/100)/1000;return{q:`Calcula: ¿cuánto vale el campo entre placas separadas ${d} cm, con U = ${U} V?`,a,u:"kV/m",tol:0.01,e:`E = U/d = ${qf(a,3)} kV/m.`};}},
 {make(){const U=qr(20,250),d=qr(4,12),x=qr(5,d*10-5)/10,a=U*x/d;return{q:`Calcula: placas separadas ${d} cm, una a tierra y la otra a ${U} V. ¿Cuánto vale el potencial a ${qf(x)} cm de la placa a tierra?`,a,u:"V",tol:0.01,e:`V = Ux/d = ${qf(a,3)} V.`};}}
];

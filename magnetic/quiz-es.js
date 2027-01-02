// Preguntas del cuestionario para la aplicación de la espira deformable (español). Polígono regular de n lados inscrito en una circunferencia de radio R: B = nμ0I tg(π/n)/(2πR).
const MU=4e-7*Math.PI,BP=(n,I,R)=>n*MU*I*Math.tan(Math.PI/n)/(2*Math.PI*R);
const QUIZ=[
 {q:'¿Qué partes del hilo contribuyen más al campo magnético en O?',o:['las más cercanas a O','las más alejadas de O','todas contribuyen igual'],a:0,
  e:'En la ley de Biot–Savart dB ∝ I dl × r̂ / r²: un elemento de corriente contribuye tanto más cuanto más cerca está de O (para un mismo ángulo visto desde O, la contribución es proporcional a 1/r). Por eso el campo cambia mucho cuando acercas el hilo al centro.'},
 {q:'En una espira circular duplicas el radio, con la misma corriente. El campo en el centro…',o:['se reduce a la mitad','se divide entre 4','no cambia'],a:0,
  e:'B = μ<sub>0</sub>I/(2R): la longitud del hilo se duplica, pero cada elemento está el doble de lejos, así que su contribución es 4 veces menor; en total B se reduce a la mitad.'},
 {q:'Predice y luego comprueba con las formas predefinidas: el cuadrado tiene los vértices en la circunferencia de 50 cm. Comparado con la circunferencia de 50 cm, el campo en O del cuadrado es…',o:['mayor','menor','el mismo'],a:0,
  e:'Salvo en los vértices, el cuadrado está dentro de la circunferencia, más cerca de O, así que sus elementos contribuyen más: B/B<sub>circ</sub> = 4/π ≈ 1,273.'},
 {q:'Predice y luego comprueba con las formas predefinidas: triángulo, cuadrado, pentágono, hexágono, circunferencia, todos inscritos en la circunferencia de 50 cm. Al aumentar el número de lados, B(O)…',o:['disminuye hacia el valor de la circunferencia','aumenta hacia el valor de la circunferencia','no cambia, sea cual sea el número de lados'],a:0,
  e:'B/B<sub>circ</sub> = (n/π) tg(π/n): 1,654 para el triángulo, 1,273 para el cuadrado, 1,156 para el pentágono, 1,103 para el hexágono, tendiendo a 1. Con más lados, el polígono se acerca a la circunferencia.'},
 {q:'Mide en la aplicación: forma Cuadrado, I = 2 A. ¿Cuánto vale B(O), en µT?',a:BP(4,2,0.5)*1e6,u:'µT',tol:0.01,
  e:'B = 2μ<sub>0</sub>I/(πR) = 3,2 µT para R = 50 cm (se acepta un 1%).'},
 {q:'Mide en la aplicación: forma Triángulo equilátero, I = 1 A. ¿Cuánto vale B(O), en µT?',a:BP(3,1,0.5)*1e6,u:'µT',tol:0.01,
  e:'B = 3√3μ<sub>0</sub>I/(2πR) ≈ 2,078 µT para R = 50 cm (se acepta un 1%).'},
 {make(){const R=qr(2,50),I=qr(1,100)/20,B=MU*I/(2*R/100)*1e6;return{q:`Calcula: por una espira circular de radio R = ${R} cm circula I = ${qf(I)} A. ¿Cuánto vale el campo en su centro, en µT?`,a:B,u:'µT',tol:0.01,
  e:`B = μ<sub>0</sub>I/(2R) = ${qf(B)} µT.`};}},
 {make(){const n=qr(3,8),R=qr(10,50),I=qr(1,100)/20,B=BP(n,I,R/100)*1e6;return{q:`Calcula: por un hilo doblado en forma de polígono regular de ${n} lados, inscrito en una circunferencia de radio R = ${R} cm, circula I = ${qf(I)} A. ¿Cuánto vale el campo en el centro, en µT? Pista: un segmento recto a la distancia h de O, visto desde O bajo el semiángulo φ a cada lado, da μ<sub>0</sub>I sen φ/(2πh).`,a:B,u:'µT',tol:0.01,
  e:`Cada lado está a h = R cos(π/n) y da μ<sub>0</sub>I sen(π/n)/(2πh); los n lados dan B = nμ<sub>0</sub>I tg(π/n)/(2πR) = ${qf(B)} µT.`};}}
];

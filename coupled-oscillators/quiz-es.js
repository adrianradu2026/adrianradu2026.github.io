// Preguntas del cuestionario para la aplicación de osciladores acoplados (español).
const QUIZ=[
 {q:'En un modo normal del sistema de osciladores acoplados…',o:['todos los cuerpos oscilan con la misma frecuencia, en fase o en oposición de fase','cada cuerpo oscila con su propia frecuencia, independientemente de los demás','solo se mueve un cuerpo, mientras todos los demás permanecen en reposo'],a:0,
  e:'Un modo normal es una solución η = U cos ωt: todos los desplazamientos son proporcionales al mismo coseno, así que todos los cuerpos pasan por el equilibrio y por las posiciones extremas en los mismos instantes.'},
 {q:'Cualquier movimiento del sistema (partiendo del reposo, desde posiciones arbitrarias) es…',o:['una superposición de los modos normales','siempre un solo modo normal','un movimiento no periódico que no se puede describir con modos'],a:0,
  e:'Las coordenadas normales q = U<sup>T</sup>Mη desacoplan las ecuaciones: cada q<sub>n</sub> es un coseno puro y los desplazamientos son combinaciones lineales de ellas. Cuando hay varios modos presentes, producen pulsaciones.'},
 {q:'Predice y luego comprueba: N = 2, masas iguales y muelles iguales. ¿En qué modo se mueven los dos cuerpos en fase (en el mismo sentido a la vez)?',o:['en el modo 1, el de menor frecuencia','en el modo 2, el de mayor frecuencia','en ninguno'],a:0,
  e:'En el modo 1 los cuerpos se mueven juntos y el muelle central nunca se deforma, así que la frecuencia es menor, ω = √(k/m). En el modo 2 se mueven en oposición de fase y trabaja también el muelle central: ω = √(3k/m).'},
 {q:'Predice y luego comprueba: N = 2, masas y muelles iguales. Duplicas ambas masas y mantienes los muelles. Las frecuencias normales…',o:['disminuyen en un factor √2','se reducen a la mitad','no cambian'],a:0,
  e:'Todas las frecuencias son proporcionales a √(k/m): duplicar las masas las divide entre √2 (y multiplica los periodos por √2).'},
 {q:'Mide en la aplicación: N = 1, m<sub>1</sub> = 0,5 kg, k<sub>1</sub> = k<sub>2</sub> = 10 N/m. ¿Cuál es la frecuencia angular ω del (único) modo normal?',a:Math.sqrt(40),u:'rad/s',tol:0.01,
  e:'Ambos muelles tiran del cuerpo hacia el equilibrio, así que la constante efectiva es k<sub>1</sub> + k<sub>2</sub> y ω = √((k<sub>1</sub> + k<sub>2</sub>)/m) = √40 ≈ 6,325 rad/s (se acepta un 1%).'},
 {q:'Mide en la aplicación: N = 2, m<sub>1</sub> = m<sub>2</sub> = 0,5 kg, k<sub>1</sub> = k<sub>2</sub> = k<sub>3</sub> = 10 N/m. ¿Cuál es la frecuencia angular del modo 2?',a:Math.sqrt(60),u:'rad/s',tol:0.01,
  e:'En oposición de fase cada cuerpo es atraído por el muelle de la pared y por el muelle central, estirado el doble: ω = √(3k/m) = √60 ≈ 7,746 rad/s (se acepta un 1%).'},
 {make(){const N=qr(2,5),n=qr(1,N),k=qr(2,20),m=qr(5,100)/100,w=2*Math.sqrt(k/m)*Math.sin(n*Math.PI/(2*N+2));return{q:`Calcula: N = ${N} cuerpos iguales, de m = ${qf(m)} kg cada uno, unidos por ${N+1} muelles iguales, k = ${k} N/m, entre dos paredes. ¿Cuál es la frecuencia angular del modo n = ${n}?`,a:w,u:'rad/s',tol:0.01,
  e:`ω<sub>n</sub> = 2√(k/m) sen[nπ/(2N + 2)] = ${qf(w)} rad/s. Puedes comprobarlo en la aplicación con los mismos parámetros.`};}},
 {make(){const m=qr(5,100)/100,k1=qr(2,20),k2=qr(2,20),T=2*Math.PI*Math.sqrt(m/(k1+k2));return{q:`Calcula: un cuerpo, m = ${qf(m)} kg, entre dos muelles con k<sub>1</sub> = ${k1} N/m y k<sub>2</sub> = ${k2} N/m sujetos a paredes fijas. ¿Cuál es el periodo de las oscilaciones?`,a:T,u:'s',tol:0.01,
  e:`Los muelles actúan en paralelo: T = 2π√(m/(k<sub>1</sub> + k<sub>2</sub>)) = ${qf(T)} s.`};}}
];

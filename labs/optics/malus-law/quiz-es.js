// Preguntas del cuestionario para el laboratorio de la ley de Malus (español).
const QUIZ=[
 {q:"La luz no polarizada atraviesa un polarizador ideal. La intensidad transmitida es…",o:["la mitad de la intensidad incidente", "toda la intensidad incidente", "cero"],a:0,
  e:"El polarizador solo deja pasar la componente según su eje; promediado sobre todas las direcciones, cos² da 1/2."},
 {q:"Al girar el analizador una vuelta completa, la intensidad tiene…",o:["dos máximos y dos mínimos, separados 180°", "un máximo y un mínimo, separados 180°", "cuatro máximos y cuatro mínimos, separados 45°"],a:0,
  e:"I = I<sub>m</sub>cos²θ tiene periodo 180°: el eje de un polarizador tiene dirección pero no sentido."},
 {q:"Predice y luego comprueba: dos polarizadores cruzados y un tercero entre ellos con su eje a 45°. La luz que pasa es…",o:["la cuarta parte de I<sub>m</sub>", "cero, porque P y A están cruzados", "la mitad de I<sub>m</sub>"],a:0,
  e:"I = (I<sub>m</sub>/4)sen²2φ, máxima para φ = 45°: el polarizador central gira parte de la polarización para que el analizador pueda dejarla pasar."},
 {q:"Predice y luego comprueba: solo con el haz láser (parcialmente polarizado) y el analizador, la intensidad mínima es…",o:["claramente distinta de cero", "exactamente igual a cero", "igual a la máxima"],a:0,
  e:"La luz parcialmente polarizada nunca se extingue del todo; el grado de polarización (I<sub>max</sub> − I<sub>min</sub>)/(I<sub>max</sub> + I<sub>min</sub>) es menor que 1."},
 {q:`Mide en la aplicación: tres polarizadores, el central a φ = 30° de P. ¿Cuánto vale la intensidad transmitida dividida entre I<sub>m</sub> (el máximo con P y A paralelos)? Resta el fondo.`,a:0.1875,u:"",abs:0.02,e:`I/I<sub>m</sub> = cos²30° · cos²60° = sen²60°/4 = 0,1875 (se acepta ±0,02).`},
 {q:`Mide en la aplicación: lámpara + polarizador + analizador. ¿Cuánto vale I/I<sub>max</sub> cuando el analizador está a 60° del máximo (fondo restado)?`,a:0.25,u:"",abs:0.02,e:`cos²60° = 0,25 (se acepta ±0,02).`},
 {make(){const I=qr(50,200),t=qr(10,80),a=I*Math.cos(t*Math.PI/180)**2;return{q:`Calcula: con el analizador paralelo al polarizador la corriente es ${I} µA (fondo restado). ¿Cuánto vale para θ = ${t}°?`,a,u:"µA",tol:0.01,e:`I = I<sub>m</sub>cos²θ = ${qf(a,3)} µA.`};}},
 {make(){const M=qr(100,200),m=qr(5,60),a=(M-m)/(M+m);return{q:`Calcula: para luz parcialmente polarizada la intensidad varía entre I<sub>max</sub> = ${M} µA e I<sub>min</sub> = ${m} µA. ¿Cuál es el grado de polarización?`,a,u:"",tol:0.01,e:`P = (I<sub>max</sub> − I<sub>min</sub>)/(I<sub>max</sub> + I<sub>min</sub>) = ${qf(a,3)}.`};}}
];

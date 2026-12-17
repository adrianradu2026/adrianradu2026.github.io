// Preguntas para la aplicación balística (español). Las respuestas de "mide en la aplicación" se calculan con el modelo de la aplicación (window.APP).
const rnd=(a,b,s=1)=>a+s*Math.floor(Math.random()*((b-a)/s+1)),fr=(x,p=4)=>String(+x.toPrecision(p)).replace('.',',');
const P=(mat,r,v0,deg)=>{r/=100;return{v0,a:deg*Math.PI/180,r,m:4/3*Math.PI*r**3*APP.RHO[mat],c:0.47,mach:true};};
const QUIZ=[
 {q:'Una esfera de acero y una de aluminio, del mismo radio, se lanzan con los mismos v<sub>0</sub> y α<sub>0</sub>, en aire de densidad constante. ¿Cuál llega más lejos?',
  o:['La esfera de acero','La esfera de aluminio','Llegan a la misma distancia, ya que la fuerza de resistencia es la misma'],a:0,
  e:'La fuerza de resistencia depende del radio y de la velocidad, no del material, de modo que a la misma velocidad ambas sienten la misma fuerza. La deceleración es F/m, y la esfera de acero tiene unas 2,9 veces más masa, así que se frena menos y llega más lejos. Compruébalo en la aplicación cambiando el material.'},
 {q:'Duplicas el radio de una esfera, manteniendo el material, v<sub>0</sub> y α<sub>0</sub>. En el aire, el alcance…',
  o:['aumenta','disminuye','no cambia, ya que aumentan tanto la fuerza de resistencia como la masa'],a:0,
  e:'La resistencia cuadrática crece con la sección transversal, como r², mientras que la masa crece con el volumen, como r³. La deceleración F/m disminuye entonces como 1/r: las esferas más grandes del mismo material se frenan menos y llegan más lejos.'},
 {q:'Predice y luego comprueba en la aplicación: esfera de acero, r = 13 cm, densidad constante. Cuando v<sub>0</sub> aumenta de 300 m/s a 2000 m/s, el ángulo óptimo (alcance máximo)…',
  o:['disminuye por debajo de 45°','se queda en 45°, como en el vacío','aumenta por encima de 45°'],a:0,
  e:'Sin aire, el ángulo óptimo es 45° para cualquier velocidad. La resistencia es mayor a alta velocidad, y en una trayectoria empinada el proyectil pasa más tiempo en el aire, así que conviene lanzarlo más bajo: en la aplicación el ángulo óptimo pasa de unos 39° a 300 m/s a menos de 30° a 2000 m/s.'},
 {q:'Predice y luego comprueba en la aplicación: esfera de acero, r = 13 cm, v<sub>0</sub> = 1100 m/s. Comparado con el aire de densidad constante, el ángulo óptimo en la atmósfera estándar (ISA) es…',
  o:['mayor','menor','el mismo'],a:0,
  e:'En la ISA el aire se enrarece con la altitud, de modo que una trayectoria más alta alcanza zonas con mucha menos resistencia; conviene lanzar más empinado. En la aplicación: unos 37,7° en la ISA frente a 32,5° con densidad constante.'},
 {make(){const p=P(2,5,500,45);return{q:'Mide en la aplicación: acero, r = 5 cm, v<sub>0</sub> = 500 m/s, α<sub>0</sub> = 45°, opción Mach activada. ¿Cuál es el alcance en la atmósfera estándar?',
  a:APP.fly(APP.isa,p).R/1e3,u:'km',tol:0.02,e:'Se lee en la tabla, columna ISA, fila Alcance (se acepta una desviación del 2%).'};}},
 {make(){const p=P(2,5,500,45);return{q:'Mide en la aplicación, con los mismos parámetros que antes (acero, r = 5 cm, v<sub>0</sub> = 500 m/s): ¿cuál es el ángulo óptimo en aire de densidad constante?',
  a:APP.best(APP.uni,p)[0],u:'°',abs:0.5,e:'Se lee en la última fila de la tabla, columna ρ const. (se acepta ±0,5°). Es claramente inferior a 45°, debido a la resistencia del aire.'};}},
 {make(){const v=rnd(10,40),al=rnd(20,70,5),R=v*v*Math.sin(2*al*Math.PI/180)/9.80665;
  return{q:`Calcula: en el vacío, un cuerpo se lanza con v<sub>0</sub> = ${v} m/s bajo el ángulo α<sub>0</sub> = ${al}°. ¿Cuál es su alcance? (g = 9,80665 m/s²)`,
  a:R,u:'m',tol:0.01,e:`R = v<sub>0</sub>² sen 2α<sub>0</sub> / g = ${fr(R)} m. En la aplicación, una esfera pesada y grande (plomo, r = 30 cm), lanzada con la misma velocidad y el mismo ángulo, cae muy cerca de este valor, porque a baja velocidad la resistencia del aire es despreciable para ella.`};}},
 {make(){const r=rnd(1,20)/10,v=rnd(5,50,5),x=12*1.789e-5/(0.47*1.225*r/100*v)*100;
  return{q:`Calcula: una esfera con r = ${fr(r)} cm se mueve con v = ${v} m/s en el aire al nivel del mar (η = 1,789 × 10⁻⁵ Pa·s, ρ = 1,225 kg/m³, c = 0,47). ¿Cuál es la razón entre la resistencia lineal (Stokes) y la cuadrática, en porcentaje?`,
  a:x,u:'%',tol:0.02,e:`La razón es 6πηrv / (½cρπr²v²) = 12η/(cρrv) ≈ ${fr(x,3)}%. Incluso para esferas pequeñas a baja velocidad domina el término cuadrático; puedes comparar las dos fuerzas en la aplicación, en la tabla «Fuerzas de resistencia».`};}}
];

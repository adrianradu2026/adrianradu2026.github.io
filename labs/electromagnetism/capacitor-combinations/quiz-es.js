// Preguntas del cuestionario para el laboratorio de asociación de condensadores (español).
const QUIZ=[
 {q:"Dos condensadores en serie. La capacidad equivalente es…",o:["menor que la menor de las dos", "mayor que la mayor de las dos", "la suma de las dos"],a:0,
  e:"1/C<sub>s</sub> = 1/C₁ + 1/C₂: en ambos hay la misma carga, mientras que las tensiones se suman."},
 {q:"La desviación máxima de un galvanómetro balístico es proporcional a…",o:["la carga total que pasa durante la breve descarga", "la corriente justo al final de la descarga", "el cuadrado de la tensión del condensador"],a:0,
  e:"El breve pulso de corriente da a la bobina un impulso angular proporcional a ∫I dt = q; solo después gira la aguja."},
 {q:"Predice y luego comprueba: mismo condensador, duplicas la tensión de carga. La desviación…",o:["se duplica", "se hace cuatro veces mayor", "no cambia"],a:0,
  e:"q = CU, y x ∝ q."},
 {q:"Predice y luego comprueba: C₁ y C₂ en paralelo, comparados con C₁ solo, a la misma tensión, dan una desviación…",o:["mayor", "menor", "igual"],a:0,
  e:"C<sub>p</sub> = C₁ + C₂, así que se almacena y se libera más carga."},
 {q:`Mide en la aplicación: calibra con el patrón de 1 µF y luego mide C₁ y C₂ en paralelo (misma tensión). ¿Qué capacidad obtienes?`,a:1.15,u:"µF",tol:0.05,e:`C<sub>p</sub> = C₁ + C₂ ≈ 0,47 + 0,68 = 1,15 µF (se acepta un 5%: los valores reales difieren unos pocos por ciento de los nominales).`},
 {q:`Mide en la aplicación: C₁ y C₂ en serie. ¿Qué capacidad obtienes?`,a:0.47*0.68/1.15,u:"µF",tol:0.05,e:`C<sub>s</sub> = C₁C₂/(C₁ + C₂) ≈ 0,278 µF (se acepta un 5%).`},
 {make(){const c1=qr(10,100)/100,c2=qr(10,100)/100,a=c1*c2/(c1+c2);return{q:`Calcula: ¿cuál es la asociación en serie de C₁ = ${qf(c1)} µF y C₂ = ${qf(c2)} µF?`,a,u:"µF",tol:0.01,e:`C<sub>s</sub> = C₁C₂/(C₁ + C₂) = ${qf(a,3)} µF.`};}},
 {make(){const x0=qr(20,90),U0=qr(1,10),x=qr(10,95),U=qr(1,10),a=x*U0/(x0*U);return{q:`Calcula: el patrón de 1 µF cargado a ${U0} V da una desviación de ${x0} div; un condensador desconocido cargado a ${U} V da ${x} div. ¿Cuál es su capacidad?`,a,u:"µF",tol:0.01,e:`k = (1 µF × ${U0} V)/${x0} div; C<sub>x</sub> = kx/U = ${qf(a,3)} µF.`};}}
];

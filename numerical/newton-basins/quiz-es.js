// Preguntas del cuestionario de la aplicación sobre las cuencas de Newton (español).
const QUIZ=[
 {make(){const x=qr(2,9)/2;const y=x-(x*x-1)/(2*x);return{q:`Calcula un paso de Newton para f(z) = z² − 1, partiendo de z₀ = ${qf(x)} (número real).`,a:y,u:"",tol:0.001,e:`z₁ = z₀ − (z₀² − 1)/(2z₀) = (z₀ + 1/z₀)/2 = ${qf(y)}.`};}},
 {make(){const n=qr(3,8);return{q:`¿Cuántas raíces complejas tiene el polinomio z^${n} − 1?`,a:n,u:"",tol:0.001,e:`Las raíces ${n}-ésimas de la unidad: e^(2πik/${n}), k = 0, …, ${n-1}.`};}},
 {make(){const a=qr(2,9)/10;return{q:`Calcula: con el factor de relajación a = ${qf(a)}, ¿por cuánto se multiplica aproximadamente el error en cada paso cerca de una raíz simple?`,a:Math.abs(1-a),u:"",tol:0.001,e:`N′(r) = 1 − a, así que el error se multiplica por |1 − ${qf(a)}| = ${qf(Math.abs(1-a))}.`};}},
 {q:"Calcula la iteración de Newton para f(z) = z³ − 2z + 2 partiendo de z₀ = 0.",a:1,u:"",tol:0.001,e:"f(0) = 2, f′(0) = −2, así que z₁ = 0 − 2/(−2) = 1. Después, desde 1 se vuelve a 0: un ciclo."},
 {q:"¿Cómo es la frontera de las cuencas para z² − 1?",o:["una recta: el eje imaginario","un fractal","un círculo"],a:0,e:"Cayley mostró en 1879 que cada punto llega a la raíz más cercana."},
 {q:"¿Qué ocurre si amplías un trozo de la frontera de las cuencas de z³ − 1?",o:["vuelven a aparecer los tres colores, con cualquier aumento","la frontera se vuelve una recta","desaparece uno de los colores"],a:0,e:"La frontera es un fractal: cada uno de sus puntos está en la frontera de todas las cuencas."},
 {q:"¿Qué significan los píxeles negros para z³ − 2z + 2?",o:["puntos que caen en un ciclo atractor y no llegan a ninguna raíz","raíces dobles","puntos donde f′ = 0"],a:0,e:"El ciclo 0 → 1 → 0 atrae los puntos cercanos."},
 {q:"¿Por qué crece el número de pasos cerca de las fronteras de las cuencas?",o:["los primeros pasos son muy grandes e impredecibles, y el punto llega tarde cerca de una raíz","porque allí f(z) = 0","porque las raíces están en las fronteras"],a:0,e:"Cerca de las fronteras, f′ puede ser pequeña a lo largo de la trayectoria, y los pasos z − f/f′ se hacen grandes."},
];

// Preguntas del cuestionario de la aplicación sobre estabilidad y ecuaciones rígidas (español).
const QUIZ=[
 {make(){const k=qr(2,40)*5;const v=2/k;return{q:`Calcula el mayor paso para el que Euler explícito es estable en y′ = −${k}·y.`,a:v,u:"",tol:0.0005,e:`|1 + hλ| ≤ 1 exige h ≤ 2/${k} = ${qf(v)}.`};}},
 {make(){const z=-qr(1,9)/2;const v=1/(1-z);return{q:`Calcula el factor de amplificación de Euler implícito, R(z) = 1/(1 − z), para z = hλ = ${qf(z)}.`,a:v,u:"",tol:0.001,e:`R = 1/(1 + ${qf(-z)}) = ${qf(v)}.`};}},
 {make(){const z=-qr(10,30)*2;const v=(1+z/2)/(1-z/2);return{q:`Calcula el factor de amplificación de los trapecios, R(z) = (1 + z/2)/(1 − z/2), para z = ${z}.`,a:v,u:"",tol:0.001,e:`R = (1 − ${-z/2})/(1 + ${-z/2}) = ${qf(v)}, cerca de −1: oscilaciones que se extinguen despacio.`};}},
 {make(){const a=qr(2,9),b=qr(2,9)*100;const v=b/a;return{q:`Un sistema tiene los valores propios −${a} y −${b}. Calcula la razón de rigidez.`,a:v,u:"",tol:0.001,e:`${b}/${a} = ${qf(v)}.`};}},
 {make(){const h=qr(1,9)/10;const v=Math.sqrt(1+h*h);return{q:`Para el oscilador y″ = −y, Euler explícito multiplica la amplitud en cada paso por |1 + ih|. Calcula este factor para h = ${qf(h)}.`,a:v,u:"",tol:0.0005,e:`√(1 + ${qf(h)}²) = ${qf(v)} > 1, así que el método es inestable con cualquier paso.`};}},
 {q:"¿Qué significa que un método sea A-estable?",o:["su región de estabilidad contiene todo el semiplano izquierdo","tiene orden al menos 2","es explícito"],a:0,e:"Entonces el paso no está limitado por la estabilidad en problemas disipativos."},
 {q:"¿Por qué son costosos los métodos explícitos para ecuaciones rígidas?",o:["el paso está limitado por la componente más rápida, incluso después de extinguirse","porque resuelven un sistema en cada paso","porque tienen orden bajo"],a:0,e:"El número de pasos crece en proporción a la razón de rigidez."},
 {q:"¿Por qué puede oscilar la solución de los trapecios en un problema muy rígido?",o:["R(z) tiende a −1 cuando z → −∞, así que la componente rápida cambia de signo en cada paso","porque el método es inestable","porque es explícito"],a:0,e:"Los trapecios son A-estables, pero no L-estables."},
];

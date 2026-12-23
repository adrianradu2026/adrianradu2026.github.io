// Preguntas del cuestionario de la aplicación sobre raíces de ecuaciones (español).
const qsup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);   // digits as superscripts
const QUIZ=[
 {make(){const a=qr(2,30),x=qr(1,6);const y=(x+a/x)/2;return{q:`Calcula un paso de Newton para √${a}, es decir, para f(x) = x² − ${a}, partiendo de x₀ = ${x}.`,a:y,u:"",tol:0.001,e:`x₁ = (x₀ + a/x₀)/2 = (${x} + ${a}/${x})/2 = ${qf(y)}.`};}},
 {make(){const L=qr(1,9),n=qr(5,30);return{q:`Calcula la longitud del intervalo tras ${n} pasos de bisección, partiendo de un intervalo de longitud ${L}.`,a:L/2**n,u:"",tol:0.01,e:`${L}/2^${n} ≈ ${qf(L/2**n)}.`};}},
 {make(){const t=qr(4,12);const n=Math.ceil(t*Math.log2(10));return{q:`Calcula: ¿cuántos pasos de bisección hacen falta, como mínimo, para que un intervalo de longitud 1 baje de 10⁻${qsup(t)}?`,a:n,u:"",tol:0.001,e:`2⁻ⁿ < 10⁻${qsup(t)} ⇔ n > ${t}·log₂10 ≈ ${qf(t*Math.log2(10))}, así que n = ${n}.`};}},
 {make(){const x0=qr(15,30)/10;const x1=x0-(x0**3-2*x0-5)/(3*x0*x0-2);return{q:`Calcula un paso de Newton para f(x) = x³ − 2x − 5, partiendo de x₀ = ${qf(x0)}.`,a:x1,u:"",tol:0.001,e:`x₁ = x₀ − f(x₀)/f′(x₀) = ${qf(x0)} − ${qf(x0**3-2*x0-5)}/${qf(3*x0*x0-2)} ≈ ${qf(x1)}.`};}},
 {q:"Si el error de Newton es 10⁻⁴ en un paso, ¿cuánto es aproximadamente en el siguiente (con constante C ≈ 1)?",o:["10⁻⁸","10⁻⁵","10⁻⁴"],a:0,e:"La convergencia cuadrática duplica el número de cifras correctas: eₖ₊₁ ≈ C·eₖ²."},
 {q:"¿Qué orden de convergencia tiene el método de la secante?",o:["unos 1,618","1","2"],a:0,e:"El orden es (1 + √5)/2, la razón áurea."},
 {q:"¿Cuándo converge la iteración de punto fijo x = g(x) hacia la raíz x*?",o:["cuando |g′(x*)| < 1 y el inicio está cerca","siempre","solo cuando g′(x*) = 1"],a:0,e:"En cada paso el error se multiplica aproximadamente por g′(x*)."},
 {q:"¿Qué método no puede perder la raíz si f(a)·f(b) < 0?",o:["la bisección","Newton","la secante"],a:0,e:"El intervalo conserva siempre un cambio de signo y se divide por dos en cada paso."},
 {q:"¿Por qué puede fallar Newton para arctan x partiendo de x₀ = 1,5?",o:["la tangente es casi horizontal lejos de la raíz, y los pasos son cada vez mayores","la función no tiene raíz","la derivada no existe en 0"],a:0,e:"Para |x₀| > 1,39 las iteraciones saltan de un lado a otro de 0, cada vez más lejos."},
];

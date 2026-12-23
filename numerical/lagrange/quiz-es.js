// Preguntas del cuestionario de la aplicación sobre la interpolación de Lagrange (español).
const QUIZ=[
 {make(){const a=qr(-3,3),b=qr(1,5),c=qr(-4,4);const x=qr(1,9)/10;const y=c+(b-c)*(x+1)/2;return{q:`Calcula el valor en x = ${qf(x)} de la recta que pasa por (−1, ${c}) y (1, ${b}).`,a:Math.round((y)*1e9)/1e9,u:"",abs:0.002,e:`p(x) = ${c}·(1 − x)/2 + ${b}·(1 + x)/2 = ${qf(y)}.`};}},
 {make(){const n=qr(2,12);return{q:`¿Cuántos puntos hacen falta para determinar un polinomio de grado ${n}?`,a:n+1,u:"",tol:0.001,e:`Un polinomio de grado ${n} tiene ${n+1} coeficientes.`};}},
 {make(){const n=qr(3,9),k=qr(0,n);const x=-Math.cos((2*k+1)*Math.PI/(2*n+2));return{q:`Calcula el nodo de Chebyshev x_${k} = −cos((2k + 1)π/(2n + 2)) para n = ${n}.`,a:Math.round((x)*1e9)/1e9,u:"",abs:0.002,e:`x_${k} = −cos(${2*k+1}π/${2*n+2}) ≈ ${qf(x)}.`};}},
 {q:"Calcula el polinomio de base ℓ₀(x) = (x − x₁)/(x₀ − x₁) en x = 0,5, para los nodos x₀ = 0 y x₁ = 1.",a:0.5,u:"",tol:0.001,e:"ℓ₀(0,5) = (0,5 − 1)/(0 − 1) = 0,5."},
 {q:"¿Qué ocurre con el error de interpolación de la función de Runge en nodos equiespaciados cuando crece el número de nodos?",o:["crece, con oscilaciones cada vez mayores en los extremos","baja hasta cero","se mantiene constante"],a:0,e:"Es el fenómeno de Runge: el error crece exponencialmente con n."},
 {q:"¿Dónde se concentran los nodos de Chebyshev?",o:["hacia los extremos del intervalo","en el centro del intervalo","son equiespaciados"],a:0,e:"Son las proyecciones sobre el eje de puntos equiespaciados en una semicircunferencia."},
 {q:"¿Cómo crece la constante de Lebesgue para nodos de Chebyshev?",o:["como el logaritmo de n","exponencialmente","como n²"],a:0,e:"Λ ≈ (2/π)·ln(n + 1) + 1, así que sigue siendo pequeña incluso para cientos de nodos."},
 {q:"¿Por qué la interpolación polinómica global no es local?",o:["cambiar un solo valor modifica el polinomio en todo el intervalo","porque el polinomio tiene grado bajo","porque los nodos son fijos"],a:0,e:"Cada polinomio de base ℓₖ es distinto de cero casi en todas partes."},
];

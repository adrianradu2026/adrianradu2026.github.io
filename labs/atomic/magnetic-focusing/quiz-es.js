// Preguntas del cuestionario para el laboratorio del enfoque magnético (español).
const QIF=(U,L)=>2*Math.PI/L*Math.sqrt(2*U/1.75882e11)/(4e-7*Math.PI*5000);   // focusing current (A), first focus
const QUIZ=[
 {q:"En un campo magnético paralelo al haz, todos los electrones vuelven a la misma línea de campo tras una vuelta porque…",o:["el período de rotación T = 2πm/(eB) no depende de su velocidad transversal", "todos tienen la misma velocidad transversal, dada por las placas de desviación", "el campo magnético detiene su movimiento transversal tras una vuelta"],a:0,
  e:"Un electrón más rápido describe un círculo mayor en el mismo tiempo; todos cierran sus círculos a la vez."},
 {q:"La línea de la pantalla se reduce a un punto cuando…",o:["el tiempo de vuelo de las placas a la pantalla es un número entero de períodos de rotación", "la corriente del solenoide es cero y los electrones viajan en línea recta", "la tensión de aceleración es igual a la tensión de las placas de desviación"],a:0,
  e:"L/v = nT da e/m = 8π²n²U/(B²L²)."},
 {q:"Predice y luego comprueba: aumentas la corriente del solenoide desde cero. La línea luminosa…",o:["gira y se acorta hasta convertirse en un punto", "se alarga continuamente, sin girar", "se desplaza lateralmente sin cambiar de longitud"],a:0,
  e:"Cada electrón ha girado el mismo ángulo (2φ) al llegar; la línea gira la mitad de ese ángulo (φ) y su longitud varía como |sen φ|/φ."},
 {q:"Predice y luego comprueba: aumentas la tensión de aceleración. La corriente de enfoque…",o:["aumenta, como √U", "disminuye", "no cambia"],a:0,
  e:"Los electrones más rápidos llegan antes a la pantalla, así que hace falta un período más corto, es decir, un campo más intenso."},
 {make(){const a=QIF(1000,0.150);return{q:`Mide en la aplicación: placas Y (L = 150 mm), U = 1000 V. ¿Con qué corriente del solenoide se reduce por primera vez la línea a un punto?`,a,u:"A",tol:0.05,e:`B = (2π/L)√(2U/(e/m)) ≈ 4,47 mT e I = B/(μ₀N) ≈ ${qf(a,3)} A (se acepta un 5 %).`};}},
 {make(){const a=QIF(1000,0.120);return{q:`Mide en la aplicación: placas X (L = 120 mm), U = 1000 V. ¿Cuál es la primera corriente de enfoque?`,a,u:"A",tol:0.05,e:`El camino más corto exige un campo más intenso: I ≈ ${qf(a,3)} A (se acepta un 5 %).`};}},
 {make(){const I=qr(30,200)/100,a=4e-7*Math.PI*5000*I*1000;return{q:`Calcula: el solenoide tiene N = 5000 espiras por metro. ¿Cuánto vale el campo con I = ${qf(I)} A?`,a,u:"mT",tol:0.01,e:`B = μ₀NI = ${qf(a,3)} mT.`};}},
 {make(){const U=qr(10,30)*50,L=[120,150][qr(0,1)],B=Math.round(2e5*Math.PI/(L/1000)*Math.sqrt(2*U/1.75882e11)*(1+qr(-30,30)/1000))/100,a=8*Math.PI**2*U/((B*1e-3)**2*(L/1000)**2)/1e11;return{q:`Calcula: primer enfoque con U = ${U} V, L = ${L} mm y B = ${qf(B)} mT. ¿Qué valor de e/m resulta?`,a,u:"× 10¹¹ C/kg",tol:0.01,e:`e/m = 8π²U/(B²L²) = ${qf(a,3)} × 10¹¹ C/kg.`};}}
];

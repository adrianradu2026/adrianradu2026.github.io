// Preguntas del cuestionario para la aplicación de análisis y síntesis de Fourier (español).
const QUIZ=[
 {q:'Una función par, f(−t) = f(t), tiene una serie de Fourier formada por…',o:['el valor medio y términos en coseno','solo términos en seno','términos en seno y en coseno en igual proporción'],a:0,
  e:'cos nωt es una función par y sen nωt una impar; el producto f(t) sen nωt es impar, así que su integral sobre un periodo se anula y b<sub>n</sub> = 0. En la aplicación, las fases de las señales simétricas respecto a t = 0 son solo 0° o 180°.'},
 {q:'Predice y luego comprueba: la onda cuadrada (señal rectangular con D = 0,5) contiene…',o:['solo armónicos impares','solo armónicos pares','todos los armónicos'],a:0,
  e:'a<sub>n</sub> = (4/nπ) sen(nπ/2) se anula para n par. La onda cuadrada tiene simetría de media onda, f(t + T/2) = −f(t); los armónicos pares no tienen esta propiedad, así que faltan.'},
 {q:'Predice y luego comprueba en escala logarítmica: ¿cómo decrecen las amplitudes de los armónicos de la señal triangular, comparadas con la onda cuadrada?',o:['como 1/n², más rápido que en la onda cuadrada (1/n)','como 1/n, igual que en la onda cuadrada','no decrecen: todos los armónicos tienen la misma amplitud'],a:0,
  e:'Un salto en la señal da amplitudes proporcionales a 1/n; una señal continua con “esquinas” (su derivada salta) da amplitudes proporcionales a 1/n². Cuanto más suave es la señal, más rápido decrece su espectro.'},
 {q:'Fenómeno de Gibbs: en una onda cuadrada, al aumentar N de 10 a 100, el sobreimpulso máximo de la suma parcial…',o:['sigue siendo de aproximadamente un 9 % del salto, pero el pico se estrecha','disminuye diez veces','desaparece por completo'],a:0,
  e:'El error cuadrático medio tiende a cero, pero junto al salto el sobreimpulso tiende a aproximadamente un 8,95 % del salto para cualquier N grande; solo se reduce la anchura del pico. Los factores de suavizado de Fejér o Lanczos lo eliminan.'},
 {q:'Activas el sonido y pulsas “Fases aleatorias”. ¿Qué cambia?',o:['la forma de la señal, pero no su potencia, y el sonido casi nada','la potencia de la señal, pero no su forma','nada: las fases no afectan a la señal'],a:0,
  e:'La forma depende de las fases, pero la potencia media (teorema de Parseval) depende solo de las amplitudes, y el oído es casi insensible a las fases de los armónicos.'},
 {q:'Mide en la aplicación: la onda cuadrada de amplitud 1 (D = 0,5). ¿Cuánto vale la amplitud A<sub>3</sub> del tercer armónico?',a:4/(3*Math.PI),tol:0.01,
  e:'Para n impar, A<sub>n</sub> = 4/(nπ), así que A<sub>3</sub> = 4/(3π) ≈ 0,4244 (se acepta un 1%).'},
 {make(){let U,D,n,A;do{U=qr(1,12);D=qr(5,45,5)/100;n=qr(1,4);A=4*U/(n*Math.PI)*Math.abs(Math.sin(n*Math.PI*D));}while(A<0.05*U);
  return{q:`Calcula: una señal rectangular toma los valores +U y −U, con U = ${U} V, y permanece en +U durante una fracción D = ${qf(D)} del periodo. ¿Cuál es la amplitud del armónico n = ${n}?`,a:A,u:'V',tol:0.01,
  e:`A<sub>n</sub> = (4U/nπ)|sen(nπD)| = ${qf(A)} V. Para U = 1 puedes comprobarla en la aplicación, en la tabla de coeficientes.`};}},
 {make(){const U=qr(2,40)*5,m=2*U/Math.PI;return{q:`Calcula: una tensión sinusoidal de amplitud U = ${U} V se rectifica en onda completa, u(t) = |U sen ωt|. ¿Cuál es la componente continua (valor medio) de la tensión rectificada?`,a:m,u:'V',tol:0.01,
  e:`a<sub>0</sub>/2 = 2U/π = ${qf(m)} V. En la aplicación, para U = 1, el valor medio de la señal “rectificada de onda completa” es 2/π ≈ 0,6366.`};}}
];

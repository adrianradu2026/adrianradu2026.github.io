// Preguntas del cuestionario para el laboratorio de la distribución de Poisson (español).
const QUIZ=[
 {q:"Para la distribución de Poisson, la varianza del número de cuentas es…",o:["igual a la media", "igual al cuadrado de la media", "independiente de la media"],a:0,
  e:"σ² = m, así que σ = √m: un solo recuento de N pulsos tiene la incertidumbre √N."},
 {q:"La fluctuación relativa del número de pulsos contados en un intervalo…",o:["disminuye como 1/√m al crecer el número medio", "no depende del número medio de pulsos", "aumenta como √m al crecer el número medio"],a:0,
  e:"σ/m = 1/√m: por eso los tiempos de recuento largos dan resultados precisos."},
 {q:"Predice y luego comprueba: fuente lejos, intervalos de 1 s. El histograma es…",o:["muy asimétrico, con 0 y 1 como valores más frecuentes", "simétrico y en forma de campana, centrado en la media", "plano, con todos los valores igual de frecuentes"],a:0,
  e:"Para m menor que 1 la distribución de Poisson decrece desde k = 0 o tiene su máximo justo al principio."},
 {q:"Predice y luego comprueba: fuente cerca, intervalos de 10 s. El histograma…",o:["es casi simétrico, próximo a una curva de Gauss", "es muy asimétrico, con una cola larga", "tiene dos máximos, a ambos lados de la media"],a:0,
  e:"Para una media grande la distribución de Poisson se aproxima a la distribución normal con σ = √m."},
 {q:`Mide en la aplicación: una serie de 500 intervalos. ¿Cuál es el cociente s²/m entre la varianza y la media?`,a:1,u:"",tol:0.2,e:`Para una distribución de Poisson s²/m = 1 (se acepta un 20%; con 500 intervalos el cociente fluctúa alrededor de un 6%).`},
 {q:`Mide en la aplicación: fuente cerca, intervalos de 10 s. ¿Cuál es el número medio de pulsos por intervalo?`,a:95,u:"",tol:0.2,e:`La tasa media en la posición cercana está entre 8 y 11 s⁻¹, así que m está entre 80 y 110 (se acepta 95 ± 20%).`},
 {make(){const m=qr(5,40)/10,a=Math.exp(-m);return{q:`Calcula: el número medio de pulsos por intervalo es m = ${qf(m)}. ¿Cuál es la probabilidad de un intervalo sin ningún pulso?`,a,u:"",tol:0.01,e:`P(0) = e<sup>−m</sup> = ${qf(a,3)}.`};}},
 {make(){const m=qr(10,200)/10,N=[50,100,200,500][qr(0,3)],a=Math.sqrt(m/N);return{q:`Calcula: en una serie de ${N} intervalos la media es m = ${qf(m)}. ¿Cuál es la desviación típica de la media?`,a,u:"",tol:0.01,e:`σ<sub>m</sub> = √(m/N) = ${qf(a,3)}.`};}}
];

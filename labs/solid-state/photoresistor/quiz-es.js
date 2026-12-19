// Preguntas del cuestionario para el laboratorio de la fotorresistencia (español).
const QUIZ=[
 {q:"La luz reduce la resistencia de un semiconductor porque…",o:["los fotones absorbidos crean electrones y huecos libres", "lo calienta", "reduce la distancia entre los electrodos"],a:0,
  e:"Es el efecto fotoeléctrico interno: los portadores se liberan dentro del material, no se arrancan de él."},
 {q:"Con iluminancia constante, la corriente por la fotorresistencia es…",o:["proporcional a la tensión aplicada (comportamiento óhmico)", "independiente de la tensión aplicada (saturación)", "proporcional al cuadrado de la tensión"],a:0,
  e:"La iluminancia fija la densidad de portadores y, por tanto, la resistencia; el dispositivo es entonces una resistencia corriente."},
 {q:"Predice y luego comprueba: reduces a la mitad la distancia a la lámpara (iluminancia cuatro veces mayor). La resistencia de la fotorresistencia de CdS…",o:["disminuye unas 2,8 veces, menos de cuatro veces", "disminuye exactamente cuatro veces, como la iluminancia", "aumenta unas 2,8 veces, menos de cuatro veces"],a:0,
  e:"R ∝ E<sup>−γ</sup> con γ < 1, porque la recombinación se acelera al crecer la densidad de portadores."},
 {q:"Predice y luego comprueba: en una gráfica doblemente logarítmica de R frente a E, los puntos caen sobre…",o:["una recta de pendiente −γ", "una recta de pendiente +1", "una curva exponencial"],a:0,
  e:"ln R = ln R₁₀₀ − γ ln(E/100 lx)."},
 {q:`Mide en la aplicación: fotorresistencia de CdS. ¿Qué exponente γ obtienes de la recta ln R frente a ln E?`,a:0.75,u:"",tol:0.06,e:`γ ≈ 0,75 para CdS (se acepta un 6%).`},
 {q:`Mide en la aplicación: CdS, lámpara a 77,5 cm (E = 100 lx). ¿Qué resistencia obtienes?`,a:2.0,u:"kΩ",tol:0.11,e:`E = 60 cd/(0,775 m)² ≈ 100 lx y R(100 lx) ≈ 2,0 kΩ (se acepta un 11%: difiere hasta un 7% de una sesión a otra).`},
 {make(){const R1=qr(8,30)/10,g=qr(60,95)/100,E=qr(2,20)*50,a=R1*Math.pow(E/100,-g);return{q:`Calcula: una fotorresistencia tiene R(100 lx) = ${qf(R1)} kΩ y γ = ${qf(g)}. ¿Cuál es su resistencia a ${E} lx?`,a,u:"kΩ",tol:0.01,e:`R = R₁₀₀(E/100 lx)<sup>−γ</sup> = ${qf(a,3)} kΩ.`};}},
 {make(){const g0=qr(60,95)/100,E1=qr(5,20)*10,k=[2,4,5,10][qr(0,3)],R1=qr(10,40)/10,R2=Math.round(R1*Math.pow(k,-g0)*1000)/1000,a=Math.log(R1/R2)/Math.log(k);return{q:`Calcula: la resistencia es ${qf(R1)} kΩ a ${E1} lx y ${qf(R2,4)} kΩ a ${E1*k} lx. ¿Cuál es el exponente γ?`,a,u:"",tol:0.01,e:`γ = ln(R₁/R₂)/ln(E₂/E₁) = ${qf(a,3)}.`};}}
];

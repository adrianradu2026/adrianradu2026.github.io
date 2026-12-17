// Preguntas del cuestionario para el laboratorio de la ecuación de Schrödinger en un circuito (español).
const QUIZ=[
 {q:"En la analogía entre la cadena LC y la ecuación de Schrödinger, a la energía de la partícula le corresponde…",o:["el cuadrado de la frecuencia, (ω/ω₀)²", "la tensión del generador, U", "la resistencia de alimentación, R"],a:0,
  e:"La ecuación de los nodos U<sub>k+1</sub> − 2U<sub>k</sub> + U<sub>k−1</sub> + (ω²L<sub>s</sub>C<sub>p</sub> − L<sub>s</sub>/L<sub>p</sub>)U<sub>k</sub> = 0 es la forma en diferencias finitas de la ecuación de Schrödinger, con E ↔ (ω/ω₀)² y V ↔ L<sub>s</sub>/L<sub>p</sub>."},
 {q:"La función de onda del nivel n en el pozo tiene…",o:["n − 1 nodos dentro del pozo", "n nodos dentro del pozo", "ningún nodo, sea cual sea n"],a:0,
  e:"El estado fundamental no tiene nodos; cada nivel superior añade uno."},
 {q:"Predice y luego comprueba: al pasar del pozo infinito al finito, las frecuencias de los niveles…",o:["disminuyen un poco: la función de onda se extiende dentro de las barreras", "aumentan un poco: la función de onda queda comprimida por las barreras", "no cambian: dependen solo de la anchura del pozo"],a:0,
  e:"La penetración en la barrera hace el pozo efectivamente más ancho, lo que baja las energías."},
 {q:"Predice y luego comprueba: pozo finito, tensión en los puntos fuera del pozo, al alejarse de él…",o:["disminuye en el mismo factor de un nodo al siguiente (exponencialmente)", "oscila con la misma amplitud que dentro del pozo", "es exactamente cero en todos los nodos fuera del pozo"],a:0,
  e:"En la región clásicamente prohibida Ψ ∝ e<sup>−κx</sup>; en el pozo infinito, los cortocircuitos la hacen cero."},
 {q:`Mide en la aplicación: pozo infinito, primer mínimo de la corriente del generador. ¿Qué valor de (f/f₀)² obtienes? (f₀ = 1/(2π√(L<sub>s</sub>C<sub>p</sub>)) para los condensadores indicados.)`,a:4*Math.sin(Math.PI/20)**2,u:"",tol:0.04,e:`Para la cadena de 10 celdas, (f₁/f₀)² = 4 sen²(π/20) ≈ 0,0979 (se acepta un 4%); el pozo continuo daría (π/10)² ≈ 0,0987.`},
 {q:`Mide en la aplicación: pozo infinito. ¿Cuál es el cociente f₂/f₁ de las frecuencias de los dos primeros niveles?`,a:Math.sin(Math.PI/10)/Math.sin(Math.PI/20),u:"",tol:0.015,e:`Para un pozo continuo E ∝ n², así que f₂/f₁ = 2; la cadena de 10 celdas da sen(π/10)/sen(π/20) ≈ 1,975 (se acepta un 1,5%).`},
 {make(){const C=[4.7,6.8,8.2,10,12,15,22][qr(0,6)],L=[4.7,10,22][qr(0,2)],a=1/(2*Math.PI*Math.sqrt(L*1e-3*C*1e-9))/1000;return{q:`Calcula: L<sub>s</sub> = ${qf(L)} mH y C<sub>p</sub> = ${qf(C)} nF. ¿Cuánto vale f₀ = 1/(2π√(L<sub>s</sub>C<sub>p</sub>))?`,a,u:"kHz",tol:0.01,e:`f₀ = ${qf(a,4)} kHz.`};}},
 {make(){const n=qr(2,6),E1=qr(5,60)/10,a=E1*n*n;return{q:`Calcula: en un pozo infinito el nivel fundamental es E₁ = ${qf(E1)} meV. ¿Cuál es la energía del nivel n = ${n}?`,a,u:"meV",tol:0.01,e:`E<sub>n</sub> = n²E₁ = ${qf(a,4)} meV.`};}}
];

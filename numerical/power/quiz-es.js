// Preguntas del cuestionario de la aplicación sobre el método de la potencia (español).
const qsup=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);   // digits as superscripts
const QUIZ=[
 {make(){const a=qr(1,5),b=qr(1,3),d=qr(1,5);const tr=a+d,dt=a*d-b*b,l=tr/2+Math.sqrt(tr*tr/4-dt);return{q:`Calcula el mayor valor propio de la matriz simétrica [[${a}, ${b}], [${b}, ${d}]].`,a:l,u:"",tol:0.002,e:`λ = (a + d)/2 + √(((a − d)/2)² + b²) ≈ ${qf(l)}.`};}},
 {make(){const r=qr(2,9)/10,t=qr(6,12);const k=Math.ceil(t/-Math.log10(r));return{q:`Calcula: la razón |λ₂/λ₁| es ${qf(r)}. ¿Cuántos pasos del método de la potencia reducen aproximadamente el error del vector 10^${t} veces?`,a:k,u:"",tol:0.06,e:`r^k = 10⁻${qsup(t)} ⇒ k = ${t}/(−log₁₀ ${qf(r)}) ≈ ${k}.`};}},
 {make(){const l1=qr(2,9),l2=qr(10,20),s=qr(1,9)+.5;const a=Math.abs(l1-s),b=Math.abs(l2-s);const tgt=a<b?l1:l2;return{q:`Calcula: una matriz tiene los valores propios ${l1} y ${l2}. ¿Hacia qué valor propio converge la potencia inversa con desplazamiento σ = ${qf(s)}?`,a:tgt,u:"",tol:0.001,e:`Converge hacia el valor propio más cercano a σ: |${l1} − ${qf(s)}| = ${qf(a)}, |${l2} − ${qf(s)}| = ${qf(b)}.`};}},
 {q:"Calcula el cuadrado de la pulsación fundamental para 6 masas iguales unidas entre paredes: ω² = 2 − 2cos(π/7).",a:2-2*Math.cos(Math.PI/7),u:"",tol:0.002,e:"cos(π/7) ≈ 0,90097, así que ω² ≈ 0,19806 (en unidades de k/m)."},
 {q:"¿Qué valor propio encuentra el método de la potencia?",o:["el de mayor módulo","el de menor módulo","el más cercano a cero"],a:0,e:"La componente en la dirección de λ₁ crece más deprisa al multiplicar repetidamente por A."},
 {q:"¿Qué valor propio encuentra la potencia inversa (sin desplazamiento)?",o:["el de menor módulo","el de mayor módulo","su media"],a:0,e:"A⁻¹ tiene los valores propios 1/λᵢ; el mayor de ellos procede del menor |λᵢ|."},
 {q:"¿Qué orden de convergencia tiene la iteración del cociente de Rayleigh para matrices simétricas?",o:["cúbico","lineal","cuadrático"],a:0,e:"El número de cifras correctas se triplica en cada paso."},
 {q:"¿Por qué no converge el método de la potencia para la matriz de giro de 90°?",o:["los valores propios son complejos, ±i, y ninguna dirección real queda fija","la matriz no es invertible","el vector de partida es cero"],a:0,e:"Los dos valores propios tienen el mismo módulo, y el vector gira indefinidamente."},
];

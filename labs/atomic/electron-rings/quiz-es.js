// Preguntas del cuestionario para el laboratorio de la difracción de electrones (español).
const LAM=u=>1226.43/Math.sqrt(u*1000)/Math.sqrt(1+u*1000/1.022e6),DIA=(d,u)=>2*13.5*Math.tan(2*Math.asin(LAM(u)/(2*d)));   // λ (pm) for U in kV; ring diameter (cm)
const QUIZ=[
 {q:"Los anillos en la pantalla muestran que los electrones…",o:["se comportan como una onda, con la longitud de onda de De Broglie λ = h/p", "son desviados por el campo eléctrico del ánodo", "pierden energía en la lámina"],a:0,
  e:"Las partículas clásicas darían una sola mancha; los anillos son máximos de difracción, como los de los rayos X."},
 {q:"¿Por qué aparecen anillos y no manchas aisladas?",o:["la lámina es policristalina: sus cristalitos están orientados al azar", "el haz de electrones gira rápidamente alrededor del eje del tubo", "la pantalla fluorescente es curva y extiende cada mancha en un círculo"],a:0,
  e:"Para cada familia de planos, los cristalitos que cumplen la ley de Bragg envían electrones sobre un cono de semiángulo 2θ, que corta la pantalla en un círculo."},
 {q:"Predice y luego comprueba: aumentas la tensión de aceleración. Los anillos…",o:["se encogen: la longitud de onda disminuye como 1/√U", "crecen", "mantienen su diámetro y solo se hacen más brillantes"],a:0,
  e:"λ = h/√(2meU), y el diámetro es casi proporcional a λ."},
 {q:"Predice y luego comprueba: grafito. El anillo interior corresponde…",o:["a la mayor distancia entre planos (213 pm)", "a la menor distancia entre planos (123 pm)", "al espesor de la lámina"],a:0,
  e:"sen θ = λ/(2d): una distancia mayor da un ángulo menor."},
 {make(){const a=DIA(213,4);return{q:`Mide en la aplicación: grafito, U = 4,0 kV. ¿Cuál es el diámetro del anillo interior?`,a,u:"cm",tol:0.04,e:`λ ≈ 19,4 pm, sen θ = λ/(2d) con d = 213 pm, D = 2L tg 2θ ≈ ${qf(a,3)} cm (se acepta un 4%).`};}},
 {q:`Mide en la aplicación: grafito, de la recta del anillo interior. ¿Qué distancia entre planos d₁ obtienes?`,a:213,u:"pm",tol:0.04,e:`d₁ ≈ 213 pm (se acepta un 4%).`},
 {make(){const U=qr(20,100)*100,a=1226.43/Math.sqrt(U);return{q:`Calcula: ¿cuál es la longitud de onda de De Broglie de electrones acelerados con ${U} V? (no relativista: λ = 1226,43 pm/√U)`,a,u:"pm",tol:0.01,e:`λ = ${qf(a,4)} pm.`};}},
 {make(){const U=qr(25,50)*100,d=[213,123,233.8,202.5,143.2][qr(0,4)],l=1226.43/Math.sqrt(U),a=2*13.5*l/d;return{q:`Calcula: electrones acelerados con ${U} V, distancia entre planos d = ${qf(d,4)} pm, distancia lámina–pantalla L = 13,5 cm. ¿Cuál es el diámetro del anillo en la aproximación de ángulos pequeños?`,a,u:"cm",tol:0.01,e:`λ = ${qf(l,4)} pm y D ≈ 2Lλ/d = ${qf(a,3)} cm.`};}}
];

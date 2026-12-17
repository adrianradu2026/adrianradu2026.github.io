// Preguntas del cuestionario para el laboratorio del método del duque de Chaulnes (español).
const QUIZ=[
 {q:"Vista desde arriba, a través de una lámina de índice de refracción n y espesor d, una marca bajo la lámina parece estar a la profundidad…",o:["d/n, más cerca de lo que está", "n·d, más profunda de lo que está", "d, porque la lámina es plana"],a:0,
  e:"Los rayos se alejan de la normal al salir de la lámina; prolongados hacia atrás, parecen venir de un punto más alto. Para rayos próximos a la normal, d′ = d/n."},
 {q:"¿Por qué la fórmula sencilla d′ = d/n es precisa en este experimento?",o:["el objetivo del microscopio solo acepta rayos próximos a la normal, para los que tg ≈ sen", "las placas son muy delgadas, así que los rayos apenas se desplazan dentro de ellas", "la luz es monocromática, así que el índice de refracción tiene un solo valor"],a:0,
  e:"Solo para ángulos pequeños tg i/tg r es igual a sen i/sen r = n; la pequeña apertura del objetivo selecciona precisamente esos rayos."},
 {q:"Predice y luego comprueba: láminas del mismo material, de 2 mm y de 6 mm de espesor. ¿Cuál da el índice más preciso?",o:["la lámina de 6 mm", "la lámina de 2 mm", "son igual de precisas"],a:0,
  e:"La incertidumbre de enfoque y lectura (unos 0,02 mm) es la misma, así que su contribución relativa Δd/d + Δd′/d′ es tres veces menor en la lámina más gruesa."},
 {q:"Predice y luego comprueba: láminas de vidrio crown y flint del mismo espesor. ¿A través de cuál parece la marca más alta (más cerca de la cara superior)?",o:["el flint", "el crown", "igual en ambas"],a:0,
  e:"d′ = d/n es menor para el índice mayor: el flint (n ≈ 1,62) muestra la marca más alta que el crown (n ≈ 1,52)."},
 {q:`Mide en la aplicación: lámina de vidrio flint. ¿Qué índice de refracción obtienes de n = (h₃ − h₁)/(h₃ − h₂)?`,a:1.620,u:"",abs:0.03,e:`El flint usado en la aplicación tiene n ≈ 1,620 (se acepta ±0,03, la incertidumbre de enfoque). Promedia varias series de lecturas, con la lámina más gruesa.`},
 {q:`Mide en la aplicación: la capa de agua de la cubeta. ¿Qué índice de refracción obtienes?`,a:1.333,u:"",abs:0.03,e:`El agua tiene n ≈ 1,333 (se acepta ±0,03).`},
 {make(){const h1=qr(300,500)/100,d=qr(200,600)/100,n=1.4+qr(0,30)/100,h3=h1+d,h2=Math.round((h3-d/n)*100)/100,a=(h3-h1)/(h3-h2);return{q:`Calcula: lecturas h₁ = ${qf(h1)} mm (marca sin lámina), h₂ = ${qf(h2)} mm (marca a través de la lámina), h₃ = ${qf(h3)} mm (superficie de la lámina). ¿Cuál es el índice de refracción?`,a,u:"",tol:0.005,e:`n = (h₃ − h₁)/(h₃ − h₂) = ${qf(a)}.`};}},
 {make(){const d=qr(20,80)/10,n=[1.333,1.491,1.517,1.62][qr(0,3)],a=d/n;return{q:`Calcula: una lámina de ${qf(d)} mm de espesor tiene n = ${qf(n)}. ¿Cuál es su espesor aparente?`,a,u:"mm",tol:0.01,e:`d′ = d/n = ${qf(a,3)} mm.`};}}
];

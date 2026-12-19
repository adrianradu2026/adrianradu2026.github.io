// Preguntas del cuestionario para el laboratorio de rozamiento en un plano inclinado (español).
const QUIZ=[
 {q:"¿Por qué el ángulo de deslizamiento no depende de la masa del bloque?",o:["tanto la componente del peso a lo largo del plano como el rozamiento estático máximo son proporcionales a la masa","los bloques pesados siempre tienen mayor coeficiente de rozamiento","el rozamiento estático no depende de la fuerza normal"],a:0,
  e:"mg sen θ ≤ μs mg cos θ: la masa se simplifica y queda tg θs = μs."},
 {q:"¿Por qué la fuerza de rozamiento no depende (con buena aproximación) del área aparente de contacto?",o:["el área real de contacto, formada por las puntas de las asperezas, crece en proporción a la fuerza de apriete","un área mayor aumenta la presión","el rozamiento solo depende de la velocidad"],a:0,
  e:"Un área aparente mayor implica menos presión, así que las asperezas se aplastan menos: el área real es la misma con la misma fuerza normal."},
 {q:"Predice y luego comprueba: el ángulo del plano es algo menor que el de deslizamiento, pero mayor que θk (tg θk = μk). ¿Qué hace el bloque tras un golpecito?",o:["desliza hacia abajo cada vez más rápido","se detiene enseguida","desliza con velocidad constante"],a:0,
  e:"Una vez en marcha solo cuenta el rozamiento cinético: a↓ = g(sen θ − μk cos θ) > 0 si tg θ > μk."},
 {q:"Predice y luego comprueba: el bloque lanzado hacia arriba regresa. ¿Cómo es la aceleración de subida comparada con la de bajada?",o:["mayor: al subir, el peso y el rozamiento actúan en el mismo sentido","igual, porque el plano es el mismo","menor, porque el rozamiento ayuda a subir"],a:0,
  e:"a↑ = g(sen θ + μk cos θ), a↓ = g(sen θ − μk cos θ); su diferencia es 2μk g cos θ."},
 {q:"Mide en la aplicación: con la suela de madera, determina μs a partir del ángulo de deslizamiento en la cara grande y en la estrecha (cinco intentos cada una). ¿Cuánto vale la razón de las medias μs(estrecha)/μs(grande)?",a:1,u:"",tol:0.06,
  e:"La razón es 1 dentro de la dispersión: el rozamiento no depende del área de contacto."},
 {q:"Mide en la aplicación: con el plano horizontal y el sensor tarado, tira del bloque de madera sin masa añadida y luego con 500 g añadidos. ¿Cuánto vale la razón F_k/(mg) del segundo registro dividida por la del primero?",a:1,u:"",tol:0.05,
  e:"μk = F_k/(mg) no depende de la masa: la razón es 1 dentro de la incertidumbre."},
 {make(){const h=qr(250,520),mu=h/800;return{q:`Calcula: el bloque empieza a deslizar cuando la regla de la columna marca h = ${h} mm (X = 800 mm). ¿Cuánto vale μs?`,a:mu,u:"",tol:0.01,e:`μs = tg θs = h/X = ${qf(mu,3)}.`};}},
 {make(){const h=qr(350,600),th=Math.atan(h/800),mk=qr(20,40)/100,au=9.81*(Math.sin(th)+mk*Math.cos(th)),ad=9.81*(Math.sin(th)-mk*Math.cos(th)),A=Math.round(au*100)/100,D=Math.round(ad*100)/100,r=(A-D)/(2*9.81*Math.cos(th));
   return{q:`Calcula: en el plano con tg θ = ${h}/800, el bloque lanzado hacia arriba frena con a↑ = ${qf(A,3)} m/s² y al regresar acelera con a↓ = ${qf(D,3)} m/s². ¿Cuánto vale μk (g = 9,81 m/s²)?`,a:r,u:"",tol:0.015,e:`μk = (a↑ − a↓)/(2g cos θ) = ${qf(r,3)}.`};}}
];

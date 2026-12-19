// Preguntas del cuestionario para el laboratorio de dispersión en un prisma (español).
const QUIZ=[
 {q:"¿Por qué un prisma separa los colores de la luz blanca?",o:["el índice de refracción del vidrio depende de la longitud de onda","las caras del prisma reflejan cada color de forma distinta","los colores viajan a la misma velocidad pero por caminos distintos"],a:0,
  e:"El violeta tiene el índice mayor, así que se desvía más (dispersión normal)."},
 {q:"¿Por qué se mide el índice en la desviación mínima?",o:["el rayo pasa simétricamente y n = sin((A+δ)/2)/sin(A/2); cerca del mínimo δ apenas cambia con la orientación del prisma","en la desviación mínima la línea es más brillante","solo entonces la luz sale por la segunda cara"],a:0,
  e:"Al ser un extremo, δ no depende en primer orden de pequeños errores de orientación de la platina."},
 {q:"Predice y luego comprueba: sustituyes el prisma de crown por uno de flint. La distancia angular entre la línea violeta y la amarilla del mercurio…",o:["se multiplica varias veces","queda casi igual","disminuye"],a:0,
  e:"El flint tiene una dispersión varias veces mayor que el crown."},
 {q:"Predice y luego comprueba: lees solo el nonio A y luego solo el nonio B (menos 180°), para la misma posición. ¿Qué observas?",o:["difieren en unos minutos, y su media es la posición correcta","son siempre idénticos","difieren exactamente 1°"],a:0,
  e:"El círculo graduado es ligeramente excéntrico; los errores de los dos nonios son iguales y de signo contrario."},
 {q:`Mide en la aplicación: con el vértice del prisma hacia el colimador, ¿qué ángulo forman las dos imágenes reflejadas?`,a:120,u:"°",tol:0.005,e:`Unos 2A = 120°, sea cual sea la orientación exacta del prisma.`},
 {q:`Mide en la aplicación: ¿cuál es la desviación mínima de la línea verde del mercurio (546,1 nm) en el prisma de crown?`,a:38.8,u:"°",tol:0.012,e:`Para el crown, n ≈ 1,519 a 546 nm, así que δmín ≈ 38,8°.`},
 {make(){const A=qr(55,65),d=qr(350,550)/10,n=Math.sin((A+d)/2*Math.PI/180)/Math.sin(A/2*Math.PI/180);return{q:`Calcula: un prisma de ángulo A = ${A}° da, para una línea, una desviación mínima de ${qf(d)}°. ¿Cuál es el índice de refracción?`,a:n,u:"",tol:0.0005,e:`n = sin((A+δ)/2)/sin(A/2) = ${qf(n,5)}.`};}},
 {make(){const a=qr(1500,1700)/1000,b=qr(40,120)/10000,l=qr(420,680),n=a+b/(l/1000)**2;return{q:`Calcula: para un vidrio, n = ${qf(a)} + ${qf(b)}/λ² (λ en µm). Una línea tiene n = ${qf(n,6)}. ¿Cuál es su longitud de onda?`,a:l,u:"nm",tol:0.005,e:`λ = √(b/(n − a)) = ${qf(l)} nm.`};}}
];

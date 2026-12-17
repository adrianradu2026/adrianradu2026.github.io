// Preguntas del cuestionario para el laboratorio del biprisma y los espejos de Fresnel (español).
const AB=(d1,A)=>2*d1*0.517*A*Math.PI/180;   // biprism, virtual source separation (m)
const QUIZ=[
 {q:"¿Por qué son coherentes las dos fuentes virtuales producidas por el biprisma?",o:["son imágenes de la misma fuente real", "el biprisma hace monocromática la luz", "son dos lámparas distintas sintonizadas"],a:0,
  e:"Ambos haces proceden del mismo frente de onda, dividido por las dos mitades del biprisma; su diferencia de fase es fija, así que pueden interferir."},
 {q:"La separación a de las fuentes virtuales se mide con una lente en sus dos posiciones conjugadas, como a = √(a₁a₂). La ventaja es que…",o:["no hace falta conocer ni la distancia focal ni el aumento", "la lente elimina de la imagen las aberraciones del biprisma", "la distancia a se hace mayor y se mide con más facilidad"],a:0,
  e:"Las dos separaciones de las imágenes son a₁ = ma y a₂ = a/m; su producto es a², independiente de m y de f."},
 {q:"Predice y luego comprueba: aumentas el ángulo A del biprisma. La interfranja…",o:["disminuye", "aumenta", "no cambia"],a:0,
  e:"a = 2d₁(n − 1)A crece con A, e i = λL/a disminuye; las franjas se hacen más finas y la zona de superposición más ancha."},
 {q:"Predice y luego comprueba: alejas la pantalla (L mayor). La interfranja…",o:["aumenta en proporción a L", "disminuye en proporción a L", "no cambia, sea cual sea L"],a:0,
  e:"i = λL/a: la separación angular λ/a es fija, así que las franjas en la pantalla se separan linealmente con la distancia."},
 {make(){const a=589.3e-9*1/AB(0.1,0.5)*1000;return{q:`Mide en la aplicación: biprisma de Fresnel, A = 0,5°, lámpara de sodio, d₁ = 10 cm, L = 1 m. ¿Cuál es la interfranja i?`,a,u:"mm",tol:0.02,e:`a = 2d₁(n − 1)A ≈ 0,902 mm (n = 1,517), i = λL/a ≈ ${qf(a,3)} mm (se acepta un 2%). Cuenta tantas interfranjas como puedas entre los cursores.`};}},
 {make(){const a=AB(0.1,0.5)*1000;return{q:`Mide en la aplicación: el mismo montaje (biprisma, A = 0,5°, d₁ = 10 cm). ¿Qué separación de las fuentes virtuales a = √(a₁a₂) obtienes con la lente?`,a,u:"mm",tol:0.03,e:`a = 2d₁(n − 1)A ≈ ${qf(a,3)} mm (se acepta un 3%).`};}},
 {make(){const l=[532,589.3,632.8][qr(0,2)],L=qr(5,20)/10,s=qr(5,20)/10,a=l*1e-9*L/(s*1e-3)*1000;return{q:`Calcula: longitud de onda ${qf(l)} nm, fuentes separadas a = ${qf(s)} mm, pantalla a L = ${qf(L)} m. ¿Cuál es la interfranja?`,a,u:"mm",tol:0.01,e:`i = λL/a = ${qf(a,3)} mm.`};}},
 {make(){const a1=qr(20,90)/10,a2=qr(5,30)/100,a=Math.sqrt(a1*a2);return{q:`Calcula: con la lente, las imágenes de las dos fuentes virtuales están separadas a₁ = ${qf(a1)} mm en una posición y a₂ = ${qf(a2)} mm en la otra. ¿Cuál es la separación de las fuentes?`,a,u:"mm",tol:0.01,e:`a = √(a₁a₂) = ${qf(a,3)} mm.`};}}
];

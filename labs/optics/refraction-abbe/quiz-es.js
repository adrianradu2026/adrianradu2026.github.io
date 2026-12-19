// Preguntas del cuestionario para la refracción y el refractómetro de Abbe (español).
const QUIZ=[
 {q:"¿Cuándo puede producirse la reflexión total?",o:["cuando la luz viene del medio de mayor índice","cuando la luz viene del aire","en cualquier superficie, con incidencia normal"],a:0,e:"Hace falta n₁ > n₂ e i > i<sub>c</sub>."},
 {q:"¿Por qué el rayo que pasa por el centro del semicilindro no se refracta en la cara curva?",o:["incide perpendicularmente sobre ella","la cara curva es demasiado delgada","se refleja totalmente"],a:0,e:"Un rayo radial tiene incidencia nula sobre la superficie cilíndrica."},
 {q:"Predice y luego comprueba: al pasar del aire al metacrilato, con incidencia oblicua, el ángulo de refracción es…",o:["menor que el de incidencia","mayor","igual"],a:0,e:"sen r = sen i / n, con n > 1."},
 {q:"Predice y luego comprueba: si calientas la muestra del refractómetro, el índice leído…",o:["disminuye","aumenta","no cambia"],a:0,e:"La densidad del líquido disminuye al calentarlo."},
 {q:"Mide en la aplicación: ¿cuál es el ángulo límite del metacrilato con el láser rojo (grados)? (aproximadamente)",a:42.2,u:"°",abs:0.8,e:"sen i<sub>c</sub> = 1/1,488."},
 {q:"Mide en la aplicación: ¿cuánto aumenta el índice del agua a la disolución de azúcar al 20 %, a 20 °C? (aproximadamente)",a:0.0308,u:"",abs:0.0015,e:"n pasa de 1,3330 a unos 1,3638."},
 {make(){const n=qr(133,170)/100,i=qr(20,70),r=Math.asin(Math.sin(i*Math.PI/180)/n)*180/Math.PI;return{q:`Calcula: un rayo pasa del aire a un medio con n = ${qf(n,3)} con un ángulo de incidencia de ${i}°. ¿Cuánto vale el ángulo de refracción (grados)?`,a:r,u:"°",tol:0.01,e:`sen r = sen i/n; r = ${qf(r,4)}°.`};}},
 {make(){const n=qr(133,180)/100,ic=Math.asin(1/n)*180/Math.PI;return{q:`Calcula: el ángulo límite de la reflexión total en la superficie entre un medio con n = ${qf(n,3)} y el aire (grados).`,a:ic,u:"°",tol:0.01,e:`sen i<sub>c</sub> = 1/n; i<sub>c</sub> = ${qf(ic,4)}°.`};}}
];

// Preguntas del cuestionario para la moderación de neutrones (español).
const QUIZ=[
 {q:"¿Por qué el hidrógeno es el más eficaz para frenar neutrones?",o:["su núcleo tiene casi la misma masa que el neutrón","tiene poca carga eléctrica","absorbe los neutrones rápidos"],a:0,e:"En el choque de dos cuerpos de masas iguales puede transferirse toda la energía."},
 {q:"¿Por qué los recuentos vuelven a bajar cuando la capa de parafina es demasiado gruesa?",o:["los neutrones térmicos son absorbidos por el hidrógeno antes de llegar al detector","los neutrones se aceleran de nuevo","el detector se satura"],a:0,e:"Tras la termalización, los neutrones solo se difunden unos centímetros antes de ser capturados."},
 {q:"Predice y luego comprueba: con el blindaje de cadmio sobre el detector, en el máximo de la parafina, los recuentos…",o:["bajan muchas veces","no cambian","suben"],a:0,e:"El cadmio absorbe los neutrones térmicos, que dan casi toda la señal."},
 {q:"Predice y luego comprueba: para el grafito, el máximo aparece con un espesor, respecto a la parafina…",o:["varias veces mayor","menor","igual"],a:0,e:"El carbono necesita unos 115 choques para termalizar, frente a 18 del hidrógeno."},
 {make(){const n=18,E0=qr(2,6);const E=E0*1e6*Math.pow(0.5,n);return{q:`Calcula: la energía de un neutrón de ${E0} MeV tras 18 choques con hidrógeno, si en cada uno pierde la mitad de su energía (en eV).`,a:E,u:"eV",tol:0.02,e:`E = E₀/2¹⁸ = ${qf(E,3)} eV.`};}},
 {make(){const l=qr(70,120)/10,x=qr(15,35),f=Math.exp(-x/l)*100;return{q:`Calcula: la fracción del flujo que queda tras ${x} cm, para una longitud de relajación de ${qf(l,3)} cm (en %).`,a:f,u:"%",tol:0.03,e:`exp(−x/λ) = ${qf(f,3)} %.`};}},
 {q:"Mide en la aplicación: sin moderador, el detector sin cadmio cuenta…",o:["menos de 1 impulso por segundo","decenas de impulsos por segundo","lo mismo que en el máximo"],a:0,e:"Los neutrones rápidos apenas se detectan; solo queda el fondo de la sala."},
 {q:"Mide en la aplicación: el máximo de los recuentos con parafina aparece aproximadamente a…",o:["4–7 cm","1 cm","25 cm"],a:0,e:"Es el compromiso entre frenado y absorción."}
];

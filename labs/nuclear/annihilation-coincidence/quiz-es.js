// Preguntas del cuestionario para la radiación de aniquilación (español).
const QUIZ=[
 {q:"¿Por qué los dos fotones de aniquilación salen en sentidos opuestos?",o:["el momento total del par electrón–positrón en reposo es nulo","los fotones se repelen eléctricamente","los detectores los atraen"],a:0,e:"La conservación del momento exige que los momentos de los dos fotones se anulen."},
 {q:"¿Por qué cada fotón tiene 511 keV?",o:["es la energía en reposo del electrón, m·c²","es la energía de desintegración del ²²Na","es la energía de enlace del electrón"],a:0,e:"La energía en reposo 2·m·c² se reparte por igual entre los dos fotones."},
 {q:"Predice y luego comprueba: si alejas los detectores de la fuente, la curva de coincidencias frente al ángulo se hace…",o:["más estrecha","más ancha","no cambia"],a:0,e:"La anchura angular es proporcional a a/r."},
 {q:"Predice y luego comprueba: a 90°, las coincidencias son, respecto a las de 180°…",o:["cientos de veces menos","las mismas","la mitad"],a:0,e:"Solo quedan las coincidencias con el fotón de 1275 keV y las accidentales."},
 {make(){const ra=qr(500,3000,100),rb=qr(500,3000,100),tau=[20,100,1000][qr(0,2)],r=2*tau*1e-9*ra*rb;return{q:`Calcula: la tasa de coincidencias accidentales para R<sub>A</sub> = ${ra} s⁻¹, R<sub>B</sub> = ${rb} s⁻¹ y τ = ${tau} ns (en s⁻¹).`,a:r,u:"s⁻¹",tol:0.02,e:`R = 2·τ·R<sub>A</sub>·R<sub>B</sub> = ${qf(r,3)} s⁻¹.`};}},
 {make(){const r=[100,150,200,300][qr(0,3)],f=1.616*19/r*180/Math.PI;return{q:`Calcula: la anchura a media altura de la curva angular para detectores de 19 mm de radio situados a ${r/10} cm (en grados).`,a:f,u:"°",tol:0.02,e:`Δθ = 1,62·a/r = ${qf(f,3)}°.`};}},
 {q:"Mide en la aplicación: el máximo de coincidencias aparece para una lectura del brazo…",o:["a 1°–2,5° de 180°","exactamente en 180,0°","en 90°"],a:0,e:"La escala del brazo tiene un error de cero."},
 {q:"Mide en la aplicación: en el máximo angular, con la ventana de 511 keV, el cociente N<sub>c</sub>/N<sub>A</sub> es aproximadamente…",o:["0,2–0,3","0,01","0,9"],a:0,e:"Es la eficiencia de detección del pico de 511 keV en el detector B."}
];

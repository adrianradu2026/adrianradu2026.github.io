// Preguntas del cuestionario para el espectro y la absorción de rayos X (español).
const QUIZ=[
 {q:"¿Por qué el espectro continuo tiene una longitud de onda mínima?",o:["un fotón no puede tener más energía que el electrón que lo produce","el cristal no refleja longitudes de onda cortas","el contador no ve los fotones energéticos"],a:0,e:"h·c/λ<sub>mín</sub> = e·U."},
 {q:"¿Por qué la absorción aumenta bruscamente en el borde K al disminuir la longitud de onda?",o:["los fotones pueden ionizar también los electrones de la capa K","la lámina se hace más gruesa","los electrones libres empiezan a absorber"],a:0,e:"Se abre un nuevo canal de absorción fotoeléctrica."},
 {q:"Predice y luego comprueba: si aumentas la tensión del tubo, el límite corto del espectro se desplaza hacia ángulos…",o:["menores","mayores","no se desplaza"],a:0,e:"λ<sub>mín</sub> disminuye como 1/U."},
 {q:"Predice y luego comprueba: por debajo de 20 kV, las líneas Kα y Kβ del molibdeno…",o:["desaparecen","se hacen más intensas","se desplazan a otros ángulos"],a:0,e:"Los electrones ya no tienen los 20,0 keV necesarios para ionizar la capa K del molibdeno."},
 {make(){const U=qr(20,40),l=1239.84/U;return{q:`Calcula: la longitud de onda mínima del espectro para U = ${U} kV (en pm).`,a:l,u:"pm",tol:0.01,e:`λ<sub>mín</sub> = 1239,8/U = ${qf(l,4)} pm.`};}},
 {make(){const l=qr(400,1500)/10,t=Math.asin(l/564.02)*180/Math.PI;return{q:`Calcula: el ángulo de Bragg de orden 1 para λ = ${qf(l,4)} pm en NaCl (d = 282,01 pm), en grados.`,a:t,u:"°",tol:0.01,e:`sen θ = λ/(2d); θ = ${qf(t,4)}°.`};}},
 {q:"Mide en la aplicación: a 35 kV, la línea Kα del molibdeno aparece en orden 1 para una lectura de aproximadamente…",o:["6,9°–7,6°","3,5°","14,6°"],a:0,e:"El ángulo de Bragg es 7,24°, más el error de cero."},
 {q:"A 35 kV y 1,0 mA, mide las tasas de recuento en los máximos Kβ y Kα del molibdeno en primer orden. En comparación con el espectro sin absorbente, el cociente Kβ/Kα con la lámina de circonio…",o:["disminuye mucho","aumenta","no cambia"],a:0,e:"El borde K del circonio (68,9 pm) está entre las dos líneas y absorbe fuertemente la Kβ."}
];

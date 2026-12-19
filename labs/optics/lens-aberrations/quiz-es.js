// Preguntas del cuestionario para las aberraciones de las lentes (español).
const QUIZ=[
 {q:"¿Dónde cortan el eje los rayos del borde de una lente convergente, respecto a los próximos al eje?",o:["más cerca de la lente","más lejos de la lente","en el mismo punto"],a:0,e:"La superficie esférica desvía los rayos marginales más de lo necesario para un foco único."},
 {q:"¿Por qué el foco azul está más cerca de la lente que el rojo?",o:["el índice de refracción es mayor en azul","la luz azul va más rápido en el vidrio","el filtro azul es más grueso"],a:0,e:"f = R/(n − 1), y n crece hacia las longitudes de onda cortas."},
 {q:"Predice y luego comprueba: al girar la lente con la cara convexa hacia la fuente, la distancia entre los focos de las zonas de 5 y 20 mm…",o:["disminuye casi 4 veces","aumenta 4 veces","no cambia"],a:0,e:"La desviación se reparte entre las dos caras y la aberración esférica disminuye."},
 {q:"Predice y luego comprueba: al pasar del iris de 40 mm al de 10 mm, la mancha mínima de luz…",o:["se hace mucho menor","se hace mayor","no cambia"],a:0,e:"Solo quedan los rayos próximos al eje, con focos muy cercanos."},
 {make(){const R=qr(60,100),n=qr(150,170)/100,f=R/(n-1);return{q:`Calcula: la distancia focal paraxial de una lente plano-convexa con R = ${R} mm y n = ${qf(n,3)} (en mm).`,a:f,u:"mm",tol:0.01,e:`f = R/(n − 1) = ${qf(f,4)} mm.`};}},
 {make(){const f=qr(120,180),v=qr(30,65),d=f/v;return{q:`Calcula: la diferencia f<sub>rojo</sub> − f<sub>azul</sub> para una lente de f = ${f} mm de un vidrio con número de Abbe ${v} (en mm).`,a:d,u:"mm",tol:0.02,e:`Δf = f/ν = ${qf(d,3)} mm.`};}},
 {q:"Mide en la aplicación: para la lente A con la cara plana hacia la fuente, en verde, el foco de la zona h = 20 mm está, respecto al de la zona h = 5 mm…",o:["9–13 mm más cerca de la lente","1 mm más cerca","10 mm más lejos"],a:0,e:"La aberración esférica longitudinal es del orden de 10 mm."},
 {q:"Mide en la aplicación: con el iris de 40 mm y luz blanca, antes de la mancha mínima el borde de la mancha es…",o:["rojizo","azulado","blanco"],a:0,e:"Antes del foco, los rayos rojos, menos desviados, quedan en el exterior."}
];

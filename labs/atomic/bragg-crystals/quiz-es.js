// Preguntas del cuestionario para el laboratorio de la ley de Bragg (español).
const DEG=180/Math.PI;
const QUIZ=[
 {q:"Un cristal refleja intensamente los rayos X de longitud de onda λ solo en los ángulos θ para los que…",o:["2d sen θ = nλ", "d sen θ = nλ/2 + λ/4", "2d cos θ = λ/n"],a:0,
  e:"Las ondas reflejadas por planos sucesivos tienen la diferencia de camino 2d sen θ; se refuerzan cuando esta es un número entero de longitudes de onda."},
 {q:"El fondo continuo del espectro empieza bruscamente en una longitud de onda mínima porque…",o:["un fotón no puede tener más energía que la energía cinética eU de un electrón", "el cristal absorbe todas las longitudes de onda menores que su distancia entre planos", "el contador no es sensible a fotones de longitud de onda tan corta"],a:0,
  e:"hc/λ<sub>min</sub> = eU (ley de Duane–Hunt); midiendo λ<sub>min</sub> a varias tensiones se obtiene la constante de Planck."},
 {q:"Predice y luego comprueba: ánodo de molibdeno, tensión por debajo de 20 kV. Las líneas Kα y Kβ…",o:["desaparecen: los electrones ya no pueden ionizar la capa K", "se hacen más intensas: el fondo bajo ellas es más débil", "se desplazan a ángulos mayores: su longitud de onda aumenta"],a:0,
  e:"Las líneas características aparecen solo por encima del umbral de excitación del ánodo (20,0 kV para Mo); sus posiciones no dependen de la tensión."},
 {q:"Predice y luego comprueba: colocas el filtro de circonio (ánodo de Mo). En el espectro…",o:["la línea Kβ se atenúa mucho, mientras que Kα permanece", "desaparecen ambas líneas", "solo desaparece el fondo continuo"],a:0,
  e:"El borde de absorción K del circonio está entre las dos líneas, así que Kβ se absorbe mucho más que Kα."},
 {q:`Mide en la aplicación: cristal de NaCl, ánodo de molibdeno, 35 kV. ¿En qué ángulo θ está el máximo de primer orden de la línea Kα?`,a:Math.asin(71.08/(2*282.01))*DEG,u:"°",abs:0.2,e:`sen θ = λ/(2d) = 71,08 pm/564,02 pm, así que θ ≈ 7,24° (se acepta ±0,2°).`},
 {q:`Mide en la aplicación: cristal de LiF, ánodo de molibdeno. ¿En qué ángulo θ está el máximo Kα de primer orden?`,a:Math.asin(71.08/(2*201.4))*DEG,u:"°",abs:0.2,e:`sen θ = 71,08 pm/402,8 pm, así que θ ≈ 10,16° (se acepta ±0,2°).`},
 {make(){const d=[282.01,201.4,329.5][qr(0,2)],n=qr(1,3),th=qr(50,250)/10,a=2*d*Math.sin(th/DEG)/n;return{q:`Calcula: distancia entre planos d = ${qf(d,5)} pm; el máximo de orden ${n} está en θ = ${qf(th)}°. ¿Cuál es la longitud de onda?`,a,u:"pm",tol:0.01,e:`λ = 2d sen θ/n = ${qf(a,4)} pm.`};}},
 {make(){const U=qr(15,35),a=1239.84/U;return{q:`Calcula: ¿cuál es la longitud de onda mínima del espectro continuo con una tensión del tubo de ${U} kV? (hc = 1239,84 keV·pm)`,a,u:"pm",tol:0.01,e:`λ<sub>mín</sub> = hc/(eU) = ${qf(a,4)} pm.`};}}
];

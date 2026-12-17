// Preguntas del cuestionario para el laboratorio de las ecuaciones de Fresnel (español).
const QUIZ=[
 {q:"En el ángulo de Brewster, la luz reflejada está…",o:["completamente polarizada s, porque R<sub>p</sub> = 0", "completamente polarizada p, porque R<sub>s</sub> = 0", "no polarizada, porque R<sub>p</sub> = R<sub>s</sub>"],a:0,
  e:"Para la polarización p la reflectancia se anula en i<sub>B</sub>, así que todo lo que se refleja oscila perpendicularmente al plano de incidencia. Así eliminan las gafas polarizadas los reflejos del agua."},
 {q:"En el ángulo de Brewster, los rayos reflejado y refractado son…",o:["perpendiculares entre sí", "paralelos entre sí", "ambos en el ángulo crítico"],a:0,
  e:"i<sub>B</sub> + r = 90°; junto con sen i = n sen r, esto da tg i<sub>B</sub> = n."},
 {q:"Predice y luego comprueba: polarización s; al crecer el ángulo de incidencia de 5° a 85°, la reflectancia R<sub>s</sub>…",o:["aumenta monótonamente hacia 1", "primero disminuye hasta cero y luego aumenta", "se queda en un 4%"],a:0,
  e:"Solo R<sub>p</sub> tiene un cero (en el ángulo de Brewster); R<sub>s</sub> crece de forma continua desde un 4% en incidencia normal hasta el 100% en incidencia rasante."},
 {q:"Predice y luego comprueba: vidrio flint en lugar de vidrio crown. El ángulo de Brewster…",o:["aumenta", "disminuye", "no cambia"],a:0,
  e:"tg i<sub>B</sub> = n: un índice mayor (1,62 en lugar de 1,52) da un ángulo de Brewster mayor (58,3° en lugar de 56,6°)."},
 {make(){const a=Math.atan(1.517)*180/Math.PI;return{q:`Mide en la aplicación: vidrio crown, haz reflejado, polarización p. ¿En qué ángulo es mínima la intensidad reflejada?`,a,u:"°",abs:1,e:`i<sub>B</sub> = arctg n = arctg 1,517 ≈ ${qf(a,3)}° (se acepta ±1°, porque la escala tiene un pequeño error de cero). Toma puntos cada grado alrededor del mínimo.`};}},
 {make(){const a=((0.62/2.62)**2)*100;return{q:`Mide en la aplicación: vidrio flint, haz reflejado, polarización s, ángulo de incidencia pequeño (5°). ¿Qué reflectancia R = I/I₀ obtienes, en %?`,a,u:"%",abs:0.5,e:`Con incidencia casi normal R = ((n − 1)/(n + 1))² ≈ ${qf(a,3)}% para n = 1,62 (se aceptan ±0,5 puntos porcentuales, por el ruido y el fondo).`};}},
 {make(){const n=1.3+qr(0,50)/100,a=Math.atan(n)*180/Math.PI;return{q:`Calcula: ¿cuál es el ángulo de Brewster de un material con n = ${qf(n,3)}?`,a,u:"°",abs:0.1,e:`i<sub>B</sub> = arctg n = ${qf(a,4)}°.`};}},
 {make(){const n=1.3+qr(0,120)/100,a=((n-1)/(n+1))**2*100;return{q:`Calcula: ¿qué fracción de la luz refleja en incidencia normal una superficie con n = ${qf(n,3)}, en %?`,a,u:"%",tol:0.01,e:`R = ((n − 1)/(n + 1))² = ${qf(a,3)}%.`};}}
];

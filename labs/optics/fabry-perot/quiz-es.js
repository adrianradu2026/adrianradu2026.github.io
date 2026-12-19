// Preguntas del cuestionario para el interferómetro de Fabry–Perot (español).
const QUIZ=[
 {q:"¿Por qué los anillos de Fabry–Perot son mucho más estrechos que las franjas de un interferómetro de dos ondas?",o:["interfieren muchas ondas reflejadas sucesivamente","la luz es más intensa","la lente tiene una focal larga"],a:0,e:"Cuantas más ondas se superponen, más estricta es la condición de máximo."},
 {q:"¿Qué le ocurre a la finura si aumenta la reflectancia de los espejos?",o:["aumenta","disminuye","no cambia"],a:0,e:"F = π·√R/(1 − R) crece rápidamente cuando R se acerca a 1."},
 {q:"Predice y luego comprueba: si duplicas la separación de los espejos, el número de anillos en el campo…",o:["se duplica aproximadamente","se reduce a la mitad","no cambia"],a:0,e:"La pendiente de D²(p) es inversamente proporcional a d."},
 {q:"Predice y luego comprueba: con la misma separación, los anillos verdes del mercurio están, respecto a los rojos del láser…",o:["más juntos","más separados","igual de separados"],a:0,e:"La pendiente de D²(p) es proporcional a λ."},
 {make(){const d=qr(5,30)/10,l=qr(500,650),f=l*l/(2*d*1e6)*1000;return{q:`Calcula: el intervalo espectral libre para d = ${qf(d,2)} mm y λ = ${l} nm (en pm).`,a:f,u:"pm",tol:0.02,e:`Δλ = λ²/(2d) = ${qf(f,3)} pm.`};}},
 {make(){const R=qr(80,95)/100,F=Math.PI*Math.sqrt(R)/(1-R);return{q:`Calcula: la finura de un etalón con reflectancia R = ${qf(R,2)}.`,a:F,u:"",tol:0.02,e:`F = π·√R/(1 − R) = ${qf(F,3)}.`};}},
 {q:"Mide en la aplicación: con la lámpara de sodio, la primera discordancia (anillos intercalados a distancias iguales) aparece para una lectura s de aproximadamente…",o:["0,02–0,12 mm","1 mm","3 mm"],a:0,e:"Para d = λ²/(4·Δλ) ≈ 0,145 mm, menos el desfase del micrómetro."},
 {q:"Mide en la aplicación: con el láser y s = 1,000 mm, en el campo de 16 mm caben aproximadamente…",o:["10–12 anillos","3 anillos","50 anillos"],a:0,e:"p ≈ d·θ²/λ, con θ = 0,08 rad."}
];

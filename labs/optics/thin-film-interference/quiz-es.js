// Preguntas del cuestionario para láminas delgadas (español).
const QUIZ=[
 {q:"¿Por qué es oscura la línea de contacto de una cuña de aire vista por reflexión?",o:["una de las dos reflexiones tiene un salto de fase π","ahí no llega luz","el vidrio absorbe la luz"],a:0,e:"Con espesor nulo, la diferencia de fase es solo el salto π: interferencia destructiva."},
 {q:"¿Qué espesor óptico tiene una capa antirreflectante simple?",o:["un cuarto de longitud de onda","una longitud de onda","media longitud de onda"],a:0,e:"nd = λ/4: las ondas reflejadas están en oposición de fase."},
 {q:"Predice y luego comprueba: si sustituyes el alambre por un separador más fino, las franjas…",o:["se separan","se juntan","no cambian"],a:0,e:"i = λL/(2nd)."},
 {q:"Predice y luego comprueba: si introduces agua entre las láminas, la interfranja…",o:["disminuye 1,33 veces","aumenta 1,33 veces","no cambia"],a:0,e:"i es inversamente proporcional al índice del medio entre las láminas."},
 {q:"Mide en la aplicación: ¿cuánto vale la reflectancia del vidrio sin capa (la línea de puntos en la muestra de MgF₂), en tanto por ciento? (aproximadamente)",a:4.26,u:"%",abs:0.3,e:"R = ((n − 1)/(n + 1))² con n = 1,52."},
 {make(){const film=window._t.FM.mgf,a=4*film.n*film.d;return{q:"Mide en la aplicación: ¿en qué longitud de onda está el mínimo de reflexión de la capa de MgF₂ (nm)? (aproximadamente)",a,u:"nm",abs:7,e:"Para esta capa, λ = 4nd da "+qf(a,4)+" nm."};}},
 {make(){const l=[589.3,546.1,632.8][qr(0,2)],i=qr(10,60)/100,d=l*1e-6*50/(2*i)*1000;return{q:`Calcula: una cuña de aire con L = 50,0 mm tiene una interfranja i = ${qf(i,3)} mm con luz de ${qf(l,4)} nm. ¿Cuánto vale el grosor del separador (µm)?`,a:d,u:"µm",tol:0.01,e:`d = λL/(2i) = ${qf(d,4)} µm.`};}},
 {make(){const n=[1.38,1.46,1.59][qr(0,2)],l1=qr(600,700),l2=qr(480,560),d=1/(2*n*(1/l2-1/l1));return{q:`Calcula: una capa con n = ${qf(n,3)} tiene dos mínimos de reflexión vecinos en ${l1} nm y ${l2} nm. ¿Cuánto vale su espesor (nm)?`,a:d,u:"nm",tol:0.01,e:`d = 1/(2n(1/λ₂ − 1/λ₁)) = ${qf(d,4)} nm.`};}}
];

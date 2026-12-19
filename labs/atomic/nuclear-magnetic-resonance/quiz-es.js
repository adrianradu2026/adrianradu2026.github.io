// Preguntas del cuestionario para la resonancia magnética nuclear (español).
const QUIZ=[
 {q:"¿Qué ocurre en la resonancia?",o:["la energía del fotón es igual a la separación de los niveles del núcleo en el campo","el núcleo se desintegra","el campo magnético se anula"],a:0,e:"h·f = g·μ_N·B."},
 {q:"¿Por qué la línea de resonancia del agua es mucho más estrecha que la del poliestireno?",o:["el movimiento rápido de las moléculas promedia los campos locales","el agua tiene más protones","el poliestireno no tiene protones"],a:0,e:"En los sólidos, los campos dipolares de los vecinos no se promedian y ensanchan la línea."},
 {q:"Predice y luego comprueba: a la misma frecuencia, el teflón tiene la resonancia, respecto al agua, a un campo…",o:["mayor","menor","igual"],a:0,e:"La razón giromagnética del flúor es menor que la del protón."},
 {q:"Predice y luego comprueba: si duplicas la frecuencia, el campo de resonancia…",o:["se duplica","se reduce a la mitad","no cambia"],a:0,e:"f es proporcional a B."},
 {make(){const B=qr(200,500),f=42.577*B/1000;return{q:`Calcula: la frecuencia de resonancia de los protones para B = ${B} mT (en MHz).`,a:f,u:"MHz",tol:0.005,e:`f = 42,577 MHz/T · B = ${qf(f,4)} MHz.`};}},
 {make(){const f=qr(80,180)/10,B=qr(300,600),g=f/(B/1000)/7.6226;return{q:`Calcula: el factor g de un núcleo que resuena a ${qf(f,3)} MHz en un campo de ${B} mT.`,a:g,u:"",tol:0.01,e:`g = (f/B)/(7,6226 MHz/T) = ${qf(g,4)}.`};}},
 {q:"Mide en la aplicación: con corriente nula, el teslámetro marca…",o:["un valor no nulo, de unos pocos mT","exactamente 0,0 mT","más de 100 mT"],a:0,e:"La sonda Hall tiene un error de cero que hay que corregir."},
 {q:"Mide en la aplicación: para el agua a 18 MHz, la resonancia aparece con una corriente de aproximadamente…",o:["2,8–3,4 A","0,5 A","4,9 A"],a:0,e:"El campo necesario es de 423 mT y el electroimán da 130–150 mT/A."}
];

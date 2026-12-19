// Preguntas del cuestionario para la cámara de niebla (español).
const QUIZ=[
 {q:"¿Por qué las trazas de las partículas alfa son mucho más gruesas que las de los electrones?",o:["ionizan cientos de veces más por unidad de longitud","son más rápidas","tienen carga negativa"],a:0,e:"La carga doble y la baja velocidad dan una ionización específica muy grande."},
 {q:"¿Por qué las trazas beta del ⁹⁰Sr tienen radios de curvatura distintos?",o:["los electrones tienen un espectro continuo de energías","el campo magnético no es uniforme","algunos son positrones"],a:0,e:"La energía de la desintegración se reparte entre el electrón y un antineutrino."},
 {q:"Predice y luego comprueba: si reduces a la mitad el campo magnético, el radio de las trazas de la fuente beta X…",o:["se duplica","se reduce a la mitad","no cambia"],a:0,e:"r = p/(e·B)."},
 {q:"Predice y luego comprueba: sin campo magnético, las trazas beta son…",o:["casi rectas y finas","curvas como antes","gruesas y cortas"],a:0,e:"Solo quedan las pequeñas desviaciones de la dispersión."},
 {make(){const E=qr(45,75)/10,R=0.318*Math.pow(E,1.5);return{q:`Calcula: el alcance en el aire de una partícula alfa de ${qf(E,2)} MeV (en cm).`,a:R,u:"cm",tol:0.02,e:`R = 0,318·E<sup>3/2</sup> = ${qf(R,3)} cm.`};}},
 {make(){const B=[50,100][qr(0,1)],r=qr(30,90),p=0.3*B/1000*r;return{q:`Calcula: el momento de un electrón con radio de curvatura ${r} mm en un campo de ${B} mT (en MeV/c).`,a:p,u:"MeV/c",tol:0.02,e:`p = 0,3·(B/1000)·r = ${qf(p,3)} MeV/c.`};}},
 {q:"Mide en la aplicación: las trazas alfa más largas del ²⁴¹Am miden aproximadamente…",o:["39–42 mm","10 mm","90 mm"],a:0,e:"El alcance de las partículas de 5,49 MeV en el aire es de 4,1 cm."},
 {q:"Mide en la aplicación: sin fuente, en la cámara aparecen…",o:["unas 15 trazas largas y rectas por minuto en promedio","ninguna traza","decenas de trazas gruesas por segundo"],a:0,e:"Son los muones de la radiación cósmica."}
];

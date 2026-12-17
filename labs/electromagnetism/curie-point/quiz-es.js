// Preguntas del cuestionario para el laboratorio del punto de Curie (español).
const QUIZ=[
 {q:"Por encima de la temperatura de Curie, una ferrita se vuelve…",o:["paramagnética, con una permeabilidad cercana a 1", "superconductora, con resistencia eléctrica nula", "un imán permanente, con gran remanencia"],a:0,
  e:"La agitación térmica destruye el orden de los momentos magnéticos; la magnetización espontánea se anula en T<sub>C</sub>."},
 {q:"¿Por qué los dos devanados secundarios se conectan en oposición?",o:["sin la ferrita sus tensiones se cancelan, así que la lectura depende solo de la ferrita", "para duplicar la tensión inducida y facilitar la lectura del milivoltímetro", "para proteger el diodo rectificador de los picos de tensión del transformador"],a:0,
  e:"Es un montaje diferencial (de cero): el núcleo de ferrita en un devanado rompe la simetría y la señal mide su permeabilidad."},
 {q:"Predice y luego comprueba: al calentar la ferrita hacia T<sub>C</sub>, la lectura del milivoltímetro…",o:["se mantiene alta (incluso sube un poco) y luego cae bruscamente cerca de T<sub>C</sub>", "cae linealmente desde la temperatura ambiente hasta cero en T<sub>C</sub>", "crece sin límite, cada vez más deprisa cerca de T<sub>C</sub>"],a:0,
  e:"La permeabilidad suele tener un pequeño máximo justo por debajo de T<sub>C</sub> (efecto Hopkinson) y luego se desploma al desaparecer el orden magnético."},
 {q:"Predice y luego comprueba: al enfriar, la señal vuelve…",o:["prácticamente a la misma temperatura, algo desplazada por el retraso térmico", "nunca: una vez superado el punto de Curie, la transición es irreversible", "solo después de imantar de nuevo la ferrita con un campo intenso"],a:0,
  e:"La transición de Curie es reversible; la pequeña diferencia entre calentamiento y enfriamiento es un retraso térmico, y la media de ambos es la mejor estimación."},
 {q:`Mide en la aplicación: ferrita A. ¿A qué temperatura desaparece la señal (el punto de Curie)?`,a:72,u:"°C",abs:4,e:`T<sub>C</sub> ≈ 72 °C para la ferrita A (se acepta ±4 °C; promedia las estimaciones de calentamiento y enfriamiento).`},
 {q:`Mide en la aplicación: ferrita C. ¿Qué temperatura de Curie encuentras?`,a:128,u:"°C",abs:5,e:`T<sub>C</sub> ≈ 128 °C (se acepta ±5 °C).`},
 {make(){const tc=qr(60,140),t=qr(20,tc-10),a=Math.pow((tc-t)/(tc-20),1/3);return{q:`Calcula: cerca del punto de Curie la magnetización espontánea sigue M ∝ (T<sub>C</sub> − T)<sup>1/3</sup>. Para T<sub>C</sub> = ${tc} °C, ¿cuánto vale M(${t} °C)/M(20 °C)?`,a,u:"",tol:0.01,e:`M(t)/M(20) = [(T<sub>C</sub> − t)/(T<sub>C</sub> − 20)]<sup>1/3</sup> = ${qf(a,3)}.`};}},
 {make(){const tc=qr(60,140),a=tc+273.15;return{q:`Calcula: una ferrita tiene su punto de Curie a ${tc} °C. ¿Cuál es esta temperatura en kelvin?`,a,u:"K",abs:0.2,e:`T = t + 273,15 = ${qf(a,5)} K.`};}}
];

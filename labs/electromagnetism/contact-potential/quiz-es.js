// Preguntas del cuestionario para el laboratorio del potencial de contacto metal–semiconductor (español).
const KB=8.617e-5;
const QUIZ=[
 {q:"En el contacto entre un metal y un semiconductor se forma una barrera de potencial porque…",o:["los electrones pasan hasta que los niveles de Fermi se igualan, dejando una capa empobrecida", "el metal se oxida, y la capa de óxido es un aislante para los electrones", "el semiconductor se funde en el contacto y cambia allí su estructura"],a:0,
  e:"La transferencia de carga curva las bandas del semiconductor y crea la barrera eU<sub>D</sub>."},
 {q:"Con una tensión pequeña constante, la corriente a través del contacto, al subir la temperatura…",o:["crece rápidamente, casi exponencialmente", "disminuye lentamente, casi linealmente", "queda prácticamente igual"],a:0,
  e:"Los portadores cruzan la barrera por emisión térmica, ∝ e<sup>−e(U<sub>D</sub> − U₀)/(kT)</sup>."},
 {q:"Predice y luego comprueba: si no devuelves U₀ al valor elegido en cada lectura, los puntos ln[R<sub>d</sub>/(kT)<sup>½</sup>] frente a 1000/T…",o:["se apartan de la recta", "quedan exactamente sobre la recta", "se van todos al origen"],a:0,
  e:"La pendiente e(U<sub>D</sub> − U₀)/k supone U₀ constante; al calentarse el diodo, la resistencia en serie hace que U₀ disminuya."},
 {q:"Predice y luego comprueba: el calentamiento y el enfriamiento dan valores de U<sub>D</sub> algo distintos, porque…",o:["la temperatura del diodo va con retraso respecto a la del termómetro", "la barrera cambia de forma permanente con el primer calentamiento", "la corriente cambia de sentido cuando el diodo se enfría"],a:0,
  e:"Al calentar el diodo está algo más frío que el termómetro y al enfriar algo más caliente; la media de los dos es la mejor estimación."},
 {q:`Mide en la aplicación: germanio con contacto de wolframio, U₀ = 30 mV mantenida constante, calentando hasta unos 70 °C. ¿Qué altura de barrera U<sub>D</sub> obtienes?`,a:0.30,u:"V",abs:0.03,e:`Para el contacto wolframio–germanio U<sub>D</sub> ≈ 0,30 V (se acepta ±0,03 V).`},
 {make(){const a=Math.sqrt(298.15/333.15)*Math.exp(0.27/KB*(1/298.15-1/333.15));return{q:`Mide en la aplicación: contacto Ge–W, U₀ = 30 mV. ¿Cuál es el cociente entre las corrientes a 60 °C y a 25 °C?`,a,u:"",tol:0.12,e:`I ∝ (kT)<sup>½</sup>e<sup>−e(U<sub>D</sub> − U₀)/(kT)</sup>: el cociente es de unos ${qf(a,2)} (se acepta un 12%).`};}},
 {make(){const U0=qr(20,40),s=qr(20,40)*100,a=U0/1000+KB*s;return{q:`Calcula: con U₀ = ${U0} mV, la recta ln[R<sub>d</sub>/(kT)<sup>½</sup>] frente a 1/T tiene pendiente ${s} K. ¿Cuánto vale U<sub>D</sub>?`,a,u:"V",tol:0.01,e:`U<sub>D</sub> = U₀ + (k<sub>B</sub>/e)·pendiente = ${qf(a,3)} V.`};}},
 {make(){const U0=qr(20,40),I=qr(5,90),a=U0/I*1000;return{q:`Calcula: con U₀ = ${U0} mV la corriente es ${I} µA. ¿Cuál es la resistencia diferencial R<sub>d</sub> = U₀/I?`,a,u:"Ω",tol:0.01,e:`R<sub>d</sub> = ${qf(a,3)} Ω.`};}}
];

// Preguntas del cuestionario para el laboratorio de la histéresis ferroeléctrica (español).
const SH=t=>{const q=(t+18)*(24-t);return q>0?Math.sqrt(q)/21:0;};
const QUIZ=[
 {q:"La polarización espontánea P<sub>s</sub> de un ferroeléctrico es…",o:["la parte independiente del campo de la polarización en saturación", "la polarización inducida por un campo débil en la región lineal", "la carga almacenada en el condensador de compensación"],a:0,
  e:"En cada dominio los dipolos están alineados espontáneamente; un campo intenso solo alinea los dominios entre sí."},
 {q:"¿Por qué hay que compensar la capacidad lineal y la conducción de la muestra?",o:["añaden al ciclo una inclinación y un ensanchamiento que no son ferroeléctricos", "calientan el cristal y lo sacan del intervalo ferroeléctrico", "cambian las dos temperaturas de Curie de la sal de Rochelle"],a:0,
  e:"La carga en C₀ contiene también C<sub>x</sub>U (que inclina el ciclo) y ∫U dt/R<sub>x</sub> (que lo ensancha); la segunda rama, con C<sub>V</sub> y R₁, los resta."},
 {q:"Predice y luego comprueba: eliges la temperatura de 30 °C. El ciclo de histéresis…",o:["desaparece: por encima de 24 °C la sal de Rochelle es paraeléctrica", "se hace mayor: la polarización crece con la temperatura", "no cambia: depende solo de la tensión aplicada"],a:0,
  e:"La sal de Rochelle es ferroeléctrica solo entre −18 °C y 24 °C; fuera de ese intervalo la traza compensada es una línea horizontal."},
 {q:"Predice y luego comprueba: dentro del intervalo ferroeléctrico, P<sub>s</sub> es máxima…",o:["hacia el centro del intervalo, alrededor de 0–5 °C", "en el extremo superior del intervalo, justo por debajo de 24 °C", "en el extremo inferior del intervalo, justo por encima de −18 °C"],a:0,
  e:"P<sub>s</sub> se anula en ambos puntos de Curie y tiene su máximo entre ellos."},
 {make(){const a=2.5*SH(0);return{q:`Mide en la aplicación: 0 °C, amplitud 100 V, tras la compensación. ¿Qué polarización espontánea P<sub>s</sub> lees?`,a,u:"mC/m²",tol:0.1,e:`Hacia el centro del intervalo P<sub>s</sub> ≈ ${qf(a,3)} mC/m² (se acepta un 10%). Convierte la desviación vertical con P = C₀U<sub>y</sub>/A.`};}},
 {make(){const a=20*Math.pow(SH(0),1.3);return{q:`Mide en la aplicación: 0 °C, amplitud 100 V, tras la compensación. ¿Cuánto vale el campo coercitivo E<sub>c</sub>?`,a,u:"kV/m",tol:0.13,e:`E<sub>c</sub> ≈ ${qf(a,3)} kV/m (se acepta un 13%). El eje horizontal muestra U/100, y E = U/d con d = 1 mm.`};}},
 {make(){const U=qr(5,60)/100,a=1e-6*U/1e-4*1000;return{q:`Calcula: C₀ = 1 µF, área de los electrodos A = 1 cm². El ciclo compensado se satura a una tensión de ${qf(U)} V en C₀. ¿Cuánto vale la polarización?`,a,u:"mC/m²",tol:0.01,e:`P = C₀U/A = ${qf(a,3)} mC/m².`};}},
 {make(){const U=qr(5,100),a=U/1e-3/1000;return{q:`Calcula: la muestra tiene un espesor d = 1 mm. ¿Qué campo corresponde a una tensión de ${U} V sobre ella?`,a,u:"kV/m",tol:0.01,e:`E = U/d = ${qf(a,3)} kV/m.`};}}
];

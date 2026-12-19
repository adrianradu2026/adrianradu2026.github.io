// Preguntas del cuestionario para el laboratorio de la espectrometría gamma (español).
const QCE=E=>{const k=2*E/511.0;return E*k/(1+k);};   // Compton edge (keV)
const QUIZ=[
 {q:"El pico de absorción total lo producen los fotones que…",o:["dejan toda su energía en el cristal", "atraviesan el cristal sin interaccionar", "se dispersan en el blindaje de plomo"],a:0,
  e:"Ya sea por efecto fotoeléctrico o por dispersión Compton seguida de la absorción del fotón dispersado."},
 {q:"El continuo Compton, por debajo del pico, aparece porque…",o:["el fotón dispersado escapa del cristal con parte de la energía", "la fuente emite también un espectro continuo de fotones gamma", "el fotomultiplicador añade un ruido que depende de la energía"],a:0,
  e:"El electrón toma entre cero y una energía máxima (el borde Compton), alcanzada en la retrodispersión."},
 {q:"Predice y luego comprueba: en el espectro del ²²Na aparece, además del pico de 1274,5 keV, un pico intenso en…",o:["511 keV, de la aniquilación de los positrones", "662 keV, del núcleo hijo ¹³⁷Ba", "solo 1022 keV, de la creación de pares"],a:0,
  e:"El ²²Na es emisor β⁺; cada positrón se aniquila con un electrón, dando dos fotones de 511 keV."},
 {q:"Predice y luego comprueba: pasas la amplificación de × 1 a × 2. Los picos…",o:["se desplazan a canales aproximadamente el doble de altos", "quedan en los mismos canales que antes", "se desplazan a canales aproximadamente la mitad de altos"],a:0,
  e:"El canal es proporcional a la amplitud del pulso; hay que rehacer la calibración en energía."},
 {q:`Mide en la aplicación: ¹³⁷Cs. ¿Cuál es la resolución R = FWHM/E del pico de 661,7 keV, en tanto por ciento?`,a:1.8*Math.sqrt(661.7)/661.7*100,u:"%",tol:0.13,e:`R ≈ 7% a 662 keV, típico del NaI(Tl) (se acepta un 13%, es decir, aproximadamente entre el 6,1% y el 7,9%).`},
 {make(){const a=QCE(661.7);return{q:`Mide en la aplicación: ¹³⁷Cs, tras la calibración en energía. ¿A qué energía está el borde Compton?`,a,u:"keV",tol:0.05,e:`E<sub>C</sub> = E·2α/(1 + 2α), con α = E/(mc²) = 1,295: unos ${qf(a,3)} keV (se acepta un 5%).`};}},
 {make(){const E=qr(30,150)*10,a=QCE(E);return{q:`Calcula: ¿a qué energía está el borde Compton para fotones de ${E} keV? (mc² = 511,0 keV)`,a,u:"keV",tol:0.01,e:`E<sub>C</sub> = E·(2E/(mc²))/(1 + 2E/(mc²)) = ${qf(a,4)} keV.`};}},
 {make(){const E=qr(30,150)*10,a=E/(1+2*E/511.0);return{q:`Calcula: ¿qué energía tiene un fotón de ${E} keV tras dispersarse 180° (el pico de retrodispersión)?`,a,u:"keV",tol:0.01,e:`E′ = E/(1 + 2E/(mc²)) = ${qf(a,4)} keV.`};}}
];

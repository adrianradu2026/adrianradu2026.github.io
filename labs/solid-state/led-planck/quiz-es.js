// Preguntas del cuestionario para la constante de Planck con LED (español).
const QUIZ=[
 {q:"¿Por qué se determina h a partir de la pendiente de la recta U<sub>p</sub>(f) y no de un solo LED?",o:["el umbral contiene una constante que depende del convenio; la pendiente no","un solo LED no emite fotones","la frecuencia de un LED no se puede medir"],a:0,e:"U<sub>p</sub> = h·f/e + constante: la constante desplaza la recta, pero no cambia su pendiente."},
 {q:"¿Por qué se mide el máximo de primer orden a ambos lados de la imagen central?",o:["desaparece el error de cero del círculo graduado","la luz es más intensa","se duplica la longitud de onda"],a:0,e:"θ = (θ<sub>der</sub> − θ<sub>izq</sub>)/2 no depende de la posición del cero."},
 {q:"Predice y luego comprueba: ¿qué LED tiene mayor tensión umbral?",o:["el azul","el rojo","el infrarrojo"],a:0,e:"Los fotones azules tienen la mayor energía de los tres, así que requieren la mayor tensión."},
 {q:"Predice y luego comprueba: en escala logarítmica, la característica I(U) de un LED a corrientes pequeñas es…",o:["una recta","una parábola","horizontal"],a:0,e:"I ∝ exp(e·U/(n·k<sub>B</sub>T)), luego log I crece linealmente con U."},
 {q:"Mide en la aplicación: ¿cuánto vale la tensión en el LED rojo a 10 mA (V)? (aproximadamente)",a:1.90,u:"V",tol:0.04,e:"Los LED rojos de AlInGaP tienen unos 1,9 V a 10 mA."},
 {q:"Mide en la aplicación: ¿bajo qué ángulo respecto a la imagen central aparece el máximo del LED azul (grados)? (aproximadamente)",a:16.2,u:"°",abs:0.6,e:"sen θ = λ/d = 465/1666,7, luego θ ≈ 16,2°."},
 {make(){const l=qr(400,950,10),E=1239.84/l;return{q:`Calcula: la energía de un fotón con λ = ${l} nm (en eV).`,a:E,u:"eV",tol:0.01,e:`E = h·c/λ = 1239,84/${l} = ${qf(E,4)} eV.`};}},
 {make(){const th=qr(140,330)/10,l=1e6/600*Math.sin(th*Math.PI/180);return{q:`Calcula: una red de 600 líneas/mm da el máximo de primer orden en θ = ${qf(th,3)}°. ¿Cuánto vale λ (nm)?`,a:l,u:"nm",tol:0.01,e:`λ = d·sen θ = 1666,7·sen ${qf(th,3)}° = ${qf(l,4)} nm.`};}}
];

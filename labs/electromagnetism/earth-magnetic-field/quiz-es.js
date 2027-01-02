// Preguntas del cuestionario para el laboratorio del campo magnético terrestre (español).
const KH=Math.pow(0.8,1.5)*4e-7*Math.PI*154/0.2*1000;   // mT/A
const QUIZ=[
 {q:"Con el eje de las bobinas perpendicular a la dirección norte–sur (φ = 90°), la desviación α de la aguja cumple…",o:["tg α = B<sub>H</sub>/B<sub>Po</sub>", "sen α = B<sub>H</sub>/B<sub>Po</sub>", "α = B<sub>H</sub>/B<sub>Po</sub>"],a:0,
  e:"La aguja se orienta según la resultante de dos campos perpendiculares: la componente horizontal del campo terrestre B<sub>Po</sub> y el campo de las bobinas B<sub>H</sub>."},
 {q:"La inclinación θ es…",o:["el ángulo entre el campo total y la horizontal", "el ángulo entre el norte magnético y el geográfico", "la desviación producida por las bobinas"],a:0,
  e:"B<sub>Pv</sub> = B<sub>Po</sub> tg θ y B<sub>P</sub> = B<sub>Po</sub>/cos θ; el ángulo entre el norte magnético y el geográfico es la declinación."},
 {q:"Predice y luego comprueba: φ = 90°. Cuando la aguja se desvía exactamente 45°, el campo de las bobinas es…",o:["igual a la componente horizontal del campo terrestre", "el doble de la componente horizontal del campo terrestre", "la mitad de la componente horizontal del campo terrestre"],a:0,
  e:"tg 45° = 1, así que B<sub>H</sub> = B<sub>Po</sub>: la corriente a 45° da directamente B<sub>Po</sub> = kI."},
 {q:"Predice y luego comprueba: en nuestra latitud, la componente vertical del campo terrestre, comparada con la horizontal, es…",o:["mayor (inclinación de unos 60°)", "menor (inclinación de unos 30°)", "igual (inclinación de 45°)"],a:0,
  e:"tg 60° ≈ 1,7: el campo entra en el suelo con mucha pendiente, así que el campo total es aproximadamente el doble de la componente horizontal."},
 {q:`Mide en la aplicación: calibra las bobinas de Helmholtz con el teslámetro. ¿Qué constante k de las bobinas obtienes?`,a:KH,u:"mT/A",tol:0.05,e:`Teoría: k = (4/5)<sup>3/2</sup>μ₀N/R ≈ ${qf(KH,3)} mT/A para N = 154 y R = 20 cm (se acepta un 5%).`},
 {q:`Mide en la aplicación: aguja en el plano horizontal, φ = 90°. ¿Qué componente horizontal B<sub>Po</sub> del campo terrestre obtienes?`,a:22.8,u:"µT",abs:2,e:`En la zona de Bucarest B<sub>Po</sub> ≈ 22,9 µT; en la aplicación está entre 21,8 y 23,8 µT (se acepta 22,8 ± 2 µT). La pendiente de la gráfica de la aplicación es directamente B<sub>Po</sub>; si representas tg α frente a I, la pendiente es k/B<sub>Po</sub>.`},
 {make(){const I=qr(10,80),al=qr(20,70),a=KH*I/Math.tan(al*Math.PI/180);return{q:`Calcula: con k = ${qf(KH,4)} mT/A y φ = 90°, una corriente de ${I} mA desvía la aguja ${al}°. ¿Cuánto vale B<sub>Po</sub>?`,a,u:"µT",tol:0.01,e:`B<sub>Po</sub> = kI/tg α = ${qf(a,3)} µT.`};}},
 {make(){const Bo=qr(180,260)/10,th=qr(50,70),a=Bo/Math.cos(th*Math.PI/180);return{q:`Calcula: componente horizontal ${qf(Bo)} µT, inclinación ${th}°. ¿Cuánto vale el campo total?`,a,u:"µT",tol:0.01,e:`B<sub>P</sub> = B<sub>Po</sub>/cos θ = ${qf(a,3)} µT.`};}}
];

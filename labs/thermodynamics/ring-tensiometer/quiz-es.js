// Preguntas del cuestionario para el laboratorio del tensiómetro de anillo (español).
const QUIZ=[
 {q:"La fuerza máxima sobre un anillo fino de radio R que se saca de un líquido es F = 4πRσ, no 2πRσ, porque…",o:["la película de líquido tira tanto del borde interior como del exterior del anillo", "el anillo se pesa dos veces, una en el líquido y otra en el aire", "la tensión superficial del líquido se duplica justo antes de la ruptura"],a:0,
  e:"La película tiene dos superficies, cada una de longitud 2πR."},
 {q:"La tensión superficial es…",o:["la fuerza por unidad de longitud que actúa a lo largo de la superficie de un líquido", "la presión dentro del líquido, justo debajo de su superficie libre", "el peso del líquido levantado por el anillo, por unidad de área"],a:0,
  e:"σ se mide en N/m = J/m²."},
 {q:"Predice y luego comprueba: el mismo líquido a 40 °C en lugar de 15 °C. La fuerza máxima…",o:["disminuye un poco", "aumenta un poco", "no cambia"],a:0,
  e:"Para el agua σ baja unos 0,15 mN/m por kelvin."},
 {q:"Predice y luego comprueba: anillo de 12 mm de radio en lugar de 6 mm, mismo líquido. La fuerza máxima…",o:["se duplica", "se hace cuatro veces mayor", "no cambia"],a:0,
  e:"F<sub>máx</sub> = 4πRσ es proporcional al radio; la pendiente de F<sub>máx</sub>(R) da σ."},
 {q:`Mide en la aplicación: agua a 20 °C, anillo de 9 mm de radio. ¿Cuál es la fuerza máxima justo antes de romperse la película?`,a:4*Math.PI*9*72.8/1000,u:"mN",tol:0.04,e:`F<sub>máx</sub> = 4πRσ = 4π × 9 mm × 72,8 mN/m ≈ 8,23 mN (se acepta un 4%).`},
 {q:`Mide en la aplicación: etanol a 20 °C. ¿Qué tensión superficial obtienes de la pendiente de F<sub>máx</sub>(R)?`,a:22.3,u:"mN/m",tol:0.05,e:`σ (mN/m) = 1000·pendiente (mN/mm)/(4π) ≈ 22,3 mN/m para el etanol (se acepta un 5%).`},
 {make(){const s=qr(200,750)/10,R=[6,9,12,15][qr(0,3)],a=4*Math.PI*R*s/1000;return{q:`Calcula: σ = ${qf(s)} mN/m, anillo de ${R} mm de radio. ¿Cuál es la fuerza máxima?`,a,u:"mN",tol:0.01,e:`F<sub>máx</sub> = 4πRσ = ${qf(a,3)} mN.`};}},
 {make(){const s0=qr(200,750)/10,k=Math.round(4*Math.PI*s0)/1000,a=k*1000/(4*Math.PI);return{q:`Calcula: la recta F<sub>máx</sub>(R) tiene pendiente ${qf(k,4)} mN/mm. ¿Cuál es la tensión superficial?`,a,u:"mN/m",tol:0.01,e:`σ (mN/m) = 1000·pendiente (mN/mm)/(4π) = ${qf(a,3)} mN/m.`};}}
];

// Preguntas del cuestionario para el laboratorio del conductor rectilíneo (español).
const MU=4e-7*Math.PI;
const QUIZ=[
 {q:"El campo de un conductor rectilíneo largo a la distancia r es proporcional a…",o:["1/r", "1/r²", "r"],a:0,
  e:"B = μ₀I/(2πr): las líneas de campo son circunferencias, y la circulación 2πrB es igual a μ₀I en cada circunferencia."},
 {q:"Dos conductores paralelos con corrientes en el mismo sentido: en el punto medio entre ellos, el campo es…",o:["cero", "el doble del campo de un conductor", "el mismo que el de un conductor"],a:0,
  e:"En el punto medio los dos campos son iguales y opuestos."},
 {q:"Predice y luego comprueba: duplicas la distancia de la sonda a un solo conductor. El campo…",o:["se reduce a la mitad", "se hace cuatro veces menor", "no cambia"],a:0,
  e:"B ∝ 1/r."},
 {q:"Predice y luego comprueba: dos conductores con corrientes opuestas. Entre ellos, comparado con un solo conductor, el campo es…",o:["más intenso, porque los dos campos se suman", "más débil, porque los dos campos se cancelan en parte", "cero, porque los dos campos se cancelan exactamente"],a:0,
  e:"Entre conductores con corrientes opuestas los dos campos circulares tienen el mismo sentido y se suman; fuera se compensan en parte."},
 {q:`Mide en la aplicación: un conductor, I = 100 A, sonda a r = 2,0 cm del conductor. ¿Cuánto vale B (error de cero restado)?`,a:1.0,u:"mT",tol:0.04,e:`B = μ₀I/(2πr) = 2 × 10⁻⁷ × 100/0,02 T = 1,0 mT (se acepta un 4%).`},
 {q:`Mide en la aplicación: dos conductores separados 4 cm, corrientes opuestas de 100 A, sonda en el punto medio. ¿Cuánto vale B?`,a:2.0,u:"mT",tol:0.04,e:`Cada conductor da 1,0 mT a 2 cm y los campos se suman: 2,0 mT (se acepta un 4%).`},
 {make(){const I=qr(10,120),r=qr(10,100)/10,a=MU*I/(2*Math.PI*r/100)*1000;return{q:`Calcula: ¿cuánto vale el campo a r = ${qf(r)} cm de un conductor rectilíneo largo por el que circula I = ${I} A?`,a,u:"mT",tol:0.01,e:`B = μ₀I/(2πr) = ${qf(a,3)} mT.`};}},
 {make(){const I=qr(20,120),s=I*2e-7*(1+qr(-5,5)/100)*1e5,a=2*Math.PI*s*1e-5/I*1e7;return{q:`Calcula: para I = ${I} A, la gráfica de B frente a 1/r es una recta de pendiente ${qf(s,4)} × 10⁻⁵ T·m. ¿Qué valor de μ₀ resulta?`,a,u:"× 10⁻⁷ T·m/A",tol:0.01,e:`μ₀ = 2π·pendiente/I = ${qf(a,4)} × 10⁻⁷ T·m/A (el valor aceptado es 4π × 10⁻⁷ ≈ 12,57 × 10⁻⁷).`};}}
];
